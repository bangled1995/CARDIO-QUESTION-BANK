import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Database,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Stethoscope,
  Target,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import {
  ECG_SIMULATED_FIXTURE_BY_ID,
  ECG_SIMULATED_TEST_FIXTURES,
  MANDATORY_SIMULATED_FIXTURE_LABEL,
} from '../data/ecgTestFixtures';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_TOPICS,
  type CardiologyGuidelineFramework,
  type CardiologyQuestionDifficulty,
  type CardiologyTopic,
} from '../types/cardiology';
import {
  EMPTY_STRUCTURED_ECG_INTERPRETATION,
  type CardiologyEcgCaseRecord,
  type CardiologyEcgLearnerQuestionDoc,
  type CardiologyEcgQuestionRecord,
  type EcgAnnotation,
  type EcgCaliperResult,
  type EcgExamModeId,
  type EcgLeadConfiguration,
  type EcgLearnerCaseSummary,
  type EcgWaveformPayload,
  type SanitizedPreSubmissionEcgQuestion,
  type StructuredEcgInterpretation,
} from '../types/ecg';
import { computeAdaptiveEcgRevisionPlan } from '../utils/ecgAdaptiveRevision';
import { computeEcgAnalyticsSummary } from '../utils/ecgAnalytics';
import { fetchPublishedLearnerEcgQuestions } from '../utils/ecgQuestionBankFirestore';
import { sanitizeEcgQuestionForPreSubmission } from '../utils/ecgQuestionGovernance';
import {
  fetchPublishedCardiologyEcgCases,
  fetchPublishedLearnerEcgLibrary,
  loadExternalEcgWaveform,
} from '../utils/ecgWaveformLoader';
import { EcgCalculatorsPanel } from './ecg/EcgCalculatorsPanel';
import { LitflEcgLibrary } from './LitflEcgLibrary';
import { EcgExaminationCentre } from './ecg/EcgExaminationCentre';
import { EcgMeasurementChallengeView } from './ecg/EcgMeasurementChallengeView';
import { EcgQuestionWorkspace } from './ecg/EcgQuestionWorkspace';
import { EcgStructuredInterpretationForm } from './ecg/EcgStructuredInterpretationForm';
import { InteractiveEcgViewer } from './ecg/InteractiveEcgViewer';

type EcgSectionTab =
  | 'learning'
  | 'practice'
  | 'library'
  | 'measurement'
  | 'examination'
  | 'analytics';

const SECTION_TABS: {
  id: EcgSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'learning', label: 'ECG Learning Centre', icon: BookOpen },
  { id: 'practice', label: 'ECG Interpretation Practice', icon: Stethoscope },
  { id: 'library', label: 'ECG Case Library', icon: Database },
  { id: 'measurement', label: 'ECG Measurement Practice', icon: Ruler },
  { id: 'examination', label: 'ECG Examination', icon: ClipboardCheck },
  { id: 'analytics', label: 'ECG Performance Analytics', icon: BarChart3 },
];

