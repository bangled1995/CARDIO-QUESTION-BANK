import assert from 'node:assert/strict';
import { ESENEPH_CURRICULUM } from '../src/data/curriculum';
import { INITIAL_GUIDELINES } from '../src/data/guidelines';
import { INITIAL_QUESTIONS } from '../src/data/questions';
import type { FlashcardReviewLog, GuidelineItem, PersonalRevisionPlan, QuestionAttempt } from '../src/types/nephrology';
import {
  buildDailyRevisionSchedule,
  computeExamReadinessReport,
  computeIntelligentWeaknessReport,
} from '../src/utils/adaptiveLearningEngine';
import {
  buildFlashcardFromQuestion,
  evaluateFlashcardGuidelineStatus,
  findDuplicateFlashcard,
  getLocalDateKey,
  getUpcomingScheduleHistogram,
  isCardDueToday,
  isCardOverdue,
  isCardReviewedToday,
  scheduleFlashcardFSRS,
  STAGE1_VERIFIED_QUESTION_IDS,
} from '../src/utils/spacedRepetition';

console.log('Running Revision Centre & Weakness Tracker verification...');

const now = new Date();
const nowMs = now.getTime();
const uid = 'test_user_local';

// 1. Stage 1: Build 5 Verified Q-Bank Starter Flashcards + Deduplication
const starterQuestions = STAGE1_VERIFIED_QUESTION_IDS.map((id) => {
  const found = INITIAL_QUESTIONS.find((q) => q.id === id);
  assert.ok(found, `Expected verified starter question ${id} to exist in INITIAL_QUESTIONS`);
  return found;
});

const deck = starterQuestions.map((q) =>
  buildFlashcardFromQuestion(q, 'qbank', uid, INITIAL_GUIDELINES, nowMs)
);
assert.equal(deck.length, 5, 'Should build 5 Stage 1 verified starter flashcards');
for (const card of deck) {
  assert.equal(card.isAiGenerated, false);
  assert.equal(card.verificationStatus, 'Verified & Approved');
  assert.ok(isCardDueToday(card, now), 'Newly built starter card should be due today');
}

// Verify deduplication blocks adding the same question twice
const duplicateCandidate = buildFlashcardFromQuestion(
  starterQuestions[0],
  'qbank',
  uid,
  INITIAL_GUIDELINES,
  nowMs
);
const dupFound = findDuplicateFlashcard(duplicateCandidate, deck);
assert.ok(dupFound, 'Duplicate question flashcard should be detected');
assert.equal(dupFound?.id, deck[0].id);

// 2. Verify FSRS Ratings (Again, Hard, Good, Easy) + Local-Timezone Counts
const rAgain = scheduleFlashcardFSRS(deck[0].srs, 'again', nowMs);
assert.equal(rAgain.scheduledDays, 0, 'Again rating should schedule 10-min in-session relearn');
assert.equal(rAgain.nextSrs.state, 'learning');

const rHard = scheduleFlashcardFSRS(deck[1].srs, 'hard', nowMs);
assert.equal(rHard.scheduledDays, 1, 'Hard rating on new card should schedule 1 day');

const rGood = scheduleFlashcardFSRS(deck[2].srs, 'good', nowMs);
assert.equal(rGood.scheduledDays, 3, 'Good rating on new card should schedule 3 days');

const rEasy = scheduleFlashcardFSRS(deck[3].srs, 'easy', nowMs);
assert.equal(rEasy.scheduledDays, 6, 'Easy rating on new card should schedule 6 days');

// Simulate lapse after established review
const rLapse = scheduleFlashcardFSRS(rEasy.nextSrs, 'again', nowMs + 6 * 24 * 60 * 60 * 1000);
assert.equal(rLapse.nextSrs.state, 'relearning');
assert.equal(rLapse.nextSrs.lapses, 1);
assert.ok(rLapse.nextSrs.stability < rEasy.nextSrs.stability);

