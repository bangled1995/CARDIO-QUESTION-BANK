import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Eye,
  FlaskConical,
  HeartPulse,
  Layers,
  Loader2,
  Lock,
  Mic,
  Play,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Users,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import {
  ACUTE_CARDIOLOGY_SCENARIO_GUIDES,
  INTEGRATED_100_QUESTION_BLUEPRINT,
  MULTIMODALITY_REASONING_MATRIX,
} from '../data/integratedCasesCurriculum';
import type {
  IntegratedCaseMode,
  IntegratedLearnerCaseSummary,
  IntegratedReadinessMetrics,
  IntegratedReasoningAnalyticsSummary,
  IntegratedStageAuthorisedView,
} from '../types/integratedClinicalCases';
import { HeartTeamLearningCentre } from './integrated/HeartTeamLearningCentre';
import { IntegratedCaseAdminStudio } from './integrated/IntegratedCaseAdminStudio';
import { IntegratedClinicalVivaView } from './integrated/IntegratedClinicalVivaView';
import { ProgressiveClinicalCaseWorkspace } from './integrated/ProgressiveClinicalCaseWorkspace';

type IntegratedSectionId =
  | 'library'
  | 'multimodality'
  | 'acute'
  | 'longitudinal'
  | 'investigations'
  | 'heart_team'
  | 'examination'
  | 'viva'
  | 'analytics'
  | 'readiness';

const SECTIONS: Array<{ id: IntegratedSectionId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'library', label: 'Clinical Case Library', icon: Layers },
  { id: 'multimodality', label: 'Multimodality Reasoning', icon: Activity },
  { id: 'acute', label: 'Acute Cardiology Scenarios', icon: Siren },
  { id: 'longitudinal', label: 'Longitudinal Cases', icon: HeartPulse },
  { id: 'investigations', label: 'Investigation Selection Lab', icon: FlaskConical },
  { id: 'heart_team', label: 'Multidisciplinary Heart Team', icon: Users },
  { id: 'examination', label: 'Integrated Examination Centre', icon: ClipboardCheck },
  { id: 'viva', label: 'Structured Clinical Viva', icon: Mic },
  { id: 'analytics', label: 'Clinical Reasoning Analytics', icon: BarChart3 },
  { id: 'readiness', label: 'Admin Readiness Dashboard', icon: ShieldCheck },
];

const INVESTIGATION_DRILL_PRINCIPLES = [
  {
    tier: 'Appropriate First-Line',
    guidance:
      'Immediate bedside 12-lead ECG (<10 min) for chest pain/arrhythmia, focused TTE in shock or suspected tamponade, serial hs-cTn kinetics for NSTE-ACS, and CCTA in low-to-intermediate likelihood CCS.',
  },
  {
    tier: 'Reasonable Alternative',
    guidance:
      'Functional stress imaging (stress CMR/echo/SPECT) when CCTA is contraindicated or inconclusive; TOE when TTE windows fail to exclude endocarditis, LAA thrombus, or prosthetic thrombosis.',
  },
  {
    tier: 'Premature (Wrong Stage)',
    guidance:
      'Ordering invasive coronary physiology or cardiac MRI prior to initial haemodynamic stabilisation or baseline ECG/biomarker triage.',
  },
  {
    tier: 'Unnecessary / Low Yield',
    guidance:
      'Routine outpatient Holter in clear acute STEMI, or routine PA catheterisation in uncomplicated diuretic-responsive volume overload.',
  },
  {
    tier: 'Potentially Unsafe / Delays Care',
    guidance:
      'Delaying primary PCI for troponin or CT imaging in unambiguous STEMI, exercise stress testing in severe symptomatic AS or acute myocarditis, or needle pericardiocentesis in Type A aortic dissection haemopericardium.',
  },
];

