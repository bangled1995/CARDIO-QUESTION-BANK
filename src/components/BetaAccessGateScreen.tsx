import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  KeyRound,
  LogOut,
  RefreshCw,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { EDUCATIONAL_BETA_NOTICE } from '../types/sharedBeta';
import { CardiologyLogo } from './CardiologyLogo';

/**
 * Persistent mandatory Educational Beta notice shown across active beta learning screens.
 */
export const EducationalBetaBanner: React.FC = () => {
  const { isAdmin, betaAccess } = useCardiology();
  const isAdminPreview = Boolean(isAdmin && betaAccess?.permissions.isAdmin);

  return (
    <div
      role="note"
      aria-label="Educational Beta Notice"
      className="bg-amber-50/90 dark:bg-amber-950/35 border-b border-amber-200/80 dark:border-amber-900/60 px-4 sm:px-6 lg:px-8 py-2"
    >
      <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950 dark:text-amber-200">
        <div className="flex items-start sm:items-center gap-2">
          <AlertTriangle
            className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0"
            aria-hidden="true"
          />
          <span className="leading-snug">
            Educational Beta — postgraduate cardiology study material; beta items may not yet have independent specialist clinical validation and do not replace clinical judgement.
          </span>
        </div>
        {isAdminPreview && (
          <span className="text-xs font-medium text-amber-900 dark:text-amber-300 whitespace-nowrap shrink-0">
            Administrator preview
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * Access Gate screen for authenticated users whose account is pending, rejected,
 * suspended, or waiting for Primary Administrator beta draft release activation.
 * Never exposes any protected question text, cases, or answer keys.
 */
export const BetaAccessGateScreen: React.FC = () => {
  const {
    user,
    betaAccess,
    betaAccessLoading,
    pendingInviteToken,
    redeemInviteToken,
    submitAccessRequest,
    refreshBetaAccess,
    signOutUser,
  } = useCardiology();

  const [inviteInput, setInviteInput] = useState(pendingInviteToken || '');
  const [institution, setInstitution] = useState(betaAccess?.account.institution || '');
  const [trainingLevel, setTrainingLevel] = useState(betaAccess?.account.trainingLevel || '');
  const [examinationTarget, setExaminationTarget] = useState(
    betaAccess?.account.examinationTarget || 'EECC (European Exam in Core Cardiology)'
  );
  const [requestNote, setRequestNote] = useState(betaAccess?.account.accessRequestNote || '');

  const [submittingInvite, setSubmittingInvite] = useState(false);
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  useEffect(() => {
    if (pendingInviteToken && !inviteInput) {
      setInviteInput(pendingInviteToken);
    }
  }, [pendingInviteToken, inviteInput]);

  // Automatically attempt redemption if the user arrived via an ?invite=<token> link
  useEffect(() => {
    if (
      pendingInviteToken &&
      user &&
      betaAccess &&
      betaAccess.account.accessStatus === 'pending' &&
      !submittingInvite
    ) {
      setSubmittingInvite(true);
      redeemInviteToken(pendingInviteToken)
        .then((res) => {
          if (res.ok) {
            setFeedback({
              type: 'success',
              message: 'Invitation verified. Your learner workspace is now active.',
            });
          } else if (res.error) {
            setFeedback({ type: 'error', message: res.error });
          }
        })
        .finally(() => setSubmittingInvite(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingInviteToken, user?.uid, betaAccess?.account.accessStatus]);

  const handleRedeemInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteInput.trim()) return;
    setFeedback(null);
    setSubmittingInvite(true);
    try {
      const res = await redeemInviteToken(inviteInput.trim());
      if (res.ok) {
        setFeedback({
          type: 'success',
          message: 'Invitation redeemed successfully. Loading your workspace...',
        });
      } else {
        setFeedback({ type: 'error', message: res.error || 'Invitation could not be redeemed.' });
      }
    } finally {
      setSubmittingInvite(false);
    }
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmittingRequest(true);
    try {
      const res = await submitAccessRequest({
        note: requestNote,
        institution,
        trainingLevel,
        examinationTarget,
      });
      if (res.ok) {
        setFeedback({
          type: 'success',
          message:
            'Your access request has been recorded and placed in the administrator approval queue.',
        });
      } else {
        setFeedback({ type: 'error', message: res.error || 'Unable to submit request.' });
      }
    } finally {
      setSubmittingRequest(false);
    }
  };

  const account = betaAccess?.account;
  const settings = betaAccess?.systemSettings;
  const isSuspended = account?.accessStatus === 'suspended';
  const isRejected = account?.accessStatus === 'rejected';
  const isActiveAwaitingRelease =
    account?.accessStatus === 'active' &&
    !betaAccess?.permissions.isAdmin &&
    settings?.betaDraftAccessEnabled === false;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07111F] text-[#0B1F3A] dark:text-slate-100 flex flex-col">
      <header className="h-16 bg-white dark:bg-[#0B172A] border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <CardiologyLogo className="w-8 h-8" />
          <span className="text-sm sm:text-base font-bold font-display">CARDIOLOGY MASTERCLASS</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-xs text-slate-600 dark:text-slate-300">
            {user?.email}
          </span>
          <button
            type="button"
            onClick={() => void refreshBetaAccess()}
            disabled={betaAccessLoading}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${betaAccessLoading ? 'animate-spin' : ''}`} />
            Refresh Status
          </button>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        {/* Mandatory Educational Beta Disclaimer */}
        <div className="rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/30 p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
            {EDUCATIONAL_BETA_NOTICE}
          </p>
        </div>

        {/* Status Card */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 space-y-5">
          {isSuspended ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-rose-700 dark:text-rose-400">
                <ShieldAlert className="w-6 h-6 shrink-0" />
                <h1 className="text-xl font-bold font-display">Account Access Suspended</h1>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Your Cardiology Masterclass Shared Learning Beta access is currently suspended.
                Your historical learning progress, bookmarks, and notes remain preserved and will be
                restored if an administrator re-enables your account.
              </p>
              {account?.suspendedReason && (
                <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-3">
                  Note: {account.suspendedReason}
                </p>
              )}
            </div>
          ) : isActiveAwaitingRelease ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400">
                <UserCheck className="w-6 h-6 shrink-0" />
                <h1 className="text-xl font-bold font-display">Account Approved — Awaiting Beta Draft Release</h1>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Your learner account ({account?.email}) is active, and your private workspace is
                ready. Shared Learning Beta educational drafts are currently paused by the Primary
                Administrator. Please check back once the administrator enables Educational Beta Draft Access.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-[#0B1F3A] dark:text-white">
                  <Clock className="w-6 h-6 text-[#9F1239] dark:text-rose-400 shrink-0" />
                  <h1 className="text-xl font-bold font-display">
                    {isRejected ? 'Access Request Declined' : 'Shared Learning Beta Access Required'}
                  </h1>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Signed in as <span className="font-semibold text-[#0B1F3A] dark:text-white">{user?.email}</span>.
                  Protected cardiology question banks and clinical cases are restricted to invited or approved doctors and cardiology trainees.
                </p>
              </div>

              {/* Invitation Token Redemption Form */}
              <form
                onSubmit={handleRedeemInvite}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] p-4 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
                  <h2 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                    Redeem Beta Invitation Token
                  </h2>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Paste the secure invitation token shared by the programme administrator to activate your learner account immediately.
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={inviteInput}
                    onChange={(e) => setInviteInput(e.target.value)}
                    placeholder="Paste invitation token..."
                    aria-label="Beta invitation token"
                    className="flex-1 min-h-[42px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-sm text-[#0B1F3A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#9F1239]"
                  />
                  <button
                    type="submit"
                    disabled={submittingInvite || !inviteInput.trim()}
                    className="min-h-[42px] px-5 py-2 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {submittingInvite ? 'Verifying...' : 'Activate Access'}
                  </button>
                </div>
              </form>

              {/* Access Request Form (always helpful for onboarding / Mode B) */}
              <form onSubmit={handleSubmitRequest} className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-5">
                <h2 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  Request Administrator Approval
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  No invitation link? Provide your optional clinical training details below so the administrator can verify and approve your account.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                      Institution / Hospital (optional)
                    </label>
                    <input
                      type="text"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="e.g. Royal Brompton / University Hospital"
                      className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                      Training Level (optional)
                    </label>
                    <input
                      type="text"
                      value={trainingLevel}
                      onChange={(e) => setTrainingLevel(e.target.value)}
                      placeholder="e.g. Cardiology Fellow / SpR / Attending"
                      className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Examination Target (optional)
                  </label>
                  <select
                    value={examinationTarget}
                    onChange={(e) => setExaminationTarget(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-sm"
                  >
                    <option value="EECC (European Exam in Core Cardiology)">EECC (European Exam in Core Cardiology)</option>
                    <option value="ABIM Cardiovascular Disease Board">ABIM Cardiovascular Disease Board</option>
                    <option value="Cardiology CME / Fellowship Review">Cardiology CME / Fellowship Review</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Short Note for Administrator (optional)
                  </label>
                  <textarea
                    rows={2}
                    value={requestNote}
                    onChange={(e) => setRequestNote(e.target.value)}
                    placeholder="Briefly mention your cardiology training programme or referral colleague..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submittingRequest}
                  className="min-h-[42px] px-5 py-2 rounded-lg bg-[#0B1F3A] dark:bg-slate-200 text-white dark:text-[#0B1F3A] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                >
                  {submittingRequest ? 'Submitting...' : 'Submit Access Request'}
                </button>
              </form>
            </div>
          )}

          {feedback && (
            <div
              role="status"
              className={`rounded-lg p-3.5 text-xs flex items-start gap-2 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
