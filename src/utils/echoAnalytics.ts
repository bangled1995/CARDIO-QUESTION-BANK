import {
  CARDIOLOGY_DIFFICULTIES,
  type CardiologyGuidelineFramework,
  type CardiologyQuestionAttempt,
} from '../types/cardiology';
import {
  ECHO_200_CURRICULUM_CATEGORIES,
  ECHO_QUESTION_DOMAIN_LABELS,
  type EchoCurriculumCategory200,
  type EchoQuestionDomain,
} from '../types/echoQuestions';
import type {
  DailyEchoChallengeRecord,
  EchoAnalyticsSummary,
} from '../types/echoExamination';
import {
  buildSharedMetricSlice,
  computeStreaksFromUniqueDateKeys,
  MIN_MEANINGFUL_ANALYTICS_SAMPLE_SIZE,
  toUtcDateKey,
} from './cardiologyExamShared';

/**
 * Cardiology Masterclass — Phase 4E Echocardiography Performance Analytics (Section 22)
 *
 * Computes all 20 required analytics metrics strictly from genuine learner scored attempts.
 * - Explicitly excludes administrator preview attempts, software test fixtures, and unscored viva records.
 * - Flags `insufficientData: true` whenever sample size n < 5.
 * - Reports unattempted categories as `accuracyPct: null` (NEVER 0%).
 */

export interface EchoAnalyticsAttemptInput extends CardiologyQuestionAttempt {
  isAdminPreview?: boolean;
  isSoftwareFixture?: boolean;
  isUnscoredViva?: boolean;
  imagingViews?: string[];
  firstAttemptCorrect?: boolean;
  repeatAttemptCount?: number;
  repeatCorrectCount?: number;
}

const GUIDELINE_FRAMEWORKS: CardiologyGuidelineFramework[] = [
  'ESC',
  'ACC/AHA',
  'Comparative (ESC vs ACC/AHA)',
  'International / General',
];

const ECHO_DOMAINS: EchoQuestionDomain[] = [
  'authentic_video_interpretation',
  'constructed_haemodynamic_calculation',
  'guideline_clinical_reasoning',
];

