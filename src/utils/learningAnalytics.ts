import { ESENEPH_CURRICULUM } from '../data/curriculum';
import {
  ESENEPH_TOPICS,
  type CaseAttempt,
  type ESENephTopic,
  type ExamSession,
  type FlashcardItem,
  type FlashcardRecallRating,
  type PersonalRevisionPlan,
  type Question,
  type QuestionAttempt,
  type RevisionIntensity,
} from '../types/nephrology';

export interface FlashcardSrsRecord {
  cardId: string;
  userId: string;
  state: 'new' | 'learning' | 'review' | 'relearning';
  stability: number;
  difficulty: number;
  intervalDays: number;
  reps: number;
  lapses: number;
  dueAtMs: number;
  lastReviewedAtMs: number | null;
  reviewHistory: {
    rating: FlashcardRecallRating;
    ratedAtMs: number;
    localDateKey: string;
  }[];
}

export type AnalyticsIntensity = RevisionIntensity | 'Foundational' | 'Final Sprint';

export interface AnalyticsRevisionPlan
  extends Omit<PersonalRevisionPlan, 'id' | 'userId' | 'dailyFlashcardGoal' | 'completedTaskKeysByDate' | 'intensity'> {
  id?: string;
  userId?: string;
  dailyFlashcardGoal?: number;
  dailyCardGoal: number;
  weightingMode: 'equal' | 'curriculum_proportioned';
  intensity: AnalyticsIntensity;
  completedTaskKeysByDate?: Record<string, string[]>;
}

export function getUserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

export function formatLocalDateKeyInTz(ms: number, timeZone: string = getUserTimeZone()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date(ms));
    const y = parts.find((p) => p.type === 'year')?.value ?? '1970';
    const m = parts.find((p) => p.type === 'month')?.value ?? '01';
    const d = parts.find((p) => p.type === 'day')?.value ?? '01';
    return `${y}-${m}-${d}`;
  } catch {
    return new Date(ms).toISOString().slice(0, 10);
  }
}

export function addLocalDaysStartMs(
  baseMs: number,
  daysOffset: number,
  _timeZone: string = getUserTimeZone()
): number {
  const d = new Date(baseMs);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + daysOffset, 0, 0, 0, 0).getTime();
}

export type ConfidenceSampleTier =
  | 'Unattempted (n=0)'
  | 'Insufficient Data (n=1–2)'
  | 'Developing Sample (n=3–4)'
  | 'Adequate Sample (n≥5)';

export type TopicWeaknessClassification =
  | 'Confirmed Weakness'
  | 'Borderline / Needs Consolidation'
  | 'Strong / On Track'
  | 'Insufficient Data'
  | 'Unattempted';

export interface SubtopicPerformanceStat {
  subtopic: string;
  topic: ESENephTopic;
  exposures: number;
  correct: number;
  accuracyPercent: number;
  repeatMisses: number;
  classification: TopicWeaknessClassification;
}

export interface CrossModuleTopicDiagnostic {
  topic: ESENephTopic;
  curriculumAllocationPercent: number; // Normalized to sum to 100%
  equalWeightPercent: number; // 100 / 26 = 3.85%
  qbankAttempted: number;
  qbankCorrect: number;
  qbankTotalAvailable: number;
  qbankCoveragePercent: number;
  qbankRepeatMisses: number;
  mockExamExposures: number;
  mockExamCorrect: number;
  caseExposures: number;
  caseAvgScore: number | null;
  flashcardsTotal: number;
  flashcardsReviewed: number;
  flashcardsOverdue: number;
  flashcardLapses: number;
  flashcardRetentionPercent: number | null;
  totalGradedExposures: number;
  compositeAccuracyPercent: number | null;
  uncertaintyHalfWidthPercent: number | null; // Wilson / sample-size uncertainty margin
  confidenceTier: ConfidenceSampleTier;
  classification: TopicWeaknessClassification;
  lastActivityAtMs: number | null;
  daysSinceLastRevision: number | null;
  priorityScore: number; // 0–100 composite revision priority
  priorityReasons: string[];
  subtopics: SubtopicPerformanceStat[];
}

export interface ExamReadinessSummary {
  weightingMode: 'equal' | 'curriculum_proportioned';
  observedCompositeScore: number; // Weighted across attempted topics only
  overallCurriculumMasteryEstimate: number; // Untested topics treated conservatively as 0 until sampled
  uncertaintyLow: number;
  uncertaintyHigh: number;
  topicsWithAdequateSample: number;
  topicsAttempted: number;
  totalCurriculumTopics: number;
  confirmedWeaknessCount: number;
  insufficientDataCount: number;
  scientificDisclaimer: string;
  blueprintWeightingNote: string;
}