// Local-timezone reviewed today & due counts
const updatedDeck = [
  { ...deck[0], srs: rAgain.nextSrs }, // due in 10 min -> still due today
  { ...deck[1], srs: rHard.nextSrs }, // due tomorrow
  { ...deck[2], srs: rGood.nextSrs }, // due in 3 days
  { ...deck[3], srs: rEasy.nextSrs }, // due in 6 days
  { ...deck[4], srs: { ...deck[4].srs, dueAtMs: nowMs - 2 * 24 * 60 * 60 * 1000, reps: 1, state: 'review' as const } }, // overdue
];

assert.equal(updatedDeck.filter((c) => isCardReviewedToday(c, now)).length, 4);
assert.equal(updatedDeck.filter((c) => isCardOverdue(c, now)).length, 1);
assert.equal(updatedDeck.filter((c) => isCardDueToday(c, now)).length, 2);

const histogram = getUpcomingScheduleHistogram(updatedDeck, 7, now);
assert.equal(histogram.length, 7);
assert.equal(histogram[0].count, 2, 'Today bucket should include 10-min relearn + overdue card');
assert.equal(histogram[1].count, 1, 'Tomorrow bucket should include 1d Hard card');
assert.equal(histogram[3].count, 1, 'Day +3 bucket should include 3d Good card');
assert.equal(histogram[6].count, 1, 'Day +6 bucket should include 6d Easy card');

// 3. Intelligent Weakness Tracker & Minimum Threshold (<3 vs >=3)
const sparseAttempts: Record<string, QuestionAttempt> = {
  [starterQuestions[0].id]: {
    userId: uid,
    questionId: starterQuestions[0].id,
    topic: starterQuestions[0].topic,
    selectedIndex: (starterQuestions[0].correctIndex + 1) % 5,
    isCorrect: false,
    attemptCount: 1,
    incorrectCount: 1,
    timeSpentSec: 65,
    bookmarked: false,
    updatedAtMs: nowMs,
  },
};

const reviewLogs: FlashcardReviewLog[] = [
  {
    id: 'log_1',
    userId: uid,
    cardId: deck[0].id,
    topic: deck[0].topic,
    rating: 'again',
    localDateKey: getLocalDateKey(now),
    reviewedAtMs: nowMs,
    previousState: 'new',
    nextState: 'learning',
    scheduledDays: 0,
  },
];

const sparseReport = computeIntelligentWeaknessReport({
  questions: INITIAL_QUESTIONS,
  attempts: sparseAttempts,
  examSessions: [],
  caseAttempts: {},
  flashcards: updatedDeck,
  reviewLogs,
  curriculum: ESENEPH_CURRICULUM,
  nowMs,
});

const sparseTopicRow = sparseReport.topics.find((t) => t.topic === starterQuestions[0].topic);
assert.ok(sparseTopicRow);
assert.equal(sparseTopicRow.dataAdequacy, 'Insufficient Data', '1 attempt must stay Insufficient Data');
assert.equal(sparseTopicRow.status, 'Insufficient Data');

const sparseReadiness = computeExamReadinessReport(sparseReport);
assert.equal(
  sparseReadiness.curriculumWeightedIndex,
  null,
  'Readiness index must be null when <3 topics have adequate data'
);
assert.equal(sparseReadiness.overallConfidence, 'High Uncertainty — Insufficient Data');
assert.ok(sparseReadiness.blueprintDisclosure.includes('NOT a validated prediction'));

