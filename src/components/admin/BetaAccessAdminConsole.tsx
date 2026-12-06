import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Check,
  CheckCircle2,
  Copy,
  Download,
  KeyRound,
  Link2,
  Mail,
  MessageCircle,
  MessageSquareWarning,
  QrCode,
  RefreshCw,
  Send,
  Share2,
  ShieldCheck,
  Sliders,
  Trash2,
  UserCheck,
  Users,
  UserX,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import {
  COMMUNITY_REPORT_CATEGORY_LABELS,
  SHARED_APP_HOSTING_URL,
  type BetaAggregateAnalyticsPayload,
  type BetaInventoryEligibilityAudit,
  type BetaInvitationSummary,
  type BetaRegistrationMode,
  type BetaSystemSettings,
  type BetaUserAccountRecord,
  type CommunityQuestionReportRecord,
  type CommunityReportStatus,
  type DelegatedAdminPermission,
} from '../../types/sharedBeta';
import { generateQrSvgPath } from '../../utils/qrSvgGenerator';

type ConsoleTab = 'share-invites' | 'beta-release' | 'users-rbac' | 'reports-analytics';

const REGISTRATION_MODE_OPTIONS: Array<{
  mode: BetaRegistrationMode;
  title: string;
  description: string;
}> = [
  {
    mode: 'invitation_only',
    title: 'Mode A: Invitation Only (Default)',
    description:
      'Only users with a valid administrator invitation link or token can activate learner access.',
  },
  {
    mode: 'admin_approval',
    title: 'Mode B: Administrator Approval Required',
    description:
      'New Google sign-ins land in Pending status and submit an optional clinical request until approved.',
  },
  {
    mode: 'open_registration',
    title: 'Mode C: Open Beta Registration',
    description:
      'Any verified Google account activates Learner access immediately up to the configured learner cap.',
  },
];

const DELEGATED_PERMISSION_LABELS: Record<DelegatedAdminPermission, string> = {
  manage_invitations: 'Create / Revoke Invitations',
  approve_learners: 'Approve / Reject Learners',
  suspend_learners: 'Suspend / Restore Learners',
  view_aggregate_analytics: 'View Aggregate Analytics',
  triage_question_reports: 'Triage Question Reports',
};

const InlineQrCode: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  const qr = useMemo(() => {
    try {
      return generateQrSvgPath(value);
    } catch {
      return null;
    }
  }, [value]);

  if (!qr) return null;
  const viewSize = qr.size + 8;

  return (
    <div className="inline-flex flex-col items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white p-3">
      <svg
        width="160"
        height="160"
        viewBox={`0 0 ${viewSize} ${viewSize}`}
        role="img"
        aria-label={label}
        shapeRendering="crispEdges"
      >
        <rect x="0" y="0" width={viewSize} height={viewSize} fill="#FFFFFF" />
        <g transform="translate(4,4)">
          <path d={qr.pathD} fill="#0B1F3A" />
        </g>
      </svg>
      <span className="text-[11px] font-medium text-slate-600 text-center max-w-[168px] truncate">
        {label}
      </span>
    </div>
  );
};

