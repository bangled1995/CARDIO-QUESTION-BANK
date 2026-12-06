/**
 * Cardiology Masterclass — Phase 7F: Deterministic Intelligent Revision Engine
 *
 * Implements:
 * - SM-2 spaced repetition scheduling (pure deterministic algorithm)
 * - Persistent cross-bank exam history, incorrect/unanswered/bookmarked deck tracking
 * - Exam countdown study planner (EECC / ABIM / Custom)
 * - Readiness & weakness analytics across all 9 banks
 *
 * Strictly reuses existing isolated `cm_*` keys from `CARDIOLOGY_STORAGE_KEYS` (preserving the exact 61 keys).
 * Zero external AI dependency — runs 100% deterministically without GEMINI_API_KEY.
 */

import { CARDIOLOGY_STORAGE_KEYS } from '../lib/cardiologyIsolation';
import type {
  Sm2ReviewCardState,
  UnifiedBankKey,
  UnifiedExamCompletionReport,
  UnifiedStudyPlanConfig,
} from '../types/unifiedExam';

export interface UnifiedLocalRevisionStore {
  completedExams: Array<{
    sessionId: string;
    title: string;
    preset: string;
    mode: string;
    completedAtIso: string;
    totalQuestions: number;
    correctCount: number;
    scorePct: number;
    elapsedSeconds: number;
    banks: UnifiedBankKey[];
  }>;
  attemptedIds: string[];
  incorrectIds: string[];
  bookmarkedIds: string[];
  sm2Cards: Record<string, Sm2ReviewCardState>;
  bankStats: Record<string, { answered: number; correct: number }>;
  categoryStats: Record<string, { answered: number; correct: number }>;
  studyPlan: UnifiedStudyPlanConfig;
}

const DEFAULT_STUDY_PLAN: UnifiedStudyPlanConfig = {
  targetExamName: 'EECC (European Exam in Core Cardiology)',
  examDateIso: new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10),
  dailyQuestionTarget: 30,
  dailyFlashcardTarget: 20,
  preferredGuidelineLens: 'Comparative (ESC vs ACC/AHA)',
};

export function createEmptyRevisionStore(): UnifiedLocalRevisionStore {
  return {
    completedExams: [],
    attemptedIds: [],
    incorrectIds: [],
    bookmarkedIds: [],
    sm2Cards: {},
    bankStats: {},
    categoryStats: {},
    studyPlan: { ...DEFAULT_STUDY_PLAN },
  };
}

/**
 * Pure deterministic SM-2 spaced repetition calculation.
 * quality: 0 (blackout) .. 5 (effortless recall)
 */
export function computeSm2NextState(
  prev: Sm2ReviewCardState | undefined,
  meta: {
    itemId: string;
    itemType: 'question' | 'evidence_flashcard';
    bankKey: UnifiedBankKey | 'evidence_flashcards';
    label: string;
    category: string;
  },
  quality: 0 | 1 | 2 | 3 | 4 | 5,
  nowMs = Date.now()
): Sm2ReviewCardState {
  const prevEase = prev?.easeFactor ?? 2.5;
  const prevReps = prev?.repetitions ?? 0;
  const prevInterval = prev?.intervalDays ?? 0;

  let repetitions: number;
  let intervalDays: number;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1;
  } else {
    repetitions = prevReps + 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 6;
    else intervalDays = Math.max(1, Math.round(prevInterval * prevEase));
  }

  const nextEase = Math.max(
    1.3,
    Number((prevEase + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2))
  );

  return {
    itemId: meta.itemId,
    itemType: meta.itemType,
    bankKey: meta.bankKey,
    label: meta.label,
    category: meta.category,
    repetitions,
    intervalDays,
    easeFactor: nextEase,
    lastQuality: quality,
    lastReviewedIso: new Date(nowMs).toISOString(),
    nextReviewIso: new Date(nowMs + intervalDays * 86400000).toISOString(),
  };
}

export function loadUnifiedRevisionStore(): UnifiedLocalRevisionStore {
  try {
    const raw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.guestExams);
    const prefsRaw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.guestStudyPrefs);
    const base = createEmptyRevisionStore();
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UnifiedLocalRevisionStore>;
      if (parsed && typeof parsed === 'object') {
        if (Array.isArray(parsed.completedExams)) base.completedExams = parsed.completedExams.slice(0, 50);
        if (Array.isArray(parsed.attemptedIds)) base.attemptedIds = parsed.attemptedIds.slice(0, 3500);
        if (Array.isArray(parsed.incorrectIds)) base.incorrectIds = parsed.incorrectIds.slice(0, 3500);
        if (Array.isArray(parsed.bookmarkedIds)) base.bookmarkedIds = parsed.bookmarkedIds.slice(0, 3500);
        if (parsed.sm2Cards && typeof parsed.sm2Cards === 'object') base.sm2Cards = parsed.sm2Cards;
        if (parsed.bankStats && typeof parsed.bankStats === 'object') base.bankStats = parsed.bankStats;
        if (parsed.categoryStats && typeof parsed.categoryStats === 'object') {
          base.categoryStats = parsed.categoryStats;
        }
      }
    }
    if (prefsRaw) {
      const prefs = JSON.parse(prefsRaw) as { unifiedStudyPlan?: Partial<UnifiedStudyPlanConfig> };
      if (prefs?.unifiedStudyPlan) {
        base.studyPlan = { ...DEFAULT_STUDY_PLAN, ...prefs.unifiedStudyPlan };
      }
    }
    return base;
  } catch {
    return createEmptyRevisionStore();
  }
}