// Now simulate >= 3 graded items across 3 topics via combined Q-Bank + Mock Exam exposures
const distinctTopics = Array.from(new Set(INITIAL_QUESTIONS.map((q) => q.topic))).slice(0, 3);
const richAttempts: Record<string, QuestionAttempt> = {};
for (let idx = 0; idx < distinctTopics.length; idx++) {
  const t = distinctTopics[idx];
  const q = INITIAL_QUESTIONS.find((item) => item.topic === t);
  if (q) {
    const ok = idx !== 0; // first topic has a repeat Q-bank miss
    richAttempts[q.id] = {
      userId: uid,
      questionId: q.id,
      topic: q.topic,
      selectedIndex: ok ? q.correctIndex : (q.correctIndex + 1) % 5,
      isCorrect: ok,
      attemptCount: 1,
      incorrectCount: ok ? 0 : 2,
      timeSpentSec: 70,
      bookmarked: idx === 0,
      updatedAtMs: nowMs,
    };
  }
}

const mockExamStats: Record<string, { correct: number; total: number }> = {
  [distinctTopics[0]]: { correct: 1, total: 4 }, // 25% accuracy -> Critical Weakness
  [distinctTopics[1]]: { correct: 3, total: 3 },
  [distinctTopics[2]]: { correct: 2, total: 3 },
};

const richReport = computeIntelligentWeaknessReport({
  questions: INITIAL_QUESTIONS,
  attempts: richAttempts,
  examSessions: [
    {
      id: 'exam_verify_1',
      userId: uid,
      title: 'Verification Mock Block',
      mode: 'mock10',
      score: 6,
      totalQuestions: 10,
      percentage: 60,
      durationSec: 600,
      weakTopics: [distinctTopics[0]],
      answers: {},
      questionIds: [],
      topicStats: mockExamStats,
      createdAtMs: nowMs,
    },
  ],
  caseAttempts: {},
  flashcards: updatedDeck,
  reviewLogs,
  curriculum: ESENEPH_CURRICULUM,
  nowMs,
});
assert.equal(richReport.adequateDataCount, 3);
assert.ok(richReport.topics.some((t) => t.status === 'Critical Weakness'));

const richReadiness = computeExamReadinessReport(richReport);
assert.notEqual(richReadiness.curriculumWeightedIndex, null);

// 4. Guideline Update Flagging Check (Part 8)
const baseG = INITIAL_GUIDELINES[0];
const supersededGuideline: GuidelineItem = {
  ...baseG,
  status: 'Superseded',
  supersededById: 'gl_updated_replacement',
};
const replacementGuideline: GuidelineItem = {
  ...baseG,
  id: 'gl_updated_replacement',
  title: `${baseG.title} Updated`,
  publicationYear: '2026',
  version: '2026.1',
  status: 'Final Published',
  latestUpdate: 'Updated SGLT2i initiation threshold to eGFR >= 20.',
};
const linkedCard = {
  ...deck[0],
  guidelineId: supersededGuideline.id,
  guidelineAnchor: baseG.title,
  evidenceVersion: baseG.version || baseG.publicationYear,
};
const flag = evaluateFlashcardGuidelineStatus(linkedCard, [
  supersededGuideline,
  replacementGuideline,
]);
assert.ok(flag && flag.outdated, 'Card linked to Superseded guideline must be flagged');
assert.equal(flag.updatedGuidelineId, 'gl_updated_replacement');

// 5. Daily Revision Plan Generation
const plan: PersonalRevisionPlan = {
  id: 'active',
  userId: uid,
  targetExamDate: new Date(nowMs + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  dailyStudyMinutes: 60,
  dailyFlashcardGoal: 20,
  dailyQuestionGoal: 15,
  preferredTopics: [starterQuestions[0].topic],
  intensity: 'Balanced',
  completedTaskKeysByDate: {},
  updatedAtMs: nowMs,
};
const sched = buildDailyRevisionSchedule({
  plan,
  weakness: richReport,
  flashcards: updatedDeck,
  questions: INITIAL_QUESTIONS,
  attempts: richAttempts,
  now,
});
assert.ok(sched.tasks.length >= 3);
assert.ok(sched.weeklyPreview.length === 7);
assert.ok(sched.daysUntilExam !== null && sched.daysUntilExam >= 29);

console.log('All Revision Centre & Weakness Tracker checks passed cleanly!');
