import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Crosshair,
  Database,
  Gauge,
  KeyRound,
  Moon,
  Radio,
  Scan,
  ShieldCheck,
  Stethoscope,
  Sun,
  Waypoints,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { CARDIOLOGY_APP_NAME } from '../lib/cardiologyIsolation';
import { EDUCATIONAL_BETA_NOTICE, type BetaRegistrationMode } from '../types/sharedBeta';
import { CardiologyLogo } from './CardiologyLogo';

interface PublicBetaStatusPayload {
  registrationMode: BetaRegistrationMode;
  betaDraftAccessEnabled: boolean;
  sharedAppUrl: string;
  betaNotice: string;
  catalogOverview: {
    totalBanks: number;
    totalAuthoredQuestions: number;
    totalBetaEligibleDrafts: number;
    totalAuthenticCases: number;
    totalAuthenticMediaAssets: number;
    totalGuidelines: number;
    banks: Array<{
      bankKey: string;
      bankLabel: string;
      targetCount: number;
      eligibleBetaCount: number;
    }>;
  };
}

const BANK_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  general: BookOpen,
  ecg: Activity,
  echo: Radio,
  angio: Waypoints,
  cmr: Scan,
  ct: Crosshair,
  haemodynamics: Gauge,
  integratedCases: Stethoscope,
  evidence: Database,
};

const MODE_DESCRIPTIONS: Record<BetaRegistrationMode, string> = {
  invitation_only: 'Invitation-only Shared Learning Beta. Sign in with Google and redeem an administrator invitation link or token.',
  admin_approval: 'Controlled Shared Learning Beta. Sign in with Google to submit a brief clinical training request for administrator approval.',
  open_registration: 'Open Educational Beta registration. Sign in with Google to activate an individual learner workspace immediately.',
};

