import {
  ESENEPH_TOPICS,
  type CaseAttempt,
  type ClinicalCase,
  type ESENephTopic,
  type ExamSession,
  type FlashcardReviewLog,
  type GuidelineItem,
  type Question,
  type QuestionAttempt,
  type QuestionDifficulty,
  type SmartFlashcard,
  type TutorConversation,
  type TutorDemonstratedUnderstanding,
  type TutorDifficulty,
  type TutorTeachingMode,
} from '../types/nephrology';
import { type IntelligentWeaknessReport } from './adaptiveLearningEngine';
import { computeCurriculumProgressReport } from './curriculumEngine';
import { isCardDueToday } from './spacedRepetition';

export const TUTOR_DIFFICULTIES: readonly TutorDifficulty[] = [
  'Intermediate',
  'Advanced',
  'Expert',
];

export interface TutorModeMetadata {
  id: TutorTeachingMode;
  label: string;
  shortLabel: string;
  description: string;
  placeholder: string;
}

export const TUTOR_MODES: readonly TutorModeMetadata[] = [
  {
    id: 'explain',
    label: 'Explain a Concept',
    shortLabel: 'Explain Concept',
    description:
      'Structured postgraduate nephrology explanations covering pathophysiology, differentials, investigations, trials, guidelines, and exam pitfalls.',
    placeholder:
      'Ask to explain a mechanism, diagnostic algorithm, trial comparison, or management principle...',
  },
  {
    id: 'socratic',
    label: 'Socratic Teaching',
    shortLabel: 'Socratic',
    description:
      'Consultant-style Socratic dialogue: asks one focused question at a time, evaluates your reasoning, and progressively deepens complexity.',
    placeholder:
      'Start a Socratic session on this topic, or type your answer and clinical reasoning to the tutor’s question...',
  },
  {
    id: 'exam_prep',
    label: 'Exam Preparation',
    shortLabel: 'Exam Prep',
    description:
      'Presents original ESENeph-style clinical reasoning questions (A–E or structured viva) and dissects your answer and distractor pitfalls.',
    placeholder:
      'Request an original ESENeph-style question on this topic, or submit your chosen option (A–E) with your rationale...',
  },
  {
    id: 'weakness_revision',
    label: 'Weakness-Based Revision',
    shortLabel: 'Weakness Revision',
    description:
      'Targets verified gaps from your actual Question Bank, Mock Exams, Curriculum Tracker, Flashcards, and Renal Pathology history.',
    placeholder:
      'Ask to revise your weakest demonstrated area, clarify a repeated mistake, or test an overdue concept...',
  },
];

export function mapTutorDifficultyToQuestionDifficulty(
  diff: TutorDifficulty
): QuestionDifficulty {
  if (diff === 'Expert') return 'Expert / Consultant';
  return diff;
}

export interface WeakTopicSummaryItem {
  topic: ESENephTopic;
  combinedAttempts: number;
  combinedAccuracy: number | null;
  status: string;
  reasons: string[];
}

export interface LearnerPerformanceSnapshot {
  isAuthenticated: boolean;
  userIdentifier: string;
  hasSufficientData: boolean;
  totalGradedInteractions: number;
  limitedDataNotice: string | null;

  // 1. Question Bank
  qbankAttempted: number;
  qbankCorrect: number;
  qbankAccuracyPct: number | null;
  repeatedMistakeTopics: ESENephTopic[];
  bookmarkedTopics: ESENephTopic[];

  // 2. Mock Exam Simulator
  mockExamsCompleted: number;
  mockExamAveragePct: number | null;
  mockExamWeakTopics: string[];

  // 3. Curriculum Tracker
  curriculumDomainsStarted: number;
  curriculumDomainsTotal: number;
  curriculumDomainsNeedingRevision: string[];

  // 4. Weakness Tracker
  verifiedWeakTopics: WeakTopicSummaryItem[];
  recommendedPriorityTopic: ESENephTopic | null;

  // 5. Flashcards & Spaced Repetition
  totalSmartFlashcards: number;
  dueFlashcardsCount: number;
  flashcardReviewsCount: number;
  lapsedFlashcardTopics: ESENephTopic[];

  // 6. Renal Pathology & Clinical Cases
  pathologyCasesStarted: number;
  pathologyStagesCompleted: number;
  pathologyTopicsPractised: ESENephTopic[];
  clinicalCasesStarted: number;
  clinicalCasesCompleted: number;
  clinicalCaseAverageScore: number | null;

  // Concise factual summary for server prompt grounding
  factualPromptSummary: string;
}