export function computeEchoPerformanceAnalytics(params: {
  attempts: EchoAnalyticsAttemptInput[];
  dailyChallenges?: DailyEchoChallengeRecord[];
  nowMs?: number;
}): EchoAnalyticsSummary {
  const { attempts, dailyChallenges = [], nowMs = Date.now() } = params;

  let excludedAdminPreviewCount = 0;
  let excludedFixtureOrVivaCount = 0;

  const genuineEchoAttempts: EchoAnalyticsAttemptInput[] = [];
  for (const att of attempts) {
    if (att.modality !== 'echo') continue;
    if (att.isAdminPreview) {
      excludedAdminPreviewCount += 1;
      continue;
    }
    if (att.isSoftwareFixture || att.isUnscoredViva) {
      excludedFixtureOrVivaCount += 1;
      continue;
    }
    genuineEchoAttempts.push(att);
  }

  const genuineDaily = dailyChallenges.filter((d) => !d.isAdminPreview);

  // 1. Overall accuracy
  const overall = buildSharedMetricSlice(
    genuineEchoAttempts.length,
    genuineEchoAttempts.filter((a) => a.isCorrect).length
  );

  // 2. Accuracy across all 10 curriculum categories (unattempted -> accuracyPct: null)
  const byCurriculumCategory = ECHO_200_CURRICULUM_CATEGORIES.map((category) => {
    const matched = genuineEchoAttempts.filter((a) => a.echoCurriculumCategory === category);
    return {
      category,
      slice: buildSharedMetricSlice(
        matched.length,
        matched.filter((a) => a.isCorrect).length
      ),
    };
  });

  // 3. Accuracy by difficulty
  const byDifficulty = CARDIOLOGY_DIFFICULTIES.map((difficulty) => {
    const matched = genuineEchoAttempts.filter((a) => a.difficulty === difficulty);
    return {
      difficulty,
      slice: buildSharedMetricSlice(
        matched.length,
        matched.filter((a) => a.isCorrect).length
      ),
    };
  });

  // 4, 5, 6, 7. Accuracy by question domain
  const byDomain = ECHO_DOMAINS.map((domain) => {
    const matched = genuineEchoAttempts.filter((a) => a.echoDomain === domain);
    return {
      domain,
      label: ECHO_QUESTION_DOMAIN_LABELS[domain],
      slice: buildSharedMetricSlice(
        matched.length,
        matched.filter((a) => a.isCorrect).length
      ),
    };
  });

  const authenticVideoAccuracy =
    byDomain.find((d) => d.domain === 'authentic_video_interpretation')?.slice ||
    buildSharedMetricSlice(0, 0);
  const haemodynamicCalculationAccuracy =
    byDomain.find((d) => d.domain === 'constructed_haemodynamic_calculation')?.slice ||
    buildSharedMetricSlice(0, 0);
  const guidelineReasoningAccuracy =
    byDomain.find((d) => d.domain === 'guideline_clinical_reasoning')?.slice ||
    buildSharedMetricSlice(0, 0);

  // 8. Accuracy by imaging view
  const viewMap = new Map<string, { attempted: number; correct: number }>();
  for (const att of genuineEchoAttempts) {
    const views = att.imagingViews && att.imagingViews.length > 0 ? att.imagingViews : [];
    for (const v of views) {
      const cur = viewMap.get(v) || { attempted: 0, correct: 0 };
      cur.attempted += 1;
      if (att.isCorrect) cur.correct += 1;
      viewMap.set(v, cur);
    }
  }
  const byImagingView = Array.from(viewMap.entries())
    .sort((a, b) => b[1].attempted - a[1].attempted)
    .map(([view, counts]) => ({
      view,
      slice: buildSharedMetricSlice(counts.attempted, counts.correct),
    }));

  // 9. Accuracy by guideline framework
  const byGuidelineFramework = GUIDELINE_FRAMEWORKS.map((framework) => {
    const matched = genuineEchoAttempts.filter((a) => a.guidelineFramework === framework);
    return {
      framework,
      slice: buildSharedMetricSlice(
        matched.length,
        matched.filter((a) => a.isCorrect).length
      ),
    };
  });

  // 10 & 11. Average interpretation time (Domain A & C) and calculation time (Domain B)
  const interpAttempts = genuineEchoAttempts.filter(
    (a) =>
      a.echoDomain !== 'constructed_haemodynamic_calculation' &&
      typeof a.timeSpentSec === 'number' &&
      a.timeSpentSec > 0
  );
  const calcAttempts = genuineEchoAttempts.filter(
    (a) =>
      a.echoDomain === 'constructed_haemodynamic_calculation' &&
      typeof a.timeSpentSec === 'number' &&
      a.timeSpentSec > 0
  );

  const averageInterpretationTimeSec =
    interpAttempts.length > 0
      ? Math.round(
          interpAttempts.reduce((sum, a) => sum + a.timeSpentSec, 0) / interpAttempts.length
        )
      : null;

  const averageCalculationTimeSec =
    calcAttempts.length > 0
      ? Math.round(calcAttempts.reduce((sum, a) => sum + a.timeSpentSec, 0) / calcAttempts.length)
      : null;

  // 12. Confidence calibration
  const highConf = genuineEchoAttempts.filter((a) => a.confidenceLevel === 'high');
  const medConf = genuineEchoAttempts.filter((a) => a.confidenceLevel === 'medium');
  const lowConf = genuineEchoAttempts.filter((a) => a.confidenceLevel === 'low');
  const confidenceCalibration = {
    high: buildSharedMetricSlice(highConf.length, highConf.filter((a) => a.isCorrect).length),
    medium: buildSharedMetricSlice(medConf.length, medConf.filter((a) => a.isCorrect).length),
    low: buildSharedMetricSlice(lowConf.length, lowConf.filter((a) => a.isCorrect).length),
    highConfidenceErrorCount: highConf.filter((a) => !a.isCorrect).length,
    lowConfidenceCorrectCount: lowConf.filter((a) => a.isCorrect).length,
  };

  // 13. Frequently missed diagnoses and concepts
  const conceptMap = new Map<string, { missCount: number; attemptedCount: number }>();
  for (const att of genuineEchoAttempts) {
    const key = att.subcategory || att.echoCurriculumCategory || att.topic || 'General Echocardiography';
    const cur = conceptMap.get(key) || { missCount: 0, attemptedCount: 0 };
    cur.attemptedCount += 1;
    if (!att.isCorrect) cur.missCount += 1;
    conceptMap.set(key, cur);
  }
  const frequentlyMissedConcepts = Array.from(conceptMap.entries())
    .filter(([, v]) => v.missCount > 0)
    .sort((a, b) => b[1].missCount - a[1].missCount || b[1].attemptedCount - a[1].attemptedCount)
    .slice(0, 8)
    .map(([concept, v]) => ({
      concept,
      missCount: v.missCount,
      attemptedCount: v.attemptedCount,
    }));

  // 14 & 15. Unique clinical recordings & unique questions attempted
  const uniqueClinicalRecordingsAttempted = new Set(
    genuineEchoAttempts
      .filter((a) => Boolean(a.linkedEchoCaseId))
      .map((a) => a.linkedEchoCaseId as string)
  ).size;
  const uniqueQuestionsAttempted = new Set(genuineEchoAttempts.map((a) => a.questionId)).size;

  // 16 & 17. First-attempt vs repeat-attempt accuracy
  let firstAttempted = 0;
  let firstCorrect = 0;
  let repeatAttempted = 0;
  let repeatCorrect = 0;
  for (const att of genuineEchoAttempts) {
    firstAttempted += 1;
    const isFirstCorrect =
      typeof att.firstAttemptCorrect === 'boolean'
        ? att.firstAttemptCorrect
        : att.attemptCount <= 1
        ? att.isCorrect
        : att.incorrectCount < att.attemptCount && att.incorrectCount === 0;
    if (isFirstCorrect) firstCorrect += 1;

    const reps =
      typeof att.repeatAttemptCount === 'number'
        ? att.repeatAttemptCount
        : Math.max(0, (att.attemptCount || 1) - 1);
    if (reps > 0) {
      repeatAttempted += reps;
      const repCorr =
        typeof att.repeatCorrectCount === 'number'
          ? att.repeatCorrectCount
          : att.isCorrect
          ? Math.max(1, reps - Math.max(0, (att.incorrectCount || 0) - (isFirstCorrect ? 0 : 1)))
          : 0;
      repeatCorrect += Math.min(reps, Math.max(0, repCorr));
    }
  }
  const firstAttemptAccuracy = buildSharedMetricSlice(firstAttempted, firstCorrect);
  const repeatAttemptAccuracy = buildSharedMetricSlice(repeatAttempted, repeatCorrect);

  // 18. Improvement over time (chronological early half vs recent half)
  const chronological = [...genuineEchoAttempts].sort(
    (a, b) => (a.updatedAtMs || 0) - (b.updatedAtMs || 0)
  );
  let improvementOverTime: EchoAnalyticsSummary['improvementOverTime'] = {
    earlyHalfAccuracyPct: null,
    recentHalfAccuracyPct: null,
    deltaPct: null,
    insufficientData: true,
  };
  if (chronological.length >= MIN_MEANINGFUL_ANALYTICS_SAMPLE_SIZE * 2) {
    const mid = Math.floor(chronological.length / 2);
    const early = chronological.slice(0, mid);
    const recent = chronological.slice(mid);
    const earlyPct = Math.round(
      (early.filter((a) => a.isCorrect).length / early.length) * 100
    );
    const recentPct = Math.round(
      (recent.filter((a) => a.isCorrect).length / recent.length) * 100
    );
    improvementOverTime = {
      earlyHalfAccuracyPct: earlyPct,
      recentHalfAccuracyPct: recentPct,
      deltaPct: recentPct - earlyPct,
      insufficientData: false,
    };
  }

  // 19. Study consistency
  const sevenDaysAgo = nowMs - 7 * 86_400_000;
  const thirtyDaysAgo = nowMs - 30 * 86_400_000;
  let attemptsLast7Days = 0;
  let attemptsLast30Days = 0;
  const attemptDateKeys: string[] = [];
  for (const att of genuineEchoAttempts) {
    const ts = att.updatedAtMs || nowMs;
    attemptDateKeys.push(toUtcDateKey(ts));
    if (ts >= sevenDaysAgo) attemptsLast7Days += 1;
    if (ts >= thirtyDaysAgo) attemptsLast30Days += 1;
  }
  const studyStreaks = computeStreaksFromUniqueDateKeys(attemptDateKeys, nowMs);

  // 20. Daily challenge streaks (deduplicated by dateKey so repeats NEVER inflate streak)
  const dailyDateKeys = genuineDaily.map((d) => d.dateKey);
  const dailyStreaks = computeStreaksFromUniqueDateKeys(dailyDateKeys, nowMs);

  return {
    overall,
    byCurriculumCategory,
    byDifficulty,
    byDomain,
    authenticVideoAccuracy,
    haemodynamicCalculationAccuracy,
    guidelineReasoningAccuracy,
    byImagingView,
    byGuidelineFramework,
    averageInterpretationTimeSec,
    averageCalculationTimeSec,
    confidenceCalibration,
    frequentlyMissedConcepts,
    uniqueClinicalRecordingsAttempted,
    uniqueQuestionsAttempted,
    firstAttemptAccuracy,
    repeatAttemptAccuracy,
    improvementOverTime,
    studyConsistency: {
      activeStudyDays: studyStreaks.activeDays,
      currentStreakDays: studyStreaks.currentStreakDays,
      longestStreakDays: studyStreaks.longestStreakDays,
      attemptsLast7Days,
      attemptsLast30Days,
      lastAttemptDateKey: studyStreaks.lastDateKey,
    },
    dailyChallengeStreaks: {
      completedCount: dailyStreaks.activeDays,
      correctCount: new Set(genuineDaily.filter((d) => d.isCorrect).map((d) => d.dateKey)).size,
      currentStreakDays: dailyStreaks.currentStreakDays,
      longestStreakDays: dailyStreaks.longestStreakDays,
      lastDateKey: dailyStreaks.lastDateKey,
    },
    excludedAdminPreviewCount,
    excludedFixtureOrVivaCount,
    hasAnyGenuineAttempts: genuineEchoAttempts.length > 0 || genuineDaily.length > 0,
  };
}