export const CardiologyLandingPage: React.FC = () => {
  const {
    signInWithGoogle,
    authError,
    pendingInviteToken,
    theme,
    toggleTheme,
  } = useCardiology();

  const [status, setStatus] = useState<PublicBetaStatusPayload | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/cardiology/beta/public-status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data) setStatus(data as PublicBetaStatusPayload);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSignIn = async () => {
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } finally {
      setSigningIn(false);
    }
  };

  const overview = status?.catalogOverview;
  const registrationMode = status?.registrationMode || 'invitation_only';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07111F] text-[#0B1F3A] dark:text-slate-100 flex flex-col">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-[#0B172A]/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 shrink-0">
          <CardiologyLogo className="w-8 h-8 shrink-0" />
          <span className="text-sm sm:text-base font-bold tracking-tight font-display text-[#0B1F3A] dark:text-white whitespace-nowrap">
            {CARDIOLOGY_APP_NAME}
          </span>
        </div>

        <nav aria-label="Landing sections" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#curriculum-banks" className="hover:text-[#0B1F3A] dark:hover:text-white transition-colors">
            Curriculum Banks
          </a>
          <a href="#learning-architecture" className="hover:text-[#0B1F3A] dark:hover:text-white transition-colors">
            Training Tools
          </a>
          <a href="#beta-governance" className="hover:text-[#0B1F3A] dark:hover:text-white transition-colors">
            Educational Beta Notice
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="min-h-[40px] min-w-[40px] p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={handleSignIn}
            disabled={signingIn}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] hover:bg-[#132F54] dark:hover:bg-[#BE123C] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            {signingIn ? 'Signing in...' : 'Sign in with Google'}
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-14">
        {/* Editorial Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9F1239] dark:text-rose-400">
              Postgraduate Cardiology Education · Shared Learning Beta
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight font-display text-[#0B1F3A] dark:text-white leading-[1.12]">
              Multimodal Cardiology Fellowship &amp; Board Preparation
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Structured ESC and ACC/AHA board preparation spanning core clinical cardiology,
              12-lead ECG interpretation, echocardiography, coronary angiography and PCI, cardiac MRI,
              cardiac CT, invasive haemodynamics, integrated clinical cases, and landmark trials.
            </p>

            {pendingInviteToken && (
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/80 dark:bg-emerald-950/30 p-4 flex items-start gap-3">
                <KeyRound className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-emerald-900 dark:text-emerald-200">
                    Beta Invitation Link Detected
                  </p>
                  <p className="text-emerald-800 dark:text-emerald-300 mt-0.5">
                    Sign in with your Google account below to redeem your invitation and activate your private learner workspace.
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleSignIn}
                disabled={signingIn}
                className="min-h-[46px] inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                <span>{signingIn ? 'Connecting to Google...' : 'Continue with Google Sign-In'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#curriculum-banks"
                className="min-h-[46px] inline-flex items-center px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium text-[#0B1F3A] dark:text-slate-100 transition-colors"
              >
                Explore 9-Bank Curriculum
              </a>
            </div>

            {authError && (
              <p className="text-sm text-rose-700 dark:text-rose-400 font-medium" role="alert">
                {authError}
              </p>
            )}

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {MODE_DESCRIPTIONS[registrationMode]}
            </p>
          </div>

          {/* Right Column: Verifiable Platform Scope Summary (Zero Protected Clinical Stems) */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white font-display">
                  Curriculum Architecture
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Protected server-side clinical content · Sign-in required
                </p>
              </div>
              <ShieldCheck className="w-5 h-5 text-[#9F1239] dark:text-rose-400 shrink-0" />
            </div>

            <dl className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-3.5 border border-slate-200/80 dark:border-slate-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Question Banks</dt>
                <dd className="text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-1">
                  {overview?.totalBanks ?? 9}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-3.5 border border-slate-200/80 dark:border-slate-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Beta-Eligible Drafts</dt>
                <dd className="text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-1">
                  {(overview?.totalBetaEligibleDrafts ?? 3004).toLocaleString()}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-3.5 border border-slate-200/80 dark:border-slate-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Authentic Clinical Cases</dt>
                <dd className="text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-1">
                  {overview?.totalAuthenticCases ?? 86}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-3.5 border border-slate-200/80 dark:border-slate-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Indexed Guidelines</dt>
                <dd className="text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-1">
                  {overview?.totalGuidelines ?? 105}
                </dd>
              </div>
            </dl>

            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 pt-1">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>Private per-user progress, SM-2 spaced repetition, bookmarks, and personal study notes.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>Server-side answer grading with zero pre-submission answer-key exposure.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>Deterministic study planner calibrated to EECC, ABIM, and fellowship timelines.</span>
              </div>
            </div>
          </div>
        </section>

        {/* 9 Question Banks Overview */}
        <section id="curriculum-banks" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-[#0B1F3A] dark:text-white">
                Nine Integrated Postgraduate Cardiology Banks
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Complete drafts are filtered server-side; incomplete templates and unverified placeholders are excluded from beta learning.
              </p>
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {(overview?.totalAuthoredQuestions ?? 3050).toLocaleString()} total authored items
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(
              overview?.banks || [
                { bankKey: 'general', bankLabel: 'General Cardiology', targetCount: 2100, eligibleBetaCount: 2100 },
                { bankKey: 'ecg', bankLabel: 'ECG Masterclass', targetCount: 300, eligibleBetaCount: 280 },
                { bankKey: 'echo', bankLabel: 'Echocardiography Masterclass', targetCount: 200, eligibleBetaCount: 190 },
                { bankKey: 'angio', bankLabel: 'Coronary Angiography & PCI', targetCount: 100, eligibleBetaCount: 95 },
                { bankKey: 'cmr', bankLabel: 'Cardiac MRI', targetCount: 75, eligibleBetaCount: 70 },
                { bankKey: 'ct', bankLabel: 'Cardiac CT', targetCount: 75, eligibleBetaCount: 70 },
                { bankKey: 'haemodynamics', bankLabel: 'Invasive Haemodynamics', targetCount: 50, eligibleBetaCount: 46 },
                { bankKey: 'integratedCases', bankLabel: 'Integrated Multimodal Clinical Cases', targetCount: 100, eligibleBetaCount: 98 },
                { bankKey: 'evidence', bankLabel: 'Guidelines & Landmark Trials', targetCount: 50, eligibleBetaCount: 50 },
              ]
            ).map((bank) => {
              const Icon = BANK_ICONS[bank.bankKey] || ClipboardCheck;
              return (
                <div
                  key={bank.bankKey}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 flex items-start gap-3.5"
                >
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-[#0B1F3A] dark:text-slate-200 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white leading-snug">
                      {bank.bankLabel}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                      {bank.eligibleBetaCount.toLocaleString()} beta-eligible · {bank.targetCount.toLocaleString()} curriculum target
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Learning Architecture */}
        <section id="learning-architecture" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-2">
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Tutor &amp; Timed Practice Modes
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Run immediate-feedback tutor blocks, timed EECC or ABIM-style board practice simulations, topic drills, and daily mixed challenges.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-2">
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Adaptive Revision &amp; Study Planner
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              SM-2 spaced repetition, weak-domain targeting, and a deterministic 7-day study schedule calibrated to your examination date.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-2">
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Community Quality Feedback
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Doctors and fellows can flag ambiguous items, outdated guidelines, or calculation errors directly to the clinical review queue.
            </p>
          </div>
        </section>

        {/* Mandatory Educational Beta Disclaimer */}
        <section
          id="beta-governance"
          className="rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/30 p-5 flex items-start gap-3.5"
        >
          <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-amber-950 dark:text-amber-200">
              Educational Beta Disclosure &amp; Clinical Governance
            </h2>
            <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200/90 leading-relaxed">
              {status?.betaNotice || EDUCATIONAL_BETA_NOTICE}
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 px-4 sm:px-6 lg:px-10 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>{CARDIOLOGY_APP_NAME} · Shared Learning Beta</span>
          <span>For postgraduate medical education only · Not for clinical care</span>
        </div>
      </footer>
    </div>
  );
};
