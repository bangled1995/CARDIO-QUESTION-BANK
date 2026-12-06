import type { CardiologyQuestionAttempt, CardiologyQuestionDifficulty } from '../types/cardiology';
import {
  ECG_PILOT_CATEGORIES,
  type EcgAdaptiveRevisionItem,
  type EcgAdaptiveRevisionPlan,
  type EcgPilotCategory,
  type EcgQuestionDomain,
  type EcgRevisionReasonTag,
} from '../types/ecg';

export interface AdaptiveEcgCandidate {
  id: string;
  linkedEcgCaseId: string;
  opaqueWaveformAssetId: string;
  ecgCaseCode: string;
  ecgCategory: EcgPilotCategory;
  ecgDomain: EcgQuestionDomain;
  difficulty: CardiologyQuestionDifficulty;
  estimatedTimeSec?: number;
}

const REASON_LABELS: Record<EcgRevisionReasonTag, string> = {
  previously_incorrect: 'Previously incorrect',
  frequently_missed_category: 'Weak ECG category',
  weak_measurement: 'Measurement accuracy gap',
  overdue_spaced_repetition: 'Due for spaced repetition',
  low_confidence: 'Low self-reported confidence',
  slow_interpretation: 'Slow interpretation time',
  underrepresented_category: 'Underrepresented ECG category',
};

/**
 * Compute lightweight deterministic spaced-repetition interval (days) from attempt history.
 * Pure local math — zero Gemini API calls, zero server cron jobs.
 */
function computeSpacedIntervalDays(attempt: CardiologyQuestionAttempt): number {
  if (!attempt.isCorrect) return 1;
  const cleanSuccesses = Math.max(1, attempt.attemptCount - attempt.incorrectCount);
  const intervals = [1, 3, 7, 14, 30];
  return intervals[Math.min(intervals.length - 1, cleanSuccesses - 1)];
}

/**
 * Deterministic Adaptive ECG Revision & Spaced-Repetition Recommender (Phase 3D Section 13).
 * Prioritizes all 7 required learner signals using only authentic recorded attempts:
 * 1. Previously incorrect ECGs
 * 2. Frequently missed ECG categories
 * 3. Weak ECG measurement areas
 * 4. Overdue spaced-repetition review items
 * 5. Low-confidence answers (`confidenceLevel === 'low'`)
 * 6. Slow interpretation times (`> 1.5×` expected or learner average)
 * 7. Underrepresented ECG categories in learner history
 */
