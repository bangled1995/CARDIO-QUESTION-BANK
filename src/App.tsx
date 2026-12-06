/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CardiologyProvider, useCardiology } from './context/CardiologyContext';
import { CardiologyLayout } from './components/CardiologyLayout';
import { CardiologyDashboardView } from './components/CardiologyDashboardView';
import { BetaAccessGateScreen } from './components/BetaAccessGateScreen';
import type { CardiologyPracticeBankKey } from './types/cardiology';

// Route-level React.lazy code splitting for fast initial load across desktop, tablet, and mobile
const CardiologyCurriculumView = lazy(() =>
  import('./components/CardiologyCurriculumView').then((m) => ({
    default: m.CardiologyCurriculumView,
  }))
);
const CardiologyAdminView = lazy(() =>
  import('./components/CardiologyAdminView').then((m) => ({
    default: m.CardiologyAdminView,
  }))
);
const CardiologyQuestionBankView = lazy(() =>
  import('./components/CardiologyQuestionBankView').then((m) => ({
    default: m.CardiologyQuestionBankView,
  }))
);
const CardiologyVisualCasesHub = lazy(() =>
  import('./components/CardiologyVisualCasesHub').then((m) => ({
    default: m.CardiologyVisualCasesHub,
  }))
);
const CardiologyEvidenceHub = lazy(() =>
  import('./components/CardiologyEvidenceHub').then((m) => ({
    default: m.CardiologyEvidenceHub,
  }))
);
const CardiologyProgressHub = lazy(() =>
  import('./components/CardiologyProgressHub').then((m) => ({
    default: m.CardiologyProgressHub,
  }))
);
const CardiologyEcgMasterclassView = lazy(() =>
  import('./components/CardiologyEcgMasterclassView').then((m) => ({
    default: m.CardiologyEcgMasterclassView,
  }))
);
const CardiologyEchoMasterclassView = lazy(() =>
  import('./components/CardiologyEchoMasterclassView').then((m) => ({
    default: m.CardiologyEchoMasterclassView,
  }))
);
const CardiologyAngioMasterclassView = lazy(() =>
  import('./components/CardiologyAngioMasterclassView').then((m) => ({
    default: m.CardiologyAngioMasterclassView,
  }))
);
const CardiologyCmrMasterclassView = lazy(() =>
  import('./components/CardiologyCmrMasterclassView').then((m) => ({
    default: m.CardiologyCmrMasterclassView,
  }))
);
const CardiologyCtMasterclassView = lazy(() =>
  import('./components/CardiologyCtMasterclassView').then((m) => ({
    default: m.CardiologyCtMasterclassView,
  }))
);
const CardiologyHaemodynamicsMasterclassView = lazy(() =>
  import('./components/CardiologyHaemodynamicsMasterclassView').then((m) => ({
    default: m.CardiologyHaemodynamicsMasterclassView,
  }))
);
const CardiologyIntegratedCasesView = lazy(() =>
  import('./components/CardiologyIntegratedCasesView').then((m) => ({
    default: m.CardiologyIntegratedCasesView,
  }))
);
const BetaPracticeWorkspace = lazy(() =>
  import('./components/BetaPracticeWorkspace').then((m) => ({
    default: m.BetaPracticeWorkspace,
  }))
);
const CardiologyModuleWorkspaceView = lazy(() =>
  import('./components/CardiologyModuleWorkspaceView').then((m) => ({
    default: m.CardiologyModuleWorkspaceView,
  }))
);

const ModuleLoadingFallback: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    className="min-h-[320px] flex items-center justify-center text-sm text-slate-500 dark:text-slate-400"
  >
    Loading workspace...
  </div>
);

interface ModalityFrameProps {
  modalityLabel: string;
  practiceBankKey: CardiologyPracticeBankKey;
  children: React.ReactNode;
}

const VisualCaseModalityFrame: React.FC<ModalityFrameProps> = ({
  modalityLabel,
  practiceBankKey,
  children,
}) => {
  const { setActiveModule, launchQBankWithFilter } = useCardiology();
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setActiveModule('imaging')}
          className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Visual Cases</span>
        </button>

        <button
          type="button"
          onClick={() =>
            launchQBankWithFilter({
              bank: practiceBankKey,
              practiceTab: 'custom',
            })
          }
          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
        >
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Practice {modalityLabel} Bank</span>
        </button>
      </div>
      {children}
    </div>
  );
};

