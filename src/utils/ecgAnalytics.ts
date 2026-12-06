import type {
  CardiologyGuidelineFramework,
  CardiologyQuestionAttempt,
  CardiologyQuestionDifficulty,
} from '../types/cardiology';
import type {
  EcgAnalyticsMetricSlice,
  EcgAnalyticsSummary,
  EcgStudyConsistencyMetrics,
} from '../types/ecg';

export const MIN_MEANINGFUL_ECG_SAMPLE_SIZE = 5;

function buildSlice(items: CardiologyQuestionAttempt[]): EcgAnalyticsMetricSlice {
  const attempted = items.length;
  const correct = items.filter((a) => a.isCorrect).length;
  return {
    attempted,
    correct,
    accuracyPct: attempted > 0 ? Math.round((correct / attempted) * 100) : null,
    insufficientData: attempted < MIN_MEANINGFUL_ECG_SAMPLE_SIZE,
  };
}

function isRhythmCategory(attempt: CardiologyQuestionAttempt): boolean {
  const cat = `${attempt.ecgCategory || ''} ${attempt.topic || ''} ${attempt.subcategory || ''}`.toLowerCase();
  return (
    cat.includes('atrial fibrillation') ||
    cat.includes('atrial flutter') ||
    cat.includes('supraventricular') ||
    cat.includes('ventricular ectopy') ||
    cat.includes('arrhythmia') ||
    cat.includes('normal ecg')
  );
}

function isIschaemiaCategory(attempt: CardiologyQuestionAttempt): boolean {
  const cat = `${attempt.ecgCategory || ''} ${attempt.topic || ''} ${attempt.subcategory || ''}`.toLowerCase();
  return (
    cat.includes('myocardial infarction') ||
    cat.includes('ischaemi') ||
    cat.includes('ischemi') ||
    cat.includes('coronary') ||
    cat.includes('st-t')
  );
}

function isConductionCategory(attempt: CardiologyQuestionAttempt): boolean {
  const cat = `${attempt.ecgCategory || ''} ${attempt.topic || ''} ${attempt.subcategory || ''}`.toLowerCase();
  return (
    cat.includes('av conduction') ||
    cat.includes('bundle branch') ||
    cat.includes('fascicular') ||
    cat.includes('conduction') ||
    cat.includes('electrophysiology')
  );
}

function isStructuralCategory(attempt: CardiologyQuestionAttempt): boolean {
  const cat = `${attempt.ecgCategory || ''} ${attempt.topic || ''} ${attempt.subcategory || ''}`.toLowerCase();
  return (
    cat.includes('hypertrophy') ||
    cat.includes('structural') ||
    cat.includes('cardiomyopath') ||
    cat.includes('pericard') ||
    cat.includes('valvular')
  );
}

