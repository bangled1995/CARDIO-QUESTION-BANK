import { type CurriculumBlueprintItem } from '../data/curriculum';
import {
  type CaseAttempt,
  type DailyStudyTask,
  type ESENephTopic,
  type ExamSession,
  type FlashcardReviewLog,
  type PersonalRevisionPlan,
  type Question,
  type QuestionAttempt,
  type SmartFlashcard,
  type SubtopicWeaknessMetric,
  type TopicReadinessMetric,
  type TopicWeaknessAnalysis,
} from '../types/nephrology';
import { getLocalDateKey, isCardDueToday, isCardOverdue } from './spacedRepetition';

export interface IntelligentWeaknessReport {
  topics: TopicWeaknessAnalysis[];
  highPriorityTopics: TopicWeaknessAnalysis[];
  insufficientDataTopics: TopicWeaknessAnalysis[];
  adequateDataCount: number;
  missedQuestionIds: string[];
  bookmarkedQuestionIds: string[];
  overallTopicCoveragePct: number;
}

export interface ExamReadinessReport {
  curriculumWeightedIndex: number | null; // null if zero adequate data
  startedTopicsCount: number;
  adequateTopicsCount: number;
  insufficientTopicsCount: number;
  overallConfidence: 'High Uncertainty — Insufficient Data' | 'Provisional Estimate' | 'Moderate Study Signal';
  uncertaintyDisclosure: string;
  blueprintDisclosure: string;
  topics: TopicReadinessMetric[];
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function parseBlueprintWeight(weightStr: string): number {
  const num = parseFloat(weightStr.replace('%', ''));
  return Number.isFinite(num) ? num : 3;
}

export function computeIntelligentWeaknessReport(params: {
  questions: Question[];
  attempts: Record<string, QuestionAttempt>;
  examSessions: ExamSession[];
  caseAttempts: Record<string, CaseAttempt>;
  flashcards: SmartFlashcard[];
  reviewLogs: FlashcardReviewLog[];
  curriculum: CurriculumBlueprintItem[];
  nowMs?: number;
}): IntelligentWeaknessReport {
  const nowMs = params.nowMs ?? Date.now();
  const questionById = new Map(params.questions.map((q) => [q.id, q]));

  // Pre-group bank questions by topic
  const bankQuestionsByTopic = new Map<ESENephTopic, Question[]>();
  for (const q of params.questions) {
    const arr = bankQuestionsByTopic.get(q.topic) || [];
    arr.push(q);
    bankQuestionsByTopic.set(q.topic, arr);
  }

  // Group Q-bank attempts by topic & subtopic
  const qAttByTopic = new Map<ESENephTopic, QuestionAttempt[]>();
  const subtopicAccByTopic = new Map<ESENephTopic, Map<string, { attempted: number; correct: number }>>();

  for (const att of Object.values(params.attempts)) {
    if (att.attemptCount <= 0) continue;
    const arr = qAttByTopic.get(att.topic) || [];
    arr.push(att);
    qAttByTopic.set(att.topic, arr);

    const q = questionById.get(att.questionId);
    const subtopicName = q?.subtopic || att.topic;
    let subMap = subtopicAccByTopic.get(att.topic);
    if (!subMap) {
      subMap = new Map();
      subtopicAccByTopic.set(att.topic, subMap);
    }
    const cur = subMap.get(subtopicName) || { attempted: 0, correct: 0 };
    cur.attempted += 1;
    if (att.isCorrect) cur.correct += 1;
    subMap.set(subtopicName, cur);
  }

  // Group Mock Exam topicStats (latest/aggregate across sessions without double-counting if desired — aggregate gives total exposure)
  const examByTopic = new Map<string, { correct: number; total: number; latestMs: number }>();
  for (const sess of params.examSessions) {
    for (const [topicName, stats] of Object.entries(sess.topicStats || {})) {
      const cur = examByTopic.get(topicName) || { correct: 0, total: 0, latestMs: 0 };
      cur.correct += Number(stats.correct || 0);
      cur.total += Number(stats.total || 0);
      cur.latestMs = Math.max(cur.latestMs, sess.createdAtMs || 0);
      examByTopic.set(topicName, cur);
    }
  }

  // Group Case Examiner attempts by topic
  const casesByTopic = new Map<ESENephTopic, { started: number; evaluatedScores: number[]; latestMs: number }>();
  for (const ca of Object.values(params.caseAttempts)) {
    const cur = casesByTopic.get(ca.topic) || { started: 0, evaluatedScores: [], latestMs: 0 };
    cur.started += 1;
    if (ca.overallScore > 0) cur.evaluatedScores.push(ca.overallScore);
    cur.latestMs = Math.max(cur.latestMs, ca.updatedAtMs || 0);
    casesByTopic.set(ca.topic, cur);
  }

  // Group Flashcards & Review Logs by topic
  const cardsByTopic = new Map<ESENephTopic, SmartFlashcard[]>();
  for (const c of params.flashcards) {
    const arr = cardsByTopic.get(c.topic) || [];
    arr.push(c);
    cardsByTopic.set(c.topic, arr);
  }

  const latestReviewMsByTopic = new Map<ESENephTopic, number>();
  for (const log of params.reviewLogs) {
    const prev = latestReviewMsByTopic.get(log.topic) || 0;
    if (log.reviewedAtMs > prev) latestReviewMsByTopic.set(log.topic, log.reviewedAtMs);
  }

  const topics: TopicWeaknessAnalysis[] = [];
  let startedTopicsCount = 0;

  for (const item of params.curriculum) {
    const topic = item.topic;
    const bpNum = parseBlueprintWeight(item.blueprintWeight);
    const bankCount = (bankQuestionsByTopic.get(topic) || []).length;

    const qAtts = qAttByTopic.get(topic) || [];
    const qbankAttempted = qAtts.length;
    const qbankCorrect = qAtts.filter((a) => a.isCorrect).length;
    const repeatErrorCount = qAtts.reduce(
      (sum, a) => sum + (!a.isCorrect || a.incorrectCount >= 2 ? Math.max(1, a.incorrectCount) : 0),
      0
    );
    const qbankAccuracy = qbankAttempted > 0 ? Math.round((qbankCorrect / qbankAttempted) * 100) : null;

    const ex = examByTopic.get(topic) || { correct: 0, total: 0, latestMs: 0 };
    const examAccuracy = ex.total > 0 ? Math.round((ex.correct / ex.total) * 100) : null;

    const cs = casesByTopic.get(topic) || { started: 0, evaluatedScores: [], latestMs: 0 };
    const caseAvgScore =
      cs.evaluatedScores.length > 0
        ? Math.round(cs.evaluatedScores.reduce((s, v) => s + v, 0) / cs.evaluatedScores.length)
        : null;

    const topicCards = cardsByTopic.get(topic) || [];
    const flashcardCount = topicCards.length;
    const flashcardDueCount = topicCards.filter((c) => isCardDueToday(c, new Date(nowMs))).length;
    const flashcardLapses = topicCards.reduce((s, c) => s + c.srs.lapses, 0);
    const reviewedCards = topicCards.filter((c) => c.srs.reps > 0);
    const flashcardAvgStability =
      reviewedCards.length > 0
        ? Number(
            (
              reviewedCards.reduce((s, c) => s + c.srs.stability, 0) / reviewedCards.length
            ).toFixed(1)
          )
        : null;

    // Combined attempts across Q-bank + Mock exams + Case stages (unique Q-bank + exam exposures)
    const combinedAttempts = qbankAttempted + ex.total + cs.evaluatedScores.length;
    let combinedAccuracy: number | null = null;
    if (qbankAttempted + ex.total > 0) {
      combinedAccuracy = Math.round(
        ((qbankCorrect + ex.correct) / (qbankAttempted + ex.total)) * 100
      );
    } else if (caseAvgScore !== null) {
      combinedAccuracy = caseAvgScore;
    }

    const coveragePct =
      bankCount > 0 ? Math.min(100, Math.round((qbankAttempted / bankCount) * 100)) : 0;

    if (combinedAttempts > 0 || reviewedCards.length > 0) {
      startedTopicsCount += 1;
    }

    const latestQMs = qAtts.reduce((m, a) => Math.max(m, a.updatedAtMs || 0), 0);
    const latestCardMs = topicCards.reduce((m, c) => Math.max(m, c.srs.lastReviewedAtMs || 0), 0);
    const latestActivityMs = Math.max(
      latestQMs,
      ex.latestMs,
      cs.latestMs,
      latestCardMs,
      latestReviewMsByTopic.get(topic) || 0
    );
    const daysSinceLastRevision =
      latestActivityMs > 0 ? Math.max(0, Math.floor((nowMs - latestActivityMs) / DAY_MS)) : null;

    // Minimum data threshold (>= 3 graded attempts/exposures to avoid overclaiming on 1 question)
    const dataAdequacy: TopicWeaknessAnalysis['dataAdequacy'] =
      combinedAttempts >= 3 ? 'Adequate Data' : 'Insufficient Data';

    let status: TopicWeaknessAnalysis['status'] = 'Insufficient Data';
    if (dataAdequacy === 'Adequate Data' && combinedAccuracy !== null) {
      if (combinedAccuracy < 60 || repeatErrorCount >= 3 || (caseAvgScore !== null && caseAvgScore < 60)) {
        status = 'Critical Weakness';
      } else if (combinedAccuracy < 75 || flashcardLapses >= 2) {
        status = 'Needs Consolidation';
      } else {
        status = 'On Track';
      }
    }

    // Priority Score: balances curriculum blueprint weight, repeated errors, accuracy gap, staleness, flashcard struggle, low coverage
    const accuracyPenalty =
      combinedAccuracy !== null
        ? Math.max(0, 80 - combinedAccuracy) * (dataAdequacy === 'Adequate Data' ? 1.3 : 0.45)
        : 22; // unstarted topics get moderate exploration pull scaled by blueprint
    const repeatPenalty = Math.min(30, repeatErrorCount * 8);
    const flashcardPenalty = Math.min(20, flashcardLapses * 5 + flashcardDueCount * 2);
    const recencyPenalty =
      daysSinceLastRevision === null ? 8 : Math.min(18, daysSinceLastRevision * 1.2);
    const coverageGapPenalty = (100 - coveragePct) * 0.15;
    const blueprintMultiplier = 0.75 + bpNum / 16;

    const priorityScore = Math.round(
      (accuracyPenalty + repeatPenalty + flashcardPenalty + recencyPenalty + coverageGapPenalty) *
        blueprintMultiplier
    );

    const priorityTier: TopicWeaknessAnalysis['priorityTier'] =
      status === 'Critical Weakness' || priorityScore >= 75
        ? 'High'
        : status === 'Needs Consolidation' || priorityScore >= 42
        ? 'Medium'
        : 'Low';

    const reasons: string[] = [];
    if (dataAdequacy === 'Adequate Data' && combinedAccuracy !== null && combinedAccuracy < 75) {
      reasons.push(`${combinedAccuracy}% combined accuracy across ${combinedAttempts} graded items`);
    } else if (combinedAttempts > 0 && combinedAttempts < 3) {
      reasons.push(`Provisional signal only (${combinedAttempts} item${combinedAttempts > 1 ? 's' : ''} — need ≥3 for reliable classification)`);
    } else if (combinedAttempts === 0) {
      reasons.push(`No questions attempted yet (${item.blueprintWeight} internal curriculum weight)`);
    }
    if (repeatErrorCount > 0) {
      reasons.push(`${repeatErrorCount} repeat miss${repeatErrorCount > 1 ? 'es' : ''}`);
    }
    if (flashcardLapses > 0 || flashcardDueCount > 0) {
      const parts = [];
      if (flashcardDueCount > 0) parts.push(`${flashcardDueCount} due card${flashcardDueCount > 1 ? 's' : ''}`);
      if (flashcardLapses > 0) parts.push(`${flashcardLapses} recall lapse${flashcardLapses > 1 ? 's' : ''}`);
      reasons.push(parts.join(', '));
    }
    if (caseAvgScore !== null && caseAvgScore < 75) {
      reasons.push(`Case rubric avg ${caseAvgScore}%`);
    }
    if (daysSinceLastRevision !== null && daysSinceLastRevision >= 7) {
      reasons.push(`${daysSinceLastRevision}d since last review`);
    }

    const subMap = subtopicAccByTopic.get(topic);
    const subtopics: SubtopicWeaknessMetric[] = subMap
      ? Array.from(subMap.entries())
          .map(([subtopic, s]) => ({
            subtopic,
            attempted: s.attempted,
            correct: s.correct,
            accuracy: s.attempted > 0 ? Math.round((s.correct / s.attempted) * 100) : 0,
            adequateData: s.attempted >= 3,
          }))
          .sort((a, b) => a.accuracy - b.accuracy)
      : [];

    topics.push({
      topic,
      blueprintWeight: item.blueprintWeight,
      blueprintWeightNum: bpNum,
      qbankAttempted,
      qbankCorrect,
      qbankAccuracy,
      repeatErrorCount,
      examTotal: ex.total,
      examCorrect: ex.correct,
      examAccuracy,
      caseStarted: cs.started,
      caseAvgScore,
      flashcardCount,
      flashcardDueCount,
      flashcardLapses,
      flashcardAvgStability,
      combinedAttempts,
      combinedAccuracy,
      coveragePct,
      daysSinceLastRevision,
      dataAdequacy,
      status,
      priorityScore,
      priorityTier,
      reasons,
      subtopics,
    });
  }

  const sortedByPriority = [...topics].sort((a, b) => b.priorityScore - a.priorityScore);
  const highPriorityTopics = sortedByPriority
    .filter((t) => t.status === 'Critical Weakness' || t.status === 'Needs Consolidation' || t.priorityTier === 'High')
    .slice(0, 6);
  const insufficientDataTopics = topics.filter((t) => t.dataAdequacy === 'Insufficient Data');

  const missedQuestionIds = Object.values(params.attempts)
    .filter((a) => a.attemptCount > 0 && (!a.isCorrect || a.incorrectCount >= 2))
    .sort((a, b) => b.incorrectCount - a.incorrectCount)
    .map((a) => a.questionId);

  const bookmarkedQuestionIds = Object.values(params.attempts)
    .filter((a) => a.bookmarked)
    .map((a) => a.questionId);

  const overallTopicCoveragePct = Math.round((startedTopicsCount / Math.max(1, params.curriculum.length)) * 100);

  return {
    topics: sortedByPriority,
    highPriorityTopics,
    insufficientDataTopics,
    adequateDataCount: topics.length - insufficientDataTopics.length,
    missedQuestionIds,
    bookmarkedQuestionIds,
    overallTopicCoveragePct,
  };
}

export function computeExamReadinessReport(
  weakness: IntelligentWeaknessReport
): ExamReadinessReport {
  const topicMetrics: TopicReadinessMetric[] = [];
  let weightedSum = 0;
  let coveredWeight = 0;
  let startedTopicsCount = 0;
  let adequateTopicsCount = 0;

  for (const t of weakness.topics) {
    if (t.combinedAttempts > 0 || t.flashcardCount > 0) startedTopicsCount += 1;

    // Integrate MCQ/Exam accuracy (70%), Case rubric (20% if present), Flashcard stability proxy (10% if reviewed)
    let est: number | null = null;
    if (t.combinedAttempts > 0) {
      const components: { val: number; weight: number }[] = [];
      if (t.combinedAccuracy !== null) components.push({ val: t.combinedAccuracy, weight: 0.7 });
      if (t.caseAvgScore !== null) components.push({ val: t.caseAvgScore, weight: 0.2 });
      if (t.flashcardAvgStability !== null) {
        const stabilityPct = Math.min(100, Math.round((t.flashcardAvgStability / 14) * 100));
        components.push({ val: stabilityPct, weight: 0.1 });
      }
      const totalW = components.reduce((s, c) => s + c.weight, 0);
      est =
        totalW > 0
          ? Math.round(components.reduce((s, c) => s + c.val * c.weight, 0) / totalW)
          : null;
    }

    let confidenceLevel: TopicReadinessMetric['confidenceLevel'] =
      'High Uncertainty — Insufficient Data';
    if (t.combinedAttempts >= 8) {
      confidenceLevel = 'Higher Confidence';
      adequateTopicsCount += 1;
    } else if (t.combinedAttempts >= 3) {
      confidenceLevel = 'Moderate Confidence';
      adequateTopicsCount += 1;
    }

    if (est !== null && t.combinedAttempts >= 3) {
      weightedSum += est * t.blueprintWeightNum;
      coveredWeight += t.blueprintWeightNum;
    }

    const parts: string[] = [];
    if (t.qbankAttempted > 0) parts.push(`Q-Bank ${t.qbankAccuracy}% (${t.qbankAttempted}q)`);
    if (t.examTotal > 0) parts.push(`Exam ${t.examAccuracy}% (${t.examTotal}q)`);
    if (t.caseAvgScore !== null) parts.push(`Case ${t.caseAvgScore}%`);
    if (t.flashcardAvgStability !== null) parts.push(`SRS avg S=${t.flashcardAvgStability}d`);

    topicMetrics.push({
      topic: t.topic,
      blueprintWeight: t.blueprintWeight,
      estimatedMastery: est,
      confidenceLevel,
      signalSummary: parts.length > 0 ? parts.join(' · ') : 'No graded activity yet',
    });
  }

  const curriculumWeightedIndex =
    adequateTopicsCount >= 3 && coveredWeight > 0 ? Math.round(weightedSum / coveredWeight) : null;

  const overallConfidence: ExamReadinessReport['overallConfidence'] =
    adequateTopicsCount >= 12
      ? 'Moderate Study Signal'
      : adequateTopicsCount >= 4
      ? 'Provisional Estimate'
      : 'High Uncertainty — Insufficient Data';

  const uncertaintyDisclosure =
    adequateTopicsCount < 4
      ? `Only ${adequateTopicsCount} of 26 topics currently have ≥3 graded attempts. Insufficient performance data is available to compute a stable curriculum-weighted index; treat early scores strictly as exploratory signals.`
      : `${adequateTopicsCount} of 26 topics have ≥3 graded attempts (${26 - adequateTopicsCount} topics remain under-sampled). Topics with <3 attempts are flagged as High Uncertainty.`;

  const blueprintDisclosure =
    'Internal Curriculum Weighting Only: Topic weights in this index reflect ESENeph Masterclass internal curriculum proportions, NOT a validated prediction of actual UEMS/ESENeph examination pass probability. Official UEMS/ESENeph syllabus weightings and exam item allocations should be confirmed against current published UEMS regulations.';

  return {
    curriculumWeightedIndex,
    startedTopicsCount,
    adequateTopicsCount,
    insufficientTopicsCount: 26 - adequateTopicsCount,
    overallConfidence,
    uncertaintyDisclosure,
    blueprintDisclosure,
    topics: topicMetrics,
  };
}

export function buildDailyRevisionSchedule(params: {
  plan: PersonalRevisionPlan;
  weakness: IntelligentWeaknessReport;
  flashcards: SmartFlashcard[];
  questions: Question[];
  attempts: Record<string, QuestionAttempt>;
  now?: Date;
}): {
  todayKey: string;
  daysUntilExam: number | null;
  tasks: DailyStudyTask[];
  weeklyPreview: { dayLabel: string; focus: string; targetMinutes: number }[];
} {
  const now = params.now ?? new Date();
  const todayKey = getLocalDateKey(now);

  let daysUntilExam: number | null = null;
  if (params.plan.targetExamDate) {
    const [yy, mm, dd] = params.plan.targetExamDate.split('-').map(Number);
    if (yy && mm && dd) {
      const targetMs = new Date(yy, mm - 1, dd, 9, 0, 0).getTime();
      const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      daysUntilExam = Math.ceil((targetMs - startToday) / DAY_MS);
    }
  }

  const dueCards = params.flashcards.filter((c) => isCardDueToday(c, now));
  const overdueCards = dueCards.filter((c) => isCardOverdue(c, now));

  const intensityMult =
    params.plan.intensity === 'Light' ? 0.75 : params.plan.intensity === 'Intensive' ? 1.35 : 1.0;

  const totalBudgetMin = Math.max(15, params.plan.dailyStudyMinutes || 45);
  const tasks: DailyStudyTask[] = [];

  // 1. Spaced repetition flashcard review
  const cardTarget = Math.min(
    Math.max(5, Math.round(params.plan.dailyFlashcardGoal * intensityMult)),
    Math.max(5, dueCards.length || params.plan.dailyFlashcardGoal)
  );
  const cardMins = Math.max(10, Math.round(totalBudgetMin * 0.3));
  tasks.push({
    key: 'daily_srs_flashcards',
    title: `Complete ${dueCards.length > 0 ? dueCards.length : cardTarget} Spaced-Repetition Flashcard${dueCards.length === 1 ? '' : 's'}`,
    description:
      overdueCards.length > 0
        ? `${overdueCards.length} overdue + ${Math.max(0, dueCards.length - overdueCards.length)} due today. Clears memory decay before introducing new topics.`
        : dueCards.length > 0
        ? `${dueCards.length} active-recall cards scheduled for today in your local timezone.`
        : 'Queue clear — create flashcards from recent misses or review new items.',
    category: 'flashcards',
    estimatedMinutes: cardMins,
    targetCount: dueCards.length || cardTarget,
    actionLabel: dueCards.length > 0 ? 'Study Due Cards' : 'Open Flashcards',
  });

  // 2. Repeat incorrect questions if any
  if (params.weakness.missedQuestionIds.length > 0) {
    const repeatCount = Math.min(params.weakness.missedQuestionIds.length, 5);
    tasks.push({
      key: 'daily_repeat_incorrect',
      title: `Re-attempt ${repeatCount} Missed Question${repeatCount > 1 ? 's' : ''}`,
      description: `${params.weakness.missedQuestionIds.length} incorrect or repeat-miss question${params.weakness.missedQuestionIds.length > 1 ? 's' : ''} awaiting mastery confirmation.`,
      category: 'repeat_incorrect',
      estimatedMinutes: Math.max(10, Math.round(totalBudgetMin * 0.25)),
      targetCount: repeatCount,
      actionLabel: 'Repeat Incorrect',
    });
  }

  // 3. Top weak/preferred topic practice
  const preferredSet = new Set(params.plan.preferredTopics);
  const candidateWeak = params.weakness.topics
    .filter((t) => t.status === 'Critical Weakness' || t.status === 'Needs Consolidation')
    .sort((a, b) => {
      const aPref = preferredSet.has(a.topic) ? 15 : 0;
      const bPref = preferredSet.has(b.topic) ? 15 : 0;
      return b.priorityScore + bPref - (a.priorityScore + aPref);
    });

  const primaryFocusTopic = candidateWeak[0] || params.weakness.topics[0];
  if (primaryFocusTopic) {
    const qTarget = Math.max(3, Math.round(params.plan.dailyQuestionGoal * 0.5));
    tasks.push({
      key: `daily_topic_${primaryFocusTopic.topic.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      title: `Targeted Q-Bank Block: ${primaryFocusTopic.topic}`,
      description: primaryFocusTopic.reasons[0] || `Blueprint weight ${primaryFocusTopic.blueprintWeight}`,
      category: 'topic_practice',
      topic: primaryFocusTopic.topic,
      estimatedMinutes: Math.max(12, Math.round(totalBudgetMin * 0.25)),
      targetCount: qTarget,
      actionLabel: 'Practice Topic',
    });
  }

  // 4. Broad coverage / preferred topic exploration
  const coverageTopic =
    params.weakness.topics.find(
      (t) =>
        t.topic !== primaryFocusTopic?.topic &&
        (preferredSet.has(t.topic) || t.coveragePct < 50)
    ) || params.weakness.topics[1];

  if (coverageTopic) {
    tasks.push({
      key: `daily_coverage_${coverageTopic.topic.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
      title: `Breadth Coverage: ${coverageTopic.topic}`,
      description: `Preserves syllabus breadth (${coverageTopic.coveragePct}% bank completed · ${coverageTopic.blueprintWeight} weight).`,
      category: 'coverage',
      topic: coverageTopic.topic,
      estimatedMinutes: Math.max(10, Math.round(totalBudgetMin * 0.2)),
      targetCount: Math.max(2, Math.round(params.plan.dailyQuestionGoal * 0.3)),
      actionLabel: 'Open Topic',
    });
  }

  // Build 7-day rolling focus schedule
  const topFocusTopics = [
    ...candidateWeak.slice(0, 4).map((t) => t.topic),
    ...params.weakness.topics
      .filter((t) => !candidateWeak.slice(0, 4).some((w) => w.topic === t.topic))
      .slice(0, 4)
      .map((t) => t.topic),
  ];

  const weeklyPreview = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const dayLabel =
      i === 0 ? 'Today' : d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    const topicFocus = topFocusTopics[i % Math.max(1, topFocusTopics.length)] || 'Chronic kidney disease';
    const suffix = i === 6 ? ' + Timed Mock Check' : i % 2 === 0 ? ' + Due Flashcards' : ' + Case Review';
    return {
      dayLabel,
      focus: `${topicFocus}${suffix}`,
      targetMinutes: totalBudgetMin,
    };
  });

  return {
    todayKey,
    daysUntilExam,
    tasks,
    weeklyPreview,
  };
}
