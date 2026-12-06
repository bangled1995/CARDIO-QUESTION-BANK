import React, { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  ClipboardCheck,
  Database,
  FileText,
  GraduationCap,
  Layers,
  LogOut,
  Menu,
  MessageSquareText,
  Microscope,
  Scale,
  Settings,
  Sparkles,
  TrendingDown,
  X,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { EVIDENCE_LAST_REVIEWED } from '../data/guidelines';
import { type ActiveModule } from '../types/nephrology';

const SIDEBAR_ITEMS: {
  id: ActiveModule;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Activity },
  { id: 'curriculum', label: 'ESENeph Curriculum Tracker', icon: GraduationCap },
  { id: 'qbank', label: 'Question Bank', icon: BookOpen },
  { id: 'exam', label: 'Mock Exam Simulator', icon: ClipboardCheck },
  { id: 'guidelines', label: 'Guideline Library', icon: FileText },
  { id: 'guideline-comparison', label: 'Guideline Comparison', icon: Scale },
  { id: 'trials', label: 'Clinical Trials', icon: Database },
  { id: 'revision', label: 'Revision Centre', icon: Layers },
  { id: 'weakness', label: 'Weakness Tracker', icon: TrendingDown },
  { id: 'cases', label: 'AI Case Discussion', icon: MessageSquareText },
  { id: 'tutor', label: 'AI Personal Tutor', icon: Sparkles },
  { id: 'admin', label: 'Evidence & Admin', icon: Settings },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    user,
    authReady,
    isAdmin,
    authError,
    signInWithGoogle,
    signOutUser,
    activeModule,
    setActiveModule,
    optionalModules,
  } = useStudy();

  const enabledOptionalModules = (optionalModules ?? []).filter((m) => m.enabled);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: ActiveModule) => {
    setActiveModule(id);
    setMobileOpen(false);
  };

  // Scroll to top when switching modules so new module always opens cleanly
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeModule]);

  // Close mobile drawer on Escape and prevent background scroll only while drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-white text-[#0B1F3A] flex flex-col">
      {/* Top Bar Contract: 3 clean zones */}
      <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8 shrink-0">
        {/* Zone 1: Mobile drawer button + single-line Brand Wordmark */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100 transition-colors shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#0B1F3A] font-display whitespace-nowrap shrink-0 cursor-pointer"
          >
            NEPHROLOGY MASTERCLASS
          </button>
        </div>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary quick links"
          className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleNav('qbank')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1F3A] ${
              activeModule === 'qbank' ? 'text-teal-700 underline underline-offset-8 decoration-2' : ''
            }`}
          >
            Question Bank
          </button>
          <button
            type="button"
            onClick={() => handleNav('exam')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1F3A] ${
              activeModule === 'exam' ? 'text-teal-700 underline underline-offset-8 decoration-2' : ''
            }`}
          >
            Exam Simulator
          </button>
          <button
            type="button"
            onClick={() => handleNav('guidelines')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1F3A] ${
              activeModule === 'guidelines' ? 'text-teal-700 underline underline-offset-8 decoration-2' : ''
            }`}
          >
            Guidelines
          </button>
          <button
            type="button"
            onClick={() => handleNav('trials')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1F3A] ${
              activeModule === 'trials' ? 'text-teal-700 underline underline-offset-8 decoration-2' : ''
            }`}
          >
            Clinical Trials
          </button>
          <button
            type="button"
            onClick={() => handleNav('cases')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1F3A] ${
              activeModule === 'cases' ? 'text-teal-700 underline underline-offset-8 decoration-2' : ''
            }`}
          >
            AI Cases
          </button>
        </nav>

        {/* Zone 3: Primary Account Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {!authReady ? (
            <span className="text-xs text-slate-400 whitespace-nowrap">Loading...</span>
          ) : user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden sm:inline text-xs text-slate-600 max-w-[170px] truncate">
                {user.displayName || user.email}
                {isAdmin ? ' · Admin' : ''}
              </span>
              <button
                type="button"
                onClick={signOutUser}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="px-3 sm:px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">Sign In</span>
              <span className="hidden sm:inline">Sign In to Sync Progress</span>
            </button>
          )}
        </div>
      </header>

      {authError && (
        <div className="bg-red-50 border-b border-red-200 px-4 sm:px-6 py-2 text-xs text-red-800 flex items-center justify-between">
          <span>Sign-in error: {authError}</span>
        </div>
      )}

      <div className="flex-1 flex items-start">
        {/* Desktop Persistent Sticky Sidebar */}
        <aside
          aria-label="Curriculum navigation"
          className="hidden lg:flex lg:flex-col lg:w-64 shrink-0 border-r border-slate-200 bg-slate-50/50 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto z-20"
        >
          <div className="px-5 pt-6 pb-3">
            <p className="text-xs font-medium text-slate-500">ESENeph Curriculum Workspace</p>
          </div>
          <nav className="flex-1 px-3 space-y-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                    isActive
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal-300' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
            {enabledOptionalModules.length > 0 && (
              <div className="pt-4 mt-4 border-t border-slate-200 space-y-1">
                <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Optional Modules
                </p>
                {enabledOptionalModules.map((mod) => {
                  const isActive = activeModule === mod.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => handleNav(mod.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                        isActive
                          ? 'bg-[#0B1F3A] text-white'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A]'
                      }`}
                    >
                      <Microscope
                        className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal-300' : 'text-slate-500'}`}
                      />
                      <span className="truncate">{mod.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </nav>

          <div className="p-4 m-3 bg-white border border-slate-200 rounded-lg space-y-1.5 shrink-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1F3A]">
              <Award className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>Evidence Standard</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              KDIGO primary reference · ERA/UKKA &amp; KDOQI/ASN aligned
            </p>
            <p className="text-[11px] font-mono text-slate-400">
              Reviewed: {EVIDENCE_LAST_REVIEWED}
            </p>
          </div>
        </aside>

        {/* Mobile & Tablet Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div
              className="fixed inset-0 bg-slate-900/40"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div className="relative w-72 max-w-[85vw] bg-white h-full border-r border-slate-200 flex flex-col">
              <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between shrink-0">
                <span className="font-display font-bold text-sm text-[#0B1F3A] whitespace-nowrap">
                  NEPHROLOGY MASTERCLASS
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 text-slate-500 hover:text-[#0B1F3A]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeModule === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                        isActive
                          ? 'bg-[#0B1F3A] text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal-300' : 'text-slate-500'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                {enabledOptionalModules.length > 0 && (
                  <div className="pt-4 mt-4 border-t border-slate-200 space-y-1">
                    <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Optional Modules
                    </p>
                    {enabledOptionalModules.map((mod) => {
                      const isActive = activeModule === mod.id;
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => handleNav(mod.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                            isActive
                              ? 'bg-[#0B1F3A] text-white'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <Microscope
                            className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal-300' : 'text-slate-500'}`}
                          />
                          <span>{mod.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </nav>
              <div className="p-4 border-t border-slate-200 text-xs text-slate-500 shrink-0">
                Reviewed: {EVIDENCE_LAST_REVIEWED}
              </div>
            </div>
          </div>
        )}

        {/* Main Viewport */}
        <main className="flex-1 min-w-0 bg-white">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
            {children}
          </div>
        </main>
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-slate-50/40 px-4 sm:px-6 py-4 text-xs text-slate-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 shrink-0">
        <span>
          Nephrology Masterclass · Original Educational Content for ESENeph Specialty Preparation
        </span>
        <span>
          Evidence Last Reviewed: {EVIDENCE_LAST_REVIEWED} · Educational use; verify local dosing prior to clinical prescribing
        </span>
      </footer>
    </div>
  );
}
