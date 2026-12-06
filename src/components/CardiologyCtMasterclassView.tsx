import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Compass,
  Crosshair,
  Eye,
  Film,
  Gauge,
  Layers,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import type { CardiologyCtLearnerCaseDoc } from '../types/ct';
import { CtPhysicsAcquisitionLab } from './ct/CtPhysicsAcquisitionLab';
import { CtCoronaryAnatomyExplorer } from './ct/CtCoronaryAnatomyExplorer';
import { InteractiveCtViewer } from './ct/InteractiveCtViewer';
import { CtCalciumCadRadsLab } from './ct/CtCalciumCadRadsLab';
import { CtFfrTaviSafetyLab } from './ct/CtFfrTaviSafetyLab';
import { CtStructuredInterpretationForm } from './ct/CtStructuredInterpretationForm';
import { CtQuestionBankView } from './ct/CtQuestionBankView';
import { CtReadinessDashboard } from './ct/CtReadinessDashboard';

type CtSectionId =
  | 'physics'
  | 'anatomy'
  | 'cases'
  | 'calcium_cadrads'
  | 'ffr_tavi_safety'
  | 'reporting'
  | 'questions'
  | 'readiness';

const CT_SECTIONS: Array<{
  id: CtSectionId;
  label: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'physics', label: '1. CT Physics & Gating', icon: Layers },
  { id: 'anatomy', label: '2. 18-Segment Anatomy', icon: Compass },
  { id: 'cases', label: '3. Clinical CT Cases', icon: Film },
  { id: 'calcium_cadrads', label: '4. CAC, CAD-RADS 2.0 & Plaque', icon: Calculator },
  { id: 'ffr_tavi_safety', label: '5. CT-FFR, TAVI & Dose Safety', icon: ShieldCheck },
  { id: 'reporting', label: '6. Structured Reporting (35)', icon: ClipboardCheck },
  { id: 'questions', label: '7. CT Questions (30/75)', icon: BookOpen },
  { id: 'readiness', label: '8. Readiness Dashboard', icon: Gauge },
];

