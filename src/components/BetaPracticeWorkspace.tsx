import { ClinicalLoopGif, clinicalLoopGifSource } from './ClinicalLoopGif';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Copy,
  ExternalLink,
  Flag,
  HelpCircle,
  MessageSquarePlus,
  Play,
  RotateCcw,
  Send,
  SlidersHorizontal,
  StickyNote,
  Timer,
  X,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { CARDIOLOGY_CURRICULUM_DOMAINS } from '../data/cardiologyCurriculum';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../data/cardiologyGuidelinesRegistry';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../data/cardiologyTrialsRegistry';
import type { CardiologyTopic } from '../types/cardiology';
import {
  COMMUNITY_REPORT_CATEGORY_LABELS,
  EDUCATIONAL_BETA_NOTICE,
  type BetaPracticeSessionCreateInput,
  type CommunityQuestionReportRecord,
  type CommunityReportCategory,
} from '../types/sharedBeta';
import type {
  PracticeCompletionReason,
  PracticeSessionPoolPreview,
  UnifiedBankKey,
  UnifiedDeckFilter,
  UnifiedExamCompletionReport,
  UnifiedExamMode,
  UnifiedExamPreset,
  UnifiedExamSessionPayload,
  UnifiedQuestionGradingFeedback,
} from '../types/unifiedExam';

export type PracticeBuilderTab = 'quick' | 'timed' | 'custom';

const BANK_OPTIONS: Array<{ key: UnifiedBankKey; label: string }> = [
  { key: 'general', label: 'General Cardiology' },
  { key: 'ecg', label: 'ECG Masterclass' },
  { key: 'echo', label: 'Echocardiography' },
  { key: 'angio', label: 'Angiography & PCI' },
  { key: 'cmr', label: 'Cardiac MRI' },
  { key: 'ct', label: 'Cardiac CT' },
  { key: 'haemodynamics', label: 'Haemodynamics' },
  { key: 'integratedCases', label: 'Integrated Cases' },
  { key: 'evidence', label: 'Guidelines & Trials' },
];

const ALL_BANK_KEYS: UnifiedBankKey[] = BANK_OPTIONS.map((b) => b.key);

interface PresetCardConfig {
  id: UnifiedExamPreset;
  tab: 'quick' | 'timed';
  title: string;
  subtitle: string;
  count: number;
  durationMinutes: number | null;
  mode: UnifiedExamMode;
  banks: UnifiedBankKey[];
}

const PRESET_CARDS: PresetCardConfig[] = [
  {
    id: 'quick_20',
    tab: 'quick',
    title: 'Mixed Quick Practice (20 questions)',
    subtitle: 'Tutor mode · Untimed · Immediate explanations across all nine banks',
    count: 20,
    durationMinutes: null,
    mode: 'tutor',
    banks: ALL_BANK_KEYS,
  },
  {
    id: 'daily_challenge',
    tab: 'quick',
    title: 'Daily Challenge (10 questions)',
    subtitle: 'Tutor mode · Untimed · Mixed set refreshed daily (UTC)',
    count: 10,
    durationMinutes: null,
    mode: 'tutor',
    banks: ALL_BANK_KEYS,
  },
  {
    id: 'adaptive_mastery',
    tab: 'quick',
    title: 'Progressive Difficulty (25 questions)',
    subtitle: 'Tutor mode · Untimed · Foundation to Specialist progression',
    count: 25,
    durationMinutes: null,
    mode: 'tutor',
    banks: ALL_BANK_KEYS,
  },
  {
    id: 'multimodal_gauntlet',
    tab: 'quick',
    title: 'Visual & Imaging Mix (40 questions)',
    subtitle: 'Tutor mode · Untimed · ECG, Echo, Angio, CMR, CT, Haemodynamics, Cases',
    count: 40,
    durationMinutes: null,
    mode: 'tutor',
    banks: ['ecg', 'echo', 'angio', 'cmr', 'ct', 'haemodynamics', 'integratedCases'],
  },
  {
    id: 'eecc_mock',
    tab: 'timed',
    title: 'EECC-Style Timed Block (120 questions)',
    subtitle: 'Timed practice · 180 min countdown · Answers revealed at review only',
    count: 120,
    durationMinutes: 180,
    mode: 'timed_exam',
    banks: ALL_BANK_KEYS,
  },
  {
    id: 'acc_aha_mock',
    tab: 'timed',
    title: 'ACC/AHA-Style Timed Block (100 questions)',
    subtitle: 'Timed practice · 150 min countdown · Answers revealed at review only',
    count: 100,
    durationMinutes: 150,
    mode: 'timed_exam',
    banks: ALL_BANK_KEYS,
  },
];

const REPORT_CATEGORIES = Object.keys(
  COMMUNITY_REPORT_CATEGORY_LABELS
) as CommunityReportCategory[];

const GUIDELINES_BY_ID = new Map(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => [g.id, g]));
const TRIALS_BY_ID = new Map(CARDIOLOGY_TRIALS_REGISTRY.map((t) => [t.id, t]));

