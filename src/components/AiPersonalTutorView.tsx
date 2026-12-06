import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  History,
  Info,
  Layers,
  Loader2,
  MessageSquarePlus,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  TrendingUp,
  X,
  XCircle,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  ESENEPH_TOPICS,
  type ClinicalTrial,
  type ESENephTopic,
  type GuidelineItem,
  type TutorCitedEvidence,
  type TutorConversation,
  type TutorDemonstratedUnderstanding,
  type TutorDifficulty,
  type TutorFlashcardCandidate,
  type TutorLearningFeedback,
  type TutorMessage,
  type TutorTeachingMode,
} from '../types/nephrology';
import {
  buildLearnerPerformanceSnapshot,
  buildSuggestedPromptsForContext,
  computeNextAdaptiveDifficulty,
  createNewTutorConversation,
  loadTutorConversations,
  mapTutorDifficultyToQuestionDifficulty,
  saveTutorConversations,
  TUTOR_DIFFICULTIES,
  TUTOR_MODES,
} from '../utils/personalTutorEngine';

interface TutorApiResponse {
  mainExplanation: string;
  clinicalExampleOrQuestion?: string;
  learningFeedback?: TutorLearningFeedback | null;
  socraticOrFollowUpQuestion?: string | null;
  demonstratedUnderstanding?: TutorDemonstratedUnderstanding;
  suggestedFollowUps?: string[];
  flashcardCandidate?: TutorFlashcardCandidate | null;
  citedEvidence?: TutorCitedEvidence[];
  evidenceCertaintyNote?: string;
  evidenceLimitations?: string[];
  error?: string;
  retryable?: boolean;
}