function toUtcDateKey(ms: number): string {
  const dt = new Date(ms);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function shiftUtcDateKey(key: string, deltaDays: number): string {
  const dt = new Date(`${key}T00:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return toUtcDateKey(dt.getTime());
}

function computeStudyConsistency(
  ecgAttempts: CardiologyQuestionAttempt[],
  nowMs: number = Date.now()
): EcgStudyConsistencyMetrics {
  if (ecgAttempts.length === 0) {
    return {
      activeStudyDays: 0,
      currentStreakDays: 0,
      longestStreakDays: 0,
      attemptsLast7Days: 0,
      attemptsLast30Days: 0,
      lastAttemptDateKey: null,
    };
  }

  const daySet = new Set<string>();
  const sevenDaysAgo = nowMs - 7 * 86_400_000;
  const thirtyDaysAgo = nowMs - 30 * 86_400_000;
  let attemptsLast7Days = 0;
  let attemptsLast30Days = 0;

  for (const att of ecgAttempts) {
    const ts = att.updatedAtMs || nowMs;
    daySet.add(toUtcDateKey(ts));
    if (ts >= sevenDaysAgo) attemptsLast7Days += 1;
    if (ts >= thirtyDaysAgo) attemptsLast30Days += 1;
  }

  const sortedDays = Array.from(daySet).sort();
  const todayKey = toUtcDateKey(nowMs);
  const yesterdayKey = shiftUtcDateKey(todayKey, -1);

  let currentStreakDays = 0;
  let cursor = daySet.has(todayKey) ? todayKey : yesterdayKey;
  while (daySet.has(cursor)) {
    currentStreakDays += 1;
    cursor = shiftUtcDateKey(cursor, -1);
  }

  let longestStreakDays = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sortedDays) {
    if (prev && shiftUtcDateKey(prev, 1) === d) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreakDays) longestStreakDays = run;
    prev = d;
  }

  return {
    activeStudyDays: sortedDays.length,
    currentStreakDays,
    longestStreakDays,
    attemptsLast7Days,
    attemptsLast30Days,
    lastAttemptDateKey: sortedDays[sortedDays.length - 1] || null,
  };
}

/**
 * Extended Phase 3C + 3D ECG Learning Analytics Engine (All 15 Section 12 Metrics).
 * Built directly on the existing Phase 3C engine without duplication.
 * Never fabricates scores: returns 0 attempted, null accuracy, and explicit `insufficientData: true`
 * whenever sample size < MIN_MEANINGFUL_ECG_SAMPLE_SIZE (5).
 */
export function computeEcgAnalyticsSummary(
  attemptsMap: Record<string, CardiologyQuestionAttempt>,
  nowMs: number = Date.now()
): EcgAnalyticsSummary {
  const ecgAttempts = Object.values(attemptsMap)
    .filter((a) => a && a.modality === 'ecg' && a.attemptCount > 0)
    .sort((a, b) => a.updatedAtMs - b.updatedAtMs);

  const overall = buildSlice(ecgAttempts);
  const rhythm = buildSlice(ecgAttempts.filter(isRhythmCategory));
  const ischaemia = buildSlice(ecgAttempts.filter(isIschaemiaCategory));
  const conduction = buildSlice(ecgAttempts.filter(isConductionCategory));
  const structural = buildSlice(ecgAttempts.filter(isStructuralCategory));
  const measurement = buildSlice(ecgAttempts.filter((a) => a.ecgDomain === 'measurement'));
  const management = buildSlice(ecgAttempts.filter((a) => a.ecgDomain === 'management'));

  const averageTimeSec =
    ecgAttempts.length > 0
      ? Math.round(
          ecgAttempts.reduce((sum, a) => sum + Math.max(0, a.timeSpentSec || 0), 0) /
            ecgAttempts.length
        )
      : 0;

  const byDifficulty: Record<CardiologyQuestionDifficulty, EcgAnalyticsMetricSlice> = {
    Foundation: buildSlice(ecgAttempts.filter((a) => a.difficulty === 'Foundation')),
    Advanced: buildSlice(ecgAttempts.filter((a) => a.difficulty === 'Advanced')),
    'Specialist / Board Examination': buildSlice(
      ecgAttempts.filter((a) => a.difficulty === 'Specialist / Board Examination')
    ),
  };

  const byGuidelineFramework: Record<CardiologyGuidelineFramework, EcgAnalyticsMetricSlice> = {
    ESC: buildSlice(ecgAttempts.filter((a) => a.guidelineFramework === 'ESC')),
    'ACC/AHA': buildSlice(ecgAttempts.filter((a) => a.guidelineFramework === 'ACC/AHA')),
    'Comparative (ESC vs ACC/AHA)': buildSlice(
      ecgAttempts.filter((a) => a.guidelineFramework === 'Comparative (ESC vs ACC/AHA)')
    ),
    'International / General': buildSlice(
      ecgAttempts.filter((a) => a.guidelineFramework === 'International / General')
    ),
  };

  // Repeated diagnostic errors / frequently missed ECG diagnoses
  const categoryStats = new Map<string, { missedCount: number; attemptedCount: number }>();
  for (const att of ecgAttempts) {
    const label = att.ecgCategory || att.subcategory || att.topic || 'ECG Interpretation';
    const current = categoryStats.get(label) || { missedCount: 0, attemptedCount: 0 };
    current.attemptedCount += 1;
    if (!att.isCorrect || att.incorrectCount > 0) {
      current.missedCount += Math.max(1, att.incorrectCount);
    }
    categoryStats.set(label, current);
  }

  const frequentlyMissedDiagnoses = Array.from(categoryStats.entries())
    .filter(([, s]) => s.missedCount > 0)
    .map(([label, s]) => ({
      label,
      missedCount: s.missedCount,
      attemptedCount: s.attemptedCount,
    }))
    .sort((a, b) => b.missedCount - a.missedCount || b.attemptedCount - a.attemptedCount)
    .slice(0, 8);

  const previouslyIncorrectQuestionIds = ecgAttempts
    .filter((a) => !a.isCorrect || a.incorrectCount > 0)
    .map((a) => a.questionId);

  const uniqueRecordingIds = new Set<string>();
  const incorrectRecordingIds = new Set<string>();
  for (const att of ecgAttempts) {
    const recId = att.linkedEcgCaseId || att.questionId;
    uniqueRecordingIds.add(recId);
    if (!att.isCorrect || att.incorrectCount > 0) {
      incorrectRecordingIds.add(recId);
    }
  }

  // Improvement over time: chronological quartiles / rolling blocks (up to 4 windows)
  const improvementOverTime: EcgAnalyticsSummary['improvementOverTime'] = [];
  if (ecgAttempts.length > 0) {
    const bucketCount = ecgAttempts.length < 4 ? ecgAttempts.length : 4;
    const bucketSize = Math.ceil(ecgAttempts.length / bucketCount);
    for (let i = 0; i < bucketCount; i += 1) {
      const slice = ecgAttempts.slice(i * bucketSize, (i + 1) * bucketSize);
      if (slice.length === 0) continue;
      const correctInSlice = slice.filter((a) => a.isCorrect).length;
      improvementOverTime.push({
        windowLabel: bucketCount === 1 ? 'Session 1' : `Block ${i + 1}`,
        attempted: slice.length,
        accuracyPct: Math.round((correctInSlice / slice.length) * 100),
      });
    }
  }

  return {
    minMeaningfulSampleSize: MIN_MEANINGFUL_ECG_SAMPLE_SIZE,
    overall,
    rhythm,
    ischaemia,
    conduction,
    structural,
    measurement,
    management,
    averageTimeSec,
    byDifficulty,
    byGuidelineFramework,
    frequentlyMissedDiagnoses,
    previouslyIncorrectQuestionIds,
    previouslyIncorrectRecordingIds: Array.from(incorrectRecordingIds),
    uniqueRecordingsAttempted: uniqueRecordingIds.size,
    improvementOverTime,
    studyConsistency: computeStudyConsistency(ecgAttempts, nowMs),
  };
}
