import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Eye,
  FileCheck2,
  FolderOpen,
  Gauge,
  HeartPulse,
  Radio,
  Ruler,
  ShieldAlert,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { CARDIOLOGY_GUIDELINE_BY_ID } from '../data/cardiologyGuidelinesRegistry';
import {
  createEmptyStructuredEchoInterpretation,
  ECHO_CURRICULUM_DOMAINS,
  ECHO_GUIDELINE_LINKAGE,
  ECHO_STANDARD_VIEW_GUIDES,
  ECHO_TARGET_QUESTION_COUNT,
} from '../data/echoCurriculum';
import { ECHO_SOFTWARE_TEST_FIXTURES } from '../data/echoTestFixtures';
import { CARDIOLOGY_STORAGE_KEYS } from '../lib/cardiologyIsolation';
import type { CardiologyQuestionDifficulty } from '../types/cardiology';
import {
  ECHO_MODALITY_LABELS,
  ECHO_STANDARD_VIEWS,
  type CardiologyEchoLearnerCaseDoc,
  type EchoImagingModality,
  type EchoStandardView,
  type StructuredEchoInterpretation,
} from '../types/echo';
import type { EchoCaliperHandoffPayload } from '../types/echoMeasurements';
import { fetchPublishedLearnerEchoCasesFromFirestore } from '../utils/echoCasesFirestore';
import type { EchoExamModeId } from '../types/echoExamination';
import { EchoCalculationLaboratory } from './echo/EchoCalculationLaboratory';
import { EchoExaminationCentre } from './echo/EchoExaminationCentre';
import { EchoHaemodynamicAssessment } from './echo/EchoHaemodynamicAssessment';
import { EchoMeasurementChallenge } from './echo/EchoMeasurementChallenge';
import { EchoPerformanceAnalyticsView } from './echo/EchoPerformanceAnalyticsView';
import { EchoQuestionLibrary } from './echo/EchoQuestionLibrary';
import { EchoStructuredInterpretationForm } from './echo/EchoStructuredInterpretationForm';
import { InteractiveEchoViewer } from './echo/InteractiveEchoViewer';
import { CLINICAL_MEDIA_GROUPS, ClinicalMediaGallery, ClinicalMediaLicense } from './ClinicalMediaGallery';
import { EchoAcquisitionLesson } from './EchoAcquisitionLesson';

const interpretationCases = CLINICAL_MEDIA_GROUPS.find(({ title }) => title === 'Echo loops')!.examples;

type EchoSectionId =
  | 'learning-centre'
  | 'standard-views'
  | 'case-library'
  | 'question-bank'
  | 'interpretation-practice'
  | 'measurement-lab'
  | 'calculation-lab'
  | 'measurement-challenge'
  | 'haemodynamic-builder'
  | 'doppler-interpretation'
  | 'echo-exam'
  | 'analytics';

const ECHO_SECTIONS: {
  id: EchoSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'learning-centre', label: 'Echo Learning Centre', icon: BookOpen },
  { id: 'standard-views', label: 'Standard Echo Views', icon: Eye },
  { id: 'case-library', label: 'Echo Case Library', icon: FolderOpen },
  { id: 'question-bank', label: 'Echo Question Bank', icon: ClipboardCheck },
  { id: 'interpretation-practice', label: 'Echo Interpretation Practice', icon: FileCheck2 },
  { id: 'measurement-lab', label: 'Echo Viewer & Calipers', icon: Ruler },
  { id: 'calculation-lab', label: 'Calculation Laboratory', icon: Calculator },
  { id: 'measurement-challenge', label: 'Measurement Challenge', icon: Target },
  { id: 'haemodynamic-builder', label: 'Haemodynamic Builder', icon: HeartPulse },
  { id: 'doppler-interpretation', label: 'Doppler Interpretation', icon: Activity },
  { id: 'echo-exam', label: 'Echo Examination', icon: ClipboardCheck },
  { id: 'analytics', label: 'Echo Performance Analytics', icon: BarChart3 },
];