export const CardiologyEcgMasterclassView: React.FC = () => {
  const { user, isAdmin, theme, attempts } = useCardiology();
  const isDark = theme === 'dark';

  const [activeTab, setActiveTab] = useState<EcgSectionTab>('learning');

  // Authentic published clinical ECG cases & strictly answer-free Phase 3D learner projections
  const [publishedCases, setPublishedCases] = useState<CardiologyEcgCaseRecord[]>([]);
  const [publishedLearnerDocs, setPublishedLearnerDocs] = useState<
    CardiologyEcgLearnerQuestionDoc[]
  >([]);
  const [publishedSanitizedQuestions, setPublishedSanitizedQuestions] = useState<
    SanitizedPreSubmissionEcgQuestion[]
  >([]);
  const [publishedFullById, setPublishedFullById] = useState<
    Record<string, CardiologyEcgQuestionRecord>
  >({});
  const [publishedAnnotationsByCaseId, setPublishedAnnotationsByCaseId] = useState<
    Record<string, EcgAnnotation[]>
  >({});
  const [loadingCases, setLoadingCases] = useState(true);
  const [casesError, setCasesError] = useState<string | null>(null);

  // Public non-sensitive bank counters fetched from /api/cardiology/ecg-bank-summary (zero answer keys)
  const [bankSummary, setBankSummary] = useState({
    publishedQuestionCount: 0,
    draftCatalogCount: 60,
    completeDraftCount: 40,
    incompleteTemplateCount: 20,
  });

  // Admin-only preview drafts fetched dynamically ONLY when Admin toggles preview (never in learner bundle)
  const [adminPreviewDraftQuestions, setAdminPreviewDraftQuestions] = useState(false);
  const [adminDrafts, setAdminDrafts] = useState<CardiologyEcgQuestionRecord[]>([]);
  const [practiceQuestionIdx, setPracticeQuestionIdx] = useState(0);
  const [retryOnlyIds, setRetryOnlyIds] = useState<string[] | null>(null);

  // Phase 3D external launch bridge from Analytics -> Examination Centre (Adaptive Revision / Retries)
  const [externalExamLaunch, setExternalExamLaunch] = useState<{
    modeId: EcgExamModeId;
    priorityQuestionIds?: string[];
    weakCategories?: string[];
    customTitle?: string;
    nonce: number;
  } | null>(null);

  // Phase 3B authentic ECG Case Library
  const [libraryCases, setLibraryCases] = useState<EcgLearnerCaseSummary[]>([]);
  const [libraryPublishedCount, setLibraryPublishedCount] = useState(0);
  const [libraryUnpublishedPilotCount, setLibraryUnpublishedPilotCount] = useState(0);
  const [adminPreviewUnpublished, setAdminPreviewUnpublished] = useState(false);
  const [libCategoryFilter, setLibCategoryFilter] = useState<CardiologyTopic | 'ALL'>('ALL');
  const [libRhythmFilter, setLibRhythmFilter] = useState<string>('ALL');
  const [libLeadConfigFilter, setLibLeadConfigFilter] = useState<EcgLeadConfiguration | 'ALL'>('ALL');
  const [libDifficultyFilter, setLibDifficultyFilter] = useState<
    CardiologyQuestionDifficulty | 'ALL'
  >('ALL');
  const [selectedLibraryCaseId, setSelectedLibraryCaseId] = useState<string | null>(null);
  const [libraryPreviewWaveform, setLibraryPreviewWaveform] = useState<EcgWaveformPayload | null>(
    null
  );
  const [loadingLibraryWaveform, setLoadingLibraryWaveform] = useState(false);
  const [libraryWaveformError, setLibraryWaveformError] = useState<string | null>(null);

  // Deterministic simulated software test fixture (Learning Centre & Sandbox)
  const [selectedFixtureId, setSelectedFixtureId] = useState<string>(
    ECG_SIMULATED_TEST_FIXTURES[0].id
  );
  const [latestCaliper, setLatestCaliper] = useState<EcgCaliperResult | null>(null);
  const [mobileVignetteExpanded, setMobileVignetteExpanded] = useState(true);
  const [practiceForm, setPracticeForm] = useState<StructuredEcgInterpretation>({
    ...EMPTY_STRUCTURED_ECG_INTERPRETATION,
  });
  const [submittedSandbox, setSubmittedSandbox] = useState(false);

  // Load published specialist-validated ECG cases, answer-free learner projections & public summary counters
  useEffect(() => {
    let active = true;
    setLoadingCases(true);
    setCasesError(null);
    Promise.all([
      fetchPublishedCardiologyEcgCases(40).catch(() => []),
      fetchPublishedLearnerEcgQuestions().catch(() => ({
        learnerDocs: [],
        sanitizedPreSubmit: [],
        fullById: {},
        annotationsByCaseId: {},
      })),
      fetch('/api/cardiology/ecg-bank-summary')
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ])
      .then(([casesList, qBundle, summaryJson]) => {
        if (!active) return;
        setPublishedCases(casesList);
        setPublishedLearnerDocs(qBundle.learnerDocs || []);
        setPublishedSanitizedQuestions(qBundle.sanitizedPreSubmit);
        setPublishedFullById(qBundle.fullById);
        setPublishedAnnotationsByCaseId(qBundle.annotationsByCaseId);
        if (summaryJson && typeof summaryJson.draftCatalogCount === 'number') {
          setBankSummary({
            publishedQuestionCount: Math.max(
              qBundle.sanitizedPreSubmit.length,
              summaryJson.publishedQuestionCount || 0
            ),
            draftCatalogCount: summaryJson.draftCatalogCount,
            completeDraftCount: summaryJson.completeDraftCount || 0,
            incompleteTemplateCount: summaryJson.incompleteTemplateCount || 0,
          });
        }
      })
      .catch((err) => {
        if (!active) return;
        setCasesError(
          err instanceof Error ? err.message : 'Unable to query published Cardiology ECG content.'
        );
      })
      .finally(() => {
        if (active) setLoadingCases(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Load Admin-only unpublished drafts dynamically ONLY when verified Admin enables preview
  useEffect(() => {
    if (!isAdmin || !adminPreviewDraftQuestions || !user) {
      setAdminDrafts([]);
      return;
    }
    let active = true;
    const fetchAdminDrafts = async () => {
      try {
        const token = await user.getIdToken();
        const resp = await fetch('/api/cardiology/admin/ecg-drafts', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!resp.ok) return;
        const json = (await resp.json()) as { drafts?: CardiologyEcgQuestionRecord[] };
        if (active) setAdminDrafts(json.drafts || []);
      } catch {
        if (active) setAdminDrafts([]);
      }
    };
    void fetchAdminDrafts();
    return () => {
      active = false;
    };
  }, [isAdmin, adminPreviewDraftQuestions, user]);

  // Load Phase 3B ECG Case Library
  useEffect(() => {
    let active = true;
    const includeUnpublished = Boolean(isAdmin && adminPreviewUnpublished);
    const runFetch = async () => {
      try {
        const authToken = includeUnpublished && user ? await user.getIdToken() : undefined;
        const data = await fetchPublishedLearnerEcgLibrary({
          authToken,
          includeUnpublishedAdminPreview: includeUnpublished,
        });
        if (!active) return;
        setLibraryCases(data.cases);
        setLibraryPublishedCount(data.publishedCount);
        setLibraryUnpublishedPilotCount(data.unpublishedPilotCount);
      } catch {
        if (!active) return;
        setLibraryCases([]);
      }
    };
    void runFetch();
    return () => {
      active = false;
    };
  }, [isAdmin, adminPreviewUnpublished, user]);

  const selectedLibraryCase = useMemo(
    () => libraryCases.find((c) => c.caseId === selectedLibraryCaseId) || null,
    [libraryCases, selectedLibraryCaseId]
  );

  useEffect(() => {
    if (!selectedLibraryCase) {
      setLibraryPreviewWaveform(null);
      setLibraryWaveformError(null);
      return;
    }
    const controller = new AbortController();
    setLoadingLibraryWaveform(true);
    setLibraryWaveformError(null);
    const loadWf = async () => {
      try {
        const authToken =
          selectedLibraryCase.isAdminPreviewOnly && user ? await user.getIdToken() : undefined;
        const wf = await loadExternalEcgWaveform(
          selectedLibraryCase.waveformAssetRef,
          controller.signal,
          { authToken }
        );
        if (!controller.signal.aborted) setLibraryPreviewWaveform(wf);
      } catch (err) {
        if (controller.signal.aborted) return;
        setLibraryPreviewWaveform(null);
        setLibraryWaveformError(
          err instanceof Error ? err.message : 'Unable to load ECG waveform asset.'
        );
      } finally {
        if (!controller.signal.aborted) setLoadingLibraryWaveform(false);
      }
    };
    void loadWf();
    return () => controller.abort();
  }, [selectedLibraryCase, user]);

  const availableRhythmFilters = useMemo(() => {
    const set = new Set<string>();
    for (const c of libraryCases) {
      if (c.rhythmFilterTag) set.add(c.rhythmFilterTag);
    }
    return Array.from(set).sort();
  }, [libraryCases]);

  const filteredLibraryCases = useMemo(() => {
    return libraryCases.filter((c) => {
      if (libCategoryFilter !== 'ALL' && c.category !== libCategoryFilter) return false;
      if (libRhythmFilter !== 'ALL' && c.rhythmFilterTag !== libRhythmFilter) return false;
      if (libLeadConfigFilter !== 'ALL' && c.leadConfiguration !== libLeadConfigFilter) return false;
      if (libDifficultyFilter !== 'ALL' && c.difficulty !== libDifficultyFilter) return false;
      return true;
    });
  }, [
    libraryCases,
    libCategoryFilter,
    libRhythmFilter,
    libLeadConfigFilter,
    libDifficultyFilter,
  ]);

  // Active Practice Pool: strictly published answer-free questions for learners, or dynamically fetched admin drafts
  const adminDraftById = useMemo(
    () => Object.fromEntries(adminDrafts.map((q) => [q.id, q])),
    [adminDrafts]
  );

  const adminSanitizedDrafts = useMemo(
    () =>
      isAdmin && adminPreviewDraftQuestions
        ? adminDrafts.map((q) => sanitizeEcgQuestionForPreSubmission(q, []))
        : [],
    [isAdmin, adminPreviewDraftQuestions, adminDrafts]
  );

  const activePracticePool = useMemo(() => {
    const base =
      isAdmin && adminPreviewDraftQuestions ? adminSanitizedDrafts : publishedSanitizedQuestions;
    if (retryOnlyIds && retryOnlyIds.length > 0) {
      const idSet = new Set(retryOnlyIds);
      return base.filter((q) => idSet.has(q.id));
    }
    return base;
  }, [
    isAdmin,
    adminPreviewDraftQuestions,
    adminSanitizedDrafts,
    publishedSanitizedQuestions,
    retryOnlyIds,
  ]);

  const currentPracticeSanitized = activePracticePool[practiceQuestionIdx] || null;
  const currentPracticeFull = currentPracticeSanitized
    ? publishedFullById[currentPracticeSanitized.id] ||
      (isAdmin && adminPreviewDraftQuestions
        ? adminDraftById[currentPracticeSanitized.id] || null
        : null)
    : null;

  const publishedMeasurementQuestions = useMemo(
    () =>
      Object.values(publishedFullById).filter(
        (q) => q.ecgDomain === 'measurement' && Boolean(q.measurementChallenge)
      ),
    [publishedFullById]
  );

  // Full 15-Metric Phase 3D ECG Learning Analytics
  const ecgAnalytics = useMemo(() => computeEcgAnalyticsSummary(attempts), [attempts]);

  // Deterministic Adaptive ECG Revision plan from real attempts + published learner docs
  const adaptiveRevisionPlan = useMemo(
    () =>
      computeAdaptiveEcgRevisionPlan({
        eligibleQuestions: publishedLearnerDocs.map((d) => ({
          id: d.id,
          linkedEcgCaseId: d.linkedEcgCaseId,
          opaqueWaveformAssetId: d.opaqueWaveformAssetId,
          ecgCaseCode: d.ecgCaseCode,
          ecgCategory: d.ecgCategory,
          ecgDomain: d.ecgDomain,
          difficulty: d.difficulty,
          estimatedTimeSec: d.estimatedTimeSec,
        })),
        attemptsMap: attempts,
      }),
    [publishedLearnerDocs, attempts]
  );

  const activeFixture =
    ECG_SIMULATED_FIXTURE_BY_ID[selectedFixtureId] || ECG_SIMULATED_TEST_FIXTURES[0];

  const handleLaunchAdaptiveExam = () => {
    setExternalExamLaunch({
      modeId: 'adaptive_revision',
      priorityQuestionIds: adaptiveRevisionPlan.recommendedItems.map((i) => i.questionId),
      weakCategories: adaptiveRevisionPlan.weakCategories.map((c) => c.category),
      customTitle: 'Adaptive ECG Revision Session',
      nonce: Date.now(),
    });
    setActiveTab('examination');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-slate-200 dark:border-slate-800 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-['Plus_Jakarta_Sans'] text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            ECG Masterclass
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Calibrated 12-lead vector ECG viewer, digital calipers, QTc and axis calculators,
            structured interpretation practice, and measurement drills.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {publishedCases.length > 0
              ? `${publishedCases.length} clinical ECG recordings available alongside the interactive 12-lead simulator.`
              : 'Open clinical ECG examples in the case library. Use simulated 12-lead recordings and calipers for measurement practice.'}
          </p>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-5 font-mono text-xs shrink-0">
            <div>
              <div className="text-slate-500 dark:text-slate-400">Published ECG Questions</div>
              <div className="text-lg font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
                {publishedSanitizedQuestions.length}{' '}
                <span className="text-xs font-normal text-slate-400">/ 300 target</span>
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
            <div>
              <div className="text-slate-500 dark:text-slate-400">Drafts In Review</div>
              <div className="text-lg font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                {Math.max(0, bankSummary.draftCatalogCount - publishedSanitizedQuestions.length)}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Section Navigation Tabs (All 6 Sections) */}
      <nav
        aria-label="ECG Masterclass sections"
        className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800"
      >
        {SECTION_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#0B1F3A] text-white dark:bg-[#9F1239]'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* =================================================================== */}
      {/* TAB 1: ECG LEARNING CENTRE                                          */}
      {/* =================================================================== */}
      {activeTab === 'learning' && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-2">
              <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                01. Paper Speed Calibration
              </h2>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <li>
                  <strong className="font-mono text-[#0B1F3A] dark:text-slate-100">25 mm/s</strong>:
                  1 small square = <span className="font-mono tabular-nums">40 ms</span> · 1 large
                  square (5 mm) = <span className="font-mono tabular-nums">200 ms</span>
                </li>
                <li>
                  <strong className="font-mono text-[#0B1F3A] dark:text-slate-100">50 mm/s</strong>:
                  1 small square = <span className="font-mono tabular-nums">20 ms</span> · 1 large
                  square (5 mm) = <span className="font-mono tabular-nums">100 ms</span>
                </li>
                <li className="text-slate-500 dark:text-slate-400">
                  Calibration pulse duration is always 200 ms (5 mm at 25 mm/s; 10 mm at 50 mm/s).
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-2">
              <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                02. Voltage Gain Calibration
              </h2>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <li>
                  <strong className="font-mono text-[#0B1F3A] dark:text-slate-100">10 mm/mV</strong>{' '}
                  (standard): 1 small sq = <span className="font-mono tabular-nums">0.1 mV</span> ·
                  1 large sq = <span className="font-mono tabular-nums">0.5 mV</span>
                </li>
                <li>
                  <strong className="font-mono text-[#0B1F3A] dark:text-slate-100">5 mm/mV</strong>{' '}
                  (half gain): 1 small sq = <span className="font-mono tabular-nums">0.2 mV</span> ·
                  1 large sq = <span className="font-mono tabular-nums">1.0 mV</span>
                </li>
                <li>
                  <strong className="font-mono text-[#0B1F3A] dark:text-slate-100">20 mm/mV</strong>{' '}
                  (double gain): 1 small sq = <span className="font-mono tabular-nums">0.05 mV</span>{' '}
                  · 1 large sq = <span className="font-mono tabular-nums">0.25 mV</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-2">
              <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                03. Sequential vs Simultaneous Display
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                In a standard <strong>3×4</strong> layout, each vertical column displays 3 leads
                recorded simultaneously for 2.5 s while columns progress sequentially across the
                10 s recording; the bottom rhythm strip runs continuously from 0.0 to 10.0 s. Switch
                to <strong>12×1</strong> to compare all 12 leads time-aligned beat-for-beat.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                  Interactive 12-Lead Viewer Verification Bench
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select a deterministic mathematical fixture to verify calibration, layouts,
                  calipers, zoom/pan, and annotations. Not a clinical patient recording.
                </p>
              </div>
              <select
                aria-label="Select simulated ECG test fixture"
                value={selectedFixtureId}
                onChange={(e) => setSelectedFixtureId(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100"
              >
                {ECG_SIMULATED_TEST_FIXTURES.map((fx) => (
                  <option key={fx.id} value={fx.id}>
                    {fx.label}
                  </option>
                ))}
              </select>
            </div>

            <InteractiveEcgViewer
              waveform={activeFixture.waveform}
              annotations={activeFixture.sampleAnnotations}
              learnerMode={false}
              answerSubmitted={true}
              isDarkTheme={isDark}
              onCaliperMeasured={setLatestCaliper}
            />

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-semibold text-[#0B1F3A] dark:text-white">
                  Fixture Mathematical Ground Truth ({activeFixture.waveform.samplingFrequencyHz} Hz):
                </span>{' '}
                <span className="font-mono tabular-nums">
                  RR {activeFixture.knownGroundTruth.rrIntervalMs} ms (HR{' '}
                  {activeFixture.knownGroundTruth.heartRateBpm} bpm) · PR{' '}
                  {activeFixture.knownGroundTruth.prIntervalMs} ms · QRS{' '}
                  {activeFixture.knownGroundTruth.qrsDurationMs} ms · QT{' '}
                  {activeFixture.knownGroundTruth.qtIntervalMs} ms · QTcF{' '}
                  {activeFixture.knownGroundTruth.qtcFridericiaMs} ms · Axis{' '}
                  {activeFixture.knownGroundTruth.frontalQrsAxisDeg}°
                </span>
              </div>
              <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400">
                Simulated test fixture only
              </span>
            </div>
          </section>

          <EcgCalculatorsPanel latestCaliper={latestCaliper} />
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: ECG INTERPRETATION PRACTICE (PHASE 3C WORKSPACE)             */}
      {/* =================================================================== */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          {/* Admin Preview Toggle & Retry Filter Banner */}
          {(isAdmin || retryOnlyIds) && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] px-4 py-3 text-xs">
              <div className="flex items-center gap-2">
                {retryOnlyIds && (
                  <span className="inline-flex items-center gap-2 rounded bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1 text-[#9F1239] dark:text-rose-300 font-medium">
                    Retrying {retryOnlyIds.length} previously incorrect ECG question(s)
                    <button
                      type="button"
                      onClick={() => {
                        setRetryOnlyIds(null);
                        setPracticeQuestionIdx(0);
                      }}
                      className="underline font-semibold cursor-pointer"
                    >
                      Show All
                    </button>
                  </span>
                )}
              </div>
              {isAdmin && (
                <label className="inline-flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 px-3 py-1.5 font-medium text-amber-900 dark:text-amber-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={adminPreviewDraftQuestions}
                    onChange={(e) => {
                      setAdminPreviewDraftQuestions(e.target.checked);
                      setPracticeQuestionIdx(0);
                    }}
                  />
                  <span>
                    Admin Preview: Test Unpublished ECG Drafts ({bankSummary.draftCatalogCount})
                  </span>
                </label>
              )}
            </div>
          )}

          {loadingCases ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-10 text-center text-sm text-slate-500">
              Loading clinical ECG cases...
            </div>
          ) : currentPracticeSanitized ? (
            <EcgQuestionWorkspace
              sanitizedQuestion={currentPracticeSanitized}
              fullQuestion={currentPracticeFull}
              caseAnnotations={
                publishedAnnotationsByCaseId[currentPracticeSanitized.linkedEcgCaseId] || []
              }
              isAdminPreview={Boolean(isAdmin && adminPreviewDraftQuestions)}
              isDarkTheme={isDark}
              questionIndexLabel={`Case ${practiceQuestionIdx + 1} / ${activePracticePool.length}`}
              onPrevQuestion={
                practiceQuestionIdx > 0
                  ? () => setPracticeQuestionIdx((i) => Math.max(0, i - 1))
                  : undefined
              }
              onNextQuestion={
                practiceQuestionIdx < activePracticePool.length - 1
                  ? () => setPracticeQuestionIdx((i) => Math.min(activePracticePool.length - 1, i + 1))
                  : undefined
              }
            />
          ) : (
            <div className="space-y-6">
              {/* Honest Zero-Published Empty State */}
              <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#9F1239] dark:text-rose-400 mt-0.5 shrink-0" />
                  <div className="space-y-1.5">
                    <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                      0 Published Clinical ECG Interpretation Questions Released Yet
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                      {bankSummary.draftCatalogCount} original specialist-level ECG drafts (
                      {bankSummary.completeDraftCount} complete drafts +{' '}
                      {bankSummary.incompleteTemplateCount} measurement templates linked to 20
                      authentic PTB-XL v1.0.3 recordings) are held strictly unpublished pending
                      cardiology specialist validation and dual-publication approval in the Admin
                      Portal. You may practice the 17-field systematic interpretation workflow below
                      on the clearly labelled simulated software test fixture.
                    </p>
                  </div>
                </div>
              </section>

              {/* Software Test Fixture Sandbox */}
              <div className="space-y-4">
                <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30]">
                  <button
                    type="button"
                    onClick={() => setMobileVignetteExpanded((v) => !v)}
                    className="w-full flex items-center justify-between px-5 py-3.5 text-left cursor-pointer"
                  >
                    <div>
                      <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                        {MANDATORY_SIMULATED_FIXTURE_LABEL}
                      </p>
                      <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white mt-0.5">
                        Software Workflow Sandbox · {activeFixture.waveform.recordingCode}
                      </h3>
                    </div>
                    <span className="sm:hidden text-slate-400">
                      {mobileVignetteExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  <div
                    className={`${
                      mobileVignetteExpanded ? 'block' : 'hidden sm:block'
                    } border-t border-slate-100 dark:border-slate-800 px-5 py-3.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed`}
                  >
                    {activeFixture.purpose} Note: Answer-revealing annotations remain locked in
                    learner mode until you click &ldquo;Submit &amp; Unlock Fixture Annotations&rdquo;.
                  </div>
                </section>

                <InteractiveEcgViewer
                  waveform={activeFixture.waveform}
                  annotations={activeFixture.sampleAnnotations}
                  learnerMode={true}
                  answerSubmitted={submittedSandbox}
                  isDarkTheme={isDark}
                  onCaliperMeasured={setLatestCaliper}
                />

                <EcgCalculatorsPanel latestCaliper={latestCaliper} />

                <EcgStructuredInterpretationForm
                  value={practiceForm}
                  onChange={setPracticeForm}
                  onReset={() => {
                    setPracticeForm({ ...EMPTY_STRUCTURED_ECG_INTERPRETATION });
                    setSubmittedSandbox(false);
                  }}
                  revealed={submittedSandbox}
                  onRevealSpecialist={() => setSubmittedSandbox(true)}
                  revealButtonLabel="Submit & Unlock Fixture Annotations"
                  specialistInterpretation={{
                    recordingQuality: `Simulated test signal (${activeFixture.knownGroundTruth.samplingFrequencyHz} Hz, ${activeFixture.knownGroundTruth.durationSec} s).`,
                    heartRate: `${activeFixture.knownGroundTruth.heartRateBpm} bpm (RR ${activeFixture.knownGroundTruth.rrIntervalMs} ms)`,
                    rhythm: 'Deterministic regular mathematical pulse train (software test fixture)',
                    cardiacAxis: `${activeFixture.knownGroundTruth.frontalQrsAxisDeg}° (Lead I ${activeFixture.knownGroundTruth.leadINetMv} mV, aVF ${activeFixture.knownGroundTruth.leadAVFNetMv} mV)`,
                    pWaveMorphology: 'Synthetic Gaussian P-wave marker (not clinical morphology)',
                    prInterval: `${activeFixture.knownGroundTruth.prIntervalMs} ms`,
                    qrsDuration: `${activeFixture.knownGroundTruth.qrsDurationMs} ms`,
                    qrsMorphology: 'Deterministic synthetic QRS test complex',
                    rWaveProgression: 'Synthetic precordial amplitude progression',
                    qtInterval: `${activeFixture.knownGroundTruth.qtIntervalMs} ms`,
                    qtAndQtc: `QTcF ${activeFixture.knownGroundTruth.qtcFridericiaMs} ms · QTcB ${activeFixture.knownGroundTruth.qtcBazettMs} ms`,
                    stSegmentAbnormalities:
                      activeFixture.knownGroundTruth.v2StElevationMv > 0
                        ? `Simulated +${activeFixture.knownGroundTruth.v2StElevationMv.toFixed(2)} mV plateau in V2–V3`
                        : '0.00 mV baseline',
                    tWaveAbnormalities: 'Synthetic Gaussian T-wave marker',
                    finalInterpretation: MANDATORY_SIMULATED_FIXTURE_LABEL,
                    differentialDiagnoses: 'Not applicable — software calibration test fixture.',
                    clinicalSignificance:
                      'Used exclusively to verify software calibration, calipers, and annotation gating.',
                    nextManagementStep: 'Not applicable.',
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: ECG CASE LIBRARY (PHASE 3B FILTERS & PROVENANCE)             */}
      {/* =================================================================== */}
      {activeTab === 'library' && (
        <section className="space-y-4">
          <LitflEcgLibrary />
          {casesError && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 p-4 text-xs text-rose-900 dark:text-rose-200">
              {casesError}
            </div>
          )}

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                  Authentic Clinical ECG Case Library
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Filter by curriculum category, rhythm, lead configuration, and difficulty. Original
                  diagnostic labels remain hidden prior to case submission.
                </p>
              </div>
              {isAdmin && (
                <label className="inline-flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 px-3 py-1.5 text-xs font-medium text-amber-900 dark:text-amber-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={adminPreviewUnpublished}
                    onChange={(e) => {
                      setAdminPreviewUnpublished(e.target.checked);
                      setSelectedLibraryCaseId(null);
                    }}
                    className="rounded border-amber-400"
                  />
                  <span>
                    Admin Preview: Show Unpublished Pilot ECGs ({libraryUnpublishedPilotCount})
                  </span>
                </label>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              <select
                aria-label="Filter ECG cases by category"
                value={libCategoryFilter}
                onChange={(e) => setLibCategoryFilter(e.target.value as CardiologyTopic | 'ALL')}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
              >
                <option value="ALL">All Categories</option>
                {CARDIOLOGY_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter ECG cases by rhythm"
                value={libRhythmFilter}
                onChange={(e) => setLibRhythmFilter(e.target.value)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
              >
                <option value="ALL">All Rhythm Classifications</option>
                {availableRhythmFilters.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter ECG cases by lead configuration"
                value={libLeadConfigFilter}
                onChange={(e) =>
                  setLibLeadConfigFilter(e.target.value as EcgLeadConfiguration | 'ALL')
                }
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
              >
                <option value="ALL">All Lead Configurations</option>
                <option value="12-lead">12-Lead Standard ECG</option>
                <option value="limited-lead">Limited-Lead Ambulatory ECG</option>
              </select>

              <select
                aria-label="Filter ECG cases by difficulty"
                value={libDifficultyFilter}
                onChange={(e) =>
                  setLibDifficultyFilter(e.target.value as CardiologyQuestionDifficulty | 'ALL')
                }
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
              >
                <option value="ALL">All Difficulties</option>
                {CARDIOLOGY_DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedLibraryCase && (
            <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
                    {selectedLibraryCase.caseCode}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {selectedLibraryCase.category}
                  </span>
                  <span className="text-slate-400">·</span>
                  <span className="font-mono text-slate-500">
                    {selectedLibraryCase.leadNames.length}-lead ·{' '}
                    {selectedLibraryCase.samplingFrequencyHz} Hz · {selectedLibraryCase.durationSec} s
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLibraryCaseId(null)}
                  className="text-xs font-medium text-slate-500 hover:text-[#9F1239] cursor-pointer"
                >
                  Close Viewer
                </button>
              </div>

              <InteractiveEcgViewer
                waveform={libraryPreviewWaveform}
                loading={loadingLibraryWaveform}
                errorMessage={libraryWaveformError}
                learnerMode={true}
                answerSubmitted={false}
                isDarkTheme={isDark}
                onCaliperMeasured={setLatestCaliper}
              />

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                <strong>Dataset Provenance:</strong> {selectedLibraryCase.datasetName} (v
                {selectedLibraryCase.datasetVersion}, DOI: {selectedLibraryCase.provenance.doi}) ·{' '}
                {selectedLibraryCase.provenance.licence} ·{' '}
                {selectedLibraryCase.provenance.deIdentificationStatus}.
              </p>
            </div>
          )}

          {filteredLibraryCases.length === 0 && publishedCases.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-4">
              <Database className="h-7 w-7 text-slate-400 mx-auto" />
              <div className="space-y-2">
                <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                  Public Clinical ECG Library Is Empty ({libraryPublishedCount} Published Clinical Recordings)
                </h2>
                <p className="max-w-xl mx-auto text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {libraryUnpublishedPilotCount > 0
                    ? `${libraryUnpublishedPilotCount} authentic de-identified clinical ECG recordings from PTB-XL v1.0.3 (CC-BY 4.0) with ${bankSummary.draftCatalogCount} linked specialist drafts remain in unpublished review before learner release.`
                    : '0 published clinical ECG recordings are currently released. No fabricated diagnostic recordings are displayed.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('learning')}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
                >
                  Open ECG Learning Centre (Simulated Fixtures)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('measurement')}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Open ECG Measurement Practice
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredLibraryCases.map((c) => (
                <article
                  key={c.caseId}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
                      {c.caseCode}
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {c.difficulty} · {c.samplingFrequencyHz} Hz
                    </span>
                  </div>
                  <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                    {c.category}
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span className="truncate">
                      {c.datasetId.toUpperCase()} v{c.datasetVersion} · {c.provenance.licence}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedLibraryCaseId(c.caseId)}
                      className="shrink-0 font-semibold text-[#9F1239] dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      Inspect Waveform
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* =================================================================== */}
      {/* TAB 4: ECG MEASUREMENT PRACTICE (PHASE 3C CHALLENGE MODE)           */}
      {/* =================================================================== */}
      {activeTab === 'measurement' && (
        <EcgMeasurementChallengeView
          isDarkTheme={isDark}
          publishedMeasurementQuestions={publishedMeasurementQuestions}
          unpublishedTemplateCount={bankSummary.incompleteTemplateCount}
        />
      )}

      {/* =================================================================== */}
      {/* TAB 5: PHASE 3D ECG EXAMINATION CENTRE (14 MODES + VIVA + DAILY)    */}
      {/* =================================================================== */}
      {activeTab === 'examination' && (
        <EcgExaminationCentre
          isDarkTheme={isDark}
          publishedLearnerDocs={publishedLearnerDocs}
          annotationsByCaseId={publishedAnnotationsByCaseId}
          draftCatalogCounts={bankSummary}
          externalLaunchRequest={externalExamLaunch}
          onClearExternalLaunch={() => setExternalExamLaunch(null)}
        />
      )}

      {/* =================================================================== */}
      {/* TAB 6: ECG PERFORMANCE ANALYTICS (ALL 15 METRICS + ADAPTIVE PLAN)   */}
      {/* =================================================================== */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          {/* Metrics 1–8: Domain & Category Accuracy + Average Time + Unique Recordings */}
          <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
            {(
              [
                ['Overall ECG Accuracy', ecgAnalytics.overall],
                ['Rhythm Identification', ecgAnalytics.rhythm],
                ['Ischaemia & MI', ecgAnalytics.ischaemia],
                ['Conduction & Blocks', ecgAnalytics.conduction],
                ['Structural & Hypertrophy', ecgAnalytics.structural],
                ['Measurement Accuracy', ecgAnalytics.measurement],
                ['Management Decisions', ecgAnalytics.management],
              ] as const
            ).map(([label, slice]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4"
              >
                <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                  {slice.accuracyPct !== null ? `${slice.accuracyPct}%` : '—'}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {slice.correct} / {slice.attempted} (n = {slice.attempted})
                </div>
                {slice.insufficientData && (
                  <div className="mt-1 text-[11px] text-amber-700 dark:text-amber-400">
                    Insufficient data (n &lt; {ecgAnalytics.minMeaningfulSampleSize})
                  </div>
                )}
              </div>
            ))}

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Avg. Interpretation Time
              </div>
              <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                {ecgAnalytics.overall.attempted > 0 ? `${ecgAnalytics.averageTimeSec} s` : '—'}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {ecgAnalytics.uniqueRecordingsAttempted} unique recording
                {ecgAnalytics.uniqueRecordingsAttempted === 1 ? '' : 's'} attempted
              </div>
            </div>
          </section>

          {/* Metrics 14 & 15: Study Consistency + Incorrect ECG Retry Queue */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 lg:col-span-2 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
                  <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                    Study Consistency &amp; Activity Window
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  Last active: {ecgAnalytics.studyConsistency.lastAttemptDateKey || 'None'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Active Days</div>
                  <div className="mt-0.5 text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {ecgAnalytics.studyConsistency.activeStudyDays}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Current Streak</div>
                  <div className="mt-0.5 text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                    {ecgAnalytics.studyConsistency.currentStreakDays} d
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Longest Streak</div>
                  <div className="mt-0.5 text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {ecgAnalytics.studyConsistency.longestStreakDays} d
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Last 7 Days</div>
                  <div className="mt-0.5 text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {ecgAnalytics.studyConsistency.attemptsLast7Days}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Last 30 Days</div>
                  <div className="mt-0.5 text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {ecgAnalytics.studyConsistency.attemptsLast30Days}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 flex flex-col justify-between">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Incorrect ECG Queue ({ecgAnalytics.previouslyIncorrectRecordingIds.length}{' '}
                  recordings)
                </div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#9F1239] dark:text-rose-400">
                  {ecgAnalytics.previouslyIncorrectQuestionIds.length}
                </div>
              </div>
              <button
                type="button"
                disabled={ecgAnalytics.previouslyIncorrectQuestionIds.length === 0}
                onClick={() => {
                  setRetryOnlyIds(ecgAnalytics.previouslyIncorrectQuestionIds);
                  setPracticeQuestionIdx(0);
                  setActiveTab('practice');
                }}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-3 py-2 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retry Incorrect ECGs</span>
              </button>
            </div>
          </section>

          {/* Adaptive ECG Revision Recommender (Phase 3D Section 13) */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#9F1239] dark:text-rose-400">
                  <Target className="h-4 w-4" />
                  <span>Deterministic Adaptive ECG Revision · Spaced Repetition</span>
                </div>
                <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                  Targeted ECG Revision Queue
                </h2>
                <p className="mt-1 max-w-2xl text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {adaptiveRevisionPlan.summaryMessage}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLaunchAdaptiveExam}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <span>Open Adaptive Revision in Exam Centre</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 dark:border-slate-800 pt-3 font-mono text-xs text-slate-600 dark:text-slate-300">
              <span>Weak categories: {adaptiveRevisionPlan.weakCategories.length}</span>
              <span>·</span>
              <span>Measurement gaps: {adaptiveRevisionPlan.weakMeasurementsCount}</span>
              <span>·</span>
              <span>Overdue reviews: {adaptiveRevisionPlan.overdueCount}</span>
              <span>·</span>
              <span>Low confidence: {adaptiveRevisionPlan.lowConfidenceCount}</span>
              <span>·</span>
              <span>Slow items: {adaptiveRevisionPlan.slowInterpretationCount}</span>
              <span>·</span>
              <span>
                Underrepresented categories: {adaptiveRevisionPlan.underrepresentedCategories.length}
              </span>
            </div>

            {adaptiveRevisionPlan.recommendedItems.length > 0 && (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {adaptiveRevisionPlan.recommendedItems.slice(0, 6).map((item) => (
                  <div
                    key={item.questionId}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-mono font-semibold text-[#0B1F3A] dark:text-white">
                        {item.ecgCaseCode}
                      </span>{' '}
                      <span className="text-slate-400">·</span>{' '}
                      <span className="text-slate-700 dark:text-slate-300">{item.ecgCategory}</span>{' '}
                      <span className="text-slate-400">·</span>{' '}
                      <span className="text-slate-500">{item.difficulty}</span>
                    </div>
                    <div className="font-mono text-[11px] text-[#9F1239] dark:text-rose-400">
                      {item.reasonLabels.join(' · ') || 'Scheduled coverage'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {ecgAnalytics.overall.attempted === 0 ? (
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
              <Activity className="h-6 w-6 text-slate-400 mx-auto" />
              <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                No Recorded Clinical ECG Attempts Yet
              </h2>
              <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                ECG analytics compute all 15 performance metrics strictly from real learner attempts
                recorded with <span className="font-mono">modality: &apos;ecg&apos;</span>. Simulated
                test fixtures and unpublished Admin Previews are excluded so readiness statistics
                remain accurate. No official EECC pass mark or pass probability is invented.
              </p>
            </section>
          ) : (
            <div className="space-y-5">
              {/* Metrics 9 & 10: Breakdown by Difficulty & Guideline Framework */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
                  <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                    Accuracy by Difficulty Level
                  </h2>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {CARDIOLOGY_DIFFICULTIES.map((diff) => {
                      const slice = ecgAnalytics.byDifficulty[diff];
                      return (
                        <div key={diff} className="py-2.5 flex items-center justify-between gap-2">
                          <span className="font-medium text-[#0B1F3A] dark:text-slate-100">
                            {diff}
                          </span>
                          <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                            {slice.accuracyPct !== null ? `${slice.accuracyPct}%` : '—'} (n ={' '}
                            {slice.attempted})
                            {slice.insufficientData ? ' · Insufficient data' : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
                  <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                    Accuracy by Guideline Framework (ESC vs ACC/AHA)
                  </h2>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {(
                      [
                        'ESC',
                        'ACC/AHA',
                        'Comparative (ESC vs ACC/AHA)',
                        'International / General',
                      ] as CardiologyGuidelineFramework[]
                    ).map((fw) => {
                      const slice = ecgAnalytics.byGuidelineFramework[fw];
                      return (
                        <div key={fw} className="py-2.5 flex items-center justify-between gap-2">
                          <span className="font-medium text-[#0B1F3A] dark:text-slate-100">
                            {fw}
                          </span>
                          <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                            {slice.accuracyPct !== null ? `${slice.accuracyPct}%` : '—'} (n ={' '}
                            {slice.attempted})
                            {slice.insufficientData ? ' · Insufficient data' : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>

              {/* Metrics 11 & 13: Frequently Missed Diagnoses + Improvement Over Time */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
                  <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                    Frequently Missed ECG Diagnoses
                  </h2>
                  {ecgAnalytics.frequentlyMissedDiagnoses.length === 0 ? (
                    <p className="text-xs text-emerald-700 dark:text-emerald-400">
                      No missed ECG diagnostic categories recorded yet.
                    </p>
                  ) : (
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {ecgAnalytics.frequentlyMissedDiagnoses.map((m) => (
                        <li
                          key={m.label}
                          className="py-2 flex items-center justify-between gap-2"
                        >
                          <span className="font-medium text-[#0B1F3A] dark:text-slate-100">
                            {m.label}
                          </span>
                          <span className="font-mono text-[#9F1239] dark:text-rose-400">
                            {m.missedCount} missed (n = {m.attemptedCount})
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
                  <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                    Improvement Over Time
                  </h2>
                  <div className="space-y-2.5 text-xs">
                    {ecgAnalytics.improvementOverTime.map((pt) => (
                      <div key={pt.windowLabel} className="space-y-1">
                        <div className="flex items-center justify-between font-mono">
                          <span>
                            {pt.windowLabel} (n = {pt.attempted})
                          </span>
                          <span className="font-semibold text-[#0B1F3A] dark:text-white">
                            {pt.accuracyPct}%
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-[#9F1239] dark:bg-rose-500"
                            style={{ width: `${pt.accuracyPct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Safety Footer Notice */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <span>
          Simulated 12-lead ECG fixtures are provided for calibration and measurement practice.
          Clinical ECG recordings remain unpublished until specialist verification is complete.
        </span>
      </div>
    </div>
  );
};