export function computeAdaptiveEcgRevisionPlan(params: {
  eligibleQuestions: AdaptiveEcgCandidate[];
  attemptsMap: Record<string, CardiologyQuestionAttempt>;
  nowMs?: number;
  maxRecommendations?: number;
}): EcgAdaptiveRevisionPlan {
  const { eligibleQuestions, attemptsMap, nowMs = Date.now(), maxRecommendations = 12 } = params;

  const ecgAttempts = Object.values(attemptsMap).filter(
    (a) => a && a.modality === 'ecg' && a.attemptCount > 0
  );

  // Category accuracy & coverage stats from real attempts
  const catStats = new Map<string, { attempted: number; correct: number }>();
  for (const att of ecgAttempts) {
    const cat = att.ecgCategory || 'Other / Uncategorised';
    const cur = catStats.get(cat) || { attempted: 0, correct: 0 };
    cur.attempted += 1;
    if (att.isCorrect) cur.correct += 1;
    catStats.set(cat, cur);
  }

  const weakCategorySet = new Set<string>();
  const weakCategories: { category: string; accuracyPct: number | null; attempted: number }[] = [];
  for (const [cat, stat] of catStats.entries()) {
    const acc = stat.attempted > 0 ? Math.round((stat.correct / stat.attempted) * 100) : null;
    if (acc !== null && acc < 70) {
      weakCategorySet.add(cat);
      weakCategories.push({ category: cat, accuracyPct: acc, attempted: stat.attempted });
    }
  }
  weakCategories.sort((a, b) => (a.accuracyPct ?? 100) - (b.accuracyPct ?? 100));

  const avgTimeSec =
    ecgAttempts.length > 0
      ? ecgAttempts.reduce((s, a) => s + Math.max(0, a.timeSpentSec || 0), 0) / ecgAttempts.length
      : 120;

  // Underrepresented categories: categories present in the eligible pool with 0 or <2 learner attempts
  const poolCategories = new Set(eligibleQuestions.map((q) => q.ecgCategory));
  const underrepresentedCategories: EcgPilotCategory[] = ECG_PILOT_CATEGORIES.filter((cat) => {
    if (!poolCategories.has(cat)) return false;
    const count = catStats.get(cat)?.attempted || 0;
    return count < 2;
  });
  const underrepresentedSet = new Set<string>(underrepresentedCategories);

  let weakMeasurementsCount = 0;
  let overdueCount = 0;
  let lowConfidenceCount = 0;
  let slowInterpretationCount = 0;

  const scoredItems: EcgAdaptiveRevisionItem[] = eligibleQuestions.map((q) => {
    const att = attemptsMap[q.id];
    const reasons: EcgRevisionReasonTag[] = [];
    let score = 0;
    let dueNow = false;
    let daysSinceLastAttempt: number | null = null;

    if (att && att.attemptCount > 0) {
      daysSinceLastAttempt = Math.max(0, Math.floor((nowMs - att.updatedAtMs) / 86_400_000));
      const targetIntervalDays = computeSpacedIntervalDays(att);

      // 1. Previously incorrect
      if (!att.isCorrect || att.incorrectCount > 0) {
        reasons.push('previously_incorrect');
        score += !att.isCorrect ? 45 : 22;
        dueNow = true;
      }

      // 3. Weak measurement area
      const hasMeasurementError =
        q.ecgDomain === 'measurement' &&
        (!att.isCorrect || (typeof att.measurementErrorDelta === 'number' && Math.abs(att.measurementErrorDelta) > 0));
      if (hasMeasurementError) {
        reasons.push('weak_measurement');
        score += 32;
        weakMeasurementsCount += 1;
      }

      // 4. Overdue spaced repetition
      if (daysSinceLastAttempt >= targetIntervalDays) {
        reasons.push('overdue_spaced_repetition');
        score += Math.min(30, 14 + (daysSinceLastAttempt - targetIntervalDays) * 3);
        dueNow = true;
        overdueCount += 1;
      }

      // 5. Low confidence answer
      if (att.confidenceLevel === 'low') {
        reasons.push('low_confidence');
        score += 26;
        dueNow = true;
        lowConfidenceCount += 1;
      }

      // 6. Slow interpretation time (> 1.5x estimated or average)
      const slowThresholdSec = Math.max(90, Math.round((q.estimatedTimeSec || avgTimeSec) * 1.5));
      if (att.timeSpentSec >= slowThresholdSec) {
        reasons.push('slow_interpretation');
        score += 18;
        slowInterpretationCount += 1;
      }
    } else {
      // Unattempted item
      score += 10;
      dueNow = true;
    }

    // 2. Frequently missed category
    if (weakCategorySet.has(q.ecgCategory)) {
      reasons.push('frequently_missed_category');
      score += 24;
    }

    // 7. Underrepresented category
    if (underrepresentedSet.has(q.ecgCategory)) {
      reasons.push('underrepresented_category');
      score += 15;
    }

    return {
      questionId: q.id,
      linkedEcgCaseId: q.linkedEcgCaseId,
      ecgCaseCode: q.ecgCaseCode,
      ecgCategory: q.ecgCategory,
      ecgDomain: q.ecgDomain,
      difficulty: q.difficulty,
      priorityScore: score,
      reasons,
      reasonLabels: reasons.map((r) => REASON_LABELS[r]),
      dueNow,
      daysSinceLastAttempt,
      lastAccuracy: att && att.attemptCount > 0 ? att.isCorrect : null,
      lastTimeSpentSec: att && att.attemptCount > 0 ? att.timeSpentSec : null,
      confidenceLevel: att?.confidenceLevel,
    };
  });

  scoredItems.sort((a, b) => {
    if (b.priorityScore !== a.priorityScore) return b.priorityScore - a.priorityScore;
    if (a.dueNow !== b.dueNow) return a.dueNow ? -1 : 1;
    return a.questionId.localeCompare(b.questionId);
  });

  const recommendedItems = scoredItems.slice(0, maxRecommendations);
  const hasSufficientHistory = ecgAttempts.length > 0;

  let summaryMessage: string;
  if (eligibleQuestions.length === 0) {
    summaryMessage =
      '0 published clinical ECG questions are available yet. Adaptive revision recommendations will populate automatically once specialist-approved ECG questions are published and attempted.';
  } else if (!hasSufficientHistory) {
    summaryMessage =
      'No ECG attempts recorded yet. Initial adaptive queue prioritizes broad curriculum coverage across underrepresented ECG categories.';
  } else {
    summaryMessage = `Prioritised ${recommendedItems.length} ECG revision item(s) across ${weakCategories.length} weak categor${
      weakCategories.length === 1 ? 'y' : 'ies'
    }, ${overdueCount} overdue review(s), ${lowConfidenceCount} low-confidence item(s), and ${slowInterpretationCount} slow interpretation(s).`;
  }

  return {
    generatedAtIso: new Date().toISOString(),
    totalEligiblePublished: eligibleQuestions.length,
    recommendedItems,
    weakCategories,
    weakMeasurementsCount,
    overdueCount,
    lowConfidenceCount,
    slowInterpretationCount,
    underrepresentedCategories,
    hasSufficientHistory,
    summaryMessage,
  };
}