export function CardiologyEchoMasterclassView() {
  const { user, isAdmin, setActiveModule, launchQBankWithFilter } = useCardiology();

  const [activeSection, setActiveSection] = useState<EchoSectionId>('measurement-lab');
  const [pendingExamModeId, setPendingExamModeId] = useState<EchoExamModeId | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<CardiologyQuestionDifficulty>('Advanced');
  const [selectedWindowFilter, setSelectedWindowFilter] = useState<
    'All' | 'Parasternal' | 'Apical' | 'Subcostal' | 'Suprasternal'
  >('All');

  // Case library state (strictly published unless verified Admin preview; merged with Firestore authority)
  const [publishedCases, setPublishedCases] = useState<CardiologyEchoLearnerCaseDoc[]>([]);
  const [totalPilotCasesCount, setTotalPilotCasesCount] = useState<number>(0);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [adminPreviewEnabled, setAdminPreviewEnabled] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CardiologyEchoLearnerCaseDoc | null>(null);

  // All 9 Section 19 Echo Case Library filters
  const [modalityFilter, setModalityFilter] = useState<EchoImagingModality | 'ALL'>('ALL');
  const [viewFilter, setViewFilter] = useState<EchoStandardView | 'ALL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<CardiologyQuestionDifficulty | 'ALL'>('ALL');
  const [viewCountFilter, setViewCountFilter] = useState<'ALL' | 'SINGLE' | 'MULTI'>('ALL');
  const [mediaKindFilter, setMediaKindFilter] = useState<'ALL' | 'CINE' | 'STATIC'>('ALL');
  const [calibrationFilter, setCalibrationFilter] = useState<'ALL' | 'VERIFIED' | 'UNAVAILABLE'>('ALL');
  const [referenceFilter, setReferenceFilter] = useState<'ALL' | 'WITH_REF' | 'NO_REF'>('ALL');
  const [datasetFilter, setDatasetFilter] = useState<string>('ALL');
  const [idToken, setIdToken] = useState<string>('');

  // Measurement Lab software test fixture selection + Caliper-to-Calculator handoff state
  const [selectedFixtureId, setSelectedFixtureId] = useState<string>(
    ECHO_SOFTWARE_TEST_FIXTURES[0].id
  );
  const [fixtureAnswerRevealed, setFixtureAnswerRevealed] = useState(false);
  const [interpretationCaseIndex, setInterpretationCaseIndex] = useState(0);
  const [interpretationReviewed, setInterpretationReviewed] = useState(false);
  const interpretationCase = interpretationCases[interpretationCaseIndex];
  const interpretationStorageKey = `${CARDIOLOGY_STORAGE_KEYS.echoDraftInterpretation}:${interpretationCase.src}`;
  const [caliperHandoffs, setCaliperHandoffs] = useState<EchoCaliperHandoffPayload[]>([]);

  const handleReceiveCaliperHandoff = (handoff: EchoCaliperHandoffPayload) => {
    setCaliperHandoffs((prev) => [handoff, ...prev].slice(0, 12));
    setActiveSection('calculation-lab');
  };

  // Structured 25-field draft persisted strictly in cm_* storage
  const [interpretationDraft, setInterpretationDraft] = useState<StructuredEchoInterpretation>(() => {
    try {
      const raw = localStorage.getItem(interpretationStorageKey) ??
        localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.echoDraftInterpretation);
      if (raw) {
        return { ...createEmptyStructuredEchoInterpretation(), ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage failure
    }
    return createEmptyStructuredEchoInterpretation();
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        interpretationStorageKey,
        JSON.stringify(interpretationDraft)
      );
    } catch {
      // ignore storage quota failure
    }
  }, [interpretationDraft, interpretationStorageKey]);

  const selectInterpretationCase = (index: number) => {
    const empty = createEmptyStructuredEchoInterpretation();
    let draft = empty;
    try {
      const key = `${CARDIOLOGY_STORAGE_KEYS.echoDraftInterpretation}:${interpretationCases[index].src}`;
      const raw = localStorage.getItem(key);
      if (raw) draft = { ...empty, ...JSON.parse(raw) };
    } catch {
      // The form remains usable if browser storage is unavailable.
    }
    setInterpretationDraft(draft);
    setInterpretationReviewed(false);
    setInterpretationCaseIndex(index);
  };

  useEffect(() => {
    let active = true;
    const loadLibrary = async () => {
      setLibraryLoading(true);
      try {
        const headers: Record<string, string> = {};
        if (adminPreviewEnabled && isAdmin && user) {
          const token = await user.getIdToken();
          if (active) setIdToken(token);
          headers.Authorization = `Bearer ${token}`;
        }
        const url =
          adminPreviewEnabled && isAdmin
            ? '/api/cardiology/echo-cases?includeUnpublished=true'
            : '/api/cardiology/echo-cases';
        const [res, firestorePublished] = await Promise.all([
          fetch(url, { headers }),
          user ? fetchPublishedLearnerEchoCasesFromFirestore().catch(() => []) : Promise.resolve([]),
        ]);
        if (res.ok) {
          const data = await res.json();
          const serverList: CardiologyEchoLearnerCaseDoc[] = Array.isArray(data.cases) ? data.cases : [];
          // Firestore authority merge: published docs in cardio_echo_learner_cases augment/override server published state
          const byId = new Map<string, CardiologyEchoLearnerCaseDoc>();
          for (const sc of serverList) byId.set(sc.id, sc);
          for (const fc of firestorePublished) {
            if (fc.published && fc.workflowStatus === 'Published') {
              byId.set(fc.id, fc);
            }
          }
          if (active) {
            setPublishedCases(Array.from(byId.values()));
            setTotalPilotCasesCount(typeof data.totalCatalogCount === 'number' ? data.totalCatalogCount : 0);
          }
        }
      } catch {
        if (active) setPublishedCases([]);
      } finally {
        if (active) setLibraryLoading(false);
      }
    };
    loadLibrary();
    return () => {
      active = false;
    };
  }, [adminPreviewEnabled, isAdmin, user]);

  const availableCategories = useMemo(
    () => Array.from(new Set(publishedCases.map((c) => c.category))).sort(),
    [publishedCases]
  );
  const availableDatasets = useMemo(
    () => Array.from(new Set(publishedCases.map((c) => c.datasetName || 'Unknown'))).sort(),
    [publishedCases]
  );

  const filteredCases = useMemo(() => {
    return publishedCases.filter((c) => {
      if (modalityFilter !== 'ALL' && !c.modalities.includes(modalityFilter)) return false;
      if (viewFilter !== 'ALL' && !c.viewsIncluded.includes(viewFilter)) return false;
      if (categoryFilter !== 'ALL' && c.category !== categoryFilter) return false;
      if (difficultyFilter !== 'ALL' && c.difficulty !== difficultyFilter) return false;
      if (viewCountFilter === 'SINGLE' && c.isMultiView) return false;
      if (viewCountFilter === 'MULTI' && !c.isMultiView) return false;
      if (mediaKindFilter === 'CINE' && !c.hasCineLoop) return false;
      if (mediaKindFilter === 'STATIC' && !c.hasStaticImage) return false;
      if (calibrationFilter === 'VERIFIED' && !c.hasVerifiedCalibration) return false;
      if (calibrationFilter === 'UNAVAILABLE' && c.hasVerifiedCalibration) return false;
      if (referenceFilter === 'WITH_REF' && !c.hasReferenceMeasurementsAvailable) return false;
      if (referenceFilter === 'NO_REF' && c.hasReferenceMeasurementsAvailable) return false;
      if (datasetFilter !== 'ALL' && (c.datasetName || 'Unknown') !== datasetFilter) return false;
      return true;
    });
  }, [
    publishedCases,
    modalityFilter,
    viewFilter,
    categoryFilter,
    difficultyFilter,
    viewCountFilter,
    mediaKindFilter,
    calibrationFilter,
    referenceFilter,
    datasetFilter,
  ]);

  const filteredViewGuides = useMemo(() => {
    if (selectedWindowFilter === 'All') return ECHO_STANDARD_VIEW_GUIDES;
    return ECHO_STANDARD_VIEW_GUIDES.filter((g) => g.acousticWindow === selectedWindowFilter);
  }, [selectedWindowFilter]);

  const activeLabFixture =
    ECHO_SOFTWARE_TEST_FIXTURES.find((f) => f.id === selectedFixtureId) ||
    ECHO_SOFTWARE_TEST_FIXTURES[0];

  const spectralFixture =
    ECHO_SOFTWARE_TEST_FIXTURES.find((f) => f.id === 'fixture-calibrated-spectral-grid') ||
    ECHO_SOFTWARE_TEST_FIXTURES[0];


  return (
    <div className="space-y-6">
      {/* Editorial Header */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-[#0B1F3A] dark:text-white flex items-center gap-2.5">
              <Radio className="w-7 h-7 text-[#9F1239] dark:text-rose-400 shrink-0" aria-hidden="true" />
              <span>Echocardiography</span>
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
              Calibrated echo viewer, standard acoustic windows, Doppler assessment, and haemodynamic
              calculations aligned with EECC, EACVI, and ASE standards.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-0.5">
              {publishedCases.length > 0
                ? `${publishedCases.length} clinical echo cases available alongside the interactive simulator and calculation lab.`
                : 'Play clinical recordings in the Case Library. Use the calibrated simulation exercises for measurements and calculator practice.'}
            </p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setActiveModule('admin')}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold hover:bg-[#132E54] dark:hover:bg-[#BE123C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Open Admin Echo Media Manager</span>
            </button>
          )}
        </div>
      </div>

      {/* Section Navigation */}
      <nav
        aria-label="Echocardiography Masterclass sections"
        className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-3"
      >
        {ECHO_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          const active = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                if (sec.id === 'question-bank' && !isAdmin) {
                  launchQBankWithFilter({ bank: 'echo', practiceTab: 'custom' });
                } else {
                  setActiveSection(sec.id);
                }
              }}
              className={`inline-flex items-center gap-2 px-3.5 min-h-[44px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                  : 'bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </nav>

      {/* SECTION 1: ECHO LEARNING CENTRE */}
      {activeSection === 'learning-centre' && (
        <div className="space-y-6">
          <EchoAcquisitionLesson />
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
                  Postgraduate Echocardiography Curriculum
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Structured across 5 core clinical domains with tiered learning objectives.
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {(['Foundation', 'Advanced', 'Specialist / Board Examination'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedDifficulty(lvl)}
                    className={`px-3 min-h-[36px] rounded-lg text-xs font-medium border cursor-pointer ${
                      selectedDifficulty === lvl
                        ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white border-[#0B1F3A] dark:border-[#9F1239]'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {ECHO_CURRICULUM_DOMAINS.map((domain) => (
                <div
                  key={domain.id}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {domain.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {domain.description} · <span className="font-medium">{domain.examAlignment}</span>
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {domain.topics.map((topic) => (
                      <div
                        key={topic.id}
                        className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between gap-2.5"
                      >
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold text-[#0B1F3A] dark:text-slate-100">
                            {topic.title}
                          </p>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                            {topic.summary}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
                          <p className="text-[11px] font-semibold text-[#9F1239] dark:text-rose-400">
                            {selectedDifficulty} Objective
                          </p>
                          <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                            {topic.learningObjectives[selectedDifficulty]}
                          </p>
                          {topic.unverifiedConsensusNeeded && (
                            <p className="text-[11px] text-amber-700 dark:text-amber-400 pt-1">
                              Pending registry verification: {topic.unverifiedConsensusNeeded.join('; ')}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Guideline Linkage & Missing Consensus Transparency */}
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Guideline Registry Integration &amp; Verification Status
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Links directly to verified official ESC, ACC/AHA, and EAE/ASE entries already in the
                Cardiology Guidelines Registry. Superseded documents are flagged; unverified EACVI/ASE
                quantification consensus statements are explicitly marked pending verification rather
                than fabricating years, DOIs, or cut-offs.
              </p>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {ECHO_GUIDELINE_LINKAGE.map((item) => (
                <div key={item.id} className="py-3 space-y-1.5">
                  <p className="text-xs font-semibold text-[#0B1F3A] dark:text-slate-100">
                    {item.domainLabel}
                  </p>
                  <div className="space-y-1">
                    {item.verifiedRegistryIds.map((gid) => {
                      const g = CARDIOLOGY_GUIDELINE_BY_ID[gid];
                      if (!g) return null;
                      return (
                        <p key={gid} className="text-xs text-slate-700 dark:text-slate-300">
                          <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                            ● Verified:
                          </span>{' '}
                          {g.title} ({g.organization}, {g.publicationYear}) ·{' '}
                          <a
                            href={g.officialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="underline text-[#0B1F3A] dark:text-sky-400 font-mono text-[11px]"
                          >
                            DOI: {g.doi}
                          </a>
                        </p>
                      );
                    })}
                    {item.supersededRegistryIds?.map((sid) => {
                      const s = CARDIOLOGY_GUIDELINE_BY_ID[sid];
                      if (!s) return null;
                      return (
                        <p key={sid} className="text-[11px] text-slate-500 dark:text-slate-400">
                          Superseded (historical only): {s.title} ({s.publicationYear}) — replaced by
                          current verified guideline above.
                        </p>
                      );
                    })}
                    {item.missingConsensusStatus && (
                      <p className="text-[11px] text-amber-800 dark:text-amber-300">
                        ▲ {item.missingConsensusStatus}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: STANDARD ECHO VIEWS */}
      {activeSection === 'standard-views' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
                  Standard Transthoracic Echocardiography Views ({ECHO_STANDARD_VIEW_GUIDES.length}{' '}
                  Planes)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Acoustic windows, probe orientation, anatomical landmarks, primary clinical
                  assessments, and acquisition pitfalls.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Parasternal', 'Apical', 'Subcostal', 'Suprasternal'] as const).map(
                  (win) => (
                    <button
                      key={win}
                      type="button"
                      onClick={() => setSelectedWindowFilter(win)}
                      className={`px-3 min-h-[36px] text-xs font-medium rounded-lg border cursor-pointer ${
                        selectedWindowFilter === win
                          ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white border-[#0B1F3A] dark:border-[#9F1239]'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {win}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredViewGuides.map((guide) => (
                <article
                  key={guide.view}
                  className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#091426] space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {guide.view}
                    </h3>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
                      {guide.acousticWindow}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <strong>Probe &amp; Orientation:</strong> {guide.probePositionAndMarker}
                  </p>
                  <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
                    <p className="font-semibold text-[#0B1F3A] dark:text-slate-100">
                      Primary Structures Visualised
                    </p>
                    <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                      {guide.primaryStructuresVisualised.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
                    <p className="font-semibold text-[#0B1F3A] dark:text-slate-100">
                      Key Clinical Assessments
                    </p>
                    <ul className="list-disc pl-4 space-y-0.5 text-[11px]">
                      {guide.keyClinicalAssessments.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-[11px] text-amber-800 dark:text-amber-300 pt-1 border-t border-slate-200 dark:border-slate-800">
                    <strong>Common Pitfalls:</strong> {guide.commonPitfalls.join(' · ')}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: ECHO CASE LIBRARY */}
      {activeSection === 'case-library' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
                  Clinical Echocardiography Case Library
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Displays only specialist-validated, de-identified, published authentic clinical
                  echocardiography studies. No fabricated clinical recordings are generated.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {isAdmin && (
                  <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer px-3 min-h-[38px] rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#091426]">
                    <input
                      type="checkbox"
                      checked={adminPreviewEnabled}
                      onChange={(e) => {
                        setAdminPreviewEnabled(e.target.checked);
                        setSelectedCase(null);
                      }}
                      className="accent-[#9F1239]"
                    />
                    <span>Admin Preview (Unpublished Pilot Cases)</span>
                  </label>
                )}
              </div>
            </div>

            {/* 9-Axis Section 19 Echo Case Library Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 p-3.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
              <select
                aria-label="Filter by imaging modality"
                value={modalityFilter}
                onChange={(e) => setModalityFilter(e.target.value as EchoImagingModality | 'ALL')}
                className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
              >
                <option value="ALL">1. Modality: All</option>
                {(Object.keys(ECHO_MODALITY_LABELS) as EchoImagingModality[]).map((m) => (
                  <option key={m} value={m}>
                    {ECHO_MODALITY_LABELS[m]}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by echocardiographic view"
                value={viewFilter}
                onChange={(e) => setViewFilter(e.target.value as EchoStandardView | 'ALL')}
                className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
              >
                <option value="ALL">2. Echo View: All</option>
                {ECHO_STANDARD_VIEWS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by clinical category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
              >
                <option value="ALL">3. Clinical Category: All</option>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by difficulty"
                value={difficultyFilter}
                onChange={(e) =>
                  setDifficultyFilter(e.target.value as CardiologyQuestionDifficulty | 'ALL')
                }
                className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
              >
                <option value="ALL">4. Difficulty: All</option>
                <option value="Foundation">Foundation</option>
                <option value="Advanced">Advanced</option>
                <option value="Specialist / Board Examination">Specialist / Board Examination</option>
              </select>

              <select
                aria-label="Filter by single vs multi-view"
                value={viewCountFilter}
                onChange={(e) => setViewCountFilter(e.target.value as 'ALL' | 'SINGLE' | 'MULTI')}
                className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
              >
                <option value="ALL">5. View Count: Single &amp; Multi-View</option>
                <option value="SINGLE">Single-View Cases Only</option>
                <option value="MULTI">Multi-View Cases Only</option>
              </select>

              <select
                aria-label="Filter by cine loop vs static image"
                value={mediaKindFilter}
                onChange={(e) => setMediaKindFilter(e.target.value as 'ALL' | 'CINE' | 'STATIC')}
                className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
              >
                <option value="ALL">6. Media Type: Cine Loop &amp; Static</option>
                <option value="CINE">Cine Loops Only</option>
                <option value="STATIC">Static Images Only</option>
              </select>

              <select
                aria-label="Filter by calibration availability"
                value={calibrationFilter}
                onChange={(e) =>
                  setCalibrationFilter(e.target.value as 'ALL' | 'VERIFIED' | 'UNAVAILABLE')
                }
                className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
              >
                <option value="ALL">7. Calibration: All</option>
                <option value="VERIFIED">Verified Physical Calibration</option>
                <option value="UNAVAILABLE">Calibration Unavailable (Qualitative)</option>
              </select>

              <select
                aria-label="Filter by reference measurements"
                value={referenceFilter}
                onChange={(e) => setReferenceFilter(e.target.value as 'ALL' | 'WITH_REF' | 'NO_REF')}
                className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
              >
                <option value="ALL">8. Reference Values: All</option>
                <option value="WITH_REF">With Reference Measurements</option>
                <option value="NO_REF">Without Reference Measurements</option>
              </select>

              <select
                aria-label="Filter by dataset source"
                value={datasetFilter}
                onChange={(e) => setDatasetFilter(e.target.value)}
                className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
              >
                <option value="ALL">9. Dataset Source: All</option>
                {availableDatasets.map((ds) => (
                  <option key={ds} value={ds}>
                    {ds}
                  </option>
                ))}
              </select>
            </div>

            {libraryLoading ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 py-8 text-center">
                Checking published echocardiography library...
              </p>
            ) : filteredCases.length === 0 ? (
              <div className="p-8 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3">
                <FolderOpen className="w-8 h-8 mx-auto text-slate-400" />
                <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  {publishedCases.length === 0
                    ? 'Public Clinical Echocardiography Library Is Empty (0 Published Clinical Recordings)'
                    : 'No cases match the active filter combination'}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
                  {publishedCases.length === 0
                    ? `${totalPilotCasesCount} authentic open-access clinical echocardiography pilot case(s) are stored in private review and remain unpublished until specialist de-identification and clinical verification are completed.${isAdmin ? ' Toggle "Admin Preview (Unpublished Pilot Cases)" above or open the Admin Echo Media Manager to inspect them.' : ''}`
                    : 'Clear one or more filters above to broaden matching echocardiography studies.'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveSection('measurement-lab')}
                    className="px-4 min-h-[40px] rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer"
                  >
                    Open Echo Viewer &amp; Calipers (Simulated Fixtures)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSection('standard-views')}
                    className="px-4 min-h-[40px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Study Standard Echo Views
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredCases.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCase(c)}
                      className={`p-4 rounded-lg border text-left space-y-1.5 cursor-pointer ${
                        selectedCase?.id === c.id
                          ? 'border-[#9F1239] bg-rose-50/40 dark:bg-rose-950/20'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-mono font-semibold text-[#9F1239] dark:text-rose-400">
                          {c.caseCode}
                        </p>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {c.published ? 'Published' : c.workflowStatus}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                        {c.learnerSafeTitle}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {c.category} · {c.difficulty} · {c.mediaAssets.length} clip(s) ·{' '}
                        {c.hasVerifiedCalibration ? 'Calibrated' : 'Qualitative Only'}
                      </p>
                    </button>
                  ))}
                </div>

                {selectedCase && (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                      <p className="font-semibold text-[#0B1F3A] dark:text-white">
                        {selectedCase.caseCode} — {selectedCase.learnerSafeTitle}
                      </p>
                      <p className="text-slate-600 dark:text-slate-300">{selectedCase.clinicalVignette}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Licence: {selectedCase.licence} · Attribution: {selectedCase.attributionText}
                      </p>
                    </div>
                    <InteractiveEchoViewer
                      assets={selectedCase.mediaAssets}
                      annotations={selectedCase.nonSpoilerAnnotations}
                      learnerMode={true}
                      answerSubmitted={false}
                      authToken={idToken || undefined}
                      caseIdForCacheScope={selectedCase.id}
                      onSendMeasurementToCalculator={handleReceiveCaliperHandoff}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {activeSection === 'case-library' && <ClinicalMediaGallery group="Echo loops" />}
      {activeSection === 'standard-views' && (
        <ClinicalMediaGallery group="Echo loops" clips={[
          '/clinical-examples/echopedia-01.webm', '/clinical-examples/echopedia-02.webm',
          '/clinical-examples/echopedia-03.webm', '/clinical-examples/echopedia-04.webm',
        ]} />
      )}
      {activeSection === 'doppler-interpretation' && (
        <div className="space-y-6">
          <section aria-labelledby="normal-valve-doppler" className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h2 id="normal-valve-doppler" className="font-semibold">Normal valve Doppler</h2>
            <details>
              <summary className="cursor-pointer font-medium">Play normal aortic, mitral and tricuspid colour Doppler</summary>
              <iframe
                className="mt-3 aspect-video w-full max-w-2xl rounded-lg bg-black"
                title="Normal adult echocardiography and colour Doppler"
                src="https://www.youtube-nocookie.com/embed/uHfSV49MmDw"
                loading="lazy"
                allowFullScreen
              />
              <a href="https://www.youtube.com/watch?v=uHfSV49MmDw" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm underline">Open original recording · Ultrasound videos</a>
            </details>
            <details>
              <summary className="cursor-pointer font-medium">Compare normal pulmonary flow and regurgitation</summary>
              <iframe
                className="mt-3 aspect-video w-full max-w-2xl rounded-lg bg-black"
                title="Normal pulmonary valve and pulmonary regurgitation comparison"
                src="https://www.youtube-nocookie.com/embed/yeYSX0Ps9I8?start=1763"
                loading="lazy"
                allowFullScreen
              />
              <a href="https://www.youtube.com/watch?v=yeYSX0Ps9I8&t=1763s" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm underline">Open pulmonary valve chapter · Dr. Sam’s Imaging Library</a>
            </details>
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Mitral and tricuspid valves. Follow forward flow from the atrium to the ventricle during diastole.</li>
              <li>Aortic valve. Follow flow from the left ventricular outflow tract into the aorta during systole. Check for reverse flow during diastole.</li>
              <li>Pulmonary valve. Follow systolic flow from the right ventricular outflow tract into the pulmonary artery. Compare with diastolic reverse flow in pulmonary regurgitation.</li>
              <li>Use the colour map and the cardiac cycle to identify flow direction. Compare the example with the pathological recordings below.</li>
            </ul>
          </section>
          <h2 className="font-semibold">Pathological valve Doppler</h2>
          <ClinicalMediaGallery group="Echo loops" clips={[
            '/clinical-examples/echo-ar.webm', '/clinical-examples/echo-mr.webm',
            '/clinical-examples/echo-13.mp4', '/clinical-examples/echo-pr.mp4',
          ]} />
          <details>
            <summary className="cursor-pointer font-medium">Other Doppler teaching recordings</summary>
            <ClinicalMediaGallery group="Echo loops" clips={[
              '/clinical-examples/echo-03.mp4', '/clinical-examples/echo-10.mp4',
              '/clinical-examples/echo-14.mp4', '/clinical-examples/echo-pseudoaneurysm-3.mp4',
            ]} />
          </details>
        </div>
      )}

      {/* SECTION 3B: PHASE 4D ECHO QUESTION BANK */}
      {activeSection === 'question-bank' && <EchoQuestionLibrary />}

      {/* SECTION 4: ECHO INTERPRETATION PRACTICE */}
      {activeSection === 'interpretation-practice' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Structured Echocardiography Interpretation Practice
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Review the clinical loop, record what you can assess in the structured report,
                then compare your observations with the published case.
              </p>
            </div>
            <label className="text-sm">
              Clinical case
              <select
                className="ml-2 rounded-md border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-[#091426]"
                value={interpretationCaseIndex}
                onChange={(event) => selectInterpretationCase(Number(event.target.value))}
              >
                {interpretationCases.map((example, index) => (
                  <option key={example.src} value={index}>Case {index + 1}</option>
                ))}
              </select>
            </label>
          </div>

          <video
            key={interpretationCase.src}
            aria-label={`Clinical echo case ${interpretationCaseIndex + 1}`}
            className="max-h-[32rem] w-full rounded-xl bg-black"
            src={interpretationCase.src}
            controls
            playsInline
            loop
            muted
            preload="metadata"
          />

          <EchoStructuredInterpretationForm
            value={interpretationDraft}
            onChange={setInterpretationDraft}
          />
          <button
            type="button"
            aria-expanded={interpretationReviewed}
            onClick={() => setInterpretationReviewed((visible) => !visible)}
            className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white dark:bg-[#9F1239]"
          >
            {interpretationReviewed ? 'Hide reference findings' : 'Review reference findings'}
          </button>
          {interpretationReviewed && (
            <section className="space-y-2 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="font-semibold">{interpretationCase.title}</h3>
              <p className="text-sm">{interpretationCase.observation}</p>
              <p className="text-sm">Use “Not assessable” for fields the available view cannot support.</p>
              <a className="text-sm underline" href={interpretationCase.source} target="_blank" rel="noopener noreferrer">
                {interpretationCase.sourceLabel}
              </a>
              {' · '}
              <span className="text-sm"><ClinicalMediaLicense media={interpretationCase} /></span>
            </section>
          )}
        </div>
      )}

      {/* SECTION 5: ECHO MEASUREMENT LABORATORY */}
      {activeSection === 'measurement-lab' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
                  Echo Measurement Laboratory &amp; Calibration Verification Bench
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Select a calibrated exercise, make a measurement, then show the reference
                  values to check your work. You can send calibrated measurements to the calculator.
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={fixtureAnswerRevealed}
                  onChange={(e) => setFixtureAnswerRevealed(e.target.checked)}
                  className="accent-[#9F1239]"
                />
                <span>Show reference measurements and frame markers</span>
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              {ECHO_SOFTWARE_TEST_FIXTURES.map((fixture) => (
                <button
                  key={fixture.id}
                  type="button"
                  onClick={() => {
                    setSelectedFixtureId(fixture.id);
                    setFixtureAnswerRevealed(false);
                  }}
                  className={`px-3 py-2 rounded-lg border text-xs font-medium text-left cursor-pointer ${
                    selectedFixtureId === fixture.id
                      ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white border-[#0B1F3A] dark:border-[#9F1239]'
                      : 'bg-slate-50 dark:bg-[#091426] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {fixture.name.replace(/^Test Fixture \d+ · /, '')}
                </button>
              ))}
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">{activeLabFixture.purpose}</p>
          </div>

          <InteractiveEchoViewer
            assets={activeLabFixture.assets}
            annotations={activeLabFixture.sampleAnnotations}
            referenceMeasurements={activeLabFixture.referenceMeasurements}
            referenceCycleMarkers={activeLabFixture.referenceCycleMarkers}
            learnerMode={true}
            answerSubmitted={fixtureAnswerRevealed}
            caseIdForCacheScope={activeLabFixture.id}
            onSendMeasurementToCalculator={handleReceiveCaliperHandoff}
          />
        </div>
      )}

      {/* SECTION 5B: PHASE 4C ECHO CALCULATION LABORATORY */}
      {activeSection === 'calculation-lab' && (
        <EchoCalculationLaboratory
          incomingHandoffs={caliperHandoffs}
          onDismissHandoff={(id) =>
            setCaliperHandoffs((prev) => prev.filter((h) => h.handoffId !== id))
          }
        />
      )}

      {/* SECTION 5C: PHASE 4C ECHO MEASUREMENT CHALLENGE */}
      {activeSection === 'measurement-challenge' && (
        <EchoMeasurementChallenge
          totalPilotCasesCount={totalPilotCasesCount || 19}
          onOpenFixtureInViewer={(fixtureId) => {
            setSelectedFixtureId(fixtureId);
            setActiveSection('measurement-lab');
          }}
        />
      )}

      {/* SECTION 5D: PHASE 4C HAEMODYNAMIC CASE BUILDER */}
      {activeSection === 'haemodynamic-builder' && <EchoHaemodynamicAssessment />}

      {/* SECTION 6: DOPPLER INTERPRETATION */}
      {activeSection === 'doppler-interpretation' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-start gap-2.5">
              <Gauge className="w-5 h-5 text-[#9F1239] dark:text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
                  Spectral &amp; Colour Doppler Interpretation Workspace
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  0 clinical spectral Doppler recordings are live yet. Below is the
                  deterministic calibrated synthetic time-velocity test grid verifying region-scoped
                  velocity (m/s), temporal interval (ms), and Doppler envelope VTI tracing without
                  ever deriving clinical velocities from uncalibrated image height.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1">
              <p className="font-semibold text-[#0B1F3A] dark:text-white">
                Doppler Measurement Calibration Safeguards (Enforced)
              </p>
              <p>
                • Velocity (m/s) requires verified spectral Doppler vertical calibration and a known
                zero-velocity baseline within the spectral region.
              </p>
              <p>
                • Time intervals (ms) require verified horizontal sweep-speed calibration within the
                spectral region.
              </p>
              <p>
                • Visual brightness/contrast/grayscale adjustments trigger an explicit distortion
                warning on Colour and Spectral Doppler modalities and never alter original media.
              </p>
            </div>
          </div>

          <InteractiveEchoViewer
            assets={spectralFixture.assets}
            annotations={spectralFixture.sampleAnnotations}
            referenceMeasurements={spectralFixture.referenceMeasurements}
            learnerMode={true}
            answerSubmitted={true}
            caseIdForCacheScope={spectralFixture.id}
            onSendMeasurementToCalculator={handleReceiveCaliperHandoff}
          />
        </div>
      )}

      {/* SECTION 7: PHASE 4E ECHO EXAMINATION CENTRE (18 MODES + VIVA + DAILY) */}
      {activeSection === 'echo-exam' && (
        <EchoExaminationCentre
          initialModeId={pendingExamModeId}
          onClearInitialMode={() => setPendingExamModeId(null)}
        />
      )}

      {/* SECTION 8: PHASE 4E ECHO PERFORMANCE ANALYTICS, ADAPTIVE REVISION & STUDY PLANNER */}
      {activeSection === 'analytics' && (
        <EchoPerformanceAnalyticsView
          onLaunchExamMode={(modeId) => {
            setPendingExamModeId(modeId);
            setActiveSection('echo-exam');
          }}
          onOpenCalculationLab={() => setActiveSection('calculation-lab')}
          onOpenCaseLibrary={() => setActiveSection('case-library')}
        />
      )}
    </div>
  );
}
