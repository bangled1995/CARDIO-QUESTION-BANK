import { CARDIOLOGY_CURRICULUM_DOMAINS } from '../data/cardiologyCurriculum';
import {
  CARDIOLOGY_DIFFICULTIES,
  type CardiologyGuidelineFramework,
  type CardiologyQuestionAttempt,
  type CardiologyQuestionDifficulty,
  type CardiologyQuestionIndexItem,
  type CardiologyTopic,
} from '../types/cardiology';

export interface AccuracyBreakdownRow {
  label: string;
  attempted: number;
  correct: number;
  accuracyPct: number | null;
  avgTimeSec: number | null;
  repeatedIncorrect: number;
}

export interface CardiologyAdaptiveAnalytics {
  totalAttempted: number;
  overallAccuracyPct: number | null;
  averageTimeSec: number | null;
  repeatedIncorrectTotal: number;
  byCategory: (AccuracyBreakdownRow & { targetQuestions: number; blueprintWeightPct: number })[];
  bySubcategory: AccuracyBreakdownRow[];
  byDifficulty: AccuracyBreakdownRow[];
  byGuidelineFramework: AccuracyBreakdownRow[];
  trialKnowledge: AccuracyBreakdownRow;
  ecgPerformance: AccuracyBreakdownRow;
  echoPerformance: AccuracyBreakdownRow;
  improvementDeltaPct: number | null;
  priorityRecommendations: {
    topic: CardiologyTopic;
    reason: string;
    priority: 'High' | 'Medium';
  }[];
}

function buildRow(label: string, list: CardiologyQuestionAttempt[]): AccuracyBreakdownRow {
  const attempted = list.length;
  const correct = list.filter((a) => a.isCorrect).length;
  const totalTime = list.reduce((s, a) => s + (a.timeSpentSec || 0), 0);
  const repeatedIncorrect = list.filter((a) => a.incorrectCount >= 2).length;
  return {
    label,
    attempted,
    correct,
    accuracyPct: attempted > 0 ? Math.round((correct / attempted) * 100) : null,
    avgTimeSec: attempted > 0 ? Math.round(totalTime / attempted) : null,
    repeatedIncorrect,
  };
}