export function saveUnifiedRevisionStore(store: UnifiedLocalRevisionStore): void {
  try {
    window.localStorage.setItem(
      CARDIOLOGY_STORAGE_KEYS.guestExams,
      JSON.stringify({
        completedExams: store.completedExams.slice(0, 50),
        attemptedIds: store.attemptedIds.slice(0, 3500),
        incorrectIds: store.incorrectIds.slice(0, 3500),
        bookmarkedIds: store.bookmarkedIds.slice(0, 3500),
        sm2Cards: store.sm2Cards,
        bankStats: store.bankStats,
        categoryStats: store.categoryStats,
      })
    );
    const prevPrefsRaw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.guestStudyPrefs);
    const prevPrefs = prevPrefsRaw ? (JSON.parse(prevPrefsRaw) as Record<string, unknown>) : {};
    window.localStorage.setItem(
      CARDIOLOGY_STORAGE_KEYS.guestStudyPrefs,
      JSON.stringify({ ...prevPrefs, unifiedStudyPlan: store.studyPlan })
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function mergeCompletedExamIntoStore(
  prev: UnifiedLocalRevisionStore,
  report: UnifiedExamCompletionReport
): UnifiedLocalRevisionStore {
  const attempted = new Set(prev.attemptedIds);
  const incorrect = new Set(prev.incorrectIds);
  const sm2Cards = { ...prev.sm2Cards };
  const bankStats = { ...prev.bankStats };
  const categoryStats = { ...prev.categoryStats };

  for (const item of report.items) {
    if (item.selectedIndex === null) continue;
    attempted.add(item.questionId);
    if (item.isCorrect) {
      incorrect.delete(item.questionId);
    } else {
      incorrect.add(item.questionId);
    }

    const bStat = bankStats[item.bankKey] || { answered: 0, correct: 0 };
    bankStats[item.bankKey] = {
      answered: bStat.answered + 1,
      correct: bStat.correct + (item.isCorrect ? 1 : 0),
    };

    const cStat = categoryStats[item.category] || { answered: 0, correct: 0 };
    categoryStats[item.category] = {
      answered: cStat.answered + 1,
      correct: cStat.correct + (item.isCorrect ? 1 : 0),
    };

    sm2Cards[item.questionId] = computeSm2NextState(
      sm2Cards[item.questionId],
      {
        itemId: item.questionId,
        itemType: 'question',
        bankKey: item.bankKey,
        label: item.learnerSafeCode,
        category: item.category,
      },
      item.isCorrect ? 4 : 1
    );
  }

  const nextExamEntry = {
    sessionId: report.sessionId,
    title: report.title,
    preset: report.preset,
    mode: report.mode,
    completedAtIso: new Date().toISOString(),
    totalQuestions: report.totalQuestions,
    correctCount: report.correctCount,
    scorePct: report.scorePct,
    elapsedSeconds: report.elapsedSeconds,
    banks: report.byBank.map((b) => b.key as UnifiedBankKey),
  };

  const next: UnifiedLocalRevisionStore = {
    ...prev,
    completedExams: [nextExamEntry, ...prev.completedExams.filter((e) => e.sessionId !== report.sessionId)].slice(0, 50),
    attemptedIds: Array.from(attempted),
    incorrectIds: Array.from(incorrect),
    sm2Cards,
    bankStats,
    categoryStats,
  };
  saveUnifiedRevisionStore(next);
  return next;
}

export function computeExamCountdownMetrics(
  plan: UnifiedStudyPlanConfig,
  totalBankSize: number,
  attemptedCount: number
): {
  daysRemaining: number;
  remainingQuestions: number;
  recommendedDailyPace: number;
  onTrack: boolean;
} {
  const targetMs = Date.parse(plan.examDateIso);
  const daysRemaining = Number.isFinite(targetMs)
    ? Math.max(1, Math.ceil((targetMs - Date.now()) / 86400000))
    : 90;
  const remainingQuestions = Math.max(0, totalBankSize - attemptedCount);
  const recommendedDailyPace = Math.max(1, Math.ceil(remainingQuestions / daysRemaining));
  return {
    daysRemaining,
    remainingQuestions,
    recommendedDailyPace,
    onTrack: plan.dailyQuestionTarget >= recommendedDailyPace,
  };
}