export function buildLearnerPerformanceSnapshot(params: {
  userId: string | null | undefined;
  isAuthenticated: boolean;
  questions: Question[];
  attempts: Record<string, QuestionAttempt>;
  examSessions: ExamSession[];
  smartFlashcards: SmartFlashcard[];
  flashcardReviewLogs: FlashcardReviewLog[];
  caseAttempts: Record<string, CaseAttempt>;
  clinicalCases: ClinicalCase[];
  guidelines: GuidelineItem[];
  weaknessReport: IntelligentWeaknessReport;
}): LearnerPerformanceSnapshot {
  const {
    userId,
    isAuthenticated,
    questions,
    attempts,
    examSessions,
    smartFlashcards,
    flashcardReviewLogs,
    caseAttempts,
    clinicalCases,
    guidelines,
    weaknessReport,
  } = params;

  const attemptList = Object.values(attempts).filter((a) => a && a.attemptCount > 0);
  const qbankAttempted = attemptList.length;
  const qbankCorrect = attemptList.filter((a) => a.isCorrect).length;
  const qbankAccuracyPct =
    qbankAttempted > 0 ? Math.round((qbankCorrect / qbankAttempted) * 100) : null;

  const repeatedMistakeTopicSet = new Set<ESENephTopic>();
  const bookmarkedTopicSet = new Set<ESENephTopic>();
  for (const a of Object.values(attempts)) {
    if (!a) continue;
    if (a.attemptCount > 0 && (!a.isCorrect || a.incorrectCount >= 2)) {
      repeatedMistakeTopicSet.add(a.topic);
    }
    if (a.bookmarked) {
      bookmarkedTopicSet.add(a.topic);
    }
  }

  const mockExamsCompleted = examSessions.length;
  const totalExamQuestionsGraded = examSessions.reduce(
    (sum, s) => sum + Math.max(0, s.totalQuestions || 0),
    0
  );
  const mockExamAveragePct =
    mockExamsCompleted > 0
      ? Math.round(
          examSessions.reduce((sum, s) => sum + (s.percentage || 0), 0) / mockExamsCompleted
        )
      : null;

  const examWeakTopicCounts = new Map<string, number>();
  for (const sess of examSessions) {
    for (const wt of sess.weakTopics || []) {
      examWeakTopicCounts.set(wt, (examWeakTopicCounts.get(wt) || 0) + 1);
    }
  }
  const mockExamWeakTopics = Array.from(examWeakTopicCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([t]) => t);

  const curriculumReport = computeCurriculumProgressReport({
    questions,
    attempts,
    examSessions,
    clinicalCases,
    caseAttempts,
    flashcards: smartFlashcards,
    reviewLogs: flashcardReviewLogs,
    guidelines,
  });

  const curriculumDomainsStarted = curriculumReport.domainsStartedCount;
  const curriculumDomainsTotal = curriculumReport.domains.length;
  const curriculumDomainsNeedingRevision = curriculumReport.domains
    .filter((d) => d.completionStatus === 'Needs revision')
    .map((d) => d.title)
    .slice(0, 6);

  // Strict anti-fabrication: ONLY include topics where the learner has actual recorded attempts or lapses
  const verifiedWeakTopics: WeakTopicSummaryItem[] = (weaknessReport.topics || [])
    .filter(
      (t) =>
        (t.combinedAttempts > 0 || t.flashcardLapses > 0) &&
        (t.status === 'Critical Weakness' || t.status === 'Needs Consolidation')
    )
    .slice(0, 6)
    .map((t) => ({
      topic: t.topic,
      combinedAttempts: t.combinedAttempts,
      combinedAccuracy: t.combinedAccuracy,
      status: t.status,
      reasons: t.reasons.slice(0, 2),
    }));

  const dueFlashcardsCount = smartFlashcards.filter((c) => isCardDueToday(c)).length;
  const lapsedTopicSet = new Set<ESENephTopic>();
  for (const card of smartFlashcards) {
    if (card.srs.lapses > 0) lapsedTopicSet.add(card.topic);
  }
  for (const log of flashcardReviewLogs) {
    if (log.rating === 'again' || log.rating === 'hard') {
      lapsedTopicSet.add(log.topic);
    }
  }

  // Separate Renal Pathology interactive biopsy cases (rp_case_*) from general AI Clinical Cases
  const allCaseAttempts = Object.values(caseAttempts);
  const pathologyCaseList = allCaseAttempts.filter((ca) => ca.caseId.startsWith('rp_case_'));
  const generalCaseList = allCaseAttempts.filter((ca) => !ca.caseId.startsWith('rp_case_'));

  const pathologyCasesStarted = pathologyCaseList.length;
  const pathologyStagesCompleted = pathologyCaseList.reduce(
    (sum, ca) => sum + (ca.completedStages?.length || 0),
    0
  );
  const pathologyTopicsPractised = Array.from(
    new Set(pathologyCaseList.map((ca) => ca.topic))
  );

  const clinicalCasesStarted = generalCaseList.length;
  const completedGeneralCases = generalCaseList.filter((ca) => ca.status === 'completed');
  const clinicalCasesCompleted = completedGeneralCases.length;
  const clinicalCaseAverageScore =
    completedGeneralCases.length > 0
      ? Math.round(
          completedGeneralCases.reduce((sum, ca) => sum + (ca.overallScore || 0), 0) /
            completedGeneralCases.length
        )
      : null;

  const totalGradedInteractions =
    qbankAttempted +
    totalExamQuestionsGraded +
    flashcardReviewLogs.length +
    pathologyStagesCompleted +
    generalCaseList.reduce((sum, ca) => sum + (ca.completedStages?.length || 0), 0);

  const hasSufficientData = totalGradedInteractions >= 3;

  const recommendedPriorityTopic: ESENephTopic | null =
    verifiedWeakTopics[0]?.topic ??
    Array.from(repeatedMistakeTopicSet)[0] ??
    Array.from(lapsedTopicSet)[0] ??
    null;

  const limitedDataNotice = hasSufficientData
    ? null
    : totalGradedInteractions === 0
      ? 'Personalisation is currently limited: zero Question Bank attempts, Mock Exams, Flashcard reviews, or Biopsy Case stages have been recorded for this session/account yet. Complete study activities to unlock data-driven weakness targeting—no prior scores or weak topics will be assumed.'
      : `Personalisation is currently limited (${totalGradedInteractions} recorded study interaction${
          totalGradedInteractions === 1 ? '' : 's'
        }). Complete at least 3 graded items across the Question Bank, Mock Exam Simulator, Flashcards, or Biopsy Cases for reliable weakness detection.`;

  const summaryLines: string[] = [];
  if (!hasSufficientData) {
    summaryLines.push(`DATA ADEQUACY: LIMITED (${totalGradedInteractions} total graded interactions). Do NOT claim or invent prior exam scores or weak areas beyond exact figures below.`);
  } else {
    summaryLines.push(`DATA ADEQUACY: SUFFICIENT (${totalGradedInteractions} total graded interactions recorded).`);
  }

  summaryLines.push(
    `- Question Bank: ${qbankAttempted} attempted${
      qbankAccuracyPct !== null ? ` (${qbankCorrect} correct, ${qbankAccuracyPct}% accuracy)` : ''
    }${
      repeatedMistakeTopicSet.size > 0
        ? `; missed/repeat-error topics: ${Array.from(repeatedMistakeTopicSet).slice(0, 5).join(', ')}`
        : ''
    }.`
  );
  summaryLines.push(
    `- Mock Exam Simulator: ${mockExamsCompleted} completed exam${
      mockExamsCompleted === 1 ? '' : 's'
    }${mockExamAveragePct !== null ? ` (mean practice score ${mockExamAveragePct}%)` : ''}${
      mockExamWeakTopics.length > 0
        ? `; mock exam topics <70%: ${mockExamWeakTopics.join(', ')}`
        : ''
    }.`
  );
  summaryLines.push(
    `- ESENeph Curriculum Tracker: ${curriculumDomainsStarted}/${curriculumDomainsTotal} domains started${
      curriculumDomainsNeedingRevision.length > 0
        ? `; domains flagged Needs Revision: ${curriculumDomainsNeedingRevision.join(', ')}`
        : ''
    }.`
  );
  summaryLines.push(
    `- Weakness Tracker Verified Gaps: ${
      verifiedWeakTopics.length > 0
        ? verifiedWeakTopics
            .map(
              (w) =>
                `${w.topic} (${w.status}${
                  w.combinedAccuracy !== null ? `, ${w.combinedAccuracy}% over ${w.combinedAttempts} items` : ''
                })`
            )
            .join('; ')
        : 'None demonstrated yet'
    }.`
  );
  summaryLines.push(
    `- Smart Flashcards & Spaced Repetition: ${smartFlashcards.length} cards (${dueFlashcardsCount} due today, ${flashcardReviewLogs.length} reviews logged${
      lapsedTopicSet.size > 0
        ? `, recall lapses in: ${Array.from(lapsedTopicSet).slice(0, 4).join(', ')}`
        : ''
    }).`
  );
  summaryLines.push(
    `- Renal Pathology Biopsy Cases: ${pathologyCasesStarted} started (${pathologyStagesCompleted} biopsy stage${
      pathologyStagesCompleted === 1 ? '' : 's'
    } completed${
      pathologyTopicsPractised.length > 0 ? ` in ${pathologyTopicsPractised.join(', ')}` : ''
    }); Clinical Case Discussions: ${clinicalCasesStarted} started, ${clinicalCasesCompleted} completed${
      clinicalCaseAverageScore !== null ? ` (mean rubric ${clinicalCaseAverageScore}%)` : ''
    }.`
  );

  return {
    isAuthenticated,
    userIdentifier: userId || 'guest',
    hasSufficientData,
    totalGradedInteractions,
    limitedDataNotice,
    qbankAttempted,
    qbankCorrect,
    qbankAccuracyPct,
    repeatedMistakeTopics: Array.from(repeatedMistakeTopicSet),
    bookmarkedTopics: Array.from(bookmarkedTopicSet),
    mockExamsCompleted,
    mockExamAveragePct,
    mockExamWeakTopics,
    curriculumDomainsStarted,
    curriculumDomainsTotal,
    curriculumDomainsNeedingRevision,
    verifiedWeakTopics,
    recommendedPriorityTopic,
    totalSmartFlashcards: smartFlashcards.length,
    dueFlashcardsCount,
    flashcardReviewsCount: flashcardReviewLogs.length,
    lapsedFlashcardTopics: Array.from(lapsedTopicSet),
    pathologyCasesStarted,
    pathologyStagesCompleted,
    pathologyTopicsPractised,
    clinicalCasesStarted,
    clinicalCasesCompleted,
    clinicalCaseAverageScore,
    factualPromptSummary: summaryLines.join('\n'),
  };
}