export function AiPersonalTutorView() {
  const {
    user,
    signInWithGoogle,
    analyticsQuestionPool,
    attempts,
    examSessions,
    smartFlashcards,
    flashcardReviewLogs,
    caseAttempts,
    clinicalCases,
    guidelines,
    trials,
    uploadedDocuments,
    intelligentWeaknessReport,
    revisionPlan,
    saveRevisionPlan,
    createCustomFlashcard,
    setActiveModule,
  } = useStudy();

  const userKey = user?.uid || 'guest';

  // Build strictly factual, non-fabricated learner performance snapshot
  const learnerSnapshot = useMemo(
    () =>
      buildLearnerPerformanceSnapshot({
        userId: user?.uid,
        isAuthenticated: Boolean(user),
        questions: analyticsQuestionPool,
        attempts,
        examSessions,
        smartFlashcards,
        flashcardReviewLogs,
        caseAttempts,
        clinicalCases,
        guidelines,
        weaknessReport: intelligentWeaknessReport,
      }),
    [
      analyticsQuestionPool,
      attempts,
      caseAttempts,
      clinicalCases,
      examSessions,
      flashcardReviewLogs,
      guidelines,
      intelligentWeaknessReport,
      smartFlashcards,
      user,
    ]
  );

  const [conversations, setConversations] = useState<TutorConversation[]>(() => {
    const loaded = loadTutorConversations(userKey);
    if (loaded.length > 0) return loaded;
    return [
      createNewTutorConversation({
        userId: userKey,
        topic: 'Glomerular diseases',
        mode: 'explain',
        difficulty: 'Advanced',
      }),
    ];
  });

  const [activeConversationId, setActiveConversationId] = useState<string>(
    () => conversations[0]?.id || ''
  );
  const [sidebarTab, setSidebarTab] = useState<'history' | 'bookmarks'>('history');
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [showPersonalisationDetails, setShowPersonalisationDetails] = useState(false);

  const [inputDraft, setInputDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [tutorError, setTutorError] = useState<{
    message: string;
    failedPrompt: string;
    retryable: boolean;
  } | null>(null);

  const [confirmClearModal, setConfirmClearModal] = useState(false);
  const [actionBanner, setActionBanner] = useState<string | null>(null);
  const [savedFlashcardMsgIds, setSavedFlashcardMsgIds] = useState<Record<string, boolean>>({});
  const [inspectedEvidence, setInspectedEvidence] = useState<{
    citation: TutorCitedEvidence;
    guideline?: GuidelineItem;
    trial?: ClinicalTrial;
  } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const loadedScopeRef = useRef<string>(userKey);

  // Reload isolated per-user conversation history when auth user changes
  useEffect(() => {
    if (loadedScopeRef.current === userKey) return;
    loadedScopeRef.current = userKey;
    const loaded = loadTutorConversations(userKey);
    if (loaded.length > 0) {
      setConversations(loaded);
      setActiveConversationId(loaded[0].id);
    } else {
      const fresh = createNewTutorConversation({
        userId: userKey,
        topic: learnerSnapshot.recommendedPriorityTopic || 'Glomerular diseases',
        mode: 'explain',
        difficulty: 'Advanced',
      });
      setConversations([fresh]);
      setActiveConversationId(fresh.id);
    }
    setInputDraft('');
    setTutorError(null);
  }, [learnerSnapshot.recommendedPriorityTopic, userKey]);

  // Persist conversations per user whenever updated
  useEffect(() => {
    if (loadedScopeRef.current !== userKey) return;
    saveTutorConversations(userKey, conversations);
  }, [conversations, userKey]);

  const activeConversation = useMemo(
    () =>
      conversations.find((c) => c.id === activeConversationId) ||
      conversations[0] ||
      createNewTutorConversation({ userId: userKey }),
    [activeConversationId, conversations, userKey]
  );

  // Scroll smoothly to latest message when new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeConversation.messages.length, isSending]);

  const mutateActiveConversation = (
    updater: (conv: TutorConversation) => TutorConversation
  ) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === activeConversation.id ? updater(c) : c))
    );
  };

  const handleStartNewConversation = (overrides?: {
    topic?: ESENephTopic;
    mode?: TutorTeachingMode;
  }) => {
    const nextTopic =
      overrides?.topic ||
      (overrides?.mode === 'weakness_revision' && learnerSnapshot.recommendedPriorityTopic
        ? learnerSnapshot.recommendedPriorityTopic
        : activeConversation.topic);
    const nextMode = overrides?.mode || activeConversation.mode;
    const fresh = createNewTutorConversation({
      userId: userKey,
      topic: nextTopic,
      mode: nextMode,
      difficulty: activeConversation.difficulty,
    });
    setConversations((prev) => [fresh, ...prev]);
    setActiveConversationId(fresh.id);
    setTutorError(null);
    setMobileHistoryOpen(false);
  };

  const handleModeChange = (nextMode: TutorTeachingMode) => {
    mutateActiveConversation((conv) => {
      const nextTopic =
        nextMode === 'weakness_revision' &&
        conv.messages.length === 0 &&
        learnerSnapshot.recommendedPriorityTopic
          ? learnerSnapshot.recommendedPriorityTopic
          : conv.topic;
      const modeLabel =
        TUTOR_MODES.find((m) => m.id === nextMode)?.shortLabel || 'Tutor';
      return {
        ...conv,
        mode: nextMode,
        topic: nextTopic,
        title:
          conv.messages.length === 0
            ? `${nextTopic} · ${modeLabel}`
            : conv.title,
        updatedAtMs: Date.now(),
      };
    });
  };

  const handleTopicChange = (nextTopic: ESENephTopic) => {
    mutateActiveConversation((conv) => {
      const modeLabel =
        TUTOR_MODES.find((m) => m.id === conv.mode)?.shortLabel || 'Tutor';
      return {
        ...conv,
        topic: nextTopic,
        title:
          conv.messages.length === 0
            ? `${nextTopic} · ${modeLabel}`
            : conv.title,
        updatedAtMs: Date.now(),
      };
    });
  };

  const handleDifficultyChange = (nextDiff: TutorDifficulty) => {
    mutateActiveConversation((conv) => ({
      ...conv,
      difficulty: nextDiff,
      consecutiveStrongCount: 0,
      updatedAtMs: Date.now(),
    }));
  };

  const handleClearActiveConversation = () => {
    mutateActiveConversation((conv) => ({
      ...conv,
      messages: [],
      consecutiveStrongCount: 0,
      title: `${conv.topic} · ${
        TUTOR_MODES.find((m) => m.id === conv.mode)?.shortLabel || 'Tutor'
      }`,
      updatedAtMs: Date.now(),
    }));
    setConfirmClearModal(false);
    setTutorError(null);
    setActionBanner('Cleared messages in the current conversation.');
  };

  const handleDeleteConversation = (convId: string) => {
    setConversations((prev) => {
      const remaining = prev.filter((c) => c.id !== convId);
      if (remaining.length === 0) {
        const fresh = createNewTutorConversation({ userId: userKey });
        setActiveConversationId(fresh.id);
        return [fresh];
      }
      if (convId === activeConversation.id) {
        setActiveConversationId(remaining[0].id);
      }
      return remaining;
    });
  };

  const toggleMessageBookmark = (convId: string, msgId: string) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== convId) return c;
        return {
          ...c,
          messages: c.messages.map((m) =>
            m.id === msgId ? { ...m, bookmarked: !m.bookmarked } : m
          ),
        };
      })
    );
  };

  const handleSaveFlashcardFromMessage = async (msg: TutorMessage) => {
    const fc = msg.flashcardCandidate;
    const front =
      fc?.front ||
      msg.socraticOrFollowUpQuestion ||
      `Key ESENeph clinical principle in ${msg.topicAtTurn}`;
    const conciseAnswer =
      fc?.conciseAnswer || msg.content.slice(0, 380);
    const detailedExplanation =
      fc?.detailedExplanation || msg.content.slice(0, 1800);
    const guidelineAnchor =
      fc?.guidelineAnchor ||
      (msg.citedEvidence && msg.citedEvidence[0]
        ? `${msg.citedEvidence[0].title} (${msg.citedEvidence[0].year})`
        : `${msg.topicAtTurn} — AI Personal Tutor`);

    const res = await createCustomFlashcard({
      topic: msg.topicAtTurn,
      subtopic: `${msg.topicAtTurn} (Tutor)`,
      difficulty: mapTutorDifficultyToQuestionDifficulty(msg.difficultyAtTurn),
      front,
      conciseAnswer,
      detailedExplanation,
      guidelineAnchor,
    });

    setSavedFlashcardMsgIds((prev) => ({ ...prev, [msg.id]: true }));
    setActionBanner(
      res.duplicate
        ? 'This learning point is already in your Smart Flashcards deck (deduplicated).'
        : `Saved Smart Flashcard under "${msg.topicAtTurn}" for spaced repetition in the Revision Centre.`
    );
  };

  const handleAddTopicToRevisionPlan = async (topicToAdd: ESENephTopic) => {
    const existing = revisionPlan.preferredTopics || [];
    if (existing.includes(topicToAdd)) {
      setActionBanner(`"${topicToAdd}" is already in your Revision Centre priority topics.`);
      return;
    }
    const nextTopics = [...existing, topicToAdd].slice(0, 26);
    await saveRevisionPlan({ preferredTopics: nextTopics });
    setActionBanner(`Added "${topicToAdd}" to your Revision Centre study plan.`);
  };

  const openEvidenceInspector = (cite: TutorCitedEvidence) => {
    const matchedGuideline = guidelines.find(
      (g) => g.id === cite.id || g.title.toLowerCase() === cite.title.toLowerCase()
    );
    const matchedTrial = trials.find(
      (t) =>
        `trial_${t.id}` === cite.id ||
        t.id === cite.id ||
        t.name.toLowerCase() === cite.title.toLowerCase() ||
        cite.title.toLowerCase().includes(t.name.toLowerCase())
    );
    setInspectedEvidence({
      citation: cite,
      guideline: matchedGuideline,
      trial: matchedTrial,
    });
  };

  const sendLearnerPrompt = async (overrideText?: string) => {
    const promptText = (overrideText ?? inputDraft).trim();
    if (!promptText || isSending) return;
    if (!user || !user.emailVerified) {
      setInputDraft(promptText);
      setTutorError({
        message:
          'Please sign in with your Google account (top right) to chat with the AI Personal Tutor. Your question has been preserved.',
        failedPrompt: promptText,
        retryable: false,
      });
      return;
    }

    const convSnapshot = activeConversation;
    const turnTopic = convSnapshot.topic;
    const turnMode = convSnapshot.mode;
    const turnDifficulty = convSnapshot.difficulty;

    setIsSending(true);
    setTutorError(null);

    const historyForApi = convSnapshot.messages.slice(-10).map((m) => ({
      role: m.role,
      content: m.content,
      modeAtTurn: m.modeAtTurn,
      socraticOrFollowUpQuestion: m.socraticOrFollowUpQuestion,
    }));

    try {
      const idToken = await user.getIdToken();
      const response = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          topic: turnTopic,
          mode: turnMode,
          difficulty: turnDifficulty,
          learnerMessage: promptText,
          conversationHistory: historyForApi,
          learnerPerformanceSummary: learnerSnapshot.factualPromptSummary,
          hasSufficientLearnerData: learnerSnapshot.hasSufficientData,
          customGuidelines: guidelines,
          customTrials: trials,
          uploadedDocs: uploadedDocuments,
        }),
      });

      const data = (await response.json()) as TutorApiResponse;
      if (!response.ok || !data.mainExplanation) {
        setInputDraft(promptText);
        setTutorError({
          message:
            data.error ||
            'The AI Personal Tutor encountered an error while generating a response. Your typed question has been preserved.',
          failedPrompt: promptText,
          retryable: data.retryable !== false,
        });
        return;
      }

      const now = Date.now();
      const learnerMsg: TutorMessage = {
        id: `msg_u_${now}`,
        role: 'learner',
        content: promptText,
        modeAtTurn: turnMode,
        difficultyAtTurn: turnDifficulty,
        topicAtTurn: turnTopic,
        timestampMs: now,
      };

      const understanding: TutorDemonstratedUnderstanding =
        data.demonstratedUnderstanding || 'not_applicable';

      const adaptiveOutcome = computeNextAdaptiveDifficulty({
        currentDifficulty: turnDifficulty,
        adaptiveEnabled: convSnapshot.adaptiveDifficultyEnabled,
        demonstratedUnderstanding: understanding,
        previousConsecutiveStrong: convSnapshot.consecutiveStrongCount,
      });

      const tutorMsg: TutorMessage = {
        id: `msg_t_${now + 1}`,
        role: 'tutor',
        content: data.mainExplanation,
        modeAtTurn: turnMode,
        difficultyAtTurn: turnDifficulty,
        topicAtTurn: turnTopic,
        timestampMs: now + 1,
        clinicalExampleOrQuestion: data.clinicalExampleOrQuestion || undefined,
        learningFeedback: data.learningFeedback || null,
        socraticOrFollowUpQuestion: data.socraticOrFollowUpQuestion || null,
        demonstratedUnderstanding: understanding,
        adaptiveDifficultyNote: adaptiveOutcome.transitionNote,
        suggestedFollowUps: data.suggestedFollowUps || [],
        flashcardCandidate: data.flashcardCandidate || null,
        citedEvidence: data.citedEvidence || [],
        evidenceCertaintyNote: data.evidenceCertaintyNote || undefined,
        evidenceLimitations: data.evidenceLimitations || [],
      };

      // Clear draft only after verified successful AI response
      setInputDraft('');

      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== convSnapshot.id) return c;
          const isFirstTurn = c.messages.length === 0;
          const derivedTitle = isFirstTurn
            ? `${turnTopic} — ${promptText.slice(0, 44)}${promptText.length > 44 ? '…' : ''}`
            : c.title;
          return {
            ...c,
            title: derivedTitle,
            difficulty: adaptiveOutcome.nextDifficulty,
            consecutiveStrongCount: adaptiveOutcome.nextConsecutiveStrong,
            messages: [...c.messages, learnerMsg, tutorMsg],
            updatedAtMs: Date.now(),
          };
        })
      );
    } catch {
      // Network failure: preserve typed draft intact and never fabricate an AI response
      setInputDraft(promptText);
      setTutorError({
        message:
          'Network error while contacting the AI Personal Tutor service. Your typed question has been preserved—please retry.',
        failedPrompt: promptText,
        retryable: true,
      });
    } finally {
      setIsSending(false);
    }
  };

  const bookmarkedMessagesAcrossAll = useMemo(() => {
    const items: { convId: string; convTitle: string; msg: TutorMessage }[] = [];
    for (const c of conversations) {
      for (const m of c.messages) {
        if (m.role === 'tutor' && m.bookmarked) {
          items.push({ convId: c.id, convTitle: c.title, msg: m });
        }
      }
    }
    return items.sort((a, b) => b.msg.timestampMs - a.msg.timestampMs);
  }, [conversations]);

  const latestTutorMessage = useMemo(
    () =>
      [...activeConversation.messages].reverse().find((m) => m.role === 'tutor') ||
      null,
    [activeConversation.messages]
  );

  const contextualSuggestions = useMemo(() => {
    if (
      latestTutorMessage?.suggestedFollowUps &&
      latestTutorMessage.suggestedFollowUps.length > 0
    ) {
      return latestTutorMessage.suggestedFollowUps;
    }
    return buildSuggestedPromptsForContext({
      mode: activeConversation.mode,
      topic: activeConversation.topic,
      snapshot: learnerSnapshot,
    });
  }, [
    activeConversation.mode,
    activeConversation.topic,
    latestTutorMessage,
    learnerSnapshot,
  ]);

  const currentModeMeta =
    TUTOR_MODES.find((m) => m.id === activeConversation.mode) || TUTOR_MODES[0];

  const isTopicInRevisionPlan = (revisionPlan.preferredTopics || []).includes(
    activeConversation.topic
  );

  return (
    <div className="space-y-6">
      {/* Top Module Header */}
      <div className="pb-5 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-700 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Personalised ESENeph Consultant Tutoring
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            AI Personal Nephrology Tutor
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Postgraduate nephrology teaching grounded in verified KDIGO, ERA/ERBP, UKKA, KDOQI, and ISPD guidelines, landmark clinical trials, and your actual recorded study performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileHistoryOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 rounded-lg"
          >
            <History className="w-3.5 h-3.5" />
            History ({conversations.length})
          </button>
          <button
            type="button"
            onClick={() => handleStartNewConversation()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#14335c] rounded-lg transition-colors"
          >
            <MessageSquarePlus className="w-3.5 h-3.5 text-teal-300" />
            New Tutoring Session
          </button>
        </div>
      </div>

      {/* Action / Revision Confirmation Banner */}
      {actionBanner && (
        <div className="px-4 py-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
            {actionBanner}
          </span>
          <button
            type="button"
            onClick={() => setActionBanner(null)}
            className="font-semibold text-teal-800 hover:underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Personalisation Transparency & Data Adequacy Strip (Phase 3) */}
      <section className="bg-slate-50/90 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
            <span className="text-xs font-semibold text-[#0B1F3A]">
              {learnerSnapshot.hasSufficientData
                ? `Personalisation Active (${learnerSnapshot.totalGradedInteractions} verified study interactions)`
                : 'Personalisation Limited — Sparse Recorded Data'}
            </span>
            {learnerSnapshot.recommendedPriorityTopic && (
              <button
                type="button"
                onClick={() => {
                  handleTopicChange(learnerSnapshot.recommendedPriorityTopic!);
                  handleModeChange('weakness_revision');
                }}
                className="text-[11px] font-semibold text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-0.5 rounded-md transition-colors"
              >
                Focus Top Gap: {learnerSnapshot.recommendedPriorityTopic}
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {!user && (
              <button
                type="button"
                onClick={signInWithGoogle}
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                Sign in to load Cloud study data
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowPersonalisationDetails((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0B1F3A]"
            >
              {showPersonalisationDetails ? 'Hide Data Signals' : 'Inspect Data Signals'}
              {showPersonalisationDetails ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {learnerSnapshot.limitedDataNotice && (
          <p className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/80 rounded-lg px-3 py-2 leading-relaxed">
            {learnerSnapshot.limitedDataNotice}
          </p>
        )}

        {showPersonalisationDetails && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2 border-t border-slate-200 text-xs">
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Question Bank</p>
              <p className="font-mono font-semibold text-[#0B1F3A] mt-0.5">
                {learnerSnapshot.qbankAttempted > 0
                  ? `${learnerSnapshot.qbankAccuracyPct}% (${learnerSnapshot.qbankAttempted}Q)`
                  : '0 attempted'}
              </p>
            </div>
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Mock Exams</p>
              <p className="font-mono font-semibold text-[#0B1F3A] mt-0.5">
                {learnerSnapshot.mockExamsCompleted > 0
                  ? `${learnerSnapshot.mockExamAveragePct}% (${learnerSnapshot.mockExamsCompleted})`
                  : '0 completed'}
              </p>
            </div>
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Curriculum Domains</p>
              <p className="font-mono font-semibold text-[#0B1F3A] mt-0.5">
                {learnerSnapshot.curriculumDomainsStarted}/{learnerSnapshot.curriculumDomainsTotal} started
              </p>
            </div>
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Weakness Tracker</p>
              <p className="font-mono font-semibold text-[#0B1F3A] mt-0.5">
                {learnerSnapshot.verifiedWeakTopics.length} flagged
              </p>
            </div>
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Flashcards &amp; Due</p>
              <p className="font-mono font-semibold text-[#0B1F3A] mt-0.5">
                {learnerSnapshot.totalSmartFlashcards} ({learnerSnapshot.dueFlashcardsCount} due)
              </p>
            </div>
            <div className="p-2.5 bg-white border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Pathology Biopsy</p>
              <p className="font-mono font-semibold text-[#0B1F3A] mt-0.5">
                {learnerSnapshot.pathologyStagesCompleted} stage{learnerSnapshot.pathologyStagesCompleted === 1 ? '' : 's'}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Main Two-Column Workspace: History Sidebar + Active Chat Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 3 Cols: Conversation History & Bookmarked Explanations (Desktop) */}
        <aside className="hidden lg:flex lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 flex-col gap-4 max-h-[760px]">
          <div className="grid grid-cols-2 rounded-lg bg-slate-100 p-0.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => setSidebarTab('history')}
              className={`py-1.5 rounded-md transition-colors ${
                sidebarTab === 'history'
                  ? 'bg-white text-[#0B1F3A] shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              Sessions ({conversations.length})
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab('bookmarks')}
              className={`py-1.5 rounded-md transition-colors ${
                sidebarTab === 'bookmarks'
                  ? 'bg-white text-[#0B1F3A] shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              Saved ({bookmarkedMessagesAcrossAll.length})
            </button>
          </div>

          {sidebarTab === 'history' ? (
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {conversations.map((conv) => {
                const isSelected = conv.id === activeConversation.id;
                const modeShort =
                  TUTOR_MODES.find((m) => m.id === conv.mode)?.shortLabel || 'Tutor';
                return (
                  <div
                    key={conv.id}
                    className={`group rounded-lg border p-2.5 transition-colors ${
                      isSelected
                        ? 'border-[#0B1F3A] bg-slate-50'
                        : 'border-slate-200 bg-white hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveConversationId(conv.id);
                          setTutorError(null);
                        }}
                        className="text-left flex-1 min-w-0"
                      >
                        <p className="text-xs font-semibold text-[#0B1F3A] line-clamp-2 leading-snug">
                          {conv.title}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-1 font-mono">
                          {modeShort} · {conv.difficulty} · {conv.messages.length} msg
                        </p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {new Date(conv.updatedAtMs).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </button>
                      {conversations.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeleteConversation(conv.id)}
                          aria-label={`Delete conversation ${conv.title}`}
                          className="p-1 text-slate-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {bookmarkedMessagesAcrossAll.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center leading-relaxed">
                  Bookmark high-yield tutor explanations to revisit them quickly here.
                </p>
              ) : (
                bookmarkedMessagesAcrossAll.map(({ convId, msg }) => (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => {
                      setActiveConversationId(convId);
                      setSidebarTab('history');
                    }}
                    className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:border-teal-300 hover:bg-teal-50/40 transition-colors space-y-1"
                  >
                    <p className="text-[11px] font-semibold text-teal-800">
                      {msg.topicAtTurn} · {msg.difficultyAtTurn}
                    </p>
                    <p className="text-xs text-[#0B1F3A] line-clamp-3 leading-snug">
                      {msg.content}
                    </p>
                  </button>
                ))
              )}
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed">
            <p className="font-medium text-slate-700">Browser-Scoped Conversation Storage</p>
            <p className="mt-0.5">
              Conversations are isolated per user ({user ? user.email : 'Guest'}) in this browser without modifying Firestore clinical case schemas. Smart Flashcards &amp; Revision Plan topics sync to Cloud Firestore.
            </p>
          </div>
        </aside>

        {/* Right 9 Cols: Tutoring Modes, Controls & Chat Interface */}
        <div className="lg:col-span-9 bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden">
          {/* Phase 2: 4 Tutoring Modes Selector Bar */}
          <div className="p-4 bg-slate-50/80 border-b border-slate-200 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
              {TUTOR_MODES.map((m) => {
                const isSelected = activeConversation.mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleModeChange(m.id)}
                    className={`p-3 rounded-lg border text-left transition-colors ${
                      isSelected
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-[#0B1F3A] border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold">{m.label}</span>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {currentModeMeta.description}{' '}
              <span className="text-slate-400">
                (Switching modes preserves your conversation history.)
              </span>
            </p>

            {/* Topic, Difficulty, Adaptive Toggle & Clear Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/80">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  <label
                    htmlFor="tutor-topic-select"
                    className="text-xs font-semibold text-[#0B1F3A]"
                  >
                    Topic:
                  </label>
                  <select
                    id="tutor-topic-select"
                    value={activeConversation.topic}
                    onChange={(e) => handleTopicChange(e.target.value as ESENephTopic)}
                    className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-[#0B1F3A] max-w-[230px]"
                  >
                    {ESENEPH_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-1.5">
                  <label
                    htmlFor="tutor-difficulty-select"
                    className="text-xs font-semibold text-[#0B1F3A]"
                  >
                    Difficulty:
                  </label>
                  <select
                    id="tutor-difficulty-select"
                    value={activeConversation.difficulty}
                    onChange={(e) =>
                      handleDifficultyChange(e.target.value as TutorDifficulty)
                    }
                    className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-[#0B1F3A]"
                  >
                    {TUTOR_DIFFICULTIES.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeConversation.adaptiveDifficultyEnabled}
                    onChange={(e) =>
                      mutateActiveConversation((c) => ({
                        ...c,
                        adaptiveDifficultyEnabled: e.target.checked,
                      }))
                    }
                    className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                  />
                  <span>Adaptive progression</span>
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleAddTopicToRevisionPlan(activeConversation.topic)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    isTopicInRevisionPlan
                      ? 'border-teal-300 bg-teal-50 text-teal-900'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {isTopicInRevisionPlan ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-700" />
                      In Revision Plan
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      Add Topic to Revision Plan
                    </>
                  )}
                </button>

                {activeConversation.messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setConfirmClearModal(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-red-700 bg-white hover:bg-red-50 border border-red-200 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Clear Conversation
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Chat Message Stream */}
          <div
            className="p-5 space-y-5 overflow-y-auto min-h-[400px] max-h-[560px]"
            aria-live="polite"
          >
            {activeConversation.messages.length === 0 ? (
              <div className="py-10 px-4 max-w-2xl mx-auto text-center space-y-5">
                <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center mx-auto">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-base font-semibold text-[#0B1F3A]">
                    {currentModeMeta.label} · {activeConversation.topic} ({activeConversation.difficulty})
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Ask any postgraduate nephrology question below or choose a suggested prompt to begin. All explanations prioritise verified KDIGO, ERA/ERBP, UKKA, KDOQI, ISPD guidelines and clinical trials.
                  </p>
                </div>

                <div className="space-y-2 text-left">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 text-center">
                    Suggested Prompts
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {contextualSuggestions.map((prompt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={isSending}
                        onClick={() => void sendLearnerPrompt(prompt)}
                        className="p-3 rounded-xl border border-slate-200 hover:border-teal-400 hover:bg-teal-50/40 text-left text-xs font-medium text-[#0B1F3A] transition-colors flex items-center justify-between gap-3"
                      >
                        <span>{prompt}</span>
                        <Send className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              activeConversation.messages.map((msg) => {
                if (msg.role === 'learner') {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] bg-[#0B1F3A] text-white rounded-2xl rounded-tr-sm px-4 py-3 space-y-1.5">
                        <div className="flex items-center justify-between gap-4 text-[11px] text-teal-200 font-mono">
                          <span>You · Learner</span>
                          <span>
                            {new Date(msg.timestampMs).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {msg.content}
                        </p>
                      </div>
                    </div>
                  );
                }

                // Tutor message rendering
                const modeLabel =
                  TUTOR_MODES.find((m) => m.id === msg.modeAtTurn)?.shortLabel || 'Tutor';
                const fb = msg.learningFeedback;

                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="w-full max-w-[94%] bg-slate-50/70 border border-slate-200 rounded-2xl rounded-tl-sm p-4 sm:p-5 space-y-4">
                      {/* Role & Metadata Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-[#0B1F3A] inline-flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-teal-700" />
                            AI Personal Tutor
                          </span>
                          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                            {modeLabel} · {msg.difficultyAtTurn}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500">
                            {msg.topicAtTurn}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">
                          {new Date(msg.timestampMs).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>

                      {/* Adaptive Difficulty Transition Callout (Phase 4) */}
                      {msg.adaptiveDifficultyNote && (
                        <div className="px-3 py-2 rounded-lg bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-center gap-2">
                          <TrendingUp className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                          <span>{msg.adaptiveDifficultyNote}</span>
                        </div>
                      )}

                      {/* Phase 7: Structured Formative Learning Feedback (when answering Socratic / Exam-Prep prompt) */}
                      {fb && (
                        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
                          <p className="font-semibold text-[#0B1F3A] uppercase tracking-wider text-[11px]">
                            Formative Clinical Reasoning Assessment
                          </p>

                          {fb.understoodCorrectly.length > 0 && (
                            <div className="space-y-1">
                              <p className="font-semibold text-teal-800 flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                What You Understood Correctly
                              </p>
                              <ul className="list-disc pl-5 space-y-0.5 text-slate-700 leading-relaxed">
                                {fb.understoodCorrectly.map((pt, i) => (
                                  <li key={i}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {fb.missingConcepts.length > 0 && (
                            <div className="space-y-1">
                              <p className="font-semibold text-amber-800 flex items-center gap-1.5">
                                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                                Important Missing Concepts
                              </p>
                              <ul className="list-disc pl-5 space-y-0.5 text-slate-700 leading-relaxed">
                                {fb.missingConcepts.map((pt, i) => (
                                  <li key={i}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {fb.incorrectReasoning.length > 0 && (
                            <div className="space-y-1">
                              <p className="font-semibold text-red-800 flex items-center gap-1.5">
                                <XCircle className="w-3.5 h-3.5 shrink-0" />
                                Incorrect Reasoning to Refine
                              </p>
                              <ul className="list-disc pl-5 space-y-0.5 text-slate-700 leading-relaxed">
                                {fb.incorrectReasoning.map((pt, i) => (
                                  <li key={i}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {fb.conciseTeachingExplanation && (
                            <div className="pt-2 border-t border-slate-100 text-slate-700 leading-relaxed">
                              <strong className="text-[#0B1F3A]">Teaching Summary: </strong>
                              {fb.conciseTeachingExplanation}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Main Postgraduate Nephrology Explanation */}
                      <div className="text-sm text-[#0B1F3A] leading-relaxed whitespace-pre-wrap">
                        {msg.content}
                      </div>

                      {/* Worked Clinical Example or Original ESENeph Question Vignette */}
                      {msg.clinicalExampleOrQuestion && (
                        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                          <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-teal-800">
                            {msg.modeAtTurn === 'exam_prep'
                              ? 'Original ESENeph-Style Clinical Reasoning Scenario'
                              : 'Original Educational Clinical Example'}
                          </p>
                          <p className="text-sm text-[#0B1F3A] leading-relaxed whitespace-pre-wrap">
                            {msg.clinicalExampleOrQuestion}
                          </p>
                        </div>
                      )}

                      {/* Single Active Socratic / Follow-Up Question */}
                      {msg.socraticOrFollowUpQuestion && (
                        <div className="p-3.5 rounded-xl bg-[#0B1F3A]/5 border border-[#0B1F3A]/20 space-y-1">
                          <p className="text-[11px] font-semibold text-[#0B1F3A] flex items-center gap-1.5">
                            <HelpCircle className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                            Tutor Follow-Up Question
                          </p>
                          <p className="text-sm font-medium text-[#0B1F3A] leading-relaxed whitespace-pre-wrap">
                            {msg.socraticOrFollowUpQuestion}
                          </p>
                        </div>
                      )}

                      {/* Phase 6: Verified Evidence Citations & Certainty Disclosure */}
                      {(msg.citedEvidence && msg.citedEvidence.length > 0) ||
                      msg.evidenceCertaintyNote ||
                      (msg.evidenceLimitations && msg.evidenceLimitations.length > 0) ? (
                        <div className="pt-3 border-t border-slate-200/80 space-y-2.5 text-xs">
                          {msg.citedEvidence && msg.citedEvidence.length > 0 && (
                            <div className="space-y-1.5">
                              <p className="font-semibold text-slate-700 flex items-center gap-1.5">
                                <FileText className="w-3.5 h-3.5 text-teal-700" />
                                Verified Evidence Library Sources
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {msg.citedEvidence.map((cite) => (
                                  <button
                                    key={cite.id}
                                    type="button"
                                    onClick={() => openEvidenceInspector(cite)}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-left text-[11px] text-[#0B1F3A] transition-colors"
                                  >
                                    <span className="font-medium">{cite.title}</span>
                                    <span className="font-mono text-teal-800">({cite.year})</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {msg.evidenceCertaintyNote && (
                            <p className="text-[11px] text-slate-600 leading-relaxed">
                              <strong className="text-slate-700">Evidence Certainty: </strong>
                              {msg.evidenceCertaintyNote}
                            </p>
                          )}

                          {msg.evidenceLimitations && msg.evidenceLimitations.length > 0 && (
                            <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200 text-[11px] text-amber-950 space-y-0.5">
                              {msg.evidenceLimitations.map((lim, idx) => (
                                <p key={idx}>{lim}</p>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : null}

                      {/* Phase 8: Revision Integration Action Strip */}
                      <div className="pt-2.5 border-t border-slate-200/70 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            toggleMessageBookmark(activeConversation.id, msg.id)
                          }
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                            msg.bookmarked
                              ? 'border-teal-600 bg-teal-50 text-teal-900'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          {msg.bookmarked ? 'Bookmarked' : 'Bookmark Explanation'}
                        </button>

                        <button
                          type="button"
                          onClick={() => void handleSaveFlashcardFromMessage(msg)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100 transition-colors"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          {savedFlashcardMsgIds[msg.id]
                            ? 'Saved to Flashcards'
                            : 'Create Smart Flashcard'}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            void handleAddTopicToRevisionPlan(msg.topicAtTurn)
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Add Topic to Revision Centre
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {/* Loading Indicator */}
            {isSending && (
              <div className="flex justify-start">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 inline-flex items-center gap-2.5 text-xs text-slate-600">
                  <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
                  <span>
                    Synthesising consultant explanation &amp; checking verified nephrology guidelines…
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Follow-Up Chips (when conversation has messages) */}
          {activeConversation.messages.length > 0 &&
            contextualSuggestions.length > 0 &&
            !isSending && (
              <div className="px-4 py-2.5 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold text-slate-500 shrink-0">
                  Suggested follow-ups:
                </span>
                {contextualSuggestions.slice(0, 3).map((sug, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => void sendLearnerPrompt(sug)}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-xs text-[#0B1F3A] text-left transition-colors"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}

          {/* Phase 10: Resilient Error Banner with Retry & Preserved Input */}
          {tutorError && (
            <div
              role="alert"
              className="mx-4 mt-3 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <span>{tutorError.message}</span>
              </div>
              {tutorError.retryable && (
                <button
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendLearnerPrompt(tutorError.failedPrompt)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-red-700 hover:bg-red-800 whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  Retry Question
                </button>
              )}
            </div>
          )}

          {/* Accessible Learner Input Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendLearnerPrompt();
            }}
            className="p-4 border-t border-slate-200 bg-white space-y-2"
          >
            <label htmlFor="ai-tutor-message-input" className="sr-only">
              Ask your nephrology question or submit your clinical reasoning
            </label>
            <div className="flex items-end gap-3">
              <textarea
                id="ai-tutor-message-input"
                rows={3}
                value={inputDraft}
                onChange={(e) => setInputDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void sendLearnerPrompt();
                  }
                }}
                placeholder={currentModeMeta.placeholder}
                className="flex-1 px-3.5 py-2.5 bg-slate-50 focus:bg-white border border-slate-300 focus:border-[#0B1F3A] rounded-xl text-sm text-[#0B1F3A] resize-y outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={isSending || inputDraft.trim().length < 2}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#14335c] disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
              >
                {isSending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span>Send</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>Press Enter to send · Shift+Enter for new line</span>
              <span>
                Educational postgraduate decision-support only · Verify dosing locally
              </span>
            </div>
          </form>
        </div>
      </div>

      {/* Clear Conversation Confirmation Modal (Phase 1) */}
      {confirmClearModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#0B1F3A]">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <h3 className="text-base font-semibold">Clear Current Conversation?</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              This will clear all {activeConversation.messages.length} messages in{' '}
              <strong>{activeConversation.title}</strong>. Any Smart Flashcards you already created in the Revision Centre will remain saved.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmClearModal(false)}
                className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleClearActiveConversation}
                className="px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg"
              >
                Confirm Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Linked Guideline / Clinical Trial Evidence Inspector Modal (Phase 8) */}
      {inspectedEvidence && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
                  {inspectedEvidence.citation.sourceType} · {inspectedEvidence.citation.year}
                </span>
                <h3 className="text-base font-bold text-[#0B1F3A]">
                  {inspectedEvidence.citation.title}
                </h3>
                <p className="text-xs text-slate-500">
                  {inspectedEvidence.citation.publisher}
                  {inspectedEvidence.citation.doiOrPmid
                    ? ` · ${inspectedEvidence.citation.doiOrPmid}`
                    : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectedEvidence(null)}
                aria-label="Close evidence inspector"
                className="p-1.5 text-slate-400 hover:text-[#0B1F3A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {inspectedEvidence.guideline ? (
              <div className="space-y-3 text-xs text-slate-700">
                <p className="leading-relaxed">
                  {inspectedEvidence.guideline.organization} · {inspectedEvidence.guideline.domain} ·{' '}
                  {inspectedEvidence.guideline.latestUpdate}
                </p>
                <div className="space-y-2">
                  <p className="font-semibold text-[#0B1F3A]">Key Verified Recommendations:</p>
                  <ul className="space-y-1.5">
                    {inspectedEvidence.guideline.keyRecommendations.slice(0, 5).map((r, idx) => (
                      <li
                        key={idx}
                        className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 leading-relaxed"
                      >
                        <span className="font-mono font-semibold text-teal-800 mr-1.5">
                          [{r.grade}]
                        </span>
                        {r.recommendation}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : inspectedEvidence.trial ? (
              <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                <p>
                  <strong className="text-[#0B1F3A]">Participants: </strong>
                  {inspectedEvidence.trial.participants}
                </p>
                <p>
                  <strong className="text-[#0B1F3A]">Intervention vs Control: </strong>
                  {inspectedEvidence.trial.intervention} vs {inspectedEvidence.trial.controlGroup}
                </p>
                <p>
                  <strong className="text-[#0B1F3A]">Main Results: </strong>
                  {inspectedEvidence.trial.mainResults} ({inspectedEvidence.trial.effectMeasure})
                </p>
                <p>
                  <strong className="text-[#0B1F3A]">Clinical Implications: </strong>
                  {inspectedEvidence.trial.clinicalImplications}
                </p>
              </div>
            ) : (
              <p className="text-xs text-slate-700 leading-relaxed">
                {inspectedEvidence.citation.excerpt || inspectedEvidence.citation.title}
              </p>
            )}

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              {inspectedEvidence.citation.url ? (
                <a
                  href={inspectedEvidence.citation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline"
                >
                  Open External Reference
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span />
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const isTrial = inspectedEvidence.citation.sourceType === 'Clinical Trial';
                    setInspectedEvidence(null);
                    setActiveModule(isTrial ? 'trials' : 'guidelines');
                  }}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#14335c] rounded-lg"
                >
                  {inspectedEvidence.citation.sourceType === 'Clinical Trial'
                    ? 'Open Clinical Trials Library'
                    : 'Open Guideline Library'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile History Drawer */}
      {mobileHistoryOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Tutoring session history"
        >
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileHistoryOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full border-r border-slate-200 p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="text-sm font-bold text-[#0B1F3A]">Tutoring Sessions</span>
              <button
                type="button"
                onClick={() => setMobileHistoryOpen(false)}
                className="p-1 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => {
                    setActiveConversationId(conv.id);
                    setMobileHistoryOpen(false);
                  }}
                  className={`w-full text-left p-3 rounded-lg border text-xs ${
                    conv.id === activeConversation.id
                      ? 'border-[#0B1F3A] bg-slate-50 font-semibold'
                      : 'border-slate-200'
                  }`}
                >
                  <p className="text-[#0B1F3A] line-clamp-2">{conv.title}</p>
                  <p className="text-[11px] text-slate-500 mt-1 font-mono">
                    {conv.difficulty} · {conv.messages.length} msg
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