export const CardiologyIntegratedCasesView: React.FC = () => {
  const { user, isAdmin } = useCardiology();
  const [activeSection, setActiveSection] = useState<IntegratedSectionId>('library');
  const [readiness, setReadiness] = useState<IntegratedReadinessMetrics | null>(null);
  const [cases, setCases] = useState<IntegratedLearnerCaseSummary[]>([]);
  const [showAdminPreviewCases, setShowAdminPreviewCases] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('ALL');
  const [flagFilter, setFlagFilter] = useState<'ALL' | 'acute' | 'longitudinal' | 'discordance'>('ALL');
  const [analytics, setAnalytics] = useState<IntegratedReasoningAnalyticsSummary | null>(null);

  const [activeSessionView, setActiveSessionView] =
    useState<IntegratedStageAuthorisedView | null>(null);
  const [loading, setLoading] = useState(false);
  const [launching, setLaunching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReadinessAndCases = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const headers: Record<string, string> = {};
      if (user) {
        const token = await user.getIdToken();
        headers.Authorization = `Bearer ${token}`;
      }
      const includeUnpublished = isAdmin && showAdminPreviewCases;
      const [rResp, cResp] = await Promise.all([
        fetch('/api/cardiology/integrated/readiness'),
        fetch(
          `/api/cardiology/integrated-cases${includeUnpublished ? '?includeUnpublished=true' : ''}`,
          { headers }
        ),
      ]);
      const rJson = (await rResp.json()) as { readiness?: IntegratedReadinessMetrics };
      const cJson = (await cResp.json()) as {
        cases?: IntegratedLearnerCaseSummary[];
        readiness?: IntegratedReadinessMetrics;
        error?: string;
      };
      if (rResp.ok && rJson.readiness) setReadiness(rJson.readiness);
      if (cResp.ok) {
        setCases(cJson.cases ?? []);
        if (cJson.readiness) setReadiness(cJson.readiness);
      } else if (cJson.error) {
        setError(cJson.error);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load Integrated Clinical Case Masterclass.'
      );
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin, showAdminPreviewCases]);

  const fetchAnalytics = useCallback(async () => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const resp = await fetch('/api/cardiology/integrated/analytics', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (resp.ok) {
        const data = (await resp.json()) as { analytics?: IntegratedReasoningAnalyticsSummary };
        if (data.analytics) setAnalytics(data.analytics);
      }
    } catch {
      // handled silently in analytics panel
    }
  }, [user]);

  useEffect(() => {
    void fetchReadinessAndCases();
  }, [fetchReadinessAndCases]);

  useEffect(() => {
    if (activeSection === 'analytics') {
      void fetchAnalytics();
    }
  }, [activeSection, fetchAnalytics]);

  const startSession = async (caseId: string, mode: IntegratedCaseMode) => {
    if (!user) {
      setError('Sign in to launch a server-owned progressive clinical case session.');
      return;
    }
    setLaunching(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const resp = await fetch('/api/cardiology/integrated-sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ caseId, mode }),
      });
      const data = (await resp.json()) as {
        view?: IntegratedStageAuthorisedView;
        error?: string;
      };
      if (!resp.ok || !data.view) {
        throw new Error(data.error || `Unable to launch session (HTTP ${resp.status})`);
      }
      setActiveSessionView(data.view);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start progressive clinical session.');
    } finally {
      setLaunching(false);
    }
  };

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      if (categoryFilter !== 'ALL' && c.curriculumCategory !== categoryFilter) return false;
      if (difficultyFilter !== 'ALL' && c.difficulty !== difficultyFilter) return false;
      if (flagFilter === 'acute' && !c.isAcuteScenario) return false;
      if (flagFilter === 'longitudinal' && !c.isLongitudinalScenario) return false;
      if (flagFilter === 'discordance' && !c.hasModalityDiscordance) return false;
      return true;
    });
  }, [cases, categoryFilter, difficultyFilter, flagFilter]);

  if (activeSessionView) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <ProgressiveClinicalCaseWorkspace
          initialView={activeSessionView}
          onExit={() => {
            setActiveSessionView(null);
            void fetchReadinessAndCases();
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 pb-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-[#0B1F3A] dark:text-white">
              Integrated Clinical Cases
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
              Sequential clinical reasoning integrating 12-lead ECG, echocardiography, coronary
              angiography, cardiac MRI, cardiac CT, invasive haemodynamics, and Heart Team decisions.
            </p>
          </div>

          {isAdmin && readiness && (
            <div className="grid grid-cols-3 gap-3 text-xs tabular-nums">
              <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                  Draft Cases
                </span>
                <span className="text-base font-semibold text-slate-900 dark:text-white">
                  {readiness.totalIntegratedCases}
                </span>
              </div>
              <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                  Pilot Qs
                </span>
                <span className="text-base font-semibold text-slate-900 dark:text-white">
                  {readiness.authoredQuestions}/{readiness.blueprintTargetQuestions}
                </span>
              </div>
              <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2">
                <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
                  Published
                </span>
                <span className="text-base font-semibold text-amber-700 dark:text-amber-400">
                  {readiness.publishedCases}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Section Navigation Bar */}
        <nav className="flex flex-wrap gap-1.5 pt-2" aria-label="Integrated Case Masterclass Sections">
          {SECTIONS.filter((sec) => isAdmin || sec.id !== 'readiness').map((sec) => {
            const Icon = sec.icon;
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                  active
                    ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-[#9F1239] dark:bg-[#9F1239]'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {sec.label}
              </button>
            );
          })}
        </nav>
      </header>

      {error && (
        <div className="rounded-md border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-3.5 text-xs text-rose-900 dark:text-rose-200">
          {error}
        </div>
      )}

      {/* SECTION 1: CLINICAL CASE LIBRARY */}
      {activeSection === 'library' && (
        <section className="space-y-4">
          <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs text-amber-950 dark:text-amber-200 flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 max-w-3xl">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">
                  Specialist Governance Status: {readiness?.publishedCases ?? 0} Published Learner
                  Cases ({readiness?.totalIntegratedCases ?? 15} Draft Scenarios Authored)
                </p>
                <p className="mt-1">
                  Integrated multimodal clinical cases remain unpublished until cross-modality
                  source assets (ECG, Echo, Angiography, CMR, CT, Haemodynamics) and all 15
                  specialist governance checks are approved. No clinical content is auto-published.
                </p>
              </div>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowAdminPreviewCases((v) => !v)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-semibold ${
                  showAdminPreviewCases
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                    : 'border-amber-500 bg-white dark:bg-slate-900 text-amber-950 dark:text-amber-200'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                {showAdminPreviewCases
                  ? 'Showing 15 Admin Preview Drafts'
                  : 'Inspect Unpublished Drafts (Admin Preview)'}
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            >
              <option value="ALL">All 11 Curriculum Categories</option>
              {INTEGRATED_100_QUESTION_BLUEPRINT.map((b) => (
                <option key={b.category} value={b.category}>
                  {b.category}
                </option>
              ))}
            </select>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            >
              <option value="ALL">All Difficulties</option>
              <option value="Foundation">Foundation</option>
              <option value="Advanced">Advanced</option>
              <option value="Specialist / Board Examination">Specialist / Board Examination</option>
            </select>
            <select
              value={flagFilter}
              onChange={(e) => setFlagFilter(e.target.value as typeof flagFilter)}
              className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            >
              <option value="ALL">All Case Profiles</option>
              <option value="acute">Acute Cardiology Emergencies</option>
              <option value="longitudinal">Longitudinal Follow-Up Cases</option>
              <option value="discordance">Inter-Modality Discordance Cases</option>
            </select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12 text-xs text-slate-500 gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading integrated clinical case library...
            </div>
          ) : filteredCases.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
              <Lock className="h-6 w-6 mx-auto text-slate-400" />
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                No Specialist-Published Integrated Cases Available Yet
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                All 15 authored integrated scenarios and 60 linked pilot questions are currently held
                in specialist draft review. Explore the Multimodality Reasoning Matrix, Acute
                Cardiology Scenarios, Investigation Selection Lab, Heart Team Frameworks, and
                18-Domain Clinical Viva while cases await specialist sign-off.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCases.map((c) => (
                <div
                  key={c.id}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <span>{c.caseCode}</span>
                      <span>{c.difficulty}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {c.learnerSafeTitle}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {c.curriculumCategory}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {c.totalStages} stages · {c.linkedQuestionCount} decision points · Modalities:{' '}
                      {c.modalitiesIncluded.join(', ')}
                    </p>
                    <p className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 rounded p-2">
                      {c.authenticityType === 'constructed_multimodality'
                        ? 'Type B — Constructed Multimodality Case (authentic composite assets)'
                        : c.authenticityType === 'fully_constructed'
                          ? 'Type C — Fully Constructed Educational Case'
                          : 'Type A — Source-Confirmed Same-Patient Case'}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      disabled={launching}
                      onClick={() =>
                        void startSession(c.id, c.published ? 'guided_learning' : 'admin_preview')
                      }
                      className="flex-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-slate-900 dark:bg-white px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-900"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {c.published ? 'Start Guided Case' : 'Admin Preview'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* SECTION 2: MULTIMODALITY CLINICAL REASONING */}
      {activeSection === 'multimodality' && (
        <section className="space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Multimodality Cardiovascular Reasoning & Inter-Modality Discordance Matrix
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Understand each cardiovascular investigation’s physiological strengths, blind spots, and
              classic discordance patterns encountered in postgraduate cardiology examinations.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {MULTIMODALITY_REASONING_MATRIX.map((row) => (
              <div
                key={row.modality}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2.5 text-xs"
              >
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {row.modality}
                </h3>
                <p className="text-slate-700 dark:text-slate-200">
                  <span className="font-semibold">Primary Clinical Question:</span>{' '}
                  {row.primaryClinicalQuestionAnswered}
                </p>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                    Key Strengths
                  </span>
                  <ul className="list-disc pl-4 text-slate-600 dark:text-slate-300 space-y-0.5 mt-0.5">
                    {row.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400 block">
                    Blind Spots & Technical Limitations
                  </span>
                  <ul className="list-disc pl-4 text-slate-600 dark:text-slate-300 space-y-0.5 mt-0.5">
                    {row.blindSpotsAndLimitations.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-slate-100 dark:border-slate-800 pt-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    Classic Inter-Modality Discordance
                  </span>
                  {row.classicDiscordanceExamples.map((ex, i) => (
                    <p key={i} className="text-slate-700 dark:text-slate-200 mt-0.5">
                      {ex}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: ACUTE CARDIOLOGY SCENARIOS */}
      {activeSection === 'acute' && (
        <section className="space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Acute Cardiology Emergency Prioritisation Frameworks ({ACUTE_CARDIOLOGY_SCENARIO_GUIDES.length} Syndromes)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Time-critical stabilisation, definitive rescue actions, and diagnostic delays that
              must be avoided in acute cardiovascular emergencies.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {ACUTE_CARDIOLOGY_SCENARIO_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2.5 text-xs"
              >
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {guide.syndrome}
                </h3>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block">
                    Immediate Stabilisation
                  </span>
                  <ul className="list-disc pl-4 text-slate-700 dark:text-slate-300 space-y-0.5 mt-0.5">
                    {guide.immediateStabilisation.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <p className="text-slate-800 dark:text-slate-100">
                  <span className="font-semibold">Time-Critical Action:</span>{' '}
                  {guide.timeCriticalAction}
                </p>
                <div className="rounded bg-rose-50/70 dark:bg-rose-950/30 p-2.5 text-rose-900 dark:text-rose-200">
                  <span className="font-semibold block text-[11px]">Do Not Delay Care For:</span>
                  <ul className="list-disc pl-4 mt-0.5 space-y-0.5">
                    {guide.doNotDelayFor.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
                <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Guidelines: {guide.guidelineIds.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4: LONGITUDINAL CLINICAL CASES */}
      {activeSection === 'longitudinal' && (
        <section className="space-y-4">
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-3 text-xs">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Longitudinal Clinical Progression Architecture (Stages 1–8)
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Every integrated clinical case tracks relative chronological progression — from
              Presentation and Initial Stabilisation through Multimodality Investigation,
              Diagnostic Reconciliation, Definitive Heart Team Management, Early Complications, and
              Outpatient Secondary Prevention Follow-Up — with strictly non-decreasing timestamps
              and zero premature disclosure of downstream outcomes.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {[
                '1. Initial Presentation & Acute Triage',
                '2. Focused History & Bedside Exam',
                '3. First-Line ECG, Echo & Biomarkers',
                '4. Advanced Imaging & Invasive Cath',
                '5. Multimodality Diagnostic Synthesis',
                '6. Definitive Medical / Procedural Plan',
                '7. Complications & Reassessment',
                '8. Longitudinal Follow-Up & Prevention',
              ].map((stage) => (
                <div
                  key={stage}
                  className="rounded-md border border-slate-200 dark:border-slate-800 p-3 font-medium text-slate-800 dark:text-slate-200"
                >
                  {stage}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5: INVESTIGATION SELECTION LABORATORY */}
      {activeSection === 'investigations' && (
        <section className="space-y-4">
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Five-Tier Investigation Appropriateness Framework
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Every investigation ordered inside an active progressive case is evaluated against
                five deterministic appropriateness tiers grounded in ESC & ACC/AHA guidelines.
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {INVESTIGATION_DRILL_PRINCIPLES.map((p) => (
                <div key={p.tier} className="py-3 grid grid-cols-1 md:grid-cols-4 gap-2 text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white">{p.tier}</span>
                  <p className="md:col-span-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {p.guidance}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 6: MULTIDISCIPLINARY HEART TEAM */}
      {activeSection === 'heart_team' && <HeartTeamLearningCentre />}

      {/* SECTION 7: INTEGRATED CASE EXAMINATION CENTRE */}
      {activeSection === 'examination' && (
        <section className="space-y-4">
          <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-5 space-y-3 text-xs text-amber-950 dark:text-amber-200">
            <p className="font-semibold text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Production Learner Examinations: Disabled Pending Specialist Publication (
              {readiness?.examinationEligibleCases ?? 0} Eligible Cases)
            </p>
            <p className="leading-relaxed">
              Examination Mode enforces server-owned session state, immutable frozen case/question
              versions, monotonic sequential stage progression (blocking stage skipping), server
              deadlines, and complete withholding of guided hints, modality interpretations,
              correct answers, and explanations until final submission.
            </p>
            <p className="leading-relaxed">
              <span className="font-semibold">Starter Tier Persistence Disclosure:</span> Server
              session state currently runs in Starter Tier preview memory; production durable
              multi-instance persistence requires upgrading server session persistence outside this
              Starter Tier environment.
            </p>
          </div>
        </section>
      )}

      {/* SECTION 8: STRUCTURED CLINICAL VIVA */}
      {activeSection === 'viva' && <IntegratedClinicalVivaView />}

      {/* SECTION 9: CLINICAL REASONING ANALYTICS */}
      {activeSection === 'analytics' && (
        <section className="space-y-4">
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4 text-xs">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Clinical Reasoning & Multimodality Analytics
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                Strictly derived from completed, non-preview learner sessions. Admin Preview and
                unsubmitted sessions are deterministically excluded.
              </p>
            </div>

            {!user ? (
              <p className="text-slate-500">Sign in to view your clinical reasoning analytics.</p>
            ) : !analytics || !analytics.sufficientData ? (
              <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 space-y-1.5">
                <p className="font-semibold text-slate-900 dark:text-white">
                  Minimum Sample Size Guard Active
                </p>
                <p className="text-slate-600 dark:text-slate-300 tabular-nums">
                  Completed learner sessions: {analytics?.sampleSizeSessions ?? 0} · Answered
                  decision points: {analytics?.sampleSizeQuestions ?? 0} (minimum{' '}
                  {analytics?.minimumRequiredSamples ?? 3} required before weak-domain claims are
                  generated; {analytics?.excludedAdminPreviewSessions ?? 0} Admin Preview sessions
                  excluded).
                </p>
              </div>
            ) : (
              <div className="space-y-4 tabular-nums">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded border border-slate-200 dark:border-slate-800 p-3">
                    <span className="text-slate-500 block">Sessions</span>
                    <span className="text-lg font-semibold text-slate-900 dark:text-white">
                      {analytics.sampleSizeSessions}
                    </span>
                  </div>
                  <div className="rounded border border-slate-200 dark:border-slate-800 p-3">
                    <span className="text-slate-500 block">Questions Graded</span>
                    <span className="text-lg font-semibold text-slate-900 dark:text-white">
                      {analytics.sampleSizeQuestions}
                    </span>
                  </div>
                  <div className="rounded border border-slate-200 dark:border-slate-800 p-3">
                    <span className="text-slate-500 block">Clinical Synthesis</span>
                    <span className="text-lg font-semibold text-slate-900 dark:text-white">
                      {analytics.clinicalSynthesisAccuracyPct ?? '—'}%
                    </span>
                  </div>
                  <div className="rounded border border-slate-200 dark:border-slate-800 p-3">
                    <span className="text-slate-500 block">Management Decisions</span>
                    <span className="text-lg font-semibold text-slate-900 dark:text-white">
                      {analytics.managementDecisionAccuracyPct ?? '—'}%
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 10: ADMINISTRATOR READINESS DASHBOARD */}
      {activeSection === 'readiness' && (
        <section className="space-y-6">
          {readiness && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Phase 5E Readiness & Governance Telemetry (23 Truthful Counters)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Live server metrics distinguishing draft inventory from specialist-published
                  examination readiness.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs tabular-nums">
                {[
                  ['Total Integrated Cases', readiness.totalIntegratedCases],
                  ['Type A (Same-Patient)', readiness.authenticSamePatientLongitudinalCases],
                  ['Type B (Constructed Multi)', readiness.constructedMultimodalityCases],
                  ['Type C (Fully Constructed)', readiness.fullyConstructedCases],
                  ['Authentic Media Refs', readiness.linkedAuthenticMediaReferences],
                  ['Unique Referenced Assets', readiness.uniqueReferencedMediaAssets],
                  ['Verified Same-Patient', readiness.casesWithVerifiedSamePatientLinkage],
                  ['Valid Clinical Timelines', readiness.casesWithCompleteClinicalTimelines],
                  ['Authored Questions', readiness.authoredQuestions],
                  ['Complete Drafts', readiness.completeDrafts],
                  ['Incomplete Templates', readiness.incompleteTemplates],
                  ['Teaching-Only Qs', readiness.teachingOnlyQuestions],
                  ['Specialist-Reviewed Cases', readiness.specialistReviewedCases],
                  ['Specialist-Approved Qs', readiness.specialistApprovedQuestions],
                  ['Published Cases', readiness.publishedCases],
                  ['Published Questions', readiness.publishedQuestions],
                  ['Exam-Eligible Cases', readiness.examinationEligibleCases],
                  ['Exam-Eligible Qs', readiness.examinationEligibleQuestions],
                  ['Unresolved Media Deps', readiness.unresolvedPublicationDependencies],
                  ['Deferred Blueprint Qs', readiness.remainingDeferredQuestions],
                ].map(([label, val]) => (
                  <div
                    key={String(label)}
                    className="rounded-md border border-slate-200 dark:border-slate-800 p-3"
                  >
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                      {label}
                    </span>
                    <span className="text-base font-semibold text-slate-900 dark:text-white mt-0.5 block">
                      {val}
                    </span>
                  </div>
                ))}
              </div>

              {/* 100-Question Blueprint Table */}
              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  100-Question Integrated Blueprint Coverage (60 Pilot Authored / 40 Deferred)
                </h3>
                <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs tabular-nums">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-[11px] text-slate-500">
                      <tr>
                        <th className="p-2.5">Curriculum Category</th>
                        <th className="p-2.5">Pilot Authored</th>
                        <th className="p-2.5">Blueprint Target</th>
                        <th className="p-2.5">Deferred</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {INTEGRATED_100_QUESTION_BLUEPRINT.map((row) => {
                        const authored = readiness.byCategory[row.category]?.authored ?? 0;
                        return (
                          <tr key={row.category}>
                            <td className="p-2.5 font-medium text-slate-900 dark:text-white">
                              {row.category}
                            </td>
                            <td className="p-2.5">{authored}</td>
                            <td className="p-2.5">{row.targetQuestions}</td>
                            <td className="p-2.5 text-slate-500">
                              {Math.max(0, row.targetQuestions - authored)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {isAdmin && (
            <IntegratedCaseAdminStudio
              onLaunchAdminPreview={(caseId) => void startSession(caseId, 'admin_preview')}
            />
          )}
        </section>
      )}
    </div>
  );
};
