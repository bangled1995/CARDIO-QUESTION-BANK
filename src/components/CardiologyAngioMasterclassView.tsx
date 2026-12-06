import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  ClipboardCheck,
  Compass,
  Eye,
  FileCheck2,
  FolderOpen,
  GitBranch,
  HeartPulse,
  Lock,
  Microscope,
  ShieldCheck,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { ClinicalMediaGallery } from './ClinicalMediaGallery';
import {
  ANGIO_LESION_MORPHOLOGY_MODULES,
  createEmptyStructuredAngioInterpretation,
} from '../data/angioCurriculum';
import { CARDIOLOGY_STORAGE_KEYS } from '../lib/cardiologyIsolation';
import type {
  CardiologyAngioLearnerCaseDoc,
  StructuredAngioInterpretation,
} from '../types/angiography';
import { fetchPublishedLearnerAngioCasesFromFirestore } from '../utils/angioFirestore';
import { AngioProjectionsGuide } from './angio/AngioProjectionsGuide';
import { AngioQuestionBankView } from './angio/AngioQuestionBankView';
import { AngioReadinessDashboard } from './angio/AngioReadinessDashboard';
import { AngioStructuredInterpretationForm } from './angio/AngioStructuredInterpretationForm';
import { CoronaryAnatomyExplorer } from './angio/CoronaryAnatomyExplorer';
import { CoronaryPhysiologyLab } from './angio/CoronaryPhysiologyLab';
import { InteractiveAngioViewer } from './angio/InteractiveAngioViewer';
import { IvusOctLearningCentre } from './angio/IvusOctLearningCentre';
import { PciRevascularisationCentre } from './angio/PciRevascularisationCentre';

type AngioSectionId =
  | 'anatomy-explorer'
  | 'standard-projections'
  | 'case-library'
  | 'lesion-interpretation'
  | 'physiology-lab'
  | 'ivus-oct'
  | 'pci-revasc'
  | 'question-bank'
  | 'readiness-analytics';

const ANGIO_SECTIONS: {
  id: AngioSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'anatomy-explorer', label: 'Coronary Anatomy', icon: GitBranch },
  { id: 'standard-projections', label: 'Standard Projections', icon: Compass },
  { id: 'case-library', label: 'Angio Case Library', icon: FolderOpen },
  { id: 'lesion-interpretation', label: 'Lesion Interpretation', icon: FileCheck2 },
  { id: 'physiology-lab', label: 'Coronary Physiology Lab', icon: Activity },
  { id: 'ivus-oct', label: 'IVUS & OCT Centre', icon: Microscope },
  { id: 'pci-revasc', label: 'PCI & Revascularisation', icon: HeartPulse },
  { id: 'question-bank', label: 'Angio Question Bank', icon: ClipboardCheck },
  { id: 'readiness-analytics', label: 'Readiness & Analytics', icon: BarChart3 },
];