export const BetaAccessAdminConsole: React.FC = () => {
  const { user, betaAccess, refreshBetaAccess, refreshPublicGuestStatus } = useCardiology();

  const [tab, setTab] = useState<ConsoleTab>('share-invites');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [settings, setSettings] = useState<BetaSystemSettings | null>(null);
  const [eligibility, setEligibility] = useState<BetaInventoryEligibilityAudit | null>(null);
  const [users, setUsers] = useState<BetaUserAccountRecord[]>([]);
  const [invitations, setInvitations] = useState<BetaInvitationSummary[]>([]);
  const [reports, setReports] = useState<CommunityQuestionReportRecord[]>([]);
  const [analytics, setAnalytics] = useState<BetaAggregateAnalyticsPayload | null>(null);

  // Share & Invite creation state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [inviteLabel, setInviteLabel] = useState('Cardiology Fellows Cohort');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteExpiryHours, setInviteExpiryHours] = useState(168);
  const [inviteMaxUses, setInviteMaxUses] = useState(10);
  const [latestCreatedInvite, setLatestCreatedInvite] = useState<BetaInvitationSummary | null>(null);
  const [creatingInvite, setCreatingInvite] = useState(false);

  // User filter & confirmation state
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [busyUid, setBusyUid] = useState<string | null>(null);

  // Report triage state
  const [reportFilter, setReportFilter] = useState('ALL');
  const [triageNotes, setTriageNotes] = useState<Record<string, string>>({});
  const [exportingAudit, setExportingAudit] = useState(false);

  const isPrimaryAdmin = Boolean(betaAccess?.permissions.isPrimaryAdmin);

  const authFetch = useCallback(
    async (url: string, init?: RequestInit) => {
      if (!user) throw new Error('Sign in required.');
      const idToken = await user.getIdToken();
      const res = await fetch(url, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
          ...(init?.headers || {}),
        },
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || `Request failed (${res.status})`);
      }
      return json;
    },
    [user]
  );

  const loadAll = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const [settingsRes, eligRes, usersRes, invitesRes, reportsRes, analyticsRes] =
        await Promise.allSettled([
          authFetch('/api/cardiology/beta/admin/settings'),
          authFetch('/api/cardiology/beta/eligibility'),
          authFetch('/api/cardiology/beta/admin/users'),
          authFetch('/api/cardiology/beta/admin/invitations'),
          authFetch('/api/cardiology/beta/admin/reports'),
          authFetch('/api/cardiology/beta/admin/analytics'),
        ]);

      if (settingsRes.status === 'fulfilled') setSettings(settingsRes.value.settings);
      if (eligRes.status === 'fulfilled') setEligibility(eligRes.value);
      if (usersRes.status === 'fulfilled') setUsers(usersRes.value.users || []);
      if (invitesRes.status === 'fulfilled') setInvitations(invitesRes.value.invitations || []);
      if (reportsRes.status === 'fulfilled') setReports(reportsRes.value.reports || []);
      if (analyticsRes.status === 'fulfilled') setAnalytics(analyticsRes.value);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load Shared Beta Admin Console.');
    } finally {
      setLoading(false);
    }
  }, [authFetch, user]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
    } catch {
      setError('Clipboard write blocked by browser; please copy manually.');
    }
  };

  const sharedUrl = settings?.sharedAppUrl || SHARED_APP_HOSTING_URL;
  const activeShareLink = latestCreatedInvite?.shareUrl || sharedUrl;
  const shareMessage = `Join Cardiology Masterclass (Postgraduate Educational Beta): ${activeShareLink}`;

  const handleWebShare = async () => {
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({
          title: 'Cardiology Masterclass — Shared Learning Beta',
          text: 'Invitation to Cardiology Masterclass postgraduate cardiology board preparation (Educational Beta).',
          url: activeShareLink,
        });
      } catch {
        // user cancelled share sheet
      }
    } else {
      await handleCopy(activeShareLink, 'web-share-fallback');
    }
  };

  const handleCreateInvitation = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingInvite(true);
    setError(null);
    setToast(null);
    try {
      const res = await authFetch('/api/cardiology/beta/admin/invitations', {
        method: 'POST',
        body: JSON.stringify({
          label: inviteLabel,
          restrictedEmail: inviteEmail.trim() || null,
          expiresInHours: Number(inviteExpiryHours) || 168,
          maxUses: inviteEmail.trim() ? 1 : Number(inviteMaxUses) || 10,
        }),
      });
      setLatestCreatedInvite(res.invitation);
      setInviteEmail('');
      setToast(`Created cryptographic invitation ${res.invitation.id}. Copy its one-time link below.`);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create invitation.');
    } finally {
      setCreatingInvite(false);
    }
  };

  const handleRevokeInvitation = async (id: string) => {
    setError(null);
    try {
      await authFetch(`/api/cardiology/beta/admin/invitations/${encodeURIComponent(id)}/revoke`, {
        method: 'POST',
      });
      setToast(`Revoked invitation ${id}.`);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to revoke invitation.');
    }
  };

  const handleUpdateSettings = async (patch: Partial<BetaSystemSettings>) => {
    setError(null);
    setToast(null);
    try {
      const res = await authFetch('/api/cardiology/beta/admin/settings', {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      setSettings(res.settings);
      setToast('Shared Learning Beta settings updated.');
      await Promise.all([loadAll(), refreshBetaAccess(), refreshPublicGuestStatus()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update settings.');
    }
  };

  const handleUserAction = async (targetUid: string, payload: Record<string, unknown>) => {
    setBusyUid(targetUid);
    setError(null);
    setToast(null);
    try {
      await authFetch(`/api/cardiology/beta/admin/users/${encodeURIComponent(targetUid)}/action`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setToast('User access updated.');
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update user.');
    } finally {
      setBusyUid(null);
    }
  };

  const handleTriageReport = async (reportId: string, status: CommunityReportStatus) => {
    setError(null);
    try {
      await authFetch(`/api/cardiology/beta/admin/reports/${encodeURIComponent(reportId)}`, {
        method: 'PATCH',
        body: JSON.stringify({
          status,
          resolutionNote: triageNotes[reportId] || '',
        }),
      });
      setToast(`Report ${reportId} marked ${status.replace(/_/g, ' ')}.`);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update report.');
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
      if (statusFilter !== 'ALL' && u.accessStatus !== statusFilter) return false;
      if (userSearch.trim()) {
        const q = userSearch.trim().toLowerCase();
        return (
          u.email.toLowerCase().includes(q) ||
          u.displayName.toLowerCase().includes(q) ||
          (u.institution || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [roleFilter, statusFilter, userSearch, users]);

  const filteredReports = useMemo(() => {
    if (reportFilter === 'ALL') return reports;
    return reports.filter((r) => r.status === reportFilter);
  }, [reportFilter, reports]);

  return (
    <div className="space-y-6">
      {/* Header & Starter Tier Persistence Note */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
              Phase 7H · Shared Learning Beta Governance
            </p>
            <h2 className="text-xl font-bold font-display text-[#0B1F3A] dark:text-white mt-0.5">
              Multi-User Access, Invitations &amp; Beta Analytics Console
            </h2>
          </div>
          <button
            type="button"
            onClick={() => void loadAll()}
            disabled={loading}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer self-start"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Console
          </button>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-[11px] text-slate-500">Registered Users</div>
            <div className="text-xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-0.5">
              {analytics?.summary.totalRegisteredUsers ?? users.length}
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-[11px] text-slate-500">Active Learners</div>
            <div className="text-xl font-bold font-display tabular-nums text-emerald-700 dark:text-emerald-400 mt-0.5">
              {analytics?.summary.activeLearners ?? 0}
              <span className="text-xs font-normal text-slate-500">
                /{settings?.maxBetaLearners ?? 100}
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-[11px] text-slate-500">Pending Requests</div>
            <div className="text-xl font-bold font-display tabular-nums text-amber-700 dark:text-amber-400 mt-0.5">
              {analytics?.summary.pendingRequests ?? 0}
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-[11px] text-slate-500">Active Invitations</div>
            <div className="text-xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-0.5">
              {analytics?.summary.activeInvitations ?? 0}
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-[11px] text-slate-500">Public Guest Access</div>
            <div
              className={`text-sm font-bold mt-1.5 ${
                settings?.publicGuestAccessEnabled
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {settings?.publicGuestAccessEnabled
                ? `OPEN (${(eligibility?.totalBetaAccessEligible ?? 2993).toLocaleString()} Qs)`
                : 'PAUSED'}
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex flex-wrap gap-2 border-t border-slate-200 dark:border-slate-800 pt-4">
          {(
            [
              { id: 'share-invites', label: 'Share App & Invitations', icon: Share2 },
              { id: 'beta-release', label: 'Registration & Beta Eligibility', icon: Sliders },
              { id: 'users-rbac', label: `Users & RBAC (${users.length})`, icon: Users },
              { id: 'reports-analytics', label: `Reports (${reports.filter((r) => r.status === 'open').length}) & Analytics`, icon: BarChart3 },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                    : 'bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-3.5 text-xs text-rose-900 dark:text-rose-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {toast && (
        <div className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 p-3.5 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* =====================================================================
       * TAB 1: SHARE APPLICATION & CRYPTOGRAPHIC INVITATIONS
       * =================================================================== */}
      {tab === 'share-invites' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Share Application Link + QR Code */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
            <div className="flex items-center gap-2">
              <QrCode className="w-4 h-4 text-[#9F1239]" />
              <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                Share Cardiology Masterclass
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Share the official Shared App URL or a one-time cryptographic invitation link directly with doctors and fellows.
            </p>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {latestCreatedInvite ? 'Latest Invitation Link (One-Time Display)' : 'Shared Application URL'}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={activeShareLink}
                  className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => void handleCopy(activeShareLink, 'primary-url')}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer shrink-0"
                >
                  {copiedKey === 'primary-url' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'primary-url' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                WhatsApp
              </a>
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(activeShareLink)}&text=${encodeURIComponent('Cardiology Masterclass — Shared Learning Beta')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Send className="w-3.5 h-3.5 text-sky-600" />
                Telegram
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent('Invitation: Cardiology Masterclass (Educational Beta)')}&body=${encodeURIComponent(shareMessage)}`}
                className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Mail className="w-3.5 h-3.5 text-[#9F1239]" />
                Email
              </a>
              <button
                type="button"
                onClick={() => void handleWebShare()}
                className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                System Share
              </button>
            </div>

            <div className="flex justify-center pt-2">
              <InlineQrCode
                value={activeShareLink}
                label={latestCreatedInvite ? `Invite: ${latestCreatedInvite.label}` : 'Cardiology Masterclass URL'}
              />
            </div>
          </div>

          {/* Create Cryptographic Invitation + Active Invitations Log */}
          <div className="lg:col-span-7 space-y-5">
            <form
              onSubmit={handleCreateInvitation}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4"
            >
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#9F1239]" />
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  Generate Cryptographic Beta Invitation
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tokens are 256-bit random strings stored strictly as SHA-256 hashes server-side. Invitations activate Learner access only and never grant admin privileges.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Cohort / Invitation Label
                  </label>
                  <input
                    type="text"
                    required
                    value={inviteLabel}
                    onChange={(e) => setInviteLabel(e.target.value)}
                    className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Restrict to Specific Email (optional)
                  </label>
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="doctor@hospital.org (leave blank for cohort)"
                    className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Expiry Window
                  </label>
                  <select
                    value={inviteExpiryHours}
                    onChange={(e) => setInviteExpiryHours(Number(e.target.value))}
                    className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
                  >
                    <option value={24}>24 Hours</option>
                    <option value={72}>3 Days</option>
                    <option value={168}>7 Days (Recommended)</option>
                    <option value={720}>30 Days</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    Maximum Uses {inviteEmail.trim() ? '(Locked to 1 for email invite)' : ''}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    disabled={Boolean(inviteEmail.trim())}
                    value={inviteEmail.trim() ? 1 : inviteMaxUses}
                    onChange={(e) => setInviteMaxUses(Number(e.target.value) || 5)}
                    className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs tabular-nums disabled:opacity-50"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={creatingInvite}
                className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                <Link2 className="w-3.5 h-3.5" />
                {creatingInvite ? 'Generating...' : 'Create Secure Invitation Link'}
              </button>
            </form>

            {/* Invitations Registry */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                Issued Invitations &amp; Redemption Audit ({invitations.length})
              </h3>
              {invitations.length === 0 ? (
                <p className="text-xs text-slate-500">No invitations issued yet.</p>
              ) : (
                <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                  {invitations.map((inv) => (
                    <div
                      key={inv.id}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3.5 text-xs space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#0B1F3A] dark:text-white">
                          {inv.label} · <span className="font-mono font-normal">{inv.id}</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-semibold uppercase tracking-wider text-[11px] ${
                              inv.status === 'active'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-slate-500'
                            }`}
                          >
                            {inv.status}
                          </span>
                          {inv.status === 'active' && (
                            <button
                              type="button"
                              onClick={() => void handleRevokeInvitation(inv.id)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              Revoke
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 tabular-nums">
                        Uses: {inv.usedCount}/{inv.maxUses} · Expires: {inv.expiresAtIso.slice(0, 10)}
                        {inv.restrictedEmail ? ` · Restricted to ${inv.restrictedEmail}` : ' · Any invited Google user'}
                      </div>
                      {inv.redemptions.length > 0 && (
                        <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200 dark:border-slate-800">
                          Redeemed by: {inv.redemptions.map((r) => `${r.email} (${r.redeemedAtIso.slice(0, 10)})`).join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
       * TAB 2: REGISTRATION MODES, BETA RELEASE SWITCH & 9-BANK ELIGIBILITY
       * =================================================================== */}
      {tab === 'beta-release' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Registration Mode Selector */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
              <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                Beta Access Registration Mode
              </h3>
              <div className="space-y-2.5">
                {REGISTRATION_MODE_OPTIONS.map((opt) => {
                  const selected = settings?.registrationMode === opt.mode;
                  return (
                    <button
                      key={opt.mode}
                      type="button"
                      disabled={!isPrimaryAdmin}
                      onClick={() => void handleUpdateSettings({ registrationMode: opt.mode })}
                      className={`w-full text-left rounded-lg border p-3.5 transition-colors cursor-pointer disabled:opacity-60 ${
                        selected
                          ? 'border-[#9F1239] bg-rose-50/50 dark:bg-rose-950/20'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-[#0B1F3A] dark:text-white">
                        <span>{opt.title}</span>
                        {selected && <CheckCircle2 className="w-4 h-4 text-[#9F1239]" />}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {opt.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Admin Beta Release Switch & Learner Cap */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-5">
              {/* Public Guest Access Control (Primary Admin Only) */}
              <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                    Public Guest Educational Beta Access
                  </h3>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      settings?.publicGuestAccessEnabled
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {settings?.publicGuestAccessEnabled ? 'Active' : 'Paused'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Allows visitors with the shared application link to study eligible educational drafts ({eligibility?.totalBetaAccessEligible.toLocaleString() ?? '2,993'} eligible drafts across 9 banks; excludes {eligibility?.totalIncompleteTemplates ?? 51} incomplete templates and {eligibility?.totalHeldForSpecialistReview ?? 6} items held in Specialist Review) without mandatory registration. Progress is stored locally in the visitor&apos;s browser. Never publishes questions (0 published) and keeps scored production examinations disabled.
                </p>
                {settings?.publicGuestDraftAccessActivatedAtIso && (
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    Authorised by {settings.publicGuestDraftAccessActivatedBy || 'Primary Admin'} ·{' '}
                    {settings.publicGuestDraftAccessActivatedAtIso.slice(0, 10)}
                  </p>
                )}
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={!isPrimaryAdmin}
                    onClick={() =>
                      void handleUpdateSettings({
                        publicGuestAccessEnabled: !settings?.publicGuestAccessEnabled,
                      })
                    }
                    className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold text-white transition-colors cursor-pointer disabled:opacity-50 ${
                      settings?.publicGuestAccessEnabled
                        ? 'bg-rose-700 hover:bg-rose-800'
                        : 'bg-emerald-700 hover:bg-emerald-800'
                    }`}
                  >
                    {settings?.publicGuestAccessEnabled
                      ? 'Pause Public Guest Access'
                      : 'Enable Public Guest Access'}
                  </button>
                  <button
                    type="button"
                    disabled={exportingAudit}
                    onClick={async () => {
                      setExportingAudit(true);
                      setError(null);
                      try {
                        const data = await authFetch('/api/cardiology/admin/audit-export');
                        const blob = new Blob([JSON.stringify(data, null, 2)], {
                          type: 'application/json',
                        });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `cardiology-masterclass-9bank-audit-export-${data?.manifest?.totalAuthored || 3050}.json`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        URL.revokeObjectURL(url);
                        setToast('Read-only 9-bank audit export downloaded.');
                      } catch (err) {
                        setError(
                          err instanceof Error
                            ? err.message
                            : 'Unable to download 9-bank audit export.'
                        );
                      } finally {
                        setExportingAudit(false);
                      }
                    }}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {exportingAudit
                      ? 'Exporting 9-Bank Audit...'
                      : 'Export All 9 Banks (Audit JSON)'}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  Signed-In Learner Educational Beta Draft Access
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Controls authenticated learner practice via{' '}
                  <code className="font-mono text-[11px]">/api/cardiology/beta/*</code> for signed-in invited accounts (separate from clinical publication and scored examinations).
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    disabled={!isPrimaryAdmin}
                    onClick={() =>
                      void handleUpdateSettings({
                        betaDraftAccessEnabled: !settings?.betaDraftAccessEnabled,
                      })
                    }
                    className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold text-white transition-colors cursor-pointer disabled:opacity-50 ${
                      settings?.betaDraftAccessEnabled
                        ? 'bg-rose-700 hover:bg-rose-800'
                        : 'bg-emerald-700 hover:bg-emerald-800'
                    }`}
                  >
                    {settings?.betaDraftAccessEnabled
                      ? 'Pause Signed-In Learner Draft Access'
                      : 'Enable Signed-In Learner Draft Access'}
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
                <label className="block text-xs font-semibold text-[#0B1F3A] dark:text-white">
                  Maximum Beta Learners Cap (Free-Tier Protection)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={5}
                    max={1000}
                    disabled={!isPrimaryAdmin}
                    defaultValue={settings?.maxBetaLearners ?? 100}
                    onBlur={(e) => {
                      const val = Number(e.target.value);
                      if (val >= 5 && val !== settings?.maxBetaLearners) {
                        void handleUpdateSettings({ maxBetaLearners: val });
                      }
                    }}
                    className="w-28 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs tabular-nums"
                  />
                  <span className="text-xs text-slate-500">
                    Recommended ≤ 100 learners on AI Studio Starter Tier preview hosting.
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 p-3.5 text-xs text-amber-950 dark:text-amber-200">
                <strong>Starter Tier Note:</strong> RBAC registry and invitations persist on protected server disk while this preview container runs, while individual learner progress persists in isolated Firestore <code className="font-mono">cardio_users/{'{uid}'}</code>. Container restarts may reset local server disk until Firebase Spark + Render migration is completed.
              </div>
            </div>
          </div>

          {/* 9-Bank Beta Content Eligibility Audit Table */}
          {eligibility && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                    3,050-Item Beta Content Eligibility &amp; Validation Tier Audit
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                    {eligibility.totalBetaAccessEligible.toLocaleString()} beta-eligible ·{' '}
                    {eligibility.totalIncompleteTemplates} incomplete templates excluded ·{' '}
                    {eligibility.totalPublished} published · {eligibility.duplicateCheck.exactStemDuplicates} stem duplicates ·{' '}
                    {eligibility.mediaLicenceCheck.totalAuthenticCases} authentic cases /{' '}
                    {eligibility.mediaLicenceCheck.totalAuthenticAssets} media assets ({eligibility.mediaLicenceCheck.unresolvedLicenceAssets} unresolved licences)
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                    <tr>
                      <th className="py-2 pr-3 font-semibold">Question Bank</th>
                      <th className="py-2 px-2 font-semibold text-right">Authored</th>
                      <th className="py-2 px-2 font-semibold text-right">Complete</th>
                      <th className="py-2 px-2 font-semibold text-right">Excluded (Incomplete)</th>
                      <th className="py-2 px-2 font-semibold text-right">Beta Eligible</th>
                      <th className="py-2 pl-2 font-semibold text-right">Published</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70 tabular-nums">
                    {eligibility.banks.map((b) => (
                      <tr key={b.bankKey}>
                        <td className="py-2.5 pr-3 font-medium text-[#0B1F3A] dark:text-white">
                          {b.bankLabel}
                        </td>
                        <td className="py-2.5 px-2 text-right">{b.authoredCount}</td>
                        <td className="py-2.5 px-2 text-right">{b.completeDraftsCount}</td>
                        <td className="py-2.5 px-2 text-right text-amber-700 dark:text-amber-400">
                          {b.excludedCount}
                        </td>
                        <td className="py-2.5 px-2 text-right font-bold text-emerald-700 dark:text-emerald-400">
                          {b.betaAccessEligibleCount}
                        </td>
                        <td className="py-2.5 pl-2 text-right text-slate-500">{b.publishedCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
       * TAB 3: USER ACCESS MANAGEMENT & STRICT RBAC
       * =================================================================== */}
      {tab === 'users-rbac' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="search"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder="Search by name, email, or institution..."
              className="flex-1 min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] text-xs"
            />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] text-xs"
            >
              <option value="ALL">All Roles</option>
              <option value="PRIMARY_ADMINISTRATOR">Primary Admin</option>
              <option value="DELEGATED_ADMINISTRATOR">Delegated Admin</option>
              <option value="CLINICAL_REVIEWER">Clinical Reviewer</option>
              <option value="LEARNER">Learner</option>
              <option value="PENDING_USER">Pending</option>
              <option value="SUSPENDED_USER">Suspended</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] text-xs"
            >
              <option value="ALL">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="space-y-3">
            {filteredUsers.map((u) => {
              const isPrimaryRow = u.role === 'PRIMARY_ADMINISTRATOR';
              const isBusy = busyUid === u.uid;
              return (
                <div
                  key={u.uid}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#091426] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#0B1F3A] dark:text-white">
                      <span>{u.displayName}</span>
                      <span className="text-xs font-normal text-slate-500">{u.email}</span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      Role: <strong className="text-[#0B1F3A] dark:text-slate-200">{u.role.replace(/_/g, ' ')}</strong> · Status:{' '}
                      <strong>{u.accessStatus}</strong> · Clinical Reviewer:{' '}
                      <strong>{u.clinicalReviewerAppointed ? 'Appointed' : 'Not appointed'}</strong>
                    </div>
                    <div className="text-[11px] text-slate-500 tabular-nums">
                      Attempts: {u.totalBetaAttempts} · Sessions: {u.totalPracticeSessionsCompleted} · Last login: {u.lastLoginAtIso.slice(0, 10)}
                      {u.institution ? ` · ${u.institution}` : ''}
                      {u.trainingLevel ? ` · ${u.trainingLevel}` : ''}
                    </div>
                    {u.accessRequestNote && (
                      <p className="text-xs text-amber-800 dark:text-amber-300">
                        Request note: &ldquo;{u.accessRequestNote}&rdquo;
                      </p>
                    )}
                    {u.delegatedPermissions.length > 0 && !isPrimaryRow && (
                      <p className="text-[11px] text-slate-500">
                        Delegated: {u.delegatedPermissions.map((p) => DELEGATED_PERMISSION_LABELS[p]).join(', ')}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isPrimaryRow ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        <ShieldCheck className="w-4 h-4" />
                        Immutable Primary Admin
                      </span>
                    ) : (
                      <>
                        {u.accessStatus === 'pending' && (
                          <>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleUserAction(u.uid, { action: 'approve' })}
                              className="min-h-[34px] inline-flex items-center gap-1 px-3 py-1 rounded-md bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              Approve
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleUserAction(u.uid, { action: 'reject' })}
                              className="min-h-[34px] px-3 py-1 rounded-md border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 text-xs font-semibold cursor-pointer"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {u.accessStatus === 'active' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleUserAction(u.uid, { action: 'suspend' })}
                            className="min-h-[34px] inline-flex items-center gap-1 px-3 py-1 rounded-md border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 text-xs font-semibold cursor-pointer"
                          >
                            <UserX className="w-3.5 h-3.5" />
                            Suspend
                          </button>
                        )}

                        {u.accessStatus === 'suspended' && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleUserAction(u.uid, { action: 'restore' })}
                            className="min-h-[34px] px-3 py-1 rounded-md bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                          >
                            Restore Access
                          </button>
                        )}

                        {isPrimaryAdmin && u.accessStatus === 'active' && (
                          <>
                            {u.role === 'DELEGATED_ADMINISTRATOR' ? (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  void handleUserAction(u.uid, { action: 'revoke_delegated_admin' })
                                }
                                className="min-h-[34px] px-3 py-1 rounded-md border border-amber-400 text-amber-800 dark:text-amber-300 text-xs font-semibold cursor-pointer"
                              >
                                Revoke Delegated Admin
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  void handleUserAction(u.uid, {
                                    action: 'set_role',
                                    role: 'DELEGATED_ADMINISTRATOR',
                                    delegatedPermissions: [
                                      'manage_invitations',
                                      'approve_learners',
                                      'triage_question_reports',
                                    ],
                                  })
                                }
                                className="min-h-[34px] px-3 py-1 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                              >
                                Delegate Admin
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleUserAction(u.uid, {
                                  action: 'set_clinical_reviewer',
                                  appointed: !u.clinicalReviewerAppointed,
                                })
                              }
                              className="min-h-[34px] px-3 py-1 rounded-md border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                            >
                              {u.clinicalReviewerAppointed
                                ? 'Revoke Clinical Reviewer'
                                : 'Appoint Clinical Reviewer'}
                            </button>
                          </>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =====================================================================
       * TAB 4: COMMUNITY REPORTS QUEUE & AGGREGATE LEARNER ANALYTICS
       * =================================================================== */}
      {tab === 'reports-analytics' && (
        <div className="space-y-6">
          {/* Community Question Reports Triage Queue */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <MessageSquareWarning className="w-4 h-4 text-amber-600" />
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  Community Question Reports Queue ({filteredReports.length})
                </h3>
              </div>
              <select
                value={reportFilter}
                onChange={(e) => setReportFilter(e.target.value)}
                className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] text-xs"
              >
                <option value="ALL">All Statuses</option>
                <option value="open">Open</option>
                <option value="under_review">Under Review</option>
                <option value="resolved">Resolved</option>
                <option value="dismissed">Dismissed</option>
              </select>
            </div>

            {filteredReports.length === 0 ? (
              <p className="text-xs text-slate-500">No community question reports match this filter.</p>
            ) : (
              <div className="space-y-3">
                {filteredReports.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-4 text-xs space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#0B1F3A] dark:text-white">
                        {r.id} · {r.questionCode} ({r.bankKey}) · {COMMUNITY_REPORT_CATEGORY_LABELS[r.category]}
                      </span>
                      <span className="uppercase tracking-wider font-semibold text-slate-600 dark:text-slate-300">
                        {r.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">{r.comment || 'No additional comment provided.'}</p>
                    <p className="text-[11px] text-slate-500">
                      Reported by {r.reportedByDisplayName} ({r.reportedByEmail || 'verified learner'}) on {r.createdAtIso.slice(0, 10)}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 pt-1">
                      <input
                        type="text"
                        value={triageNotes[r.id] ?? r.resolutionNote ?? ''}
                        onChange={(e) =>
                          setTriageNotes((prev) => ({ ...prev, [r.id]: e.target.value }))
                        }
                        placeholder="Resolution note for audit log..."
                        className="flex-1 min-h-[36px] px-2.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs"
                      />
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleTriageReport(r.id, 'under_review')}
                          className="min-h-[36px] px-2.5 rounded-md border border-amber-400 text-amber-800 dark:text-amber-300 font-semibold cursor-pointer"
                        >
                          Under Review
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleTriageReport(r.id, 'resolved')}
                          className="min-h-[36px] px-2.5 rounded-md bg-emerald-700 text-white font-semibold cursor-pointer"
                        >
                          Resolve
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleTriageReport(r.id, 'dismissed')}
                          className="min-h-[36px] px-2.5 rounded-md border border-slate-300 dark:border-slate-700 font-semibold cursor-pointer"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Anonymised Aggregate Learner Analytics */}
          {analytics && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                    Aggregate Learner Analytics (Anonymised · Admin Previews Excluded)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Minimum sample-size safeguard: {analytics.minSampleSizeSafeguard} attempts required before ranking missed items.
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  DAU: {analytics.summary.dailyActiveLearners} · WAU: {analytics.summary.weeklyActiveLearners}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs tabular-nums">
                <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-3 border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Learner Attempts</div>
                  <div className="text-lg font-bold mt-0.5">{analytics.summary.totalLearnerAttempts}</div>
                </div>
                <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-3 border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Practice Sessions</div>
                  <div className="text-lg font-bold mt-0.5">{analytics.summary.totalPracticeSessions}</div>
                </div>
                <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-3 border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Completion Rate</div>
                  <div className="text-lg font-bold mt-0.5">
                    {analytics.summary.practiceCompletionRatePct !== null
                      ? `${analytics.summary.practiceCompletionRatePct}%`
                      : 'No data yet'}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-3 border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Revision Engagement</div>
                  <div className="text-lg font-bold mt-0.5">
                    {analytics.summary.revisionEngagementPct !== null
                      ? `${analytics.summary.revisionEngagementPct}%`
                      : 'No data yet'}
                  </div>
                </div>
              </div>

              {analytics.resourceHealth.warnings.length > 0 && (
                <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                  {analytics.resourceHealth.warnings.map((w, i) => (
                    <p key={i}>{w}</p>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <h4 className="font-bold text-[#0B1F3A] dark:text-white">9-Bank Utilisation</h4>
                  <div className="space-y-1.5 tabular-nums">
                    {analytics.bankUtilisation.map((b) => (
                      <div key={b.bankKey} className="flex items-center justify-between">
                        <span className="text-slate-600 dark:text-slate-300">{b.bankLabel}</span>
                        <span className="font-semibold">
                          {b.attempts} attempts · {b.eligibleCount} eligible
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <h4 className="font-bold text-[#0B1F3A] dark:text-white">
                    Most Missed Questions (≥ {analytics.minSampleSizeSafeguard} attempts)
                  </h4>
                  {analytics.mostMissedQuestions.length === 0 ? (
                    <p className="text-slate-500">
                      Awaiting at least {analytics.minSampleSizeSafeguard} non-admin learner attempts per item.
                    </p>
                  ) : (
                    <div className="space-y-1.5 tabular-nums">
                      {analytics.mostMissedQuestions.slice(0, 8).map((q) => (
                        <div key={q.questionId} className="flex items-center justify-between">
                          <span className="font-mono text-slate-600 dark:text-slate-300 truncate pr-2">
                            {q.questionId}
                          </span>
                          <span className="font-semibold text-rose-700 dark:text-rose-400">
                            {q.missRatePct}% missed ({q.attempts})
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