/**
 * Phase 4 Adaptive Difficulty Progression:
 * - Intermediate -> Advanced -> Expert when the learner demonstrates strong reasoning
 *   across 2 consecutive Socratic/Exam turns (or immediate step-up if already demonstrating mastery).
 * - Steps down one tier when struggling so the tutor consolidates foundational mechanisms first.
 */
export function computeNextAdaptiveDifficulty(params: {
  currentDifficulty: TutorDifficulty;
  adaptiveEnabled: boolean;
  demonstratedUnderstanding: TutorDemonstratedUnderstanding;
  previousConsecutiveStrong: number;
}): {
  nextDifficulty: TutorDifficulty;
  nextConsecutiveStrong: number;
  transitionNote: string | null;
} {
  const {
    currentDifficulty,
    adaptiveEnabled,
    demonstratedUnderstanding,
    previousConsecutiveStrong,
  } = params;

  if (!adaptiveEnabled || demonstratedUnderstanding === 'not_applicable') {
    return {
      nextDifficulty: currentDifficulty,
      nextConsecutiveStrong: previousConsecutiveStrong,
      transitionNote: null,
    };
  }

  if (demonstratedUnderstanding === 'strong') {
    const streak = previousConsecutiveStrong + 1;
    if (streak >= 1 && currentDifficulty === 'Intermediate') {
      return {
        nextDifficulty: 'Advanced',
        nextConsecutiveStrong: 0,
        transitionNote:
          'Adaptive Difficulty: Stepped up from Intermediate to Advanced following sound clinical reasoning.',
      };
    }
    if (streak >= 2 && currentDifficulty === 'Advanced') {
      return {
        nextDifficulty: 'Expert',
        nextConsecutiveStrong: 0,
        transitionNote:
          'Adaptive Difficulty: Stepped up from Advanced to Expert after consecutive strong responses.',
      };
    }
    return {
      nextDifficulty: currentDifficulty,
      nextConsecutiveStrong: streak,
      transitionNote: null,
    };
  }

  if (demonstratedUnderstanding === 'struggling') {
    if (currentDifficulty === 'Expert') {
      return {
        nextDifficulty: 'Advanced',
        nextConsecutiveStrong: 0,
        transitionNote:
          'Adaptive Difficulty: Adjusted from Expert to Advanced to consolidate core clinical reasoning before increasing complexity.',
      };
    }
    if (currentDifficulty === 'Advanced') {
      return {
        nextDifficulty: 'Intermediate',
        nextConsecutiveStrong: 0,
        transitionNote:
          'Adaptive Difficulty: Adjusted from Advanced to Intermediate to clarify foundational pathophysiology first.',
      };
    }
    return {
      nextDifficulty: 'Intermediate',
      nextConsecutiveStrong: 0,
      transitionNote:
        'Adaptive Support: Consolidating core physiological principles at Intermediate level before introducing another challenge.',
    };
  }

  // 'partial' -> maintain current level and reset streak
  return {
    nextDifficulty: currentDifficulty,
    nextConsecutiveStrong: 0,
    transitionNote: null,
  };
}

