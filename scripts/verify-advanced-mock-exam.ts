import { INITIAL_QUESTIONS } from '../src/data/questions';
import { PATHOLOGY_QUESTIONS } from '../src/data/pathologyQuestions';
import {
  computeExamGrade,
  computeMockExamAnalytics,
  evaluateStandardCountOptions,
  filterAdvancedExamPool,
  freezeExamQuestions,
  getElapsedSeconds,
  getRecommendedMinutesForCount,
  getRemainingSeconds,
  isQuestionStructurallyValidForExam,
  mapCountToFirestoreExamMode,
  selectConfiguredExamQuestions,
} from '../src/utils/examEngine';
import {
  type ExamSession,
  type Question,
  type QuestionAttempt,
} from '../src/types/nephrology';

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function assertEqual<T>(actual: T, expected: T, message: string): void {
  if (actual !== expected) {
    throw new Error(
      `ASSERTION FAILED (${message}): expected "${String(expected)}", got "${String(actual)}"`
    );
  }
}

function runAdvancedMockExamVerification(): void {
  const combinedPublishedBank: Question[] = [
    ...INITIAL_QUESTIONS,
    ...PATHOLOGY_QUESTIONS,
  ].filter((q) => q.published !== false);

  // 1. Strict candidate & answer-key validation
  const approvedPool = combinedPublishedBank.filter((q) =>
    isQuestionStructurallyValidForExam(q)
  );
  assertEqual(
    approvedPool.length,
    28,
    '28 Verified & Approved structurally valid questions (17 draft/unverified items excluded)'
  );

  // Reject AI drafts without human reviewer, broken option counts, duplicate options, invalid correctIndex
  const baseQ = approvedPool[0];
  assert(
    !isQuestionStructurallyValidForExam({
      ...baseQ,
      id: 'bad_ai_draft',
      isAiGenerated: true,
      reviewedBy: '',
      verificationStatus: 'Verified & Approved',
    }),
    'AI draft without human reviewer rejected'
  );
  assert(
    !isQuestionStructurallyValidForExam({
      ...baseQ,
      id: 'bad_dup_opts',
      options: ['A. Same', 'B. Same', 'C. Opt 3', 'D. Opt 4', 'E. Opt 5'],
    }),
    'Duplicate options rejected'
  );
  assert(
    !isQuestionStructurallyValidForExam({
      ...baseQ,
      id: 'bad_key',
      correctIndex: 5 as unknown as 0,
    }),
    'Out-of-range correctIndex rejected'
  );

  // 2. Standard count options (10, 25, 50, 100) at 28 approved questions
  const countOpts = evaluateStandardCountOptions(approvedPool.length);
  assertEqual(countOpts.length, 4, 'four standard count options: 10, 25, 50, 100');
  assertEqual(countOpts[0].count, 10, '10Q option');
  assertEqual(countOpts[0].supportedWithoutRepeat, true, '10Q supported at 28');
  assertEqual(countOpts[1].count, 25, '25Q option');
  assertEqual(countOpts[1].supportedWithoutRepeat, true, '25Q supported at 28');
  assertEqual(countOpts[2].count, 50, '50Q option');
  assertEqual(countOpts[2].supportedWithoutRepeat, false, '50Q blocked without repeat at 28');
  assert(Boolean(countOpts[2].explanation?.includes('28')), '50Q explains 28 available');
  assertEqual(countOpts[3].count, 100, '100Q option');
  assertEqual(countOpts[3].supportedWithoutRepeat, false, '100Q blocked without repeat at 28');

  // 3. Start 10-question and 25-question exams without duplicates
  const sel10 = selectConfiguredExamQuestions(approvedPool, 10, { allowRepeats: false });
  assertEqual(sel10.questions.length, 10, '10Q exam length');
  assertEqual(sel10.containsRepeats, false, '10Q no repeats');
  assertEqual(new Set(sel10.questions.map((q) => q.id)).size, 10, '10Q unique IDs');

  const sel25 = selectConfiguredExamQuestions(approvedPool, 25, { allowRepeats: false });
  assertEqual(sel25.questions.length, 25, '25Q exam length');
  assertEqual(new Set(sel25.questions.map((q) => q.id)).size, 25, '25Q unique IDs');

  // Maximum available (28)
  const selMax = selectConfiguredExamQuestions(approvedPool, approvedPool.length, {
    allowRepeats: false,
  });
  assertEqual(selMax.questions.length, 28, 'Max available 28Q length');

  // 4. Curriculum Domain, Difficulty & Attempt History Filters
  const akiGlomPool = filterAdvancedExamPool({
    questions: combinedPublishedBank,
    selectedDomainIds: ['dom_02_aki', 'dom_04_glom'],
    topicScope: 'ALL',
    difficultyScope: 'ALL',
    historyFilter: 'all',
    attempts: {},
  });
  assert(
    akiGlomPool.length > 0 && akiGlomPool.length < approvedPool.length,
    'Curriculum domain filter narrows pool accurately'
  );

  const mockAttempts: Record<string, QuestionAttempt> = {
    [approvedPool[0].id]: {
      userId: 'u1',
      questionId: approvedPool[0].id,
      topic: approvedPool[0].topic,
      selectedIndex: (approvedPool[0].correctIndex + 1) % 5,
      isCorrect: false,
      attemptCount: 1,
      incorrectCount: 1,
      timeSpentSec: 42,
      bookmarked: true,
      updatedAtMs: Date.now(),
    },
    [approvedPool[1].id]: {
      userId: 'u1',
      questionId: approvedPool[1].id,
      topic: approvedPool[1].topic,
      selectedIndex: approvedPool[1].correctIndex,
      isCorrect: true,
      attemptCount: 1,
      incorrectCount: 0,
      timeSpentSec: 35,
      bookmarked: false,
      updatedAtMs: Date.now(),
    },
  };

  const unattemptedPool = filterAdvancedExamPool({
    questions: combinedPublishedBank,
    selectedDomainIds: [],
    topicScope: 'ALL',
    difficultyScope: 'ALL',
    historyFilter: 'unattempted',
    attempts: mockAttempts,
  });
  assertEqual(unattemptedPool.length, 26, 'unattempted filter excludes 2 attempted items');

  const incorrectOnlyPool = filterAdvancedExamPool({
    questions: combinedPublishedBank,
    selectedDomainIds: [],
    topicScope: 'ALL',
    difficultyScope: 'ALL',
    historyFilter: 'incorrect',
    attempts: mockAttempts,
  });
  assertEqual(incorrectOnlyPool.length, 1, 'incorrect filter selects exact missed item');
  assertEqual(incorrectOnlyPool[0].id, approvedPool[0].id, 'incorrect item ID matches');

  // 5. Timestamp-based Timer & Refresh Persistence
  const startMs = 1_750_000_000_000;
  const customDurationMin = getRecommendedMinutesForCount(25); // 45 min
  assertEqual(customDurationMin, 45, '25Q recommended pace = 45 min');
  const endMs = startMs + customDurationMin * 60 * 1000;
  // Simulate browser refresh 12 minutes (720s) into the exam:
  const afterRefreshMs = startMs + 720 * 1000;
  assertEqual(
    getRemainingSeconds(endMs, afterRefreshMs),
    (45 - 12) * 60,
    'wall-clock timer never resets on browser refresh'
  );
  assertEqual(
    getElapsedSeconds(startMs, afterRefreshMs),
    720,
    'practice mode elapsed timer persists across refresh'
  );

  // 6. Answer Selection, Answer Change, Flagging & Frozen Answer-Key Immutability
  const examItems = sel10.questions;
  const frozenLocks = freezeExamQuestions(examItems, startMs);
  const answers: Record<string, number> = {};
  const flagged: Record<string, boolean> = {};

  // Select wrong answer on Q0, then change to correct answer!
  answers[examItems[0].id] = (examItems[0].correctIndex + 1) % 5;
  answers[examItems[0].id] = examItems[0].correctIndex; // changed to correct
  // Q1: correct, flagged
  answers[examItems[1].id] = examItems[1].correctIndex;
  flagged[examItems[1].id] = true;
  // Q2: wrong
  answers[examItems[2].id] = (examItems[2].correctIndex + 2) % 5;
  // Q3..Q9: unanswered

  // Now simulate an administrator editing Q0's correctIndex in the live bank AFTER exam start:
  const mutatedLiveItems: Question[] = examItems.map((q, idx) =>
    idx === 0
      ? {
          ...q,
          correctIndex: ((q.correctIndex + 3) % 5) as 0 | 1 | 2 | 3 | 4,
        }
      : q
  );

  const gradeWithLocks = computeExamGrade(
    mutatedLiveItems,
    answers,
    flagged,
    600,
    frozenLocks
  );
  assertEqual(gradeWithLocks.total, 10, 'total = 10');
  assertEqual(gradeWithLocks.answered, 3, 'answered = 3');
  assertEqual(
    gradeWithLocks.correct,
    2,
    'frozen answer key protects completed score against later question edits'
  );
  assertEqual(gradeWithLocks.incorrect, 1, 'incorrect = 1');
  assertEqual(gradeWithLocks.unanswered, 7, 'unanswered = 7');
  assertEqual(gradeWithLocks.percentage, 20, 'percentage = 20%');
  assertEqual(gradeWithLocks.flaggedIds.length, 1, 'flagged = 1');
  assert(gradeWithLocks.domainStats.length > 0, 'curriculum domain accuracy computed');

  // 7. Firestore security rule mode enum compliance
  const allowedFirestoreModes = new Set([
    'paper1',
    'paper2',
    'mock10',
    'mock20',
    'mock30',
    'mock40',
    'mock50',
    'custom',
  ]);
  for (const cnt of [10, 25, 28, 50, 100]) {
    assert(
      allowedFirestoreModes.has(mapCountToFirestoreExamMode(cnt, 'timed')),
      `Timed ${cnt}Q maps to valid Firestore mode`
    );
    assert(
      allowedFirestoreModes.has(mapCountToFirestoreExamMode(cnt, 'practice')),
      `Practice ${cnt}Q maps to valid Firestore mode`
    );
  }

  // 8. Cross-Session Mock Exam Analytics (Trend, Time/Q, Repeated Mistakes)
  const qMiss = examItems[2];
  const mockSessions: ExamSession[] = [
    {
      id: 'exam_1',
      userId: 'u1',
      title: '10-Question Timed Mock',
      mode: 'mock10',
      score: 5,
      totalQuestions: 10,
      percentage: 50,
      durationSec: 500,
      weakTopics: [qMiss.topic],
      answers: { [qMiss.id]: (qMiss.correctIndex + 1) % 5 },
      questionIds: [qMiss.id],
      flaggedIds: [],
      topicStats: { [qMiss.topic]: { correct: 0, total: 1 } },
      createdAtMs: startMs - 86_400_000,
    },
    {
      id: 'exam_2',
      userId: 'u1',
      title: '25-Question Timed Mock',
      mode: 'custom',
      score: 18,
      totalQuestions: 25,
      percentage: 72,
      durationSec: 1250,
      weakTopics: [],
      answers: { [qMiss.id]: (qMiss.correctIndex + 2) % 5 },
      questionIds: [qMiss.id],
      flaggedIds: [],
      topicStats: { [qMiss.topic]: { correct: 0, total: 1 } },
      createdAtMs: startMs,
    },
  ];

  const analytics = computeMockExamAnalytics(mockSessions, combinedPublishedBank, 'u1');
  assertEqual(analytics.totalExams, 2, 'analytics totalExams');
  assertEqual(analytics.averagePercentage, 61, 'analytics mean percentage');
  assertEqual(analytics.improvementDeltaPct, 22, 'improvement delta +22% (50% -> 72%)');
  assertEqual(analytics.avgTimePerQuestionSec, 50, 'avg time per question (1750s / 35Q = 50s)');
  assertEqual(analytics.repeatedMistakeQuestions.length, 1, 'repeated mistake detected');
  assertEqual(analytics.repeatedMistakeQuestions[0].questionId, qMiss.id, 'repeated mistake ID');

  console.log(
    `ALL ADVANCED MOCK EXAM VERIFICATIONS PASSED (Approved pool: ${approvedPool.length}, Counts 10/25/50/100 + Max, Domain/Difficulty/History filters, Frozen Answer-Key immutability, Timestamp Timer, Firestore schema compliance, Analytics & Repeated Mistakes verified).`
  );
}

runAdvancedMockExamVerification();
