import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Compass,
  Eye,
  Film,
  Gauge,
  HeartPulse,
  Layers,
  Lock,
  Scan,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { createEmptyStructuredCmrInterpretation } from '../data/cmrCurriculum';
import { CARDIOLOGY_STORAGE_KEYS } from '../lib/cardiologyIsolation';
import type {
  CardiologyCmrLearnerCaseDoc,
  StructuredCmrInterpretation,
} from '../types/cmr';
import { CmrPhysicsSequencesLab } from './cmr/CmrPhysicsSequencesLab';
import { CmrStandardPlanesExplorer } from './cmr/CmrStandardPlanesExplorer';
import { InteractiveCmrViewer } from './cmr/InteractiveCmrViewer';
import { CmrStructuredInterpretationForm } from './cmr/CmrStructuredInterpretationForm';
import { CmrVentricularQuantLab } from './cmr/CmrVentricularQuantLab';
import { CmrTissueMappingLab } from './cmr/CmrTissueMappingLab';
import { CmrLgeViabilityCentre } from './cmr/CmrLgeViabilityCentre';
import { CmrStressPerfusionSafetyCentre } from './cmr/CmrStressPerfusionSafetyCentre';
import { CmrQuestionBankView } from './cmr/CmrQuestionBankView';
import { CmrReadinessDashboard } from './cmr/CmrReadinessDashboard';

type CmrSectionId =
  | 'physics'
  | 'planes'
  | 'cases'
  | 'quantification'
  | 'mapping'
  | 'lge_viability'
  | 'stress_safety'
  | 'reporting'
  | 'questions'
  | 'readiness';

const CMR_SECTIONS: Array<{
  id: CmrSectionId;
  label: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'physics', label: '1. Physics & Sequences', shortLabel: 'Physics', icon: Layers },
  { id: 'planes', label: '2. Standard Planes (13)', shortLabel: 'Planes', icon: Compass },
  { id: 'cases', label: '3. Clinical CMR Cases', shortLabel: 'Cases', icon: Film },
  { id: 'quantification', label: '4. Volumes, Stack & Flow', shortLabel: 'Volumetry', icon: Calculator },
  { id: 'mapping', label: '5. T1/T2/ECV, T2* & CMPs', shortLabel: 'Mapping', icon: HeartPulse },
  { id: 'lge_viability', label: '6. LGE 17-Seg & Viability', shortLabel: 'LGE/Viability', icon: Target },
  { id: 'stress_safety', label: '7. Stress, Structural & Safety', shortLabel: 'Stress/Safety', icon: ShieldCheck },
  { id: 'reporting', label: '8. Structured Reporting (30)', shortLabel: 'Reporting', icon: ClipboardCheck },
  { id: 'questions', label: '9. CMR Questions (30/75)', shortLabel: 'Questions', icon: BookOpen },
  { id: 'readiness', label: '10. Readiness Dashboard', shortLabel: 'Readiness', icon: Gauge },
];