export function buildSuggestedPromptsForContext(params: {
  mode: TutorTeachingMode;
  topic: ESENephTopic;
  snapshot: LearnerPerformanceSnapshot;
}): string[] {
  const { mode, topic, snapshot } = params;
  const targetWeak = snapshot.recommendedPriorityTopic || topic;

  if (mode === 'explain') {
    return [
      `Explain the pathophysiology, diagnostic workup, and KDIGO management principles of ${topic} with an ESENeph clinical example.`,
      `Compare major clinical trials and guideline nuances in ${topic}, highlighting common ESENeph examination pitfalls.`,
      `Walk through differential diagnosis and key investigation interpretation in ${topic}.`,
    ];
  }

  if (mode === 'socratic') {
    return [
      `Begin a Socratic teaching session on ${topic}—ask me one focused clinical question to start.`,
      `Test my mechanistic understanding of ${topic} step by step using Socratic questioning.`,
      `Challenge me on a high-yield diagnostic dilemma in ${topic}, one question at a time.`,
    ];
  }

  if (mode === 'exam_prep') {
    return [
      `Present an original ESENeph-style Best-of-Five (A–E) clinical vignette on ${topic} and wait for my answer.`,
      `Give me a consultant-level investigation interpretation question in ${topic} with plausible distractors.`,
      `Test me with an original ESENeph management scenario in ${topic} where two options look tempting.`,
    ];
  }

  // weakness_revision
  if (snapshot.hasSufficientData && snapshot.recommendedPriorityTopic) {
    return [
      `Target my verified weakness in ${targetWeak}: explain the highest-yield traps I may be missing and ask one check question.`,
      `Create a focused revision drill on ${targetWeak} based on my recorded performance gaps.`,
      `Summarise the core KDIGO / European guideline anchors I need to consolidate in ${targetWeak}.`,
    ];
  }

  return [
    `Review high-yield ESENeph concepts in ${topic} and note what study data will unlock fuller personalisation.`,
    `Diagnose my baseline understanding of ${topic} with a foundational clinical reasoning question.`,
    `Outline a high-yield ESENeph revision checklist for ${topic}.`,
  ];
}