export interface DailyScheduledStudyBlock {
  dateKey: string;
  dayLabel: string;
  isToday: boolean;
  totalMinutes: number;
  tasks: {
    id: string;
    category: 'flashcards' | 'weak_topic_qbank' | 'repeat_incorrect' | 'clinical_case' | 'coverage_expansion' | 'mock_block';
    title: string;
    detail: string;
    estimatedMinutes: number;
    topic?: ESENephTopic;
  }[];
}

export interface WeeklyActivityDay {
  dateKey: string;
  shortDay: string;
  qbankCount: number;
  examQuestionsCount: number;
  caseTurnsCount: number;
  flashcardReviewsCount: number;
  totalInteractions: number;
}

export interface TodayActionableTask {
  id: string;
  priority: 'High' | 'Medium' | 'Routine';
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetModule: 'revision' | 'qbank' | 'exam' | 'cases' | 'weakness';
  qbankTopic?: ESENephTopic;
  qbankStatus?: 'all' | 'unanswered' | 'incorrect' | 'bookmarked';
  completed: boolean;
}

const MIN_EXPOSURES_FOR_CONFIRMED_WEAKNESS = 3;
const WEAKNESS_THRESHOLD_PERCENT = 70;
const STRONG_THRESHOLD_PERCENT = 78;

export function createDefaultRevisionPlan(nowMs = Date.now()): AnalyticsRevisionPlan {
  const sixtyDaysAhead = addLocalDaysStartMs(nowMs, 60, getUserTimeZone());
  return {
    targetExamDate: formatLocalDateKeyInTz(sixtyDaysAhead),
    dailyStudyMinutes: 45,
    dailyCardGoal: 15,
    dailyQuestionGoal: 10,
    preferredTopics: [],
    intensity: 'Balanced',
    weightingMode: 'curriculum_proportioned',
    updatedAtMs: nowMs,
  };
}

function getNormalizedCurriculumWeights(): Record<ESENephTopic, number> {
  const rawMap = new Map<ESENephTopic, number>();
  let sum = 0;
  for (const t of ESENEPH_TOPICS) {
    const entry = ESENEPH_CURRICULUM.find((c) => c.topic === t);
    const num = entry ? parseFloat(entry.blueprintWeight.replace('%', '')) || 4 : 4;
    rawMap.set(t, num);
    sum += num;
  }
  const out = {} as Record<ESENephTopic, number>;
  for (const t of ESENEPH_TOPICS) {
    out[t] = Math.round(((rawMap.get(t) ?? 4) / (sum || 100)) * 1000) / 10;
  }
  return out;
}

function computeConfidenceTier(n: number): ConfidenceSampleTier {
  if (n <= 0) return 'Unattempted (n=0)';
  if (n <= 2) return 'Insufficient Data (n=1–2)';
  if (n <= 4) return 'Developing Sample (n=3–4)';
  return 'Adequate Sample (n≥5)';
}

function computeUncertaintyHalfWidth(n: number, pPercent: number): number | null {
  if (n <= 0) return null;
  const p = Math.min(0.95, Math.max(0.05, pPercent / 100));
  // Conservative small-sample binomial SE * 1.64 (90% interval)
  const hw = 1.64 * Math.sqrt((p * (1 - p)) / n) * 100;
  return Math.min(45, Math.max(5, Math.round(hw)));
}