export const CardiologyAngioMasterclassView: React.FC = () => {
  const { user, isAdmin, setActiveModule, launchQBankWithFilter } = useCardiology();
  const [activeSection, setActiveSection] = useState<AngioSectionId>('anatomy-explorer');

  // Case Library state (0 published for learners until specialist review; verified Admin Preview available)
  const [cases, setCases] = useState<CardiologyAngioLearnerCaseDoc[]>([]);
  const [libraryMeta, setLibraryMeta] = useState({ publishedCount: 0, totalCatalogCount: 0 });
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [adminPreview, setAdminPreview] = useState(false);
  const [authToken, setAuthToken] = useState('');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [mediaKindFilter, setMediaKindFilter] = useState<'ALL' | 'VIDEO' | 'IMAGE' | 'MULTI'>('ALL');

  // 25-field structured interpretation draft in cm_* storage
  const [interpretationDraft, setInterpretationDraft] = useState<StructuredAngioInterpretation>(() => {
    try {
      const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.angioDraftInterpretation);
      if (raw) {
        return { ...createEmptyStructuredAngioInterpretation(), ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return createEmptyStructuredAngioInterpretation();
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.angioDraftInterpretation,
        JSON.stringify(interpretationDraft)
      );
    } catch {
      // ignore quota errors
    }
  }, [interpretationDraft]);

  useEffect(() => {
    let active = true;
    const loadCases = async () => {
      setLibraryLoading(true);
      try {
        const headers: Record<string, string> = {};
        if (adminPreview && isAdmin && user) {
          const token = await user.getIdToken();
          if (active) setAuthToken(token);
          headers.Authorization = `Bearer ${token}`;
        }
        const url =
          adminPreview && isAdmin
            ? '/api/cardiology/angio-cases?includeUnpublished=true'
            : '/api/cardiology/angio-cases';
        const [apiRes, firestorePublished] = await Promise.all([
          fetch(url, { headers }),
          adminPreview ? Promise.resolve([]) : fetchPublishedLearnerAngioCasesFromFirestore(),
        ]);
        const apiData = apiRes.ok
          ? ((await apiRes.json()) as {
              cases: CardiologyAngioLearnerCaseDoc[];
              publishedCount: number;
              totalCatalogCount: number;
            })
          : { cases: [], publishedCount: 0, totalCatalogCount: 0 };

        const mergedById = new Map<string, CardiologyAngioLearnerCaseDoc>();
        for (const c of apiData.cases || []) mergedById.set(c.id, c);
        for (const c of firestorePublished) {
          if (!mergedById.has(c.id)) mergedById.set(c.id, c);
        }
        const merged = Array.from(mergedById.values());

        if (active) {
          setCases(merged);
          setLibraryMeta({
            publishedCount: Math.max(apiData.publishedCount, firestorePublished.length),
            totalCatalogCount: apiData.totalCatalogCount,
          });
          setSelectedCaseId((prev) =>
            prev && merged.some((c) => c.id === prev) ? prev : merged[0]?.id || null
          );
        }
      } catch {
        if (active) setCases([]);
      } finally {
        if (active) setLibraryLoading(false);
      }
    };
    void loadCases();
    return () => {
      active = false;
    };
  }, [adminPreview, isAdmin, user]);

  const categories = useMemo(
    () => Array.from(new Set(cases.map((c) => c.category))),
    [cases]
  );

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      if (categoryFilter !== 'ALL' && c.category !== categoryFilter) return false;
      if (mediaKindFilter === 'VIDEO' && !c.mediaAssets.some((a) => a.mediaKind === 'video'))
        return false;
      if (mediaKindFilter === 'IMAGE' && !c.mediaAssets.some((a) => a.mediaKind === 'image'))
        return false;
      if (mediaKindFilter === 'MULTI' && !c.isMultiView) return false;
      return true;
    });
  }, [cases, categoryFilter, mediaKindFilter]);

  const activeCase = useMemo(
    () => filteredCases.find((c) => c.id === selectedCaseId) || filteredCases[0] || null,
    [filteredCases, selectedCaseId]
  );

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-white dark:bg-[#0D1B30] text-[#0B1F3A] dark:text-white rounded-xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl font-bold font-display tracking-tight">
              Coronary Angiography &amp; PCI
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Coronary anatomy explorer, standard fluoroscopic projections, coronary physiology
              (FFR/iFR/CFR/IMR), IVUS/OCT interpretation, and revascularisation strategy.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {libraryMeta.publishedCount > 0
                ? `${libraryMeta.publishedCount} clinical angiogram cases available alongside interactive schematic simulators.`
                : 'Play clinical angiograms in the Case Library. Practise coronary anatomy, projections, physiology and IVUS/OCT in the sections below.'}
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={() => setActiveModule('admin')}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] hover:bg-[#132E54] dark:hover:bg-[#BE123C] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Open Angiography Admin Studio
            </button>
          )}
        </div>

        {/* Section Navigation Rail */}
        <nav aria-label="Coronary Angiography sections" className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5">
          {ANGIO_SECTIONS.filter((sec) => isAdmin || sec.id !== 'readiness-analytics').map((sec) => {
            const Icon = sec.icon;
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  if (sec.id === 'question-bank' && !isAdmin) {
                    launchQBankWithFilter({ bank: 'angio', practiceTab: 'custom' });
                  } else {
                    setActiveSection(sec.id);
                  }
                }}
                className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                  active
                    ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                {sec.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Section Content */}
      {activeSection === 'anatomy-explorer' && <><CoronaryAnatomyExplorer /><ClinicalMediaGallery group="Coronary angiograms" clips={['/clinical-examples/angio-01.mp4', '/clinical-examples/angio-02.mp4', '/clinical-examples/angio-nazir-4.mp4', '/clinical-examples/angio-nazir-5.mp4', '/clinical-examples/angio-09.mp4', '/clinical-examples/angio-10.mp4']} /></>}

      {activeSection === 'standard-projections' && <><AngioProjectionsGuide /><ClinicalMediaGallery group="Coronary angiograms" clips={['/clinical-examples/angio-01.mp4', '/clinical-examples/angio-02.mp4', '/clinical-examples/angio-05a.mp4', '/clinical-examples/angio-05b.mp4']} /></>}

      {activeSection === 'case-library' && <ClinicalMediaGallery group="Coronary angiograms" />}
      {activeSection === 'lesion-interpretation' && <ClinicalMediaGallery group="Coronary angiograms" clips={['/clinical-examples/angio-04.mp4', '/clinical-examples/angio-06.mp4', '/clinical-examples/angio-08.mp4', '/clinical-examples/angio-nazir-2.mp4', '/clinical-examples/angio-nazir-3.mp4', '/clinical-examples/angio-7-36-s4.mp4']} />}

      {activeSection === 'case-library' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Clinical Coronary Angiography Case Library
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Published cases available to learners: <strong>{libraryMeta.publishedCount}</strong> ·
                Protected pilot cases awaiting specialist validation:{' '}
                <strong>{libraryMeta.totalCatalogCount}</strong>.
              </p>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setAdminPreview((v) => !v)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                  adminPreview
                    ? 'bg-rose-700 text-white border-rose-700'
                    : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
                }`}
              >
                <Eye className="w-4 h-4" />
                {adminPreview ? 'Exit Admin Case Preview' : 'Admin Preview (10 Pilot Cases)'}
              </button>
            )}
          </div>

          {!libraryLoading && cases.length === 0 ? (
            <div
              data-testid="angio-empty-public-library"
              className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center space-y-4"
            >
              <Lock className="w-8 h-8 text-slate-400 mx-auto" />
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Public Clinical Library Empty · 0 Published Clinical Recordings
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  0 Published Coronary Angiography Clinical Recordings Available
                </h3>
                <p className="text-xs text-slate-600 max-w-xl mx-auto leading-relaxed">
                  Ten authentic open-licensed clinical coronary angiogram cases (9 H.264 MP4 cine
                  loops and 3 static clinical frames) remain in unpublished{' '}
                  <strong>Draft</strong> status on the server awaiting consultant interventional
                  cardiologist verification of de-identification, projection accuracy, and clinical
                  interpretation. Meanwhile, explore the interactive schematic simulators and
                  interventional learning modules below.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveSection('anatomy-explorer')}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  Open Coronary Anatomy Explorer (Schematic)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('standard-projections')}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5" />
                  Open Standard Projections Simulator (Schematic)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('lesion-interpretation')}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold flex items-center gap-1.5"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  Study Lesion Interpretation Modules
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {adminPreview && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-950 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>
                    <strong>Admin Case Preview Active:</strong> Viewing strictly learner-sanitized
                    projections (opaque titles, diagnostic spoilers suppressed pre-submission).
                  </span>
                </div>
              )}

              {/* Filters */}
              <div className="flex flex-wrap gap-2">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800"
                >
                  <option value="ALL">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {(
                  [
                    { id: 'ALL', label: 'All Media' },
                    { id: 'VIDEO', label: 'Cine Loops (MP4)' },
                    { id: 'IMAGE', label: 'Static Frames' },
                    { id: 'MULTI', label: 'Multi-View / Pre-Post PCI' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setMediaKindFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                      mediaKindFilter === f.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-3 space-y-2 max-h-[680px] overflow-y-auto">
                  {filteredCases.map((c) => {
                    const active = activeCase?.id === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setSelectedCaseId(c.id)}
                        className={`w-full text-left p-3 rounded-lg border transition ${
                          active
                            ? 'border-rose-600 bg-rose-50/70'
                            : 'border-slate-100 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold text-slate-900">
                            {c.caseCode}
                          </span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                            {c.mediaAssets.length} asset{c.mediaAssets.length > 1 ? 's' : ''}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-slate-800 mt-1">
                          {c.learnerSafeTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {c.difficulty} · {c.hasPrePostComparison ? 'Pre/Post PCI Pair' : c.isMultiView ? 'Multi-View' : 'Single Acquisition'}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {activeCase && (
                  <div className="lg:col-span-8 space-y-4">
                    <InteractiveAngioViewer
                      caseId={activeCase.id}
                      assets={activeCase.mediaAssets}
                      annotations={activeCase.nonSpoilerAnnotations}
                      showDiagnosticAnnotations={false}
                      authToken={authToken}
                      title={`${activeCase.caseCode} — ${activeCase.learnerSafeTitle}`}
                    />
                    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                      <div className="font-bold text-slate-900">Clinical Context</div>
                      <p className="text-slate-700 leading-relaxed">{activeCase.clinicalVignette}</p>
                      <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                        {activeCase.preSubmissionLicenceNote}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {activeSection === 'lesion-interpretation' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              Lesion Morphology, Flow &amp; Complexity Recognition Modules (13 Core Domains)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {ANGIO_LESION_MORPHOLOGY_MODULES.map((mod) => (
                <div
                  key={mod.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1.5"
                >
                  <div className="text-xs font-bold text-slate-900">{mod.title}</div>
                  <div className="text-[11px] font-mono text-rose-700">{mod.classificationSystem}</div>
                  <ul className="list-disc list-inside text-[11px] text-slate-700 space-y-0.5">
                    {mod.angiographicFeatures.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <div className="text-[11px] text-slate-800 pt-1 border-t border-slate-200">
                    <strong>Management:</strong> {mod.managementImpact}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <AngioStructuredInterpretationForm
            value={interpretationDraft}
            onChange={setInterpretationDraft}
          />
        </div>
      )}

      {activeSection === 'physiology-lab' && <CoronaryPhysiologyLab />}

      {activeSection === 'ivus-oct' && <IvusOctLearningCentre />}

      {activeSection === 'pci-revasc' && <><PciRevascularisationCentre /><ClinicalMediaGallery group="Coronary angiograms" clips={['/clinical-examples/angio-06.mp4', '/clinical-examples/angio-12-9-s2.mp4', '/clinical-examples/angio-12-9-s3.mp4', '/clinical-examples/angio-6-24-s1.mp4', '/clinical-examples/angio-6-24-s2.mp4']} /></>}

      {activeSection === 'question-bank' && <AngioQuestionBankView />}

      {activeSection === 'readiness-analytics' && <AngioReadinessDashboard />}
    </div>
  );
};