export const CardiologyCmrMasterclassView: React.FC = () => {
  const { user, isAdmin } = useCardiology();
  const [activeSection, setActiveSection] = useState<CmrSectionId>('physics');

  // Case Library State
  const [adminPreviewCases, setAdminPreviewCases] = useState(false);
  const [casesLoading, setCasesLoading] = useState(false);
  const [casesError, setCasesError] = useState<string | null>(null);
  const [casesPayload, setCasesPayload] = useState<{
    cases: CardiologyCmrLearnerCaseDoc[];
    publishedCount: number;
    totalCatalogCount: number;
    isAdminPreview: boolean;
  } | null>(null);
  const [selectedCaseId, setSelectedCaseId] = useState<string>('');
  const [authToken, setAuthToken] = useState<string | null>(null);

  // Local Structured Reporting Draft (cm_* storage namespace)
  const [draftReport, setDraftReport] = useState<StructuredCmrInterpretation>(() => {
    try {
      const saved = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.cmrDraftInterpretation);
      if (saved) return JSON.parse(saved) as StructuredCmrInterpretation;
    } catch {
      // ignore storage errors
    }
    return createEmptyStructuredCmrInterpretation();
  });
  const [reportSaveMsg, setReportSaveMsg] = useState<string | null>(null);

  const loadCases = useCallback(async () => {
    setCasesLoading(true);
    setCasesError(null);
    try {
      const token = user ? await user.getIdToken() : null;
      setAuthToken(token);
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const query = adminPreviewCases && isAdmin ? '?includeUnpublished=true' : '';
      const res = await fetch(`/api/cardiology/cmr-cases${query}`, { headers });
      const data = (await res.json()) as {
        cases: CardiologyCmrLearnerCaseDoc[];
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
      setCasesError(err instanceof Error ? err.message : 'Unable to load CMR case library.');
    } finally {
      setCasesLoading(false);
    }
  }, [user, isAdmin, adminPreviewCases]);

  useEffect(() => {
    if (activeSection === 'cases') {
      loadCases();
    }
  }, [activeSection, loadCases]);

  const selectedCase =
    casesPayload?.cases.find((c) => c.id === selectedCaseId) || casesPayload?.cases[0] || null;

  const handleSaveStructuredReport = () => {
    try {
      window.localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.cmrDraftInterpretation,
        JSON.stringify(draftReport)
      );
      setReportSaveMsg(
        `Saved 30-field structured CMR report locally (${CARDIOLOGY_STORAGE_KEYS.cmrDraftInterpretation}).`
      );
    } catch {
      setReportSaveMsg('Unable to persist structured report to browser storage.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 sm:p-6">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#0B1F3A] dark:text-white tracking-tight flex items-center gap-2.5">
            <Scan className="w-6 h-6 text-[#9F1239] dark:text-rose-400 shrink-0" aria-hidden="true" />
            <span>Cardiac MRI (CMR)</span>
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
            Standard CMR imaging planes, LGE tissue characterisation, LV/RV volumetry, ECV and T2*
            quantification, and device/contrast safety aligned with SCMR and EACVI guidance.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Interactive reference planes, tissue-characterisation guides, quantification calculators,
            and structured reporting are available now; clinical CMR case recordings remain in review.
          </p>
        </div>

        {/* Section Navigation Bar */}
        <nav
          aria-label="Cardiac MRI Masterclass sections"
          className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5"
        >
          {CMR_SECTIONS.map((sec) => {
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
      {activeSection === 'physics' && <CmrPhysicsSequencesLab />}
      {activeSection === 'planes' && <CmrStandardPlanesExplorer />}

      {activeSection === 'cases' && (
        <section className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Protected Clinical CMR Case Library
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                Published for learners: {casesPayload?.publishedCount ?? 0} · Private authentic pilot archive on server: {casesPayload?.totalCatalogCount ?? 15} cases (19 assets, CC BY / CC0).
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
              Loading protected CMR case library...
            </div>
          ) : casesError ? (
            <div className="rounded-xl border border-rose-300 bg-rose-50 p-5 text-sm text-rose-900">
              {casesError}
            </div>
          ) : !casesPayload || casesPayload.cases.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center max-w-2xl mx-auto space-y-3">
              <Lock className="w-8 h-8 text-slate-400 mx-auto" />
              <h4 className="text-base font-semibold text-slate-900">
                0 Published Clinical CMR Cases Available for Learners
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                All {casesPayload?.totalCatalogCount ?? 15} authentic open-licensed clinical CMR cases (16 H.264 cine loops and 3 static CMR images, including 4 confirmed same-patient multi-view/multi-sequence studies) are securely stored in private server storage awaiting consultant CMR specialist review and approval.
              </p>
              <p className="text-xs text-slate-500">
                Use the interactive Physics, Standard Planes, Ventricular/Flow Quantification, T1/T2/ECV/T2* Mapping, AHA 17-Segment LGE, Safety, and 30-Field Structured Reporting laboratories immediately, or sign in as an authorised Cardiology administrator to inspect cases in Admin Preview.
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
                      {c.sequencesIncluded.join(', ')} · {c.mediaAssets.length} view(s)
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
                        {selectedCase.planesIncluded.join(' · ')}
                      </span>
                    </div>
                    <div className="rounded-md bg-slate-50 border border-slate-200 px-3 py-2 text-[11px] text-slate-700">
                      {selectedCase.scenarioDisclosure}
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {selectedCase.clinicalContext}
                    </p>

                    <InteractiveCmrViewer
                      caseDoc={selectedCase}
                      annotations={selectedCase.nonSpoilerAnnotations}
                      authToken={authToken}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {activeSection === 'quantification' && <CmrVentricularQuantLab />}
      {activeSection === 'mapping' && <CmrTissueMappingLab />}
      {activeSection === 'lge_viability' && <CmrLgeViabilityCentre />}
      {activeSection === 'stress_safety' && <CmrStressPerfusionSafetyCentre />}
      {activeSection === 'reporting' && (
        <CmrStructuredInterpretationForm
          value={draftReport}
          onChange={setDraftReport}
          onSaveDraft={handleSaveStructuredReport}
          saveFeedback={reportSaveMsg}
        />
      )}
      {activeSection === 'questions' && <CmrQuestionBankView />}
      {activeSection === 'readiness' && <CmrReadinessDashboard />}
    </div>
  );
};
