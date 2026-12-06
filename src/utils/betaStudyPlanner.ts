/**
 * Cardiology Masterclass — Phase 7H: Deterministic Personalised Study Planner
 *
 * Zero AI API dependencies. Dynamically recalculates daily/weekly schedules,
 * weakness allocation, and next recommended practice sessions from real learner metrics.
 */

import type { CardiologyQuestionAttempt, CardiologyTopic } from '../types/cardiology';
import type {
  BetaStudyPlanDay,
  BetaStudyPlannerConfig,
  BetaStudyPlanSummary,
} from '../types/sharedBeta';
import type { UnifiedBankKey } from '../types/unifiedExam';

export const DEFAULT_BETA_STUDY_PLANNER_CONFIG: BetaStudyPlannerConfig = {
  targetExamName: 'EECC (European Exam in Core Cardiology)',
  targetExamDate: '',
  dailyAvailabilityMinutes: 45,
  preferredStudyDays: [1, 2, 3, 4, 5, 6], // Mon-Sat
  questionsPerDay: 20,
  preferredTopics: [],
  revisionFrequency: 'daily',
  weaknessAllocationPct: 40,
};

const DAY_SHORT_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

function formatLocalDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function computeDaysUntilTargetDate(targetDate: string, now = new Date()): number | null {
  if (!targetDate) return null;
  const parsed = new Date(`${targetDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = parsed.getTime() - todayMidnight.getTime();
  return Math.max(0, Math.ceil(diffMs / 86_400_000));
}

export function buildDeterministicBetaStudyPlan(params: {
  config: BetaStudyPlannerConfig;
  attempts: Record<string, CardiologyQuestionAttempt>;
  totalEligibleQuestions: number;
  weakestTopics: Array<{ topic: CardiologyTopic; attempted: number; accuracyPct: number }>;
  dueRevisionCount: number;
  now?: Date;
}): BetaStudyPlanSummary {
  const now = params.now || new Date();
  const cfg = {
    ...DEFAULT_BETA_STUDY_PLANNER_CONFIG,
    ...params.config,
    questionsPerDay: Math.min(120, Math.max(5, Math.round(params.config.questionsPerDay || 20))),
    dailyAvailabilityMinutes: Math.min(
      360,
      Math.max(15, Math.round(params.config.dailyAvailabilityMinutes || 45))
    ),
    weaknessAllocationPct: Math.min(
      70,
      Math.max(20, Math.round(params.config.weaknessAllocationPct || 40))
    ),
    preferredStudyDays:
      Array.isArray(params.config.preferredStudyDays) && params.config.preferredStudyDays.length > 0
        ? params.config.preferredStudyDays
        : [1, 2, 3, 4, 5, 6],
  };

  const attemptedList = Object.values(params.attempts).filter((a) => a.attemptCount > 0);
  const attemptedUnique = attemptedList.length;
  const remainingEligibleQuestions = Math.max(0, params.totalEligibleQuestions - attemptedUnique);
  const daysRemaining = computeDaysUntilTargetDate(cfg.targetExamDate, now);

  const studyDaysPerWeek = Math.max(1, cfg.preferredStudyDays.length);
  const weeklyQuestionTarget = cfg.questionsPerDay * studyDaysPerWeek;

  let requiredDailyPace: number | null = null;
  let onTrack = true;
  if (daysRemaining !== null && daysRemaining > 0) {
    const remainingStudyDays = Math.max(1, Math.round((daysRemaining / 7) * studyDaysPerWeek));
    // Target completing at least 60% of eligible bank or remaining items before exam
    const practicalCoverageGoal = Math.min(remainingEligibleQuestions, Math.max(300, Math.round(params.totalEligibleQuestions * 0.6)));
    requiredDailyPace = Math.ceil(practicalCoverageGoal / remainingStudyDays);
    onTrack = cfg.questionsPerDay >= requiredDailyPace;
  }

  const weakTopicNames = params.weakestTopics.map((w) => w.topic);
  const priorityTopics: string[] =
    weakTopicNames.length > 0
      ? weakTopicNames
      : cfg.preferredTopics.length > 0
      ? cfg.preferredTopics
      : ['Coronary Artery Disease & Acute Coronary Syndromes', 'Heart Failure & Cardiomyopathies', 'Arrhythmias & Electrophysiology'];

  const next7Days: BetaStudyPlanDay[] = [];
  for (let offset = 0; offset < 7; offset += 1) {
    const dayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    const dow = dayDate.getDay();
    const isStudyDay = cfg.preferredStudyDays.includes(dow);

    const isRevisionDay =
      cfg.revisionFrequency === 'daily'
        ? isStudyDay
        : cfg.revisionFrequency === 'alternate_days'
        ? isStudyDay && offset % 2 === 0
        : isStudyDay && (offset === 1 || offset === 4);

    const plannedQuestions = isStudyDay ? cfg.questionsPerDay : 0;
    const weaknessFocusQuestions = isStudyDay
      ? Math.round((plannedQuestions * cfg.weaknessAllocationPct) / 100)
      : 0;
    const revisionCardTarget = isRevisionDay
      ? Math.max(5, Math.min(25, params.dueRevisionCount || 10))
      : 0;

    const focusTopics = isStudyDay
      ? [
          priorityTopics[offset % priorityTopics.length],
          priorityTopics[(offset + 1) % priorityTopics.length],
        ].filter((v, idx, arr) => Boolean(v) && arr.indexOf(v) === idx)
      : ['Rest & Consolidation'];

    const estimatedMinutes = isStudyDay
      ? Math.min(cfg.dailyAvailabilityMinutes, Math.round(plannedQuestions * 1.6 + revisionCardTarget * 0.7))
      : 0;

    next7Days.push({
      dateKey: formatLocalDateKey(dayDate),
      dayLabel: offset === 0 ? 'Today' : DAY_SHORT_LABELS[dow],
      isStudyDay,
      plannedQuestions,
      weaknessFocusQuestions,
      revisionCardTarget,
      focusTopics,
      estimatedMinutes,
    });
  }

  // Deterministic next recommended practice session
  const incorrectCount = attemptedList.filter((a) => !a.isCorrect).length;
  const recommendedBanks: UnifiedBankKey[] = [
    'general',
    'ecg',
    'echo',
    'angio',
    'cmr',
    'ct',
    'haemodynamics',
    'integratedCases',
    'evidence',
  ];

  let recommendedNextSession: BetaStudyPlanSummary['recommendedNextSession'];
  if (incorrectCount >= 5) {
    recommendedNextSession = {
      title: 'Targeted Incorrect-Item Reinforcement',
      reason: `You have ${incorrectCount} previously missed items ready for active recall reinforcement.`,
      preset: 'custom',
      banks: recommendedBanks,
      questionCount: Math.min(20, Math.max(5, incorrectCount)),
      mode: 'tutor',
      deckFilter: 'incorrect',
    };
  } else if (weakTopicNames.length > 0) {
    recommendedNextSession = {
      title: `Weakness Focus: ${weakTopicNames[0]}`,
      reason: `Lowest recorded accuracy (${params.weakestTopics[0].accuracyPct}%) across ${params.weakestTopics[0].attempted} attempted items.`,
      preset: 'adaptive_mastery',
      banks: recommendedBanks,
      questionCount: Math.min(25, cfg.questionsPerDay),
      mode: 'tutor',
      deckFilter: 'unanswered',
    };
  } else if (attemptedUnique === 0) {
    recommendedNextSession = {
      title: 'Daily Cardiology Baseline (Quick 20)',
      reason: 'Start your diagnostic baseline across all 9 cardiology banks to calibrate adaptive recommendations.',
      preset: 'quick_20',
      banks: recommendedBanks,
      questionCount: Math.min(20, cfg.questionsPerDay),
      mode: 'tutor',
      deckFilter: 'unanswered',
    };
  } else {
    recommendedNextSession = {
      title: 'Daily Cardiology Challenge (Mixed Banks)',
      reason: 'Maintain daily study momentum across General Cardiology, ECG, Echo, Imaging, Cases, and Trials.',
      preset: 'daily_challenge',
      banks: recommendedBanks,
      questionCount: 10,
      mode: 'tutor',
      deckFilter: 'all',
    };
  }

  return {
    daysRemaining,
    remainingEligibleQuestions,
    weeklyQuestionTarget,
    requiredDailyPace,
    onTrack,
    next7Days,
    recommendedNextSession,
  };
}