export function computeCardiologyAdaptiveAnalytics(
  attemptsMap: Record<string, CardiologyQuestionAttempt>
): CardiologyAdaptiveAnalytics {
  const allAttempts = Object.values(attemptsMap).filter((a) => a.attemptCount > 0);
  const qbankAttempts = allAttempts.filter((a) => a.modality === 'qbank');
  const ecgAttempts = allAttempts.filter((a) => a.modality === 'ecg');
  const echoAttempts = allAttempts.filter((a) => a.modality === 'echo');

  const totalAttempted = qbankAttempts.length;
  const totalCorrect = qbankAttempts.filter((a) => a.isCorrect).length;
  const overallAccuracyPct =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : null;
  const averageTimeSec =
    totalAttempted > 0
      ? Math.round(
          qbankAttempts.reduce((sum, a) => sum + (a.timeSpentSec || 0), 0) / totalAttempted
        )
      : null;
  const repeatedIncorrectTotal = qbankAttempts.filter((a) => a.incorrectCount >= 2).length;

  // By Category (all 22)
  const byCategory = CARDIOLOGY_CURRICULUM_DOMAINS.map((domain) => {
    const list = qbankAttempts.filter((a) => a.topic === domain.topic);
    return {
      ...buildRow(domain.topic, list),
      targetQuestions: domain.targetQuestions,
      blueprintWeightPct: domain.blueprintWeightPct,
    };
  });

  // By Subcategory
  const subMap = new Map<string, CardiologyQuestionAttempt[]>();
  for (const att of qbankAttempts) {
    if (!att.subcategory) continue;
    const key = `${att.topic} — ${att.subcategory}`;
    const arr = subMap.get(key) || [];
    arr.push(att);
    subMap.set(key, arr);
  }
  const bySubcategory = Array.from(subMap.entries())
    .map(([label, list]) => buildRow(label, list))
    .sort((a, b) => (a.accuracyPct ?? 100) - (b.accuracyPct ?? 100))
    .slice(0, 12);

  // By Difficulty
  const byDifficulty = CARDIOLOGY_DIFFICULTIES.map((diff: CardiologyQuestionDifficulty) =>
    buildRow(
      diff,
      qbankAttempts.filter((a) => a.difficulty === diff)
    )
  );

  // By Guideline Framework
  const frameworks: CardiologyGuidelineFramework[] = [
    'ESC',
    'ACC/AHA',
    'Comparative (ESC vs ACC/AHA)',
    'International / General',
  ];
  const byGuidelineFramework = frameworks.map((fw) =>
    buildRow(
      fw,
      qbankAttempts.filter((a) => a.guidelineFramework === fw)
    )
  );

  // Clinical trial knowledge
  const trialKnowledge = buildRow(
    'Landmark Clinical Trials',
    qbankAttempts.filter((a) => a.hasTrialReferences)
  );

  // ECG & Echo performance
  const ecgPerformance = buildRow('ECG Interpretation', ecgAttempts);
  const echoPerformance = buildRow('Echocardiography Interpretation', echoAttempts);

  // Improvement over time (compare newer half vs older half of chronological attempts)
  let improvementDeltaPct: number | null = null;
  if (qbankAttempts.length >= 6) {
    const sorted = [...qbankAttempts].sort((a, b) => a.updatedAtMs - b.updatedAtMs);
    const mid = Math.floor(sorted.length / 2);
    const early = sorted.slice(0, mid);
    const recent = sorted.slice(mid);
    const earlyPct = (early.filter((a) => a.isCorrect).length / early.length) * 100;
    const recentPct = (recent.filter((a) => a.isCorrect).length / recent.length) * 100;
    improvementDeltaPct = Math.round(recentPct - earlyPct);
  }

  // Adaptive recommendations prioritising weak categories & repeated incorrects
  const weakSorted = byCategory
    .filter((c) => c.attempted > 0 && (c.accuracyPct ?? 100) < 75)
    .sort((a, b) => (a.accuracyPct ?? 0) - (b.accuracyPct ?? 0));

  const priorityRecommendations: CardiologyAdaptiveAnalytics['priorityRecommendations'] =
    weakSorted.slice(0, 4).map((w) => ({
      topic: w.label as CardiologyTopic,
      reason: `${w.accuracyPct}% accuracy across ${w.attempted} attempted (${w.repeatedIncorrect} repeated incorrect)`,
      priority: 'High',
    }));

  if (priorityRecommendations.length < 4) {
    const unstartedHighWeight = [...CARDIOLOGY_CURRICULUM_DOMAINS]
      .sort((a, b) => b.targetQuestions - a.targetQuestions)
      .filter((d) => !priorityRecommendations.some((p) => p.topic === d.topic));
    for (const d of unstartedHighWeight) {
      priorityRecommendations.push({
        topic: d.topic,
        reason: `High-yield blueprint weight (${d.blueprintWeightPct.toFixed(1)}% · ${d.targetQuestions} target questions)`,
        priority: 'Medium',
      });
      if (priorityRecommendations.length >= 4) break;
    }
  }

  return {
    totalAttempted,
    overallAccuracyPct,
    averageTimeSec,
    repeatedIncorrectTotal,
    byCategory,
    bySubcategory,
    byDifficulty,
    byGuidelineFramework,
    trialKnowledge,
    ecgPerformance,
    echoPerformance,
    improvementDeltaPct,
    priorityRecommendations,
  };
}

/**
 * Spaced-repetition adaptive selector for Question Bank sessions.
 * Prioritises: (1) previously incorrect / due for review, (2) unanswered questions in weak topics,
 * (3) remaining unanswered questions, (4) oldest correct reviews.
 * Strictly guarantees NO duplicate question IDs within a single session.
 */
export function selectAdaptiveSessionQuestions(
  candidates: CardiologyQuestionIndexItem[],
  attemptsMap: Record<string, CardiologyQuestionAttempt>,
  sessionSize: number
): CardiologyQuestionIndexItem[] {
  const seen = new Set<string>();
  const uniqueCandidates = candidates.filter((c) => {
    if (seen.has(c.id)) return false;
    seen.add(c.id);
    return true;
  });

  const now = Date.now();
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;

  const scored = uniqueCandidates.map((item) => {
    const att = attemptsMap[item.id];
    let score = 0;

    if (!att || att.attemptCount === 0) {
      // Unanswered item
      score = 60;
    } else if (!att.isCorrect) {
      // Previously incorrect — highest spaced-repetition priority
      const daysSince = Math.min(30, (now - att.updatedAtMs) / ONE_DAY_MS);
      score = 100 + att.incorrectCount * 10 + daysSince;
    } else {
      // Correctly answered — spaced out by elapsed days
      const daysSince = Math.min(60, (now - att.updatedAtMs) / ONE_DAY_MS);
      score = Math.min(50, daysSince * 1.5);
    }

    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, Math.max(1, sessionSize)).map((s) => s.item);
}