const CardiologyWorkspaceRouter: React.FC = () => {
  const { activeModule, isAdmin, betaAccess } = useCardiology();
  const hasAdminAccess = Boolean(isAdmin && betaAccess?.permissions.isAdmin);

  const renderActive = () => {
    switch (activeModule) {
      case 'dashboard':
        return <CardiologyDashboardView />;
      case 'qbank':
        return <BetaPracticeWorkspace />;
      case 'exam':
        return <BetaPracticeWorkspace initialPracticeTab="timed" />;
      case 'imaging':
        return <CardiologyVisualCasesHub />;
      case 'ecg':
        return (
          <VisualCaseModalityFrame modalityLabel="ECG" practiceBankKey="ecg">
            <CardiologyEcgMasterclassView />
          </VisualCaseModalityFrame>
        );
      case 'echo':
        return (
          <VisualCaseModalityFrame modalityLabel="Echo" practiceBankKey="echo">
            <CardiologyEchoMasterclassView />
          </VisualCaseModalityFrame>
        );
      case 'angiography':
        return (
          <VisualCaseModalityFrame modalityLabel="Angiography" practiceBankKey="angio">
            <CardiologyAngioMasterclassView />
          </VisualCaseModalityFrame>
        );
      case 'cmr':
        return (
          <VisualCaseModalityFrame modalityLabel="Cardiac MRI" practiceBankKey="cmr">
            <CardiologyCmrMasterclassView />
          </VisualCaseModalityFrame>
        );
      case 'ct':
        return (
          <VisualCaseModalityFrame modalityLabel="Cardiac CT" practiceBankKey="ct">
            <CardiologyCtMasterclassView />
          </VisualCaseModalityFrame>
        );
      case 'haemodynamics':
        return (
          <VisualCaseModalityFrame modalityLabel="Haemodynamics" practiceBankKey="haemodynamics">
            <CardiologyHaemodynamicsMasterclassView />
          </VisualCaseModalityFrame>
        );
      case 'cases':
        return (
          <VisualCaseModalityFrame modalityLabel="Integrated Cases" practiceBankKey="integratedCases">
            <CardiologyIntegratedCasesView />
          </VisualCaseModalityFrame>
        );
      case 'evidence-masterclass':
      case 'guidelines':
      case 'evidence-updates':
        return <CardiologyEvidenceHub initialTab="guidelines" />;
      case 'trials':
        return <CardiologyEvidenceHub initialTab="trials" />;
      case 'calculators':
        return <CardiologyEvidenceHub initialTab="calculators" />;
      case 'revision':
        return <CardiologyProgressHub initialTab="revision" />;
      case 'bookmarks':
        return <CardiologyProgressHub initialTab="bookmarks" />;
      case 'flashcards':
        return <CardiologyProgressHub initialTab="flashcards" />;
      case 'weakness':
        return <CardiologyProgressHub initialTab="weak-topics" />;
      case 'curriculum':
        return <CardiologyCurriculumView />;
      case 'admin':
        return <CardiologyAdminView />;
      default:
        return hasAdminAccess && activeModule === 'tutor' ? (
          <CardiologyQuestionBankView initialStatusFilter="all" />
        ) : (
          <CardiologyModuleWorkspaceView moduleId={activeModule} />
        );
    }
  };

  return <Suspense fallback={<ModuleLoadingFallback />}>{renderActive()}</Suspense>;
};

const CardiologyAccessShell: React.FC = () => {
  const { user, betaAccess, isAdmin } = useCardiology();

  // Only block explicitly suspended authenticated accounts; guests enter Guest Mode immediately
  const isSuspendedAuthenticatedAccount = Boolean(
    user &&
      !isAdmin &&
      !betaAccess?.permissions.isAdmin &&
      betaAccess?.account.accessStatus === 'suspended'
  );

  if (isSuspendedAuthenticatedAccount) {
    return <BetaAccessGateScreen />;
  }

  return (
    <CardiologyLayout>
      <CardiologyWorkspaceRouter />
    </CardiologyLayout>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <CardiologyProvider>
        <CardiologyAccessShell />
      </CardiologyProvider>
    </ErrorBoundary>
  );
}