function formatCountdown(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface StructuredRationaleProps {
  questionId: string;
  learnerSafeCode: string;
  options: [string, string, string, string, string];
  correctIndex: number;
  selectedIndex: number | null;
  status: 'correct' | 'incorrect' | 'unanswered';
  diagnosticTitle: string;
  examinationPearl?: string;
  correctAnswerExplanation: string;
  clinicalManagementImplications?: string;
  commonExaminationTrap?: string;
  incorrectOptionExplanations?: Record<'0' | '1' | '2' | '3' | '4', string>;
  guidelineReferenceIds?: string[];
  trialReferenceIds?: string[];
  canReportDirectly: boolean;
  onOpenReportModal?: () => void;
}

const StructuredRationalePanel: React.FC<StructuredRationaleProps> = ({
  questionId,
  learnerSafeCode,
  options,
  selectedIndex,
  correctIndex,
  status,
  diagnosticTitle,
  examinationPearl,
  correctAnswerExplanation,
  clinicalManagementImplications,
  commonExaminationTrap,
  incorrectOptionExplanations,
  guidelineReferenceIds = [],
  trialReferenceIds = [],
  canReportDirectly,
  onOpenReportModal,
}) => {
  const [showDistractors, setShowDistractors] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const distractorEntries = useMemo(() => {
    if (!incorrectOptionExplanations) return [];
    const list: Array<{ idx: number; letter: string; optionText: string; rationale: string }> = [];
    for (let i = 0; i < options.length; i += 1) {
      if (i === correctIndex) continue;
      const text = incorrectOptionExplanations[String(i) as '0' | '1' | '2' | '3' | '4'];
      if (text && text.trim()) {
        list.push({
          idx: i,
          letter: String.fromCharCode(65 + i),
          optionText: options[i],
          rationale: text.trim(),
        });
      }
    }
    return list;
  }, [correctIndex, incorrectOptionExplanations, options]);

  const resolvedGuidelines = useMemo(
    () =>
      guidelineReferenceIds.map((id) => {
        const entry = GUIDELINES_BY_ID.get(id);
        return {
          id,
          label: entry ? `${entry.organization} ${entry.publicationYear}: ${entry.title}` : id,
          url: entry?.officialUrl,
        };
      }),
    [guidelineReferenceIds]
  );

  const resolvedTrials = useMemo(
    () =>
      trialReferenceIds.map((id) => {
        const entry = TRIALS_BY_ID.get(id);
        return {
          id,
          label: entry ? `${entry.name} (${entry.journal}, ${entry.publicationYear})` : id,
          url: entry?.doi ? `https://doi.org/${entry.doi}` : undefined,
        };
      }),
    [trialReferenceIds]
  );

  const selectedDistractor = status === 'incorrect'
    ? distractorEntries.find((entry) => entry.idx === selectedIndex)
    : undefined;

  const handleCopyQuestionId = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(questionId);
      }
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  };

  return (
    <div
      aria-label="Answer rationale"
      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-[#091426] p-4 sm:p-5 space-y-4 text-xs sm:text-sm"
    >
      {/* 1. Key Teaching Point First */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#9F1239] dark:text-rose-400">
            Key teaching point
          </span>
          <span
            className={`text-xs font-bold ${
              status === 'correct'
                ? 'text-emerald-700 dark:text-emerald-400'
                : status === 'incorrect'
                  ? 'text-rose-700 dark:text-rose-400'
                  : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            {status === 'correct'
              ? 'Correct'
              : status === 'incorrect'
                ? 'Incorrect'
                : 'Unanswered (Skipped)'}
          </span>
        </div>
        <p className="font-semibold text-[#0B1F3A] dark:text-white leading-snug">
          {examinationPearl?.trim() || diagnosticTitle}
        </p>
        {examinationPearl?.trim() && diagnosticTitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400">{diagnosticTitle}</p>
        )}
      </div>

      {selectedDistractor && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 dark:border-rose-900 dark:bg-rose-950/30">
          <h4 className="text-xs font-semibold text-rose-900 dark:text-rose-200">
            Why your answer ({selectedDistractor.letter}) was incorrect
          </h4>
          <p className="mt-1 text-slate-700 dark:text-slate-300">{selectedDistractor.rationale}</p>
        </div>
      )}

      {/* 2. Detailed Explanation */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-2">
        <h4 className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
          Detailed explanation
        </h4>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          {correctAnswerExplanation}
        </p>
        {clinicalManagementImplications && clinicalManagementImplications.trim() && (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            <strong className="text-[#0B1F3A] dark:text-slate-200">Clinical management: </strong>
            {clinicalManagementImplications}
          </p>
        )}
        {commonExaminationTrap && commonExaminationTrap.trim() && (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            <strong className="text-[#0B1F3A] dark:text-slate-200">Common trap: </strong>
            {commonExaminationTrap}
          </p>
        )}
      </div>

      {/* 3. Distractor Rationales */}
      {distractorEntries.length > 0 && (
        <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-2">
          <button
            type="button"
            aria-expanded={showDistractors}
            onClick={() => setShowDistractors((v) => !v)}
            className="w-full flex items-center justify-between text-left text-xs font-semibold text-[#0B1F3A] dark:text-white hover:text-[#9F1239] dark:hover:text-rose-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
          >
            <span>Why the other answers are incorrect ({distractorEntries.length} options)</span>
            {showDistractors ? (
              <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
          </button>

          {showDistractors && (
            <ul className="space-y-2 pt-1 text-xs">
              {distractorEntries.map((entry) => (
                <li
                  key={entry.idx}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-3 space-y-1"
                >
                  <p className="font-semibold text-[#0B1F3A] dark:text-slate-100">
                    {entry.letter}. {entry.optionText}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {entry.rationale}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* 4. Sources */}
      {(resolvedGuidelines.length > 0 || resolvedTrials.length > 0) && (
        <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-1.5">
          <h4 className="text-xs font-semibold text-[#0B1F3A] dark:text-white">Sources</h4>
          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
            {resolvedGuidelines.map((g) => (
              <li key={g.id} className="flex items-start gap-1.5">
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                {g.url ? (
                  <a
                    href={g.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0B1F3A] dark:text-sky-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
                  >
                    <span>{g.label}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <span>{g.label}</span>
                )}
              </li>
            ))}
            {resolvedTrials.map((t) => (
              <li key={t.id} className="flex items-start gap-1.5">
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                {t.url ? (
                  <a href={t.url} target="_blank" rel="noopener noreferrer" className="underline">
                    {t.label}
                  </a>
                ) : (
                  <span>{t.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 5. Review Details: Question ID + Report Issue */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono" data-testid="rationale-question-id">
            Question ID: {questionId}
          </span>
          {learnerSafeCode && learnerSafeCode !== questionId && (
            <span className="font-mono text-slate-400">({learnerSafeCode})</span>
          )}
          <button
            type="button"
            onClick={() => void handleCopyQuestionId()}
            aria-label={`Copy question ID ${questionId}`}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#9F1239] dark:hover:text-rose-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded px-1"
          >
            {copiedId ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" aria-hidden="true" />
                <span>Copy ID</span>
              </>
            )}
          </button>
        </div>

        {canReportDirectly && onOpenReportModal && (
          <button
            type="button"
            onClick={onOpenReportModal}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#9F1239] dark:hover:text-rose-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Report issue</span>
          </button>
        )}
      </div>
    </div>
  );
};

interface BetaPracticeWorkspaceProps {
  initialDeckFilter?: UnifiedDeckFilter;
  initialPracticeTab?: PracticeBuilderTab;
}

export const BetaPracticeWorkspace: React.FC<BetaPracticeWorkspaceProps> = ({
  initialDeckFilter,
  initialPracticeTab = 'quick',
}) => {
  const {
    user,
    betaAccess,
    publicGuestStatus,
    ensureGuestSessionToken,
    clearGuestSessionToken,
    qbankLaunchFilter,
    clearQBankLaunchFilter,
    attempts,
    recordQuestionAttempt,
    toggleQuestionBookmark,
    toggleQuestionFlag,
    savePersonalNote,
    completeExamSession,
    activeBetaSession,
    saveActiveBetaSession,
  } = useCardiology();

  const useAuthenticatedBeta = Boolean(user && betaAccess?.permissions.canAccessBetaLearning);
  const publicGuestEnabled = publicGuestStatus ? publicGuestStatus.publicGuestAccessEnabled : true;
  const canPractice = useAuthenticatedBeta || publicGuestEnabled;

  const [builderTab, setBuilderTab] = useState<PracticeBuilderTab>(
    initialDeckFilter ? 'custom' : initialPracticeTab
  );
  const [moreFiltersOpen, setMoreFiltersOpen] = useState<boolean>(Boolean(initialDeckFilter));

  const [selectedBanks, setSelectedBanks] = useState<UnifiedBankKey[]>(ALL_BANK_KEYS);
  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');
  const [mode, setMode] = useState<UnifiedExamMode>('tutor');
  const [deckFilter, setDeckFilter] = useState<UnifiedDeckFilter>(initialDeckFilter || 'all');
  const [difficulty, setDifficulty] = useState<
    'ALL' | 'Foundation' | 'Advanced' | 'Specialist / Board Examination'
  >('ALL');
  const [questionCount, setQuestionCount] = useState<number>(20);

  // Live custom pool preview (auto-updates as filters change)
  const [customPreview, setCustomPreview] = useState<PracticeSessionPoolPreview | null>(null);
  const [customPreviewLoading, setCustomPreviewLoading] = useState(false);

  // Preset pre-launch confirmation preview (for Timed / Quick presets)
  const [pendingLaunchPayload, setPendingLaunchPayload] =
    useState<BetaPracticeSessionCreateInput | null>(null);
  const [launchPreview, setLaunchPreview] = useState<PracticeSessionPoolPreview | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  const [sessionPayload, setSessionPayload] = useState<
    (UnifiedExamSessionPayload & { betaNotice?: string; resultLabel?: string }) | null
  >(null);
  const [sessionChannel, setSessionChannel] = useState<'auth' | 'guest'>('guest');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const autoSubmittedSessionRef = useRef<string | null>(null);
  const autoLaunchHandledRef = useRef<boolean>(false);

  const [completionReport, setCompletionReport] = useState<
    (UnifiedExamCompletionReport & { betaNotice?: string; resultLabel?: string }) | null
  >(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'incorrect' | 'unanswered'>(
    'all'
  );
  const [focusedReviewIdx, setFocusedReviewIdx] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);
  const [submittingAnswer, setSubmittingAnswer] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fullBankPractice, setFullBankPractice] = useState(false);
  const [questionStartMs, setQuestionStartMs] = useState<number>(Date.now());
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  // Community Question Reporting modal & learner's own reports (authenticated mode)
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportCategory, setReportCategory] =
    useState<CommunityReportCategory>('ambiguous_question');
  const [reportComment, setReportComment] = useState('');
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [reportToast, setReportToast] = useState<string | null>(null);
  const [myReports, setMyReports] = useState<CommunityQuestionReportRecord[]>([]);
  const [showMyReports, setShowMyReports] = useState(false);

  const eligibleByBank = useMemo(() => {
    if (useAuthenticatedBeta && betaAccess?.accessibleCounts.byBank) {
      return betaAccess.accessibleCounts.byBank;
    }
    if (publicGuestStatus?.catalogOverview.banks) {
      const map = {} as Record<UnifiedBankKey, number>;
      for (const b of publicGuestStatus.catalogOverview.banks) {
        map[b.bankKey] = b.eligibleBetaCount;
      }
      return map;
    }
    return undefined;
  }, [betaAccess, publicGuestStatus, useAuthenticatedBeta]);

  const totalBetaEligible = useAuthenticatedBeta
    ? betaAccess?.accessibleCounts.totalBetaEligible || 0
    : publicGuestStatus?.catalogOverview.totalBetaEligibleDrafts ?? 3008;

  // Strictly only answered-incorrect items belong to the previously incorrect deck
  const priorIncorrectIds = useMemo(
    () =>
      Object.values(attempts)
        .filter((a) => a.attemptCount > 0 && a.selectedIndex >= 0 && !a.isCorrect)
        .map((a) => a.questionId),
    [attempts]
  );
  const priorAttemptedIds = useMemo(
    () =>
      Object.values(attempts)
        .filter((a) => a.attemptCount > 0 && a.selectedIndex >= 0)
        .map((a) => a.questionId),
    [attempts]
  );
  const bookmarkedIds = useMemo(
    () =>
      Object.values(attempts)
        .filter((a) => a.bookmarked)
        .map((a) => a.questionId),
    [attempts]
  );

  const practiceFetch = useCallback(
    async (
      channel: 'auth' | 'guest',
      pathSuffix: string,
      init: RequestInit
    ): Promise<Response> => {
      if (channel === 'auth') {
        if (!user) throw new Error('Sign in required.');
        const idToken = await user.getIdToken();
        return fetch(`/api/cardiology/beta${pathSuffix}`, {
          ...init,
          headers: {
            ...(init.headers || {}),
            Authorization: `Bearer ${idToken}`,
          },
        });
      }
      let token = await ensureGuestSessionToken();
      if (!token) {
        throw new Error('Unable to initialise a temporary guest practice session.');
      }
      const res = await fetch(`/api/cardiology/public-guest${pathSuffix}`, {
        ...init,
        headers: {
          ...(init.headers || {}),
          'X-Cardiology-Guest-Token': token,
        },
      });
      if (res.status === 401) {
        clearGuestSessionToken();
        token = await ensureGuestSessionToken();
        if (token) {
          return fetch(`/api/cardiology/public-guest${pathSuffix}`, {
            ...init,
            headers: {
              ...(init.headers || {}),
              'X-Cardiology-Guest-Token': token,
            },
          });
        }
      }
      return res;
    },
    [clearGuestSessionToken, ensureGuestSessionToken, user]
  );

  const buildSessionRequestPayload = useCallback(
    (opts?: {
      preset?: UnifiedExamPreset;
      countOverride?: number;
    }): BetaPracticeSessionCreateInput => {
      const preset: UnifiedExamPreset = opts?.preset || 'custom';
      if (preset !== 'custom') {
        const presetCard = PRESET_CARDS.find((p) => p.id === preset);
        return {
          preset,
          mode: presetCard?.mode || 'tutor',
          banks: presetCard?.banks || ALL_BANK_KEYS,
          difficulty: 'ALL',
          deckFilter: 'all',
          questionCount: presetCard?.count,
          durationMinutes: presetCard?.durationMinutes ?? undefined,
        };
      }
      return {
        preset: 'custom',
        mode,
        banks: selectedBanks,
        topics: selectedTopic !== 'ALL' ? [selectedTopic] : undefined,
        difficulty,
        deckFilter,
        questionCount: opts?.countOverride ?? questionCount,
        priorIncorrectIds,
        priorAttemptedIds,
        bookmarkedIds,
      };
    },
    [
      bookmarkedIds,
      deckFilter,
      difficulty,
      mode,
      priorAttemptedIds,
      priorIncorrectIds,
      questionCount,
      selectedBanks,
      selectedTopic,
    ]
  );

  const startSessionWithPayload = useCallback(
    async (
      payload: BetaPracticeSessionCreateInput,
      overrideQuestionCount?: number,
      launchFullBank = false
    ) => {
      if (!canPractice) return;
      const channel: 'auth' | 'guest' = useAuthenticatedBeta ? 'auth' : 'guest';
      const finalPayload: BetaPracticeSessionCreateInput =
        typeof overrideQuestionCount === 'number' && payload.preset === 'custom'
          ? { ...payload, questionCount: overrideQuestionCount }
          : payload;

      setError(null);
      setLoading(true);
      try {
        const res = await practiceFetch(channel, '/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(finalPayload),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Unable to start educational practice session.');
          return;
        }
        setCompletionReport(null);
        setFocusedReviewIdx(null);
        setReviewFilter('all');
        setFullBankPractice(launchFullBank);
        setSessionChannel(channel);
        setSessionPayload(data);
        setCurrentIdx(0);
        setLaunchPreview(null);
        setPendingLaunchPayload(null);
        autoSubmittedSessionRef.current = null;
        if (data.session?.deadlineIso) {
          const secs = Math.max(
            0,
            Math.ceil((Date.parse(data.session.deadlineIso) - Date.now()) / 1000)
          );
          setRemainingSeconds(secs);
        } else {
          setRemainingSeconds(null);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to start practice session.');
      } finally {
        setLoading(false);
      }
    },
    [canPractice, practiceFetch, useAuthenticatedBeta]
  );

  const startFullBankPractice = useCallback(() => {
    void startSessionWithPayload({
      preset: 'custom',
      mode: 'tutor',
      banks: ALL_BANK_KEYS,
      deckFilter: 'unanswered',
      questionCount: 40,
      priorAttemptedIds,
    }, undefined, true);
  }, [priorAttemptedIds, startSessionWithPayload]);

  const restoreActiveBetaSession = useCallback(() => {
    if (!activeBetaSession || !activeBetaSession.payload) return;
    const restored = activeBetaSession.payload as UnifiedExamSessionPayload & {
      betaNotice?: string;
      resultLabel?: string;
    };
    if (!restored.session || !Array.isArray(restored.questions) || restored.questions.length === 0) {
      saveActiveBetaSession(null);
      return;
    }
    setCompletionReport(null);
    setFocusedReviewIdx(null);
    setSessionChannel(activeBetaSession.sessionChannel || 'guest');
    setFullBankPractice(Boolean(activeBetaSession.fullBankPractice));
    setSessionPayload(restored);
    setCurrentIdx(Math.min(activeBetaSession.currentIdx || 0, restored.questions.length - 1));
    if (restored.session.deadlineIso) {
      const secs = Math.max(
        0,
        Math.ceil((Date.parse(restored.session.deadlineIso) - Date.now()) / 1000)
      );
      setRemainingSeconds(secs);
    } else {
      setRemainingSeconds(null);
    }
  }, [activeBetaSession, saveActiveBetaSession]);

  // Persist active unfinished session so Home shows a live Resume button
  useEffect(() => {
    if (sessionPayload && !completionReport && !sessionPayload.session.completed) {
      saveActiveBetaSession({
        sessionId: sessionPayload.session.sessionId,
        title: sessionPayload.session.title,
        mode: sessionPayload.session.mode,
        totalQuestions: sessionPayload.questions.length,
        answeredCount: sessionPayload.session.answeredCount,
        currentIdx,
        sessionChannel,
        fullBankPractice,
        payload: sessionPayload,
        updatedAtMs: Date.now(),
      });
    }
  }, [completionReport, currentIdx, fullBankPractice, saveActiveBetaSession, sessionChannel, sessionPayload]);

  // Handle cross-view launch filters (Home 1-click Start practice, Resume, Modality -> Practice Bank)
  useEffect(() => {
    if (!qbankLaunchFilter) return;

    if (qbankLaunchFilter.resumeBetaSession) {
      clearQBankLaunchFilter();
      restoreActiveBetaSession();
      return;
    }

    if (qbankLaunchFilter.autoStartFullBank || qbankLaunchFilter.autoStartQuickPractice) {
      clearQBankLaunchFilter();
      if (!autoLaunchHandledRef.current && canPractice) {
        autoLaunchHandledRef.current = true;
        if (qbankLaunchFilter.autoStartFullBank) {
          startFullBankPractice();
        } else {
          void startSessionWithPayload(buildSessionRequestPayload({ preset: 'quick_20' }));
        }
      }
      return;
    }

    if (qbankLaunchFilter.practiceTab) {
      setBuilderTab(qbankLaunchFilter.practiceTab);
    }
    if (qbankLaunchFilter.bank) {
      setSelectedBanks([qbankLaunchFilter.bank]);
      setBuilderTab('custom');
    }
    if (qbankLaunchFilter.topic) {
      setSelectedTopic(qbankLaunchFilter.topic);
      setMoreFiltersOpen(true);
      setBuilderTab('custom');
    }
    if (qbankLaunchFilter.status === 'incorrect') {
      setDeckFilter('incorrect');
      setMoreFiltersOpen(true);
      setBuilderTab('custom');
    } else if (qbankLaunchFilter.status === 'bookmarked') {
      setDeckFilter('bookmarked');
      setMoreFiltersOpen(true);
      setBuilderTab('custom');
    } else if (qbankLaunchFilter.status === 'unanswered') {
      setDeckFilter('unanswered');
      setMoreFiltersOpen(true);
      setBuilderTab('custom');
    } else if (qbankLaunchFilter.status === 'all') {
      setDeckFilter('all');
    }
    if (qbankLaunchFilter.mode === 'exam') {
      setMode('timed_exam');
    } else if (qbankLaunchFilter.mode === 'tutor') {
      setMode('tutor');
    }
    if (typeof qbankLaunchFilter.sessionSize === 'number') {
      setQuestionCount(Math.min(120, Math.max(1, qbankLaunchFilter.sessionSize)));
    }
    clearQBankLaunchFilter();
  }, [
    buildSessionRequestPayload,
    canPractice,
    clearQBankLaunchFilter,
    qbankLaunchFilter,
    restoreActiveBetaSession,
    startFullBankPractice,
    startSessionWithPayload,
  ]);

  useEffect(() => {
    if (initialDeckFilter) {
      setDeckFilter(initialDeckFilter);
      setMoreFiltersOpen(true);
      setBuilderTab('custom');
    }
  }, [initialDeckFilter]);

  // Live auto-refreshing matching count in Custom session builder
  useEffect(() => {
    if (!canPractice || builderTab !== 'custom' || sessionPayload || completionReport) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setCustomPreviewLoading(true);
      try {
        const channel: 'auth' | 'guest' = useAuthenticatedBeta ? 'auth' : 'guest';
        const payload = buildSessionRequestPayload({ preset: 'custom' });
        const res = await practiceFetch(channel, '/sessions/preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) return;
        const data = (await res.json()) as PracticeSessionPoolPreview;
        if (!cancelled) {
          setCustomPreview(data);
        }
      } catch {
        // non-fatal preview fallback
      } finally {
        if (!cancelled) setCustomPreviewLoading(false);
      }
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    builderTab,
    buildSessionRequestPayload,
    canPractice,
    completionReport,
    practiceFetch,
    sessionPayload,
    useAuthenticatedBeta,
  ]);

  const fetchMyReports = useCallback(async () => {
    if (!user || !useAuthenticatedBeta) return;
    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/cardiology/beta/reports/mine', {
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        setMyReports(Array.isArray(data.reports) ? data.reports : []);
      }
    } catch {
      // non-fatal
    }
  }, [useAuthenticatedBeta, user]);

  useEffect(() => {
    void fetchMyReports();
  }, [fetchMyReports]);

  const currentQuestion = sessionPayload?.questions[currentIdx] || null;
  const currentRecorded = currentQuestion
    ? sessionPayload?.recordedAnswers[currentQuestion.id]
    : undefined;

  useEffect(() => {
    if (!currentQuestion) return;
    setQuestionStartMs(Date.now());
    const existingNote = attempts[currentQuestion.id]?.personalNote || '';
    setNoteDraft(existingNote);
    setNoteOpen(Boolean(existingNote));
    setNoteSavedToast(false);
  }, [currentQuestion?.id]);

  const toggleBank = (key: UnifiedBankKey) => {
    setSelectedBanks((prev) => {
      if (prev.includes(key)) {
        return prev.length > 1 ? prev.filter((k) => k !== key) : prev;
      }
      return [...prev, key];
    });
  };

  const resetCustomFilters = () => {
    setSelectedBanks(ALL_BANK_KEYS);
    setSelectedTopic('ALL');
    setDeckFilter('all');
    setDifficulty('ALL');
    setError(null);
  };

  const requestPresetPreview = async (preset: UnifiedExamPreset) => {
    if (!canPractice) return;
    const channel: 'auth' | 'guest' = useAuthenticatedBeta ? 'auth' : 'guest';
    const payload = buildSessionRequestPayload({ preset });
    setError(null);
    setPreviewLoading(true);
    try {
      const res = await practiceFetch(channel, '/sessions/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to check matching question pool.');
        return;
      }
      setPendingLaunchPayload(payload);
      setLaunchPreview(data as PracticeSessionPoolPreview);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to preview session pool.');
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleSelectOption = async (optionIdx: number) => {
    if (!sessionPayload || !currentQuestion || submittingAnswer) return;
    if (sessionPayload.session.mode === 'tutor' && currentRecorded?.feedback) return;

    setSubmittingAnswer(true);
    setError(null);
    try {
      const res = await practiceFetch(
        sessionChannel,
        `/sessions/${encodeURIComponent(sessionPayload.session.sessionId)}/answer`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            questionId: currentQuestion.id,
            selectedIndex: optionIdx,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to submit answer.');
        return;
      }

      setSessionPayload((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          session: {
            ...prev.session,
            answeredCount: data.answeredCount ?? prev.session.answeredCount + 1,
          },
          recordedAnswers: {
            ...prev.recordedAnswers,
            [currentQuestion.id]: {
              selectedIndex: optionIdx,
              feedback: (data.feedback as UnifiedQuestionGradingFeedback | undefined) || undefined,
            },
          },
        };
      });

      if (data.feedback) {
        const elapsed = Math.max(1, Math.round((Date.now() - questionStartMs) / 1000));
        await recordQuestionAttempt({
          question: {
            id: currentQuestion.id,
            category: currentQuestion.category as CardiologyTopic,
            subcategory: currentQuestion.subcategory,
            difficulty: currentQuestion.difficulty,
            guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
            trialReferenceIds: data.feedback.trialReferenceIds || [],
            version: 1,
          },
          selectedIndex: optionIdx,
          isCorrect: Boolean(data.feedback.isCorrect),
          timeSpentSec: elapsed,
          modality: 'qbank',
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to grade answer.');
    } finally {
      setSubmittingAnswer(false);
    }
  };

  const handleCompleteSession = useCallback(
    async (reason: PracticeCompletionReason = 'manual_finish') => {
      if (!sessionPayload) return;
      setLoading(true);
      setError(null);
      try {
        const res = await practiceFetch(
          sessionChannel,
          `/sessions/${encodeURIComponent(sessionPayload.session.sessionId)}/complete`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reason }),
          }
        );
        const report = (await res.json()) as UnifiedExamCompletionReport & {
          betaNotice?: string;
          resultLabel?: string;
          error?: string;
        };
        if (!res.ok) {
          setError(report.error || 'Unable to complete session.');
          return;
        }
        saveActiveBetaSession(null);
        setCompletionReport(report);
        setFocusedReviewIdx(null);
        setReviewFilter('all');
        setRemainingSeconds(null);

        const answersMap: Record<string, number> = {};
        const avgTimePerItem = Math.max(
          5,
          Math.round((report.elapsedSeconds || 60) / Math.max(1, report.answeredCount || 1))
        );
        for (const item of report.items || []) {
          if (item.selectedIndex !== null && item.selectedIndex >= 0) {
            answersMap[item.questionId] = item.selectedIndex;
            const alreadyGradedInTutor = Boolean(
              sessionPayload.recordedAnswers[item.questionId]?.feedback
            );
            if (!alreadyGradedInTutor) {
              await recordQuestionAttempt({
                question: {
                  id: item.questionId,
                  category: item.category as CardiologyTopic,
                  subcategory: item.bankLabel,
                  difficulty: item.difficulty,
                  guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
                  trialReferenceIds: item.trialReferenceIds || [],
                  version: 1,
                },
                selectedIndex: item.selectedIndex,
                isCorrect: Boolean(item.isCorrect),
                timeSpentSec: avgTimePerItem,
                modality: 'qbank',
              });
            }
          }
        }

        const weakTopics = (report.byCategory || [])
          .filter(
            (c) =>
              c.answered > 0 &&
              (typeof c.attemptedAccuracyPct === 'number'
                ? c.attemptedAccuracyPct
                : Math.round((c.correct / c.answered) * 100)) < 70
          )
          .map((c) => c.label);

        await completeExamSession(
          {
            id: report.sessionId,
            title: `${report.title} (Educational Practice)`,
            mode:
              report.totalQuestions >= 120
                ? 'eecc_full'
                : report.totalQuestions >= 100
                  ? 'extended_100'
                  : report.totalQuestions >= 50
                    ? 'standard_50'
                    : report.totalQuestions <= 10
                      ? 'quick_10'
                      : 'custom_exam',
            score: report.correctCount,
            totalQuestions: report.totalQuestions,
            percentage: report.wholeBlockScorePct ?? report.scorePct,
            durationSec: report.elapsedSeconds,
            createdAtMs: Date.now(),
            topicStats: Object.fromEntries(
              (report.byCategory || [])
                .filter((c) => c.answered > 0)
                .map((c) => [c.label, { attempted: c.answered, correct: c.correct }])
            ),
          },
          weakTopics,
          answersMap
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to complete session.');
      } finally {
        setLoading(false);
      }
    },
    [
      completeExamSession,
      practiceFetch,
      recordQuestionAttempt,
      saveActiveBetaSession,
      sessionChannel,
      sessionPayload,
    ]
  );

  // Live countdown timer for timed_exam sessions with automatic submission upon expiry
  useEffect(() => {
    if (!sessionPayload || completionReport || sessionPayload.session.mode !== 'timed_exam') {
      return;
    }
    const deadlineIso = sessionPayload.session.deadlineIso;
    if (!deadlineIso) return;
    const deadlineMs = Date.parse(deadlineIso);
    if (!Number.isFinite(deadlineMs)) return;

    const tick = () => {
      const rem = Math.max(0, Math.ceil((deadlineMs - Date.now()) / 1000));
      setRemainingSeconds(rem);
      if (
        rem <= 0 &&
        autoSubmittedSessionRef.current !== sessionPayload.session.sessionId
      ) {
        autoSubmittedSessionRef.current = sessionPayload.session.sessionId;
        void handleCompleteSession('timer_expired');
      }
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [completionReport, handleCompleteSession, sessionPayload]);

  const handleSubmitCommunityReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !currentQuestion) return;
    setReportSubmitting(true);
    setReportToast(null);
    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/cardiology/beta/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          questionId: currentQuestion.id,
          bankKey: currentQuestion.bankKey,
          questionCode: currentQuestion.learnerSafeCode,
          category: reportCategory,
          comment: reportComment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to submit question report.');
        return;
      }
      setReportModalOpen(false);
      setReportComment('');
      setReportToast(`Report ${data.report?.id || ''} logged for clinical review.`);
      void fetchMyReports();
    } finally {
      setReportSubmitting(false);
    }
  };

  if (!canPractice) {
    return (
      <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-6 space-y-2">
        <h1 className="font-display text-lg font-bold text-amber-950 dark:text-amber-200">
          Public guest practice is currently paused
        </h1>
        <p className="text-sm text-amber-900 dark:text-amber-200/90">
          Reference guidelines, landmark trials, and clinical calculators remain available, or
          authorised users may sign in with Google from the Account &amp; Settings menu.
        </p>
      </div>
    );
  }

  /* ============================================================================
   * COMPLETION REPORT & FOCUSED QUESTION REVIEW VIEW
   * ========================================================================== */
  if (completionReport) {
    const incorrectCount =
      typeof completionReport.incorrectCount === 'number'
        ? completionReport.incorrectCount
        : Math.max(0, completionReport.answeredCount - completionReport.correctCount);
    const unansweredCount =
      typeof completionReport.unansweredCount === 'number'
        ? completionReport.unansweredCount
        : Math.max(0, completionReport.totalQuestions - completionReport.answeredCount);
    const attemptedAccuracyPct =
      typeof completionReport.attemptedAccuracyPct === 'number'
        ? completionReport.attemptedAccuracyPct
        : completionReport.answeredCount > 0
          ? Math.round((completionReport.correctCount / completionReport.answeredCount) * 100)
          : null;
    const wholeBlockScorePct =
      typeof completionReport.wholeBlockScorePct === 'number'
        ? completionReport.wholeBlockScorePct
        : completionReport.scorePct;

    const getItemStatus = (item: UnifiedExamCompletionReport['items'][number]) =>
      item.status ||
      (item.selectedIndex === null ? 'unanswered' : item.isCorrect ? 'correct' : 'incorrect');

    const filteredReviewItems = completionReport.items
      .map((item, originalIndex) => ({ item, originalIndex, status: getItemStatus(item) }))
      .filter((entry) => reviewFilter === 'all' || entry.status === reviewFilter);

    // Focused single-question review mode
    if (focusedReviewIdx !== null && completionReport.items[focusedReviewIdx]) {
      const reviewed = completionReport.items[focusedReviewIdx];
      const reviewedStatus = getItemStatus(reviewed);
      const isBookmarked = Boolean(attempts[reviewed.questionId]?.bookmarked);

      return (
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#9F1239] dark:text-rose-400">
                Reviewing question {focusedReviewIdx + 1} of {completionReport.items.length} ·{' '}
                {reviewed.bankLabel}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {reviewed.category} · {reviewed.difficulty}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  void toggleQuestionBookmark(
                    reviewed.questionId,
                    reviewed.category as CardiologyTopic
                  )
                }
                className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 rounded-lg border text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                  isBookmarked
                    ? 'border-[#9F1239] bg-rose-50 dark:bg-rose-950/30 text-[#9F1239] dark:text-rose-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>
              <button
                type="button"
                onClick={() => setFocusedReviewIdx(null)}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Return to Results</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 sm:p-6 space-y-5">
            <p className="text-sm sm:text-base text-[#0B1F3A] dark:text-slate-100 leading-relaxed whitespace-pre-line max-w-[70ch]">
              {reviewed.stem}
            </p>

            <div className="space-y-2">
              {reviewed.options.map((opt, optIdx) => {
                const isKey = reviewed.correctIndex === optIdx;
                const isSelected = reviewed.selectedIndex === optIdx;
                let cls =
                  'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-[#091426]';
                if (isKey) {
                  cls =
                    'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                } else if (isSelected && !isKey) {
                  cls =
                    'border-rose-500 bg-rose-50/90 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                }
                return (
                  <div
                    key={optIdx}
                    className={`rounded-lg border px-4 py-3 text-sm flex items-start justify-between gap-3 ${cls}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-bold font-mono shrink-0">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold">
                      {isKey && (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                          <span className="text-emerald-800 dark:text-emerald-300">
                            {isSelected ? 'Your choice · Correct' : 'Correct answer'}
                          </span>
                        </>
                      )}
                      {isSelected && !isKey && (
                        <>
                          <XCircle className="w-4 h-4 text-rose-600" aria-hidden="true" />
                          <span className="text-rose-800 dark:text-rose-300">
                            Your choice · Incorrect
                          </span>
                        </>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>

            <StructuredRationalePanel
              questionId={reviewed.questionId}
              learnerSafeCode={reviewed.learnerSafeCode}
              options={reviewed.options}
              correctIndex={reviewed.correctIndex}
              selectedIndex={reviewed.selectedIndex}
              status={reviewedStatus}
              diagnosticTitle={reviewed.diagnosticTitle}
              examinationPearl={reviewed.examinationPearl}
              correctAnswerExplanation={reviewed.correctAnswerExplanation}
              clinicalManagementImplications={reviewed.clinicalManagementImplications}
              commonExaminationTrap={reviewed.commonExaminationTrap}
              incorrectOptionExplanations={reviewed.incorrectOptionExplanations}
              guidelineReferenceIds={reviewed.guidelineReferenceIds}
              trialReferenceIds={reviewed.trialReferenceIds}
              canReportDirectly={false}
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <button
                type="button"
                disabled={focusedReviewIdx === 0}
                onClick={() => setFocusedReviewIdx((i) => (i !== null ? Math.max(0, i - 1) : 0))}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => setFocusedReviewIdx(null)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                Return to Results
              </button>
              <button
                type="button"
                disabled={focusedReviewIdx >= completionReport.items.length - 1}
                onClick={() =>
                  setFocusedReviewIdx((i) =>
                    i !== null ? Math.min(completionReport.items.length - 1, i + 1) : 0
                  )
                }
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] dark:bg-slate-200 text-white dark:text-[#0B1F3A] text-xs font-semibold disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {error && <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{error}</p>}
        {completionReport.completedReason === 'timer_expired' && (
          <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-xs text-rose-900 dark:text-rose-200 flex items-center gap-2">
            <Timer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              <strong>Time expired:</strong> Your timed practice block ended automatically at 00:00.
              All submitted answers have been graded below.
            </span>
          </div>
        )}

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Practice summary · Elapsed {Math.floor(completionReport.elapsedSeconds / 60)}m{' '}
                {completionReport.elapsedSeconds % 60}s · Educational practice
              </p>
              <h1 className="font-display text-xl font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                {fullBankPractice ? 'Full bank practice · Block review' : completionReport.title}
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {fullBankPractice && (
                <button
                  type="button"
                  disabled={loading}
                  onClick={startFullBankPractice}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#9F1239] text-white text-xs font-semibold disabled:opacity-50"
                >
                  {loading ? 'Starting…' : 'Continue with unanswered questions'}
                </button>
              )}
              <button
              type="button"
              onClick={() => {
                setCompletionReport(null);
                setSessionPayload(null);
                setFocusedReviewIdx(null);
              }}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>New practice session</span>
              </button>
            </div>
          </div>

          {/* Explicit Correct / Incorrect / Unanswered + Dual Denominator Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-4 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400">Attempted Accuracy</div>
              <div className="text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-1">
                {attemptedAccuracyPct !== null ? `${attemptedAccuracyPct}%` : '—'}
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-0.5">
                {completionReport.correctCount} / {completionReport.answeredCount} attempted
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-[#091426] p-4 border border-slate-200 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400">Whole-Block Result</div>
              <div className="text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-1">
                {wholeBlockScorePct}%
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-0.5">
                {completionReport.correctCount} / {completionReport.totalQuestions} whole block
              </div>
            </div>

            <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/20 p-4 border border-emerald-200 dark:border-emerald-900/60">
              <div className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                Correct
              </div>
              <div className="text-2xl font-bold font-display tabular-nums text-emerald-700 dark:text-emerald-400 mt-1">
                {completionReport.correctCount}
              </div>
              <div className="text-[11px] text-emerald-700/80 dark:text-emerald-400/80 mt-0.5">
                Answered correctly
              </div>
            </div>

            <div className="rounded-lg bg-rose-50/70 dark:bg-rose-950/20 p-4 border border-rose-200 dark:border-rose-900/60">
              <div className="text-xs text-rose-800 dark:text-rose-300 font-medium">Incorrect</div>
              <div className="text-2xl font-bold font-display tabular-nums text-rose-700 dark:text-rose-400 mt-1">
                {incorrectCount}
              </div>
              <div className="text-[11px] text-rose-700/80 dark:text-rose-400/80 mt-0.5">
                Added to incorrect deck
              </div>
            </div>

            <div className="rounded-lg bg-amber-50/70 dark:bg-amber-950/20 p-4 border border-amber-200 dark:border-amber-900/60 col-span-2 sm:col-span-1">
              <div className="text-xs text-amber-900 dark:text-amber-300 font-medium">
                Unanswered
              </div>
              <div className="text-2xl font-bold font-display tabular-nums text-amber-800 dark:text-amber-400 mt-1">
                {unansweredCount}
              </div>
              <div className="text-[11px] text-amber-800/80 dark:text-amber-400/80 mt-0.5">
                Excluded from weaknesses
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                Question review
              </h2>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                {(
                  [
                    { id: 'all', label: `All (${completionReport.totalQuestions})` },
                    { id: 'correct', label: `Correct (${completionReport.correctCount})` },
                    { id: 'incorrect', label: `Incorrect (${incorrectCount})` },
                    { id: 'unanswered', label: `Unanswered (${unansweredCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewFilter(tab.id)}
                    className={`px-2.5 py-1 rounded-md border font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                      reviewFilter === tab.id
                        ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-[#9F1239] dark:bg-[#9F1239]'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
              {filteredReviewItems.map(({ item, originalIndex, status }) => (
                <div
                  key={item.questionId}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2 bg-slate-50/70 dark:bg-[#091426]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#0B1F3A] dark:text-white">
                      Q{originalIndex + 1} · {item.bankLabel} · {item.questionId}
                    </span>
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-bold ${
                          status === 'correct'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : status === 'incorrect'
                              ? 'text-rose-700 dark:text-rose-400'
                              : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {status === 'correct'
                          ? 'Correct'
                          : status === 'incorrect'
                            ? 'Incorrect'
                            : 'Unanswered'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setFocusedReviewIdx(originalIndex)}
                        className="text-xs font-semibold text-[#9F1239] dark:text-rose-400 hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
                      >
                        Full rationale
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200">{item.stem}</p>
                  {item.examinationPearl && (
                    <p className="text-xs text-[#0B1F3A] dark:text-slate-100 font-medium">
                      <strong>Key teaching point: </strong>
                      {item.examinationPearl}
                    </p>
                  )}
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                    Correct answer: {String.fromCharCode(65 + item.correctIndex)}.{' '}
                    {item.options[item.correctIndex]}
                  </p>
                  {item.selectedIndex === null && (
                    <p className="text-xs text-amber-800 dark:text-amber-300">
                      Not answered (excluded from weak topics and previously incorrect deck).
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-3">
            {completionReport.betaNotice || EDUCATIONAL_BETA_NOTICE}
          </p>
        </div>
      </div>
    );
  }

  /* ============================================================================
   * ACTIVE SESSION RUNNER (Stem & Options First; Compact Secondary Actions)
   * ========================================================================== */
  if (sessionPayload && currentQuestion) {
    const isBookmarked = Boolean(attempts[currentQuestion.id]?.bookmarked);
    const isFlagged = Boolean(attempts[currentQuestion.id]?.flagged);
    const feedback = currentRecorded?.feedback;
    const isTimed = sessionPayload.session.mode === 'timed_exam';
    const isLowTime = typeof remainingSeconds === 'number' && remainingSeconds <= 300;

    return (
      <div className="space-y-5">
        {/* Session Header Bar */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#9F1239] dark:text-rose-400">
              {fullBankPractice ? 'Full bank practice' : sessionPayload.session.title} ·{' '}
              {isTimed ? 'Timed practice' : 'Tutor mode'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
              {fullBankPractice ? 'Current block · ' : ''}Question {currentIdx + 1} of {sessionPayload.questions.length} · Answered{' '}
              {sessionPayload.session.answeredCount} · Unanswered{' '}
              {Math.max(0, sessionPayload.questions.length - sessionPayload.session.answeredCount)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {isTimed && typeof remainingSeconds === 'number' && (
              <div
                aria-label="Remaining session time"
                className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-xs font-bold tabular-nums ${
                  isLowTime
                    ? 'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'border-slate-300 bg-slate-50 text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                }`}
              >
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{formatCountdown(remainingSeconds)}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => void handleCompleteSession('manual_finish')}
              disabled={loading}
              className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              Finish &amp; Review
            </button>
          </div>
        </div>

        {/* Question Number Strip */}
        {sessionPayload.questions.length > 1 && (
          <div
            aria-label="Question navigator"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-3"
          >
            {sessionPayload.questions.map((q, idx) => {
              const rec = sessionPayload.recordedAnswers[q.id];
              const isCurr = idx === currentIdx;
              let btnClass =
                'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] text-slate-600 dark:text-slate-300';
              if (isCurr) {
                btnClass =
                  'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-[#9F1239] dark:bg-[#9F1239]';
              } else if (rec?.feedback) {
                btnClass = rec.feedback.isCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300'
                  : 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-300';
              } else if (rec) {
                btnClass =
                  'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/30 dark:text-sky-200';
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  aria-label={`Go to question ${idx + 1}${rec ? ' (answered)' : ''}`}
                  aria-current={isCurr ? 'step' : undefined}
                  onClick={() => setCurrentIdx(idx)}
                  className={`min-w-[30px] h-[30px] px-1.5 rounded border text-[11px] font-mono font-semibold tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${btnClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        )}

        {reportToast && (
          <div
            role="status"
            className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-2.5 text-xs text-emerald-900 dark:text-emerald-200 flex items-center justify-between"
          >
            <span>{reportToast}</span>
            <button
              type="button"
              onClick={() => setReportToast(null)}
              aria-label="Dismiss report confirmation"
              className="p-1 rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 px-4 py-2.5 text-xs text-rose-800 dark:text-rose-200"
          >
            {error}
          </div>
        )}

        {/* Question Card: Prioritize Stem and Options */}
        <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 sm:p-7 space-y-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {currentQuestion.bankLabel} · {currentQuestion.category} · {currentQuestion.difficulty}
          </div>

          <p className="text-base text-[#0B1F3A] dark:text-slate-100 leading-relaxed whitespace-pre-line max-w-[72ch]">
            {currentQuestion.stem}
          </p>

          {currentQuestion.clinicalMedia?.map((media) => {
            const gif = clinicalLoopGifSource(media.src);
            return (
            <figure key={media.src} className="space-y-2">
              {gif ? (
                <ClinicalLoopGif gif={gif} label={media.label} className="max-h-96 min-h-24 w-full rounded-lg bg-black object-contain" />
              ) : media.kind === 'video' ? (
                <video aria-label={media.label} className="max-h-96 w-full rounded-lg bg-black object-contain" src={media.src} controls playsInline loop muted preload="metadata" />
              ) : (
                <a href={media.src} target="_blank" rel="noopener noreferrer">
                  <img src={media.src} alt={media.label} className="max-h-96 w-full object-contain" />
                </a>
              )}
              <figcaption className="text-xs text-slate-600 dark:text-slate-300">{media.label}</figcaption>
            </figure>
            );
          })}
          {currentQuestion.requiresUnavailableMedia && (
            <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950 dark:bg-amber-950 dark:text-amber-100">
              The recording or image referenced by this question is unavailable. You can skip this question.
            </p>
          )}
          <div className="space-y-2.5" role="group" aria-label="Answer choices">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = currentRecorded?.selectedIndex === idx;
              const isCorrectOption = Boolean(feedback && feedback.correctIndex === idx);
              const isWrongSelected = Boolean(feedback && isSelected && !feedback.isCorrect);

              let style =
                'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#091426] hover:border-[#0B1F3A] dark:hover:border-slate-500';
              if (isCorrectOption) {
                style =
                  'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
              } else if (isWrongSelected) {
                style =
                  'border-rose-500 bg-rose-50/90 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
              } else if (isSelected) {
                style = 'border-[#0B1F3A] dark:border-sky-400 bg-slate-100 dark:bg-slate-800';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submittingAnswer || Boolean(feedback)}
                  onClick={() => void handleSelectOption(idx)}
                  className={`w-full min-h-[48px] text-left rounded-lg border px-4 py-3 text-sm transition-colors flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${style}`}
                >
                  <span className="flex items-start gap-3">
                    <span className="font-bold font-mono shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold mt-0.5">
                    {isCorrectOption && (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        <span className="text-emerald-800 dark:text-emerald-300">Correct</span>
                      </>
                    )}
                    {isWrongSelected && (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600" aria-hidden="true" />
                        <span className="text-rose-800 dark:text-rose-300">Incorrect</span>
                      </>
                    )}
                    {!feedback && isSelected && (
                      <span className="text-[#0B1F3A] dark:text-sky-300">Selected</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {isTimed && currentRecorded && !feedback && (
            <div className="rounded-lg border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/30 px-4 py-2.5 text-xs text-sky-900 dark:text-sky-200">
              Answer {String.fromCharCode(65 + currentRecorded.selectedIndex)} recorded. In timed
              mode, answers and rationales are shown at review.
            </div>
          )}

          {/* Structured Tutor Rationale (Strictly Post-Submission) */}
          {feedback && (
            <StructuredRationalePanel
              questionId={currentQuestion.id}
              learnerSafeCode={currentQuestion.learnerSafeCode}
              options={currentQuestion.options}
              correctIndex={feedback.correctIndex}
              selectedIndex={feedback.selectedIndex}
              status={feedback.isCorrect ? 'correct' : 'incorrect'}
              diagnosticTitle={feedback.diagnosticTitle}
              examinationPearl={feedback.examinationPearl}
              correctAnswerExplanation={feedback.correctAnswerExplanation}
              clinicalManagementImplications={feedback.clinicalManagementImplications}
              commonExaminationTrap={feedback.commonExaminationTrap}
              incorrectOptionExplanations={feedback.incorrectOptionExplanations}
              guidelineReferenceIds={feedback.guidelineReferenceIds}
              trialReferenceIds={feedback.trialReferenceIds}
              canReportDirectly={useAuthenticatedBeta}
              onOpenReportModal={() => setReportModalOpen(true)}
            />
          )}

          {/* Compact Secondary Area: Bookmarks, Flags, Notes & Question ID */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    void toggleQuestionBookmark(
                      currentQuestion.id,
                      currentQuestion.category as CardiologyTopic
                    )
                  }
                  className={`min-h-[34px] inline-flex items-center gap-1.5 px-2.5 rounded-lg border text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                    isBookmarked
                      ? 'border-[#9F1239] bg-rose-50 dark:bg-rose-950/30 text-[#9F1239] dark:text-rose-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    void toggleQuestionFlag(
                      currentQuestion.id,
                      currentQuestion.category as CardiologyTopic
                    )
                  }
                  className={`min-h-[34px] inline-flex items-center gap-1.5 px-2.5 rounded-lg border text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                    isFlagged
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
                </button>

                <button
                  type="button"
                  aria-expanded={noteOpen}
                  onClick={() => setNoteOpen((v) => !v)}
                  className={`min-h-[34px] inline-flex items-center gap-1.5 px-2.5 rounded-lg border text-xs font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                    noteOpen || noteDraft
                      ? 'border-[#0B1F3A] dark:border-slate-500 bg-slate-100 dark:bg-slate-800 text-[#0B1F3A] dark:text-white'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <StickyNote className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{noteDraft ? 'Note (saved)' : 'Add note'}</span>
                </button>

                {useAuthenticatedBeta && !feedback && (
                  <button
                    type="button"
                    onClick={() => setReportModalOpen(true)}
                    className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Report issue</span>
                  </button>
                )}
              </div>

              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                ID: {currentQuestion.id}
              </span>
            </div>

            {noteOpen && (
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  aria-label="Personal study note"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Write a brief personal takeaway for revision..."
                  className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                />
                <button
                  type="button"
                  onClick={async () => {
                    await savePersonalNote(
                      currentQuestion.id,
                      currentQuestion.category as CardiologyTopic,
                      noteDraft
                    );
                    setNoteSavedToast(true);
                  }}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                >
                  {noteSavedToast ? 'Saved' : 'Save note'}
                </button>
              </div>
            )}
          </div>

          {/* Question Navigation Footer */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              disabled={currentIdx >= sessionPayload.questions.length - 1}
              onClick={() =>
                setCurrentIdx((i) => Math.min(sessionPayload.questions.length - 1, i + 1))
              }
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] dark:bg-slate-200 text-white dark:text-[#0B1F3A] text-xs font-semibold disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <span>Next Question</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Community Question Reporting Modal */}
        {reportModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Report Question Quality Issue"
            className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
          >
            <form
              onSubmit={handleSubmitCommunityReport}
              className="w-full max-w-lg rounded-xl bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold font-display text-[#0B1F3A] dark:text-white">
                  Report question ({currentQuestion.id})
                </h2>
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  aria-label="Close report dialog"
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Reports are queued for clinical reviewer triage.
              </p>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Issue category
                </label>
                <select
                  value={reportCategory}
                  onChange={(e) => setReportCategory(e.target.value as CommunityReportCategory)}
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-sm"
                >
                  {REPORT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {COMMUNITY_REPORT_CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Clinical details (optional)
                </label>
                <textarea
                  rows={3}
                  value={reportComment}
                  onChange={(e) => setReportComment(e.target.value)}
                  placeholder="Describe the discrepancy, guideline year, or calculation concern..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={reportSubmitting}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{reportSubmitting ? 'Submitting...' : 'Submit report'}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

  /* ============================================================================
   * PRACTICE BUILDER (Quick practice | Timed practice | Custom session)
   * ========================================================================== */
  const quickPresets = PRESET_CARDS.filter((p) => p.tab === 'quick');
  const timedPresets = PRESET_CARDS.filter((p) => p.tab === 'timed');

  const activeFiltersCount =
    (selectedTopic !== 'ALL' ? 1 : 0) +
    (difficulty !== 'ALL' ? 1 : 0) +
    (deckFilter !== 'all' ? 1 : 0);

  const effectiveCustomCount = customPreview?.effectiveCount ?? questionCount;
  const matchingCustomCount = customPreview?.matchingCount ?? null;
  const customTimeLabel =
    mode === 'timed_exam'
      ? `${Math.max(5, Math.ceil(effectiveCustomCount * 1.5))} min countdown`
      : 'Untimed';

  return (
    <div className="space-y-6">
      <header className="border-b border-slate-200 dark:border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            Practice
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            {totalBetaEligible.toLocaleString()} available questions across all nine cardiology
            banks. Choose immediate feedback or timed self-assessment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeBetaSession && activeBetaSession.totalQuestions > 0 && (
            <button
              type="button"
              onClick={restoreActiveBetaSession}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0B1F3A] dark:bg-slate-100 text-white dark:text-[#0B1F3A] text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                Resume ({activeBetaSession.answeredCount}/{activeBetaSession.totalQuestions})
              </span>
            </button>
          )}

          {useAuthenticatedBeta && (
            <button
              type="button"
              onClick={() => setShowMyReports((v) => !v)}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>My reports ({myReports.length})</span>
            </button>
          )}
        </div>
      </header>

      {/* Three Clear Practice Modes */}
      <div
        role="tablist"
        aria-label="Practice modes"
        className="flex flex-wrap gap-2"
      >
        {(
          [
            { id: 'quick', label: 'Quick practice', icon: Play },
            { id: 'timed', label: 'Timed practice', icon: Clock },
            { id: 'custom', label: 'Custom session', icon: SlidersHorizontal },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = builderTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setBuilderTab(tab.id);
                setLaunchPreview(null);
                setPendingLaunchPayload(null);
              }}
              className={`min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                active
                  ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-800 dark:text-rose-200"
        >
          {error}
        </div>
      )}

      {/* Pre-Launch Confirmation Strip for Presets */}
      {launchPreview && pendingLaunchPayload && (
        <div
          role="region"
          aria-label="Session summary before starting"
          className="rounded-xl border border-[#0B1F3A]/25 dark:border-sky-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                {launchPreview.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {launchPreview.poolScopeDescription}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLaunchPreview(null);
                setPendingLaunchPayload(null);
              }}
              aria-label="Close session summary"
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] px-4 py-3 text-xs font-medium text-[#0B1F3A] dark:text-slate-100 tabular-nums">
            <span>
              Mode:{' '}
              <strong>
                {launchPreview.mode === 'timed_exam' ? 'Timed (review only)' : 'Tutor (immediate feedback)'}
              </strong>
            </span>
            <span className="text-slate-400" aria-hidden="true">
              ·
            </span>
            <span>
              Questions: <strong>{launchPreview.effectiveCount}</strong>{' '}
              <span className="text-slate-500 dark:text-slate-400">
                ({launchPreview.matchingCount.toLocaleString()} matching)
              </span>
            </span>
            <span className="text-slate-400" aria-hidden="true">
              ·
            </span>
            <span>
              Time limit:{' '}
              <strong>
                {launchPreview.durationMinutes ? `${launchPreview.durationMinutes} min` : 'Untimed'}
              </strong>
            </span>
          </div>

          {launchPreview.shortfallMessage && (
            <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3.5 py-2.5 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
              <HelpCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <span>{launchPreview.shortfallMessage}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            {launchPreview.matchingCount > 0 && (
              <button
                type="button"
                disabled={loading}
                onClick={() =>
                  void startSessionWithPayload(
                    pendingLaunchPayload,
                    launchPreview.shortfall ? launchPreview.effectiveCount : undefined
                  )
                }
                className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {loading
                    ? 'Starting...'
                    : `Start (${launchPreview.effectiveCount} question${launchPreview.effectiveCount === 1 ? '' : 's'})`}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setLaunchPreview(null);
                setPendingLaunchPayload(null);
              }}
              className="min-h-[42px] px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* TAB 1: QUICK PRACTICE */}
      {builderTab === 'quick' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold text-[#0B1F3A] dark:text-white">
                Mixed 20-question tutor block
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Draws across all nine cardiology banks with immediate key teaching points, detailed
                explanations, distractor rationales, and guideline sources after each answer.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] px-4 py-2.5 text-xs text-[#0B1F3A] dark:text-slate-200">
              <span>
                Mode: <strong>Tutor</strong>
              </span>
              <span className="text-slate-400" aria-hidden="true">
                ·
              </span>
              <span>
                Questions: <strong>20</strong>
              </span>
              <span className="text-slate-400" aria-hidden="true">
                ·
              </span>
              <span>
                Time limit: <strong>Untimed</strong>
              </span>
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={() =>
                void startSessionWithPayload(buildSessionRequestPayload({ preset: 'quick_20' }))
              }
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? 'Starting...' : 'Start quick practice'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={startFullBankPractice}
              className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] hover:border-[#9F1239] p-4 space-y-1.5 disabled:opacity-50"
            >
              <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">Full bank practice</div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Continue through unanswered questions across all nine banks.
              </p>
            </button>
            {quickPresets
              .filter((p) => p.id !== 'quick_20')
              .map((p) => (
                <button
                  key={p.id}
                  type="button"
                  disabled={loading || previewLoading}
                  onClick={() => void requestPresetPreview(p.id)}
                  className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] hover:border-[#9F1239] p-4 space-y-1.5 transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                >
                  <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">{p.title}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{p.subtitle}</p>
                </button>
              ))}
          </div>
        </div>
      )}

      {/* TAB 2: TIMED PRACTICE */}
      {builderTab === 'timed' && (
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Timed blocks use their own defined question pools and reveal answers and rationales only
            at review.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {timedPresets.map((p) => (
              <div
                key={p.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1">
                  <h2 className="font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                    {p.title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{p.subtitle}</p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {p.count} Qs · {p.durationMinutes} min
                  </span>
                  <button
                    type="button"
                    disabled={loading || previewLoading}
                    onClick={() => void requestPresetPreview(p.id)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#0B1F3A] hover:bg-[#132E54] dark:bg-[#9F1239] dark:hover:bg-[#881337] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                  >
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Review &amp; start</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOM SESSION BUILDER */}
      {builderTab === 'custom' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 sm:p-6 space-y-5">
          {/* Primary Controls Up Front: Banks + Question Count + Mode */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-sm font-bold text-[#0B1F3A] dark:text-white">
                Question banks
              </h2>
              <button
                type="button"
                onClick={() => setSelectedBanks(ALL_BANK_KEYS)}
                className="text-xs font-medium text-[#9F1239] dark:text-rose-400 hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
              >
                Select all 9 banks
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {BANK_OPTIONS.map((b) => {
                const active = selectedBanks.includes(b.key);
                const count = eligibleByBank ? eligibleByBank[b.key] : 0;
                return (
                  <button
                    key={b.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleBank(b.key)}
                    className={`min-h-[44px] text-left rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                      active
                        ? 'border-[#0B1F3A] dark:border-[#9F1239] bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#091426] text-slate-700 dark:text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <div className="font-semibold truncate">{b.label}</div>
                    <div className="text-[11px] opacity-80 tabular-nums">
                      {count.toLocaleString()} available
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="custom-question-count"
                className="block text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 mb-1.5"
              >
                Question count
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="custom-question-count"
                  type="number"
                  min={1}
                  max={120}
                  value={questionCount}
                  onChange={(e) =>
                    setQuestionCount(Math.min(120, Math.max(1, Number(e.target.value) || 1)))
                  }
                  className="w-28 min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-sm font-mono tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                />
                <div className="flex flex-wrap gap-1.5">
                  {[10, 20, 40, 60].map((presetNum) => (
                    <button
                      key={presetNum}
                      type="button"
                      onClick={() => setQuestionCount(presetNum)}
                      className={`min-h-[36px] px-2.5 rounded-lg border text-xs font-mono tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                        questionCount === presetNum
                          ? 'border-[#0B1F3A] bg-slate-100 dark:bg-slate-800 font-bold text-[#0B1F3A] dark:text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {presetNum}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="custom-practice-mode"
                className="block text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 mb-1.5"
              >
                Feedback &amp; timing
              </label>
              <select
                id="custom-practice-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value as UnifiedExamMode)}
                className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <option value="tutor">Tutor mode (untimed, immediate feedback)</option>
                <option value="timed_exam">Timed practice (countdown, feedback at review)</option>
              </select>
            </div>
          </div>

          {/* Collapsible More Filters Disclosure (Topic, Difficulty, Deck) */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                aria-expanded={moreFiltersOpen}
                onClick={() => setMoreFiltersOpen((v) => !v)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1F3A] dark:text-white hover:text-[#9F1239] dark:hover:text-rose-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  More filters
                  {activeFiltersCount > 0 ? ` (${activeFiltersCount} active)` : ''}
                </span>
                {moreFiltersOpen ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={resetCustomFilters}
                  className="text-xs font-medium text-slate-500 hover:text-[#9F1239] dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>

            {moreFiltersOpen && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div>
                  <label
                    htmlFor="custom-topic-filter"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"
                  >
                    Topic
                  </label>
                  <select
                    id="custom-topic-filter"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
                  >
                    <option value="ALL">All topics</option>
                    {CARDIOLOGY_CURRICULUM_DOMAINS.map((domain) => (
                      <option key={domain.id} value={domain.topic}>
                        {domain.topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="custom-difficulty-filter"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"
                  >
                    Difficulty
                  </label>
                  <select
                    id="custom-difficulty-filter"
                    value={difficulty}
                    onChange={(e) =>
                      setDifficulty(
                        e.target.value as
                          | 'ALL'
                          | 'Foundation'
                          | 'Advanced'
                          | 'Specialist / Board Examination'
                      )
                    }
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
                  >
                    <option value="ALL">All difficulties</option>
                    <option value="Foundation">Foundation</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Specialist / Board Examination">
                      Specialist / Board Examination
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="custom-deck-filter"
                    className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1"
                  >
                    Deck
                  </label>
                  <select
                    id="custom-deck-filter"
                    value={deckFilter}
                    onChange={(e) => setDeckFilter(e.target.value as UnifiedDeckFilter)}
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
                  >
                    <option value="all">All eligible questions</option>
                    <option value="unanswered">Unanswered only</option>
                    <option value="incorrect">
                      Previously incorrect ({priorIncorrectIds.length})
                    </option>
                    <option value="bookmarked">Bookmarked ({bookmarkedIds.length})</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* One Compact Summary Strip Directly Before Start */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
            <div
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] px-4 py-3 text-xs text-[#0B1F3A] dark:text-slate-100 tabular-nums"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>
                  Mode: <strong>{mode === 'timed_exam' ? 'Timed' : 'Tutor'}</strong>
                </span>
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span>
                  Effective count:{' '}
                  <strong>
                    {customPreviewLoading
                      ? 'Checking...'
                      : `${effectiveCustomCount} question${effectiveCustomCount === 1 ? '' : 's'}`}
                  </strong>
                  {matchingCustomCount !== null && !customPreviewLoading && (
                    <span className="text-slate-500 dark:text-slate-400">
                      {' '}
                      ({matchingCustomCount.toLocaleString()} matching)
                    </span>
                  )}
                </span>
                <span className="text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span>
                  Time limit: <strong>{customTimeLabel}</strong>
                </span>
              </div>
            </div>

            {customPreview?.shortfall && customPreview.shortfallMessage && (
              <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3.5 py-2.5 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <span>{customPreview.shortfallMessage}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={
                  loading ||
                  customPreviewLoading ||
                  (matchingCustomCount !== null && matchingCustomCount === 0)
                }
                onClick={() =>
                  void startSessionWithPayload(
                    buildSessionRequestPayload({
                      preset: 'custom',
                      countOverride: effectiveCustomCount,
                    })
                  )
                }
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>
                  {loading
                    ? 'Starting...'
                    : customPreview?.shortfall && effectiveCustomCount > 0
                      ? `Start smaller block (${effectiveCustomCount} Q${effectiveCustomCount === 1 ? '' : 's'})`
                      : `Start session (${effectiveCustomCount} Q${effectiveCustomCount === 1 ? '' : 's'})`}
                </span>
              </button>

              {customPreview?.shortfall && (
                <button
                  type="button"
                  onClick={resetCustomFilters}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Learner's Own Submitted Reports */}
      {showMyReports && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
          <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
            Your submitted question reports
          </h2>
          {myReports.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              You have not reported any questions yet.
            </p>
          ) : (
            <div className="space-y-2">
              {myReports.map((r) => (
                <div
                  key={r.id}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-semibold text-[#0B1F3A] dark:text-white">
                      {r.questionId} · {COMMUNITY_REPORT_CATEGORY_LABELS[r.category] || r.category}
                    </div>
                    {r.comment && (
                      <p className="text-slate-600 dark:text-slate-400 mt-0.5">{r.comment}</p>
                    )}
                    {r.resolutionNote && (
                      <p className="text-emerald-700 dark:text-emerald-400 mt-0.5">
                        Reviewer note: {r.resolutionNote}
                      </p>
                    )}
                  </div>
                  <span className="font-semibold text-xs text-slate-600 dark:text-slate-300 shrink-0">
                    {r.status.replace(/_/g, ' ')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