export function computeCrossModuleDiagnostics(params: {
  questions: Question[];
  attempts: Record<string, QuestionAttempt>;
  examSessions: ExamSession[];
  caseAttempts: Record<string, CaseAttempt>;
  flashcards: FlashcardItem[];
  srsRecords: Record<string, FlashcardSrsRecord>;
  plan: AnalyticsRevisionPlan;
  nowMs?: number;
  timeZone?: string;
}): {
  topics: CrossModuleTopicDiagnostic[];
  confirmedWeaknesses: CrossModuleTopicDiagnostic[];
  insufficientDataTopics: CrossModuleTopicDiagnostic[];
  unattemptedTopics: CrossModuleTopicDiagnostic[];
  priorityQueue: CrossModuleTopicDiagnostic[];
  weakSubtopics: SubtopicPerformanceStat[];
  readiness: ExamReadinessSummary;
  weeklyActivity: WeeklyActivityDay[];
  todayTasks: TodayActionableTask[];
  personalisedSchedule: DailyScheduledStudyBlock[];
} {
  const nowMs = params.nowMs ?? Date.now();
  const timeZone = params.timeZone ?? getUserTimeZone();
  const todayKey = formatLocalDateKeyInTz(nowMs, timeZone);
  const startOfTomorrowMs = addLocalDaysStartMs(nowMs, 1, timeZone);
  const normalizedWeights = getNormalizedCurriculumWeights();
  const equalWeight = Math.round((100 / ESENEPH_TOPICS.length) * 100) / 100;

  const qMap = new Map(params.questions.map((q) => [q.id, q]));

  // Pre-index mock exam performance per topic and per question subtopic
  const examTopicMap = new Map<ESENephTopic, { exposures: number; correct: number; lastAtMs: number }>();
  const subtopicAccMap = new Map<
    string,
    { topic: ESENephTopic; subtopic: string; exposures: number; correct: number; repeatMisses: number }
  >();

  for (const q of params.questions) {
    const att = params.attempts[q.id];
    const subKey = `${q.topic}::${q.subtopic || q.topic}`;
    if (!subtopicAccMap.has(subKey)) {
      subtopicAccMap.set(subKey, {
        topic: q.topic,
        subtopic: q.subtopic || q.topic,
        exposures: 0,
        correct: 0,
        repeatMisses: 0,
      });
    }
    if (att) {
      const entry = subtopicAccMap.get(subKey)!;
      entry.exposures += 1;
      if (att.isCorrect) entry.correct += 1;
      if (att.incorrectCount >= 2 || (!att.isCorrect && att.attemptCount >= 1)) {
        entry.repeatMisses += att.incorrectCount >= 2 ? 2 : 1;
      }
    }
  }

  for (const session of params.examSessions) {
    for (const [topicStr, stat] of Object.entries(session.topicStats ?? {})) {
      const topic = topicStr as ESENephTopic;
      if (!ESENEPH_TOPICS.includes(topic)) continue;
      const cur = examTopicMap.get(topic) ?? { exposures: 0, correct: 0, lastAtMs: 0 };
      cur.exposures += stat.total;
      cur.correct += stat.correct;
      cur.lastAtMs = Math.max(cur.lastAtMs, session.createdAtMs);
      examTopicMap.set(topic, cur);
    }
    for (const qId of session.questionIds ?? []) {
      const q = qMap.get(qId);
      if (!q) continue;
      const subKey = `${q.topic}::${q.subtopic || q.topic}`;
      const subEntry = subtopicAccMap.get(subKey);
      if (subEntry) {
        subEntry.exposures += 1;
        const ans = session.answers?.[qId];
        if (ans === q.correctIndex) {
          subEntry.correct += 1;
        } else {
          subEntry.repeatMisses += 1;
        }
      }
    }
  }

  // Case attempts per topic
  const caseTopicMap = new Map<ESENephTopic, { count: number; scores: number[]; lastAtMs: number }>();
  for (const ca of Object.values(params.caseAttempts)) {
    const cur = caseTopicMap.get(ca.topic) ?? { count: 0, scores: [], lastAtMs: 0 };
    const turnCount = Object.values(ca.stageThreads ?? {}).reduce((s, arr) => s + arr.length, 0);
    if (turnCount > 0 || ca.completedStages.length > 0) {
      cur.count += Math.max(1, turnCount);
      if (ca.overallScore > 0) cur.scores.push(ca.overallScore);
      cur.lastAtMs = Math.max(cur.lastAtMs, ca.updatedAtMs);
      caseTopicMap.set(ca.topic, cur);
    }
  }

  // Flashcards per topic
  const fcTopicMap = new Map<
    ESENephTopic,
    {
      total: number;
      reviewed: number;
      overdue: number;
      lapses: number;
      goodEasyReviews: number;
      totalReviews: number;
      lastAtMs: number;
    }
  >();
  for (const fc of params.flashcards) {
    const cur = fcTopicMap.get(fc.topic) ?? {
      total: 0,
      reviewed: 0,
      overdue: 0,
      lapses: 0,
      goodEasyReviews: 0,
      totalReviews: 0,
      lastAtMs: 0,
    };
    cur.total += 1;
    const rec = params.srsRecords[fc.id];
    if (rec && rec.reps > 0) {
      cur.reviewed += 1;
      cur.lapses += rec.lapses;
      if (formatLocalDateKeyInTz(rec.dueAtMs, timeZone) < todayKey || rec.dueAtMs < startOfTomorrowMs) {
        cur.overdue += 1;
      }
      if (rec.lastReviewedAtMs) {
        cur.lastAtMs = Math.max(cur.lastAtMs, rec.lastReviewedAtMs);
      }
      for (const h of rec.reviewHistory ?? []) {
        cur.totalReviews += 1;
        if (h.rating === 'good' || h.rating === 'easy') cur.goodEasyReviews += 1;
      }
    }
    fcTopicMap.set(fc.topic, cur);
  }

  const topics: CrossModuleTopicDiagnostic[] = ESENEPH_TOPICS.map((topic) => {
    const topicQuestions = params.questions.filter((q) => q.topic === topic);
    let qbankAttempted = 0;
    let qbankCorrect = 0;
    let qbankRepeatMisses = 0;
    let qbankLastMs = 0;

    for (const q of topicQuestions) {
      const att = params.attempts[q.id];
      if (!att) continue;
      qbankAttempted += 1;
      if (att.isCorrect) qbankCorrect += 1;
      if (att.incorrectCount >= 2 || !att.isCorrect) {
        qbankRepeatMisses += att.incorrectCount >= 2 ? 2 : 1;
      }
      qbankLastMs = Math.max(qbankLastMs, att.updatedAtMs);
    }

    const examStat = examTopicMap.get(topic) ?? { exposures: 0, correct: 0, lastAtMs: 0 };
    const caseStat = caseTopicMap.get(topic) ?? { count: 0, scores: [], lastAtMs: 0 };
    const fcStat = fcTopicMap.get(topic) ?? {
      total: 0,
      reviewed: 0,
      overdue: 0,
      lapses: 0,
      goodEasyReviews: 0,
      totalReviews: 0,
      lastAtMs: 0,
    };

    const caseAvgScore =
      caseStat.scores.length > 0
        ? Math.round(caseStat.scores.reduce((a, b) => a + b, 0) / caseStat.scores.length)
        : null;

    const flashcardRetentionPercent =
      fcStat.totalReviews > 0
        ? Math.round((fcStat.goodEasyReviews / fcStat.totalReviews) * 100)
        : null;

    const totalGradedExposures =
      qbankAttempted + examStat.exposures + (caseAvgScore !== null ? caseStat.scores.length : 0);

    // Weighted composite accuracy across Q-Bank, Mock Exams, and Clinical Cases
    let compositeAccuracyPercent: number | null = null;
    if (totalGradedExposures > 0) {
      let weightedCorrectUnits = qbankCorrect + examStat.correct;
      let totalUnits = qbankAttempted + examStat.exposures;
      if (caseAvgScore !== null && caseStat.scores.length > 0) {
        weightedCorrectUnits += (caseAvgScore / 100) * caseStat.scores.length;
        totalUnits += caseStat.scores.length;
      }
      compositeAccuracyPercent = Math.round((weightedCorrectUnits / totalUnits) * 100);
    }

    const confidenceTier = computeConfidenceTier(totalGradedExposures);
    const uncertaintyHalfWidthPercent =
      compositeAccuracyPercent !== null
        ? computeUncertaintyHalfWidth(totalGradedExposures, compositeAccuracyPercent)
        : null;

    let classification: TopicWeaknessClassification = 'Unattempted';
    if (totalGradedExposures === 0) {
      classification = 'Unattempted';
    } else if (totalGradedExposures < MIN_EXPOSURES_FOR_CONFIRMED_WEAKNESS) {
      classification = 'Insufficient Data';
    } else if ((compositeAccuracyPercent ?? 0) < WEAKNESS_THRESHOLD_PERCENT) {
      classification = 'Confirmed Weakness';
    } else if ((compositeAccuracyPercent ?? 0) < STRONG_THRESHOLD_PERCENT) {
      classification = 'Borderline / Needs Consolidation';
    } else {
      classification = 'Strong / On Track';
    }

    const lastActivityAtMs =
      Math.max(qbankLastMs, examStat.lastAtMs, caseStat.lastAtMs, fcStat.lastAtMs) || null;
    const daysSinceLastRevision =
      lastActivityAtMs !== null
        ? Math.max(0, Math.floor((nowMs - lastActivityAtMs) / 86400000))
        : null;

    const qbankCoveragePercent =
      topicQuestions.length > 0
        ? Math.round((qbankAttempted / topicQuestions.length) * 100)
        : 0;

    // Transparent composite priority score (0–100)
    const blueprintWeight =
      params.plan.weightingMode === 'equal'
        ? equalWeight
        : normalizedWeights[topic] ?? equalWeight;

    let priorityScore = blueprintWeight * 2.2; // 8–20 pts from curriculum importance
    const priorityReasons: string[] = [];

    if (classification === 'Confirmed Weakness') {
      priorityScore += Math.min(38, (WEAKNESS_THRESHOLD_PERCENT - (compositeAccuracyPercent ?? 50)) * 0.9 + 16);
      priorityReasons.push(
        `Confirmed weakness (${compositeAccuracyPercent}% across ${totalGradedExposures} graded items)`
      );
    } else if (classification === 'Borderline / Needs Consolidation') {
      priorityScore += 14;
      priorityReasons.push(`Consolidation band (${compositeAccuracyPercent}% accuracy)`);
    } else if (classification === 'Insufficient Data') {
      priorityScore += 12;
      priorityReasons.push(`Insufficient sample (n=${totalGradedExposures}; need ≥3 items)`);
    } else if (classification === 'Unattempted') {
      priorityScore += 15;
      priorityReasons.push('Uncovered ESENeph curriculum topic (0 attempts)');
    }

    if (qbankRepeatMisses > 0) {
      priorityScore += Math.min(18, qbankRepeatMisses * 6);
      priorityReasons.push(`${qbankRepeatMisses} incorrect/repeat-miss signal(s)`);
    }

    if (fcStat.lapses > 0 || fcStat.overdue > 0) {
      priorityScore += Math.min(14, fcStat.lapses * 3 + fcStat.overdue * 2.5);
      priorityReasons.push(
        `${fcStat.overdue} flashcard(s) due/overdue · ${fcStat.lapses} recall lapse(s)`
      );
    }

    if (daysSinceLastRevision !== null && daysSinceLastRevision >= 7) {
      priorityScore += Math.min(10, Math.floor(daysSinceLastRevision / 4));
      priorityReasons.push(`${daysSinceLastRevision} days since last revision`);
    }

    if (params.plan.preferredTopics.includes(topic)) {
      priorityScore += 12;
      priorityReasons.push('Pinned in your Preferred Focus Topics');
    }

    priorityScore = Math.min(100, Math.max(5, Math.round(priorityScore)));

    const subtopics: SubtopicPerformanceStat[] = [];
    for (const sub of subtopicAccMap.values()) {
      if (sub.topic !== topic) continue;
      const subAcc = sub.exposures > 0 ? Math.round((sub.correct / sub.exposures) * 100) : 0;
      let subClass: TopicWeaknessClassification = 'Unattempted';
      if (sub.exposures === 0) subClass = 'Unattempted';
      else if (sub.exposures < 2) subClass = 'Insufficient Data';
      else if (subAcc < WEAKNESS_THRESHOLD_PERCENT) subClass = 'Confirmed Weakness';
      else if (subAcc < STRONG_THRESHOLD_PERCENT) subClass = 'Borderline / Needs Consolidation';
      else subClass = 'Strong / On Track';

      subtopics.push({
        subtopic: sub.subtopic,
        topic,
        exposures: sub.exposures,
        correct: sub.correct,
        accuracyPercent: subAcc,
        repeatMisses: sub.repeatMisses,
        classification: subClass,
      });
    }

    return {
      topic,
      curriculumAllocationPercent: normalizedWeights[topic] ?? equalWeight,
      equalWeightPercent: equalWeight,
      qbankAttempted,
      qbankCorrect,
      qbankTotalAvailable: topicQuestions.length,
      qbankCoveragePercent,
      qbankRepeatMisses,
      mockExamExposures: examStat.exposures,
      mockExamCorrect: examStat.correct,
      caseExposures: caseStat.count,
      caseAvgScore,
      flashcardsTotal: fcStat.total,
      flashcardsReviewed: fcStat.reviewed,
      flashcardsOverdue: fcStat.overdue,
      flashcardLapses: fcStat.lapses,
      flashcardRetentionPercent,
      totalGradedExposures,
      compositeAccuracyPercent,
      uncertaintyHalfWidthPercent,
      confidenceTier,
      classification,
      lastActivityAtMs,
      daysSinceLastRevision,
      priorityScore,
      priorityReasons,
      subtopics,
    };
  });

  const confirmedWeaknesses = topics
    .filter((t) => t.classification === 'Confirmed Weakness')
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const insufficientDataTopics = topics
    .filter((t) => t.classification === 'Insufficient Data')
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const unattemptedTopics = topics
    .filter((t) => t.classification === 'Unattempted')
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const priorityQueue = [...topics].sort((a, b) => b.priorityScore - a.priorityScore);

  const weakSubtopics = topics
    .flatMap((t) => t.subtopics)
    .filter((s) => s.exposures > 0 && s.accuracyPercent < STRONG_THRESHOLD_PERCENT)
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent || b.repeatMisses - a.repeatMisses);

  // Exam Readiness Summary (honest, non-predictive, uncertainty-aware)
  let attemptedWeightSum = 0;
  let attemptedWeightedScore = 0;
  let fullWeightSum = 0;
  let fullWeightedScore = 0;
  let fullWeightedLow = 0;
  let fullWeightedHigh = 0;

  for (const t of topics) {
    const w =
      params.plan.weightingMode === 'equal'
        ? t.equalWeightPercent
        : t.curriculumAllocationPercent;
    fullWeightSum += w;
    if (t.compositeAccuracyPercent !== null && t.totalGradedExposures > 0) {
      attemptedWeightSum += w;
      attemptedWeightedScore += w * t.compositeAccuracyPercent;
      // Discount small-sample topics modestly toward conservative baseline in curriculum-wide estimate
      const sampleFactor = Math.min(1, t.totalGradedExposures / 5);
      const effectiveTopicMastery = t.compositeAccuracyPercent * sampleFactor;
      const hw = t.uncertaintyHalfWidthPercent ?? 20;
      fullWeightedScore += w * effectiveTopicMastery;
      fullWeightedLow += w * Math.max(0, effectiveTopicMastery - hw * 0.5);
      fullWeightedHigh += w * Math.min(100, t.compositeAccuracyPercent + hw * 0.35);
    }
  }

  const observedCompositeScore =
    attemptedWeightSum > 0 ? Math.round(attemptedWeightedScore / attemptedWeightSum) : 0;
  const overallCurriculumMasteryEstimate =
    fullWeightSum > 0 ? Math.round(fullWeightedScore / fullWeightSum) : 0;
  const uncertaintyLow = fullWeightSum > 0 ? Math.round(fullWeightedLow / fullWeightSum) : 0;
  const uncertaintyHigh =
    fullWeightSum > 0 ? Math.max(overallCurriculumMasteryEstimate, Math.round(fullWeightedHigh / fullWeightSum)) : 0;

  const readiness: ExamReadinessSummary = {
    weightingMode: params.plan.weightingMode,
    observedCompositeScore,
    overallCurriculumMasteryEstimate,
    uncertaintyLow,
    uncertaintyHigh,
    topicsWithAdequateSample: topics.filter((t) => t.totalGradedExposures >= 5).length,
    topicsAttempted: topics.filter((t) => t.totalGradedExposures > 0).length,
    totalCurriculumTopics: ESENEPH_TOPICS.length,
    confirmedWeaknessCount: confirmedWeaknesses.length,
    insufficientDataCount: insufficientDataTopics.length,
    scientificDisclaimer:
      'Educational Mastery Estimate Only — Not a Validated Exam Pass Prediction. Official UEMS/ERA ESENeph regulations define the 26-domain syllabus and two-paper Best-of-Five format, not a psychometric pass-probability formula.',
    blueprintWeightingNote:
      params.plan.weightingMode === 'equal'
        ? 'Equal Topic Weighting active (3.85% per ESENeph syllabus domain).'
        : 'Normalized Curriculum Study Allocation active (educational domain proportions; unverified as official UEMS psychometric exam weights).',
  };

  // 7-Day Local-Timezone Weekly Study Activity
  const weeklyMap = new Map<string, WeeklyActivityDay>();
  for (let offset = 6; offset >= 0; offset--) {
    const dayStart = addLocalDaysStartMs(nowMs, -offset, timeZone);
    const dKey = formatLocalDateKeyInTz(dayStart, timeZone);
    let shortDay = dKey.slice(5);
    try {
      shortDay = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        weekday: 'short',
      }).format(new Date(dayStart + 12 * 3600 * 1000));
    } catch {
      // fallback
    }
    weeklyMap.set(dKey, {
      dateKey: dKey,
      shortDay,
      qbankCount: 0,
      examQuestionsCount: 0,
      caseTurnsCount: 0,
      flashcardReviewsCount: 0,
      totalInteractions: 0,
    });
  }

  for (const att of Object.values(params.attempts)) {
    const k = formatLocalDateKeyInTz(att.updatedAtMs, timeZone);
    const bucket = weeklyMap.get(k);
    if (bucket) {
      bucket.qbankCount += 1;
      bucket.totalInteractions += 1;
    }
  }
  for (const s of params.examSessions) {
    const k = formatLocalDateKeyInTz(s.createdAtMs, timeZone);
    const bucket = weeklyMap.get(k);
    if (bucket) {
      bucket.examQuestionsCount += s.totalQuestions;
      bucket.totalInteractions += s.totalQuestions;
    }
  }
  for (const ca of Object.values(params.caseAttempts)) {
    for (const turns of Object.values(ca.stageThreads ?? {})) {
      for (const turn of turns ?? []) {
        const k = formatLocalDateKeyInTz(turn.submittedAtMs, timeZone);
        const bucket = weeklyMap.get(k);
        if (bucket) {
          bucket.caseTurnsCount += 1;
          bucket.totalInteractions += 1;
        }
      }
    }
  }
  for (const rec of Object.values(params.srsRecords)) {
    for (const h of rec.reviewHistory ?? []) {
      const k = h.localDateKey || formatLocalDateKeyInTz(h.ratedAtMs, timeZone);
      const bucket = weeklyMap.get(k);
      if (bucket) {
        bucket.flashcardReviewsCount += 1;
        bucket.totalInteractions += 1;
      }
    }
  }
  const weeklyActivity = Array.from(weeklyMap.values());
  const todayBucket = weeklyMap.get(todayKey);

  // Count due flashcards today
  let dueFlashcardsCount = 0;
  for (const fc of params.flashcards) {
    const rec = params.srsRecords[fc.id];
    if (rec && rec.reps > 0) {
      const dKey = formatLocalDateKeyInTz(rec.dueAtMs, timeZone);
      if (dKey <= todayKey || rec.dueAtMs < startOfTomorrowMs) {
        dueFlashcardsCount += 1;
      }
    }
  }

  const incorrectQuestionIds = Object.values(params.attempts)
    .filter((a) => !a.isCorrect || a.incorrectCount >= 2)
    .map((a) => a.questionId);

  const todayTasks: TodayActionableTask[] = [];
  todayTasks.push({
    id: 'task_srs_due',
    priority: dueFlashcardsCount > 0 ? 'High' : 'Routine',
    title:
      dueFlashcardsCount > 0
        ? `Review ${dueFlashcardsCount} Spaced-Repetition Flashcard${dueFlashcardsCount === 1 ? '' : 's'} Due Today`
        : `Complete Daily Flashcard Goal (${params.plan.dailyCardGoal} cards)`,
    subtitle: `${todayBucket?.flashcardReviewsCount ?? 0} reviewed today in local timezone (${timeZone})`,
    ctaLabel: 'Open Smart Flashcards',
    targetModule: 'revision',
    completed:
      dueFlashcardsCount === 0 &&
      (todayBucket?.flashcardReviewsCount ?? 0) >= params.plan.dailyCardGoal,
  });

  if (incorrectQuestionIds.length > 0) {
    todayTasks.push({
      id: 'task_repeat_incorrect',
      priority: 'High',
      title: `Repeat ${incorrectQuestionIds.length} Incorrect / Missed Vignette${incorrectQuestionIds.length === 1 ? '' : 's'}`,
      subtitle: 'Active error remediation across Question Bank & Mock Exam misses',
      ctaLabel: 'Retry Incorrect',
      targetModule: 'qbank',
      qbankStatus: 'incorrect',
      completed: false,
    });
  }

  const topPriorityTopic = priorityQueue[0];
  if (topPriorityTopic) {
    todayTasks.push({
      id: 'task_priority_topic',
      priority: topPriorityTopic.classification === 'Confirmed Weakness' ? 'High' : 'Medium',
      title: `Targeted Topic Focus: ${topPriorityTopic.topic}`,
      subtitle: topPriorityTopic.priorityReasons[0] || 'Highest blueprint revision priority',
      ctaLabel: 'Practise Topic',
      targetModule: 'qbank',
      qbankTopic: topPriorityTopic.topic,
      qbankStatus: 'all',
      completed: (todayBucket?.qbankCount ?? 0) >= params.plan.dailyQuestionGoal,
    });
  }

  todayTasks.push({
    id: 'task_case_or_exam',
    priority: 'Medium',
    title: 'Consultant Clinical Case Stage or Timed Block',
    subtitle: 'Reinforce diagnostic synthesis & KDIGO guideline application',
    ctaLabel: 'Open Case Examiner',
    targetModule: 'cases',
    completed: (todayBucket?.caseTurnsCount ?? 0) > 0 || (todayBucket?.examQuestionsCount ?? 0) > 0,
  });

  // Dynamic 7-day personalised revision schedule
  const intensityMultiplier =
    params.plan.intensity === 'Foundational'
      ? 0.85
      : params.plan.intensity === 'Intensive'
      ? 1.25
      : params.plan.intensity === 'Final Sprint'
      ? 1.4
      : 1.0;

  const baseDailyMinutes = Math.max(
    15,
    Math.round(params.plan.dailyStudyMinutes * intensityMultiplier)
  );

  // Build balanced rotation pool: top weaknesses + preferred topics + uncovered curriculum topics
  const rotationPool: CrossModuleTopicDiagnostic[] = [];
  for (const t of priorityQueue) {
    if (rotationPool.length < 14) rotationPool.push(t);
  }

  const personalisedSchedule: DailyScheduledStudyBlock[] = [];
  for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
    const dayStart = addLocalDaysStartMs(nowMs, dayIdx, timeZone);
    const dKey = formatLocalDateKeyInTz(dayStart, timeZone);
    let dayLabel = dKey;
    try {
      dayLabel = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      }).format(new Date(dayStart + 12 * 3600 * 1000));
    } catch {
      // fallback
    }

    const srsMin = Math.max(10, Math.round(baseDailyMinutes * 0.28));
    const primaryTopic = rotationPool[dayIdx % Math.max(1, rotationPool.length)];
    const secondaryTopic =
      unattemptedTopics[dayIdx % Math.max(1, unattemptedTopics.length)] ??
      rotationPool[(dayIdx + 3) % Math.max(1, rotationPool.length)];

    const dayTasks: DailyScheduledStudyBlock['tasks'] = [
      {
        id: `sched_${dKey}_srs`,
        category: 'flashcards',
        title:
          dayIdx === 0
            ? `Spaced-Repetition Due Queue (${dueFlashcardsCount} due + new cards)`
            : 'Scheduled Spaced-Repetition Recall Queue',
        detail: `Target ${params.plan.dailyCardGoal} flashcards using Again/Hard/Good/Easy active recall`,
        estimatedMinutes: srsMin,
      },
    ];

    if (primaryTopic) {
      const qMin = Math.max(15, Math.round(baseDailyMinutes * 0.42));
      dayTasks.push({
        id: `sched_${dKey}_primary`,
        category:
          primaryTopic.classification === 'Confirmed Weakness'
            ? 'weak_topic_qbank'
            : 'coverage_expansion',
        title: `${primaryTopic.topic} — Best-of-Five & Guideline Review`,
        detail:
          primaryTopic.priorityReasons[0] ||
          `Curriculum allocation ${primaryTopic.curriculumAllocationPercent}%`,
        estimatedMinutes: qMin,
        topic: primaryTopic.topic,
      });
    }

    const remMin = Math.max(10, baseDailyMinutes - dayTasks.reduce((s, x) => s + x.estimatedMinutes, 0));
    if (dayIdx === 2 || dayIdx === 5 || params.plan.intensity === 'Final Sprint') {
      dayTasks.push({
        id: `sched_${dKey}_exam_or_case`,
        category: dayIdx === 5 ? 'mock_block' : 'clinical_case',
        title:
          dayIdx === 5
            ? 'Timed ESENeph Mini-Block (10–20 Best-of-Five MCQs)'
            : `Interactive Consultant Case Stage (${secondaryTopic?.topic || 'Glomerular diseases'})`,
        detail:
          dayIdx === 5
            ? 'Calibrate exam pacing (1.8 min/question) and review rationales'
            : 'Submit structured differential, biopsy & KDIGO management plan',
        estimatedMinutes: remMin,
        topic: secondaryTopic?.topic,
      });
    } else if (secondaryTopic && secondaryTopic.topic !== primaryTopic?.topic) {
      dayTasks.push({
        id: `sched_${dKey}_secondary`,
        category: 'coverage_expansion',
        title: `Broaden Syllabus Coverage: ${secondaryTopic.topic}`,
        detail:
          secondaryTopic.totalGradedExposures === 0
            ? 'Untested ESENeph domain — establish baseline sample (≥3 items)'
            : `Maintain breadth across 26 curriculum domains`,
        estimatedMinutes: remMin,
        topic: secondaryTopic.topic,
      });
    }

    personalisedSchedule.push({
      dateKey: dKey,
      dayLabel,
      isToday: dayIdx === 0,
      totalMinutes: dayTasks.reduce((s, x) => s + x.estimatedMinutes, 0),
      tasks: dayTasks,
    });
  }

  return {
    topics,
    confirmedWeaknesses,
    insufficientDataTopics,
    unattemptedTopics,
    priorityQueue,
    weakSubtopics,
    readiness,
    weeklyActivity,
    todayTasks,
    personalisedSchedule,
  };
}