export function getTutorStorageKey(uid?: string | null): string {
  return `nm_ai_tutor_conversations_v1_${uid || 'guest'}`;
}

export function createNewTutorConversation(params: {
  userId: string;
  topic?: ESENephTopic;
  mode?: TutorTeachingMode;
  difficulty?: TutorDifficulty;
}): TutorConversation {
  const now = Date.now();
  const resolvedTopic =
    params.topic && ESENEPH_TOPICS.includes(params.topic)
      ? params.topic
      : 'Glomerular diseases';
  const resolvedMode = params.mode || 'explain';
  const resolvedDifficulty = params.difficulty || 'Advanced';

  return {
    id: `tutor_${now}_${Math.random().toString(36).slice(2, 8)}`,
    userId: params.userId || 'guest',
    title: `${resolvedTopic} · ${
      TUTOR_MODES.find((m) => m.id === resolvedMode)?.shortLabel || 'Tutor'
    }`,
    topic: resolvedTopic,
    mode: resolvedMode,
    difficulty: resolvedDifficulty,
    adaptiveDifficultyEnabled: true,
    consecutiveStrongCount: 0,
    messages: [],
    createdAtMs: now,
    updatedAtMs: now,
  };
}

export function loadTutorConversations(uid?: string | null): TutorConversation[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(getTutorStorageKey(uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as TutorConversation[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (c) =>
          c &&
          typeof c.id === 'string' &&
          Array.isArray(c.messages) &&
          ESENEPH_TOPICS.includes(c.topic)
      )
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
  } catch {
    return [];
  }
}

export function saveTutorConversations(
  uid: string | null | undefined,
  conversations: TutorConversation[]
): void {
  if (typeof window === 'undefined') return;
  try {
    // Keep up to 30 most recent conversations, up to 60 messages each, to respect browser storage limits
    const trimmed = [...conversations]
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs)
      .slice(0, 30)
      .map((c) => ({
        ...c,
        messages: c.messages.slice(-60),
      }));
    window.localStorage.setItem(getTutorStorageKey(uid), JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota errors safely
  }
}