export const CardiologyCtMasterclassView: React.FC = () => {
  const { user, isAdmin } = useCardiology();
  const [activeSection, setActiveSection] = useState<CtSectionId>('physics');

  // Protected Clinical Case Library State
  const [adminPreviewCases, setAdminPreviewCases] = useState(false);
  const [casesLoading, setCasesLoading] = useState(false);
  const [casesError, setCasesError] = useState<string | null>(null);
  const [casesPayload, setCasesPayload] = useState<{
    cases: CardiologyCtLearnerCaseDoc[];
    publishedCount: number;
    totalCatalogCount: number;
    isAdminPreview: boolean;
  } | null>(null);
  const [selectedCaseId, setSelectedCaseId] = useState<string>('');
  const [authToken, setAuthToken] = useState<string | null>(null);

  const loadCases = useCallback(async () => {
    setCasesLoading(true);
    setCasesError(null);
    try {
      const token = user ? await user.getIdToken() : null;
      setAuthToken(token);
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const query = adminPreviewCases && isAdmin ? '?includeUnpublished=true' : '';
      const res = await fetch(`/api/cardiology/ct-cases${query}`, { headers });
      const data = (await res.json()) as {
        cases: CardiologyCtLearnerCaseDoc[];
        publishedCount: number;
        totalCatalogCount: number;
        isAdminPreview: boolean;
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setCasesPayload(data);
      if (data.cases.length > 0) {
        setSelectedCaseId((prev) =>
          prev && data.cases.some((c) => c.id === prev) ? prev : data.cases[0].id
        );
      } else {
        setSelectedCaseId('');
      }
    } catch (err) {
      setCasesError(err instanceof Error ? err.message : 'Unable to load Cardiac CT case library.');
    } finally {
      setCasesLoading(false);
    }
  }, [user, isAdmin, adminPreviewCases]);

  useEffect(() => {
    if (activeSection === 'cases') {
      void loadCases();
    }
  }, [activeSection, loadCases]);

  const selectedCase =
    casesPayload?.cases.find((c) => c.id === selectedCaseId) || casesPayload?.cases[0] || null;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 sm:p-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#0B1F3A] dark:text-white tracking-tight flex items-center gap-2.5">
            <Crosshair className="w-6 h-6 text-[#9F1239] dark:text-rose-400 shrink-0" aria-hidden="true" />
            <span>Cardiac CT &amp; Coronary CTA</span>
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
            SCCT 18-segment coronary anatomy, Agatston calcium scoring, CAD-RADS 2.0 classification,
            high-risk plaque assessment, CT-FFR, and TAVI planning.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Anatomy maps, CAD-RADS 2.0 classification tools, calcium/TAVI labs, and structured
            reporting are available now; clinical CT case recordings remain in review.
          </p>
        </div>

        {/* Section Navigation Bar */}
        <nav
          aria-label="Cardiac CT Masterclass sections"
          className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5"
        >
          {CT_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                  active
                    ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white border-[#0B1F3A] dark:border-[#9F1239]'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Active Section Content */}
      {activeSection === 'physics' && <CtPhysicsAcquisitionLab />}
      {activeSection === 'anatomy' && <CtCoronaryAnatomyExplorer />}

      {activeSection === 'cases' && (
        <section className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Protected Clinical Cardiac CT Case Library
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                Published for learners: {casesPayload?.publishedCount ?? 0} · Private authentic
                pilot archive on server: {casesPayload?.totalCatalogCount ?? 15} cases (17 assets,
                CC BY / CC BY-SA, 5.88 MB).
              </p>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setAdminPreviewCases((v) => !v)}
                className={`min-h-10 px-3.5 py-2 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                  adminPreviewCases
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Eye className="w-4 h-4" />
                {adminPreviewCases
                  ? 'Admin Preview Active (15 Pilot Cases)'
                  : 'Enable Admin Case Preview'}
              </button>
            )}
          </div>

          {casesLoading ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
              Loading protected Cardiac CT case library...
            </div>
          ) : casesError ? (
            <div className="rounded-xl border border-rose-300 bg-rose-50 p-5 text-sm text-rose-900">
              {casesError}
            </div>
          ) : !casesPayload || casesPayload.cases.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center max-w-2xl mx-auto space-y-3">
              <Lock className="w-8 h-8 text-slate-400 mx-auto" />
              <h4 className="text-base font-semibold text-slate-900">
                0 Published Clinical Cardiac CT Cases Available for Learners
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                All {casesPayload?.totalCatalogCount ?? 15} authentic open-licensed clinical Cardiac
                CT cases (1 H.264 4D ECG-gated CT cine loop and 16 static clinical CT images,
                including 2 confirmed same-patient multi-view studies) are securely stored in private
                server storage awaiting consultant Cardiac CT specialist review and approval.
              </p>
              <p className="text-xs text-slate-500">
                Use the interactive CT Physics, 18-Segment Anatomy Explorer, Agatston/CAD-RADS
                2.0/Plaque Lab, CT-FFR/TAVI/Dose Safety Lab, and 35-Field Structured Reporting tools
                immediately, or sign in as an authorised Cardiology administrator to inspect cases
                in Admin Preview.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
                {casesPayload.cases.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCaseId(c.id)}
                    className={`w-full text-left px-3.5 py-3 min-h-12 ${
                      c.id === selectedCase?.id
                        ? 'bg-sky-50 border-l-4 border-l-sky-700'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex justify-between text-[11px] font-mono text-slate-500">
                      <span className="font-semibold text-slate-900">{c.caseCode}</span>
                      <span>{c.difficulty}</span>
                    </div>
                    <div className="text-xs font-medium text-slate-800 mt-0.5">
                      {c.learnerSafeTitle}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {c.reconstructionViewsIncluded.join(', ')} · {c.mediaAssets.length} view(s)
                    </div>
                  </button>
                ))}
              </aside>

              {selectedCase && (
                <div className="lg:col-span-8 space-y-4">
                  <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-mono font-semibold text-sky-800">
                          {selectedCase.caseCode} · {selectedCase.difficulty}
                        </div>
                        <h4 className="text-base font-semibold text-slate-900">
                          {selectedCase.learnerSafeTitle}
                        </h4>
                      </div>
                      <span className="text-xs font-medium text-slate-600">
                        {selectedCase.acquisitionModesIncluded.join(' · ')}
                      </span>
                    </div>
                    <div className="rounded-md bg-slate-50 border border-slate-200 px-3 py-2 text-[11px] text-slate-700">
                      {selectedCase.scenarioDisclosure}
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {selectedCase.clinicalContext}
                    </p>

                    <InteractiveCtViewer
                      caseDoc={selectedCase}
                      adminAuthToken={authToken}
                      isAdminPreview={casesPayload.isAdminPreview}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {activeSection === 'calcium_cadrads' && <CtCalciumCadRadsLab />}
      {activeSection === 'ffr_tavi_safety' && <CtFfrTaviSafetyLab />}
      {activeSection === 'reporting' && (
        <CtStructuredInterpretationForm caseCode={selectedCase?.caseCode || 'CT-PRACTICE-DRAFT'} />
      )}
      {activeSection === 'questions' && <CtQuestionBankView />}
      {activeSection === 'readiness' && <CtReadinessDashboard />}
    </div>
  );
};
