import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Check,
  Download,
  FileText,
  Home,
  HelpCircle,
  LogIn,
  LogOut,
  Menu,
  Moon,
  RotateCcw,
  Settings,
  Share2,
  ShieldCheck,
  Sun,
  Upload,
  UserCircle2,
  X,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { CARDIOLOGY_APP_NAME, CARDIOLOGY_APP_SUBTITLE } from '../lib/cardiologyIsolation';
import type { CardiologyModuleId } from '../types/cardiology';
import { SHARED_APP_HOSTING_URL } from '../types/sharedBeta';
import { CardiologyLogo } from './CardiologyLogo';
import { OfflineIndicator, PWAInstallButton } from './PWAInstallControls';
import { EducationalBetaBanner } from './BetaAccessGateScreen';
import { CardiologyTutorial, TUTORIAL_STORAGE_KEY } from './CardiologyTutorial';

export type PrimaryDestinationId = 'home' | 'practice' | 'visual-cases' | 'evidence' | 'progress' | 'admin';

export const PRIMARY_LEARNER_DESTINATIONS: ReadonlyArray<{
  id: Exclude<PrimaryDestinationId, 'admin'>;
  moduleId: CardiologyModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'home', moduleId: 'dashboard', label: 'Home', icon: Home },
  { id: 'practice', moduleId: 'qbank', label: 'Practice', icon: BookOpen },
  { id: 'visual-cases', moduleId: 'imaging', label: 'Visual Cases', icon: Activity },
  { id: 'evidence', moduleId: 'evidence-masterclass', label: 'Evidence', icon: FileText },
  { id: 'progress', moduleId: 'revision', label: 'Progress', icon: BarChart3 },
];

export function resolvePrimaryDestination(moduleId: CardiologyModuleId): PrimaryDestinationId {
  switch (moduleId) {
    case 'dashboard':
      return 'home';
    case 'qbank':
    case 'exam':
      return 'practice';
    case 'imaging':
    case 'ecg':
    case 'echo':
    case 'angiography':
    case 'cmr':
    case 'ct':
    case 'haemodynamics':
    case 'cases':
      return 'visual-cases';
    case 'evidence-masterclass':
    case 'guidelines':
    case 'trials':
    case 'calculators':
    case 'evidence-updates':
      return 'evidence';
    case 'revision':
    case 'bookmarks':
    case 'flashcards':
    case 'weakness':
    case 'curriculum':
    case 'tutor':
      return 'progress';
    case 'admin':
      return 'admin';
    default:
      return 'home';
  }
}

export function CardiologyLayout({ children }: { children: React.ReactNode }) {
  const {
    user,
    authReady,
    isAdmin,
    betaAccess,
    publicGuestStatus,
    authError,
    signInWithGoogle,
    signInAsAdministrator,
    signOutUser,
    theme,
    toggleTheme,
    activeModule,
    setActiveModule,
    exportPersonalProgressJson,
    importPersonalProgressJson,
    resetGuestProgress,
  } = useCardiology();

  const canSeeAdminNav = Boolean(isAdmin && betaAccess?.permissions.isAdmin);
  const currentDestination = resolvePrimaryDestination(activeModule);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [backupMessage, setBackupMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [confirmReset, setConfirmReset] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState(() => {
    if (activeModule === 'admin') return false;
    try {
      return window.localStorage.getItem(TUTORIAL_STORAGE_KEY) === null;
    } catch {
      return true;
    }
  });

  const accountMenuRef = useRef<HTMLDivElement | null>(null);
  const accountButtonRef = useRef<HTMLButtonElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const didMountRef = useRef(false);

  // Move focus cleanly to main content on destination changes for keyboard & screen-reader users
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (didMountRef.current) {
      mainRef.current?.focus({ preventScroll: true });
    } else {
      didMountRef.current = true;
    }
  }, [activeModule]);

  // Close Account/Settings popover on Escape or outside click
  useEffect(() => {
    if (!accountMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(e.target as Node) &&
        accountButtonRef.current &&
        !accountButtonRef.current.contains(e.target as Node)
      ) {
        setAccountMenuOpen(false);
        setConfirmReset(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAccountMenuOpen(false);
        setConfirmReset(false);
        accountButtonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [accountMenuOpen]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNav = (moduleId: CardiologyModuleId) => {
    setActiveModule(moduleId);
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  };

  const closeTutorial = () => {
    try {
      window.localStorage.setItem(TUTORIAL_STORAGE_KEY, 'seen');
    } catch {
      // The tour remains dismissible when browser storage is unavailable.
    }
    setTutorialOpen(false);
  };

  const handleCopyShareLink = async () => {
    const shareUrl = publicGuestStatus?.sharedAppUrl || SHARED_APP_HOSTING_URL;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const ta = document.createElement('textarea');
        ta.value = shareUrl;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2400);
    } catch {
      setLinkCopied(false);
    }
  };

  const handleExportProgress = () => {
    try {
      const json = exportPersonalProgressJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cardiology-masterclass-learner-activity-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setBackupMessage({
        type: 'ok',
        text: 'Learner activity exported (attempts, bookmarks, notes, and study plan).',
      });
    } catch {
      setBackupMessage({ type: 'err', text: 'Unable to export learner activity.' });
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importPersonalProgressJson(text);
      if (res.ok) {
        setBackupMessage({
          type: 'ok',
          text: `Imported ${res.importedAttempts} learner record${res.importedAttempts === 1 ? '' : 's'}.`,
        });
      } else {
        setBackupMessage({ type: 'err', text: res.error || 'Invalid progress backup file.' });
      }
    } catch {
      setBackupMessage({ type: 'err', text: 'Could not read selected JSON file.' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07111F] text-[#0B1F3A] dark:text-slate-100 flex flex-col transition-colors duration-150">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0B1F3A] focus:text-white focus:text-xs focus:font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
      >
        Skip to main content
      </a>

      {/* Top Bar: Clean 3-Zone Navigation (Brand | 5 Destinations | Compact Account/Settings) */}
      <header className="sticky top-0 z-30 min-h-14 bg-white/95 dark:bg-[#0B172A]/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
          {/* Zone 1: Brand Wordmark + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 -ml-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <CardiologyLogo className="w-7 h-7 shrink-0" />
              <span className="text-sm sm:text-base font-bold tracking-tight text-[#0B1F3A] dark:text-white font-display whitespace-nowrap">
                {CARDIOLOGY_APP_NAME}
              </span>
            </button>
          </div>

          {/* Zone 2: Exactly 5 Plain Learner Destinations (+ Admin for authorized admins only) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2 overflow-x-auto"
          >
            {PRIMARY_LEARNER_DESTINATIONS.map((dest) => {
              const isCurrent = currentDestination === dest.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={() => handleNav(dest.moduleId)}
                  className={`px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                    isCurrent
                      ? 'text-[#9F1239] dark:text-rose-400 font-semibold underline underline-offset-8 decoration-2'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {dest.label}
                </button>
              );
            })}

            {canSeeAdminNav && (
              <button
                type="button"
                aria-current={currentDestination === 'admin' ? 'page' : undefined}
                onClick={() => handleNav('admin')}
                className={`px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                  currentDestination === 'admin'
                    ? 'text-[#9F1239] dark:text-rose-400 font-semibold underline underline-offset-8 decoration-2'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                }`}
              >
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Admin</span>
              </button>
            )}
          </nav>

          {/* Zone 3: Compact Account & Settings Menu */}
          <div className="relative flex items-center shrink-0">
            <button
              ref={accountButtonRef}
              type="button"
              onClick={() => {
                setAccountMenuOpen((open) => !open);
                setBackupMessage(null);
                setConfirmReset(false);
              }}
              aria-haspopup="dialog"
              aria-expanded={accountMenuOpen}
              aria-label="Account and settings menu"
              className="min-h-[38px] inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs font-medium text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              {user ? (
                <UserCircle2 className="w-4 h-4 text-[#9F1239] dark:text-rose-400 shrink-0" aria-hidden="true" />
              ) : (
                <Settings className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" aria-hidden="true" />
              )}
              <span className="hidden sm:inline max-w-[120px] truncate">
                {!authReady ? 'Settings' : user ? user.displayName || 'Account' : 'Guest · Settings'}
              </span>
            </button>

            {accountMenuOpen && (
              <div
                ref={accountMenuRef}
                role="dialog"
                aria-label="Account and settings"
                className="absolute right-0 top-[calc(100%+8px)] w-[300px] max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] shadow-lg p-4 space-y-4 z-50"
              >
                {/* Account / Optional Sign-In */}
                <div className="space-y-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                      {user ? user.displayName || user.email : 'Guest study mode'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAccountMenuOpen(false)}
                      aria-label="Close account and settings menu"
                      className="p-1 rounded-md text-slate-500 hover:text-[#0B1F3A] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {user
                      ? `${user.email || ''}${canSeeAdminNav ? ' · Authorised administrator' : ' · Synced across devices'}`
                      : 'Progress is saved in this browser. Sign in with Google optionally to sync across devices.'}
                  </p>
                  {user ? (
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        void signOutUser();
                      }}
                      className="w-full min-h-[38px] inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      Sign out
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        void signInWithGoogle();
                      }}
                      className="w-full min-h-[38px] inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold hover:opacity-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                    >
                      <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                      Sign in with Google (optional)
                    </button>
                  )}
                </div>

                {/* Display & Sharing */}
                <div className="space-y-1.5 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Appearance &amp; sharing
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      accountButtonRef.current?.focus();
                      setAccountMenuOpen(false);
                      setTutorialOpen(true);
                    }}
                    className="w-full min-h-[38px] flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-rose-700 dark:hover:bg-slate-800"
                  >
                    <HelpCircle className="w-4 h-4" aria-hidden="true" />
                    Quick tour
                  </button>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="w-full min-h-[38px] flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                  >
                    <span className="inline-flex items-center gap-2">
                      {theme === 'dark' ? (
                        <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                      ) : (
                        <Moon className="w-4 h-4 text-slate-500" aria-hidden="true" />
                      )}
                      <span>Theme</span>
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {theme === 'dark' ? 'Dark' : 'Light'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleCopyShareLink()}
                    className="w-full min-h-[38px] flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                  >
                    <span className="inline-flex items-center gap-2">
                      {linkCopied ? (
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Share2 className="w-4 h-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                      )}
                      <span>{linkCopied ? 'Link copied' : 'Copy share link'}</span>
                    </span>
                  </button>

                  <div className="pt-1">
                    <PWAInstallButton compact />
                  </div>
                </div>

                {/* Progress Backup */}
                <div className="space-y-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Progress backup
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Export saves your personal learner activity only (attempts, bookmarks, notes, and study plan as JSON).
                    </p>
                  </div>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={handleExportProgress}
                      className="w-full min-h-[36px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Export Progress (Learner Activity)
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full min-h-[36px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                    >
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      Import Progress
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="application/json,.json"
                      onChange={(e) => void handleImportFile(e)}
                      className="sr-only"
                      aria-label="Import learner progress JSON file"
                    />
                  </div>

                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="w-full min-h-[34px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 hover:bg-rose-50/70 dark:hover:bg-rose-950/30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Reset local progress
                    </button>
                  ) : (
                    <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 p-2.5 space-y-2 text-xs">
                      <p className="text-rose-900 dark:text-rose-200 font-medium">
                        Clear all saved attempts, bookmarks, and notes on this browser?
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            resetGuestProgress();
                            setConfirmReset(false);
                            setBackupMessage({ type: 'ok', text: 'Local learner progress cleared.' });
                          }}
                          className="flex-1 min-h-[32px] rounded-md bg-rose-700 text-white font-semibold cursor-pointer"
                        >
                          Confirm reset
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="flex-1 min-h-[32px] rounded-md border border-slate-300 dark:border-slate-700 font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {backupMessage && (
                    <p
                      role="status"
                      className={`text-xs ${
                        backupMessage.type === 'ok'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {backupMessage.text}
                    </p>
                  )}
                </div>

                {/* Quiet Administrator Access */}
                <div className="flex items-center justify-between text-xs">
                  {!user ? (
                    <button
                      type="button"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        void signInAsAdministrator();
                      }}
                      className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-[#9F1239] dark:hover:text-rose-400 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Administrator Login</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleNav('admin')}
                      className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-[#9F1239] dark:hover:text-rose-400 font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{canSeeAdminNav ? 'Open Administration' : 'Administrator Portal'}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <EducationalBetaBanner />

      {authError && (
        <div
          role="alert"
          className="bg-rose-50 dark:bg-rose-950/60 border-b border-rose-200 dark:border-rose-900 px-4 sm:px-6 py-2 text-xs text-rose-900 dark:text-rose-200"
        >
          <div className="max-w-[1200px] mx-auto">Authentication notice: {authError}</div>
        </div>
      )}

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Primary navigation menu"
        >
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] bg-white dark:bg-[#0B172A] h-full border-r border-slate-200 dark:border-slate-800 flex flex-col">
            <div className="h-14 px-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <CardiologyLogo className="w-7 h-7 shrink-0" />
                <span className="font-display font-bold text-sm text-[#0B1F3A] dark:text-white truncate">
                  {CARDIOLOGY_APP_NAME}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 p-3 space-y-1 overflow-y-auto">
              {PRIMARY_LEARNER_DESTINATIONS.map((dest) => {
                const Icon = dest.icon;
                const isCurrent = currentDestination === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => handleNav(dest.moduleId)}
                    className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                      isCurrent
                        ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{dest.label}</span>
                  </button>
                );
              })}

              {canSeeAdminNav && (
                <button
                  type="button"
                  aria-current={currentDestination === 'admin' ? 'page' : undefined}
                  onClick={() => handleNav('admin')}
                  className={`w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                    currentDestination === 'admin'
                      ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Administration</span>
                </button>
              )}
            </nav>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              {CARDIOLOGY_APP_SUBTITLE}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Viewport */}
      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        className="flex-1 min-w-0 focus:outline-none pb-20 md:pb-8"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">{children}</div>
      </main>

      {/* Mobile Compact Bottom Tab Bar (5 Plain Learner Destinations, <= 56px height) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-white/95 dark:bg-[#0B172A]/95 backdrop-blur-xs border-t border-slate-200 dark:border-slate-800 grid grid-cols-5"
      >
        {PRIMARY_LEARNER_DESTINATIONS.map((dest) => {
          const Icon = dest.icon;
          const isCurrent = currentDestination === dest.id;
          return (
            <button
              key={dest.id}
              type="button"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => handleNav(dest.moduleId)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9F1239] ${
                isCurrent
                  ? 'text-[#9F1239] dark:text-rose-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full px-0.5">{dest.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Quiet Editorial Footer */}
      <footer className="hidden md:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B172A] px-4 sm:px-6 lg:px-8 py-4 text-xs text-slate-500 dark:text-slate-400 shrink-0">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>Cardiology Masterclass · Postgraduate educational study resource</span>
          <div className="flex flex-wrap items-center gap-3">
            <span>Not intended for real-time patient management</span>
            {!user ? (
              <button
                type="button"
                onClick={() => void signInAsAdministrator()}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-[#9F1239] dark:hover:text-rose-400 font-medium underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Administrator Login</span>
              </button>
            ) : !canSeeAdminNav ? (
              <button
                type="button"
                onClick={() => handleNav('admin')}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-[#9F1239] dark:hover:text-rose-400 font-medium underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Administrator Portal</span>
              </button>
            ) : null}
          </div>
        </div>
      </footer>
      <OfflineIndicator />
      {tutorialOpen && (
        <CardiologyTutorial
          onClose={closeTutorial}
          onNavigate={(moduleId) => {
            closeTutorial();
            handleNav(moduleId);
          }}
        />
      )}
    </div>
  );
}
