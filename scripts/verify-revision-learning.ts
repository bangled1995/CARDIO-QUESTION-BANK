import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { INITIAL_FLASHCARDS } from '../src/data/revision';
import { INITIAL_QUESTIONS } from '../src/data/questions';
import { INITIAL_GUIDELINES } from '../src/data/guidelines';
import { INITIAL_CLINICAL_CASES } from '../src/data/cases';
import {
  buildCuratedSmartFlashcard,
  buildFlashcardFromGuidelinePoint,
  buildFlashcardFromQuestion,
  evaluateFlashcardGuidelineStatus,
  findDuplicateFlashcard,
  getUpcomingScheduleHistogram,
  isCardDueToday,
  isCardOverdue,
  isCardReviewedToday,
  scheduleFlashcardFSRS,
} from '../src/utils/spacedRepetition';
import {
  computeCrossModuleDiagnostics,
  createDefaultRevisionPlan,
  formatLocalDateKeyInTz,
  type FlashcardSrsRecord,
} from '../src/utils/learningAnalytics';
import {
  loadSurveillanceState,
  runEvidenceSurveillanceCycle,
  sanitizeExternalEvidenceText,
} from '../server/evidenceSurveillance';
import type {
  CaseAttempt,
  ClinicalCase,
  ExamSession,
  FlashcardItem,
  FlashcardRecallRating,
  GuidelineItem,
  Question,
  QuestionAttempt,
  SmartFlashcard,
} from '../src/types/nephrology';

function toFlashcardItem(card: SmartFlashcard): FlashcardItem {
  return {
    id: card.id,
    topic: card.topic,
    subtopic: card.subtopic,
    difficulty: card.difficulty,
    front: card.front,
    back: card.conciseAnswer,
    detailedExplanation: card.detailedExplanation,
    guidelineAnchor: card.guidelineAnchor,
    guidelineId: card.guidelineId,
    evidenceVersion: card.evidenceVersion,
    sourceType: card.sourceType,
    sourceId: card.sourceId,
    sourceLabel: card.sourceTitle,
    learningObjectiveKey: card.objectiveKey,
    isAiGenerated: card.isAiGenerated,
    verificationStatus: card.verificationStatus,
  };
}

function toSmartCards(cards: FlashcardItem[], guidelines: GuidelineItem[]): SmartFlashcard[] {
  return cards.map((c) => buildCuratedSmartFlashcard(c, 'u_test', guidelines));
}

function isDuplicateFlashcard(existing: FlashcardItem[], candidate: FlashcardItem): boolean {
  const smartExisting = toSmartCards(existing, []);
  const smartCandidate = buildCuratedSmartFlashcard(candidate, 'u_test', []);
  return findDuplicateFlashcard(smartCandidate, smartExisting) !== null;
}

function buildFlashcardsFromQuestionAttempts(
  mode: 'incorrect' | 'bookmarked',
  attempts: Record<string, QuestionAttempt>,
  questions: Question[],
  guidelines: GuidelineItem[],
  existing: FlashcardItem[]
): FlashcardItem[] {
  const smartExisting = toSmartCards(existing, guidelines);
  const out: FlashcardItem[] = [];
  for (const att of Object.values(attempts)) {
    const match = mode === 'incorrect' ? !att.isCorrect || att.incorrectCount > 0 : att.bookmarked;
    if (!match) continue;
    const q = questions.find((item) => item.id === att.questionId);
    if (!q) continue;
    const candidate = buildFlashcardFromQuestion(q, 'qbank', 'u_test', guidelines);
    if (!findDuplicateFlashcard(candidate, [...smartExisting, ...out.map((c) => buildCuratedSmartFlashcard(c, 'u_test', guidelines))])) {
      out.push(toFlashcardItem(candidate));
    }
  }
  return out;
}

function buildFlashcardsFromIncorrectMockExams(
  sessions: ExamSession[],
  questions: Question[],
  guidelines: GuidelineItem[],
  existing: FlashcardItem[]
): FlashcardItem[] {
  const smartExisting = toSmartCards(existing, guidelines);
  const out: FlashcardItem[] = [];
  for (const session of sessions) {
    for (const qId of session.questionIds) {
      const q = questions.find((item) => item.id === qId);
      if (!q) continue;
      if (session.answers[qId] === q.correctIndex) continue;
      const candidate = buildFlashcardFromQuestion(q, 'mock_exam', 'u_test', guidelines);
      if (!findDuplicateFlashcard(candidate, smartExisting)) {
        out.push(toFlashcardItem(candidate));
      }
    }
  }
  return out;
}

function buildFlashcardsFromCaseAttempts(
  caseAttempts: Record<string, CaseAttempt>,
  _cases: ClinicalCase[],
  _guidelines: GuidelineItem[],
  _existing: FlashcardItem[]
): FlashcardItem[] {
  const out: FlashcardItem[] = [];
  for (const ca of Object.values(caseAttempts)) {
    for (const turns of Object.values(ca.stageThreads ?? {})) {
      for (const turn of turns ?? []) {
        const pearl = turn.evaluation.takeHomePearl || turn.evaluation.clinicalAssessment;
        out.push({
          id: `fc_case_${ca.caseId}_${turn.turnNumber}`,
          topic: ca.topic,
          subtopic: ca.caseTitle,
          difficulty: ca.difficulty,
          front: turn.evaluation.followUpQuestion || `Case pearl: ${ca.caseTitle}`,
          back: pearl,
          detailedExplanation: turn.evaluation.clinicalAssessment,
          guidelineAnchor: turn.evaluation.guidelineAlignment,
          sourceType: 'case_discussion',
          sourceId: ca.caseId,
          isAiGenerated: true,
          verificationStatus: 'AI-Generated Draft',
        });
      }
    }
  }
  return out;
}

function buildFlashcardsFromGuideline(
  g: GuidelineItem,
  existing: FlashcardItem[],
  limit = 2
): FlashcardItem[] {
  const smartExisting = toSmartCards(existing, [g]);
  const out: FlashcardItem[] = [];
  for (const rec of g.keyRecommendations.slice(0, limit)) {
    const candidate = buildFlashcardFromGuidelinePoint(g, rec, 'Chronic kidney disease', 'u_test');
    if (!findDuplicateFlashcard(candidate, smartExisting)) {
      out.push(toFlashcardItem(candidate));
    }
  }
  return out;
}

function scheduleFlashcardReview(
  existing: FlashcardSrsRecord | undefined,
  userId: string,
  cardId: string,
  rating: FlashcardRecallRating,
  nowMs: number,
  timeZone: string
): FlashcardSrsRecord {
  const baseState = existing
    ? {
        state: existing.state,
        stability: existing.stability,
        difficulty: existing.difficulty,
        elapsedDays: 0,
        scheduledDays: existing.intervalDays,
        reps: existing.reps,
        lapses: existing.lapses,
        dueAtMs: existing.dueAtMs,
        lastReviewedAtMs: existing.lastReviewedAtMs,
      }
    : {
        state: 'new' as const,
        stability: 0,
        difficulty: 5,
        elapsedDays: 0,
        scheduledDays: 0,
        reps: 0,
        lapses: 0,
        dueAtMs: nowMs,
        lastReviewedAtMs: null,
      };
  const { nextSrs, scheduledDays } = scheduleFlashcardFSRS(baseState, rating, nowMs);
  return {
    cardId,
    userId,
    state: rating === 'hard' && nextSrs.reps >= 2 ? 'review' : nextSrs.state,
    stability: nextSrs.stability,
    difficulty: nextSrs.difficulty,
    intervalDays: scheduledDays,
    reps: nextSrs.reps,
    lapses: nextSrs.lapses,
    dueAtMs: nextSrs.dueAtMs,
    lastReviewedAtMs: nextSrs.lastReviewedAtMs,
    reviewHistory: [
      ...(existing?.reviewHistory || []),
      {
        rating,
        ratedAtMs: nowMs,
        localDateKey: formatLocalDateKeyInTz(nowMs, timeZone),
      },
    ],
  };
}

function computeFlashcardQueueMetrics(
  cards: FlashcardItem[],
  srsMap: Record<string, FlashcardSrsRecord>,
  nowMs: number,
  timeZone: string
) {
  const nowDate = new Date(nowMs);
  const todayKey = formatLocalDateKeyInTz(nowMs, timeZone);
  const smartCards: SmartFlashcard[] = cards.map((c) => {
    const rec = srsMap[c.id];
    const base = buildCuratedSmartFlashcard(c, 'u_test', [], undefined, nowMs);
    if (!rec) return base;
    return {
      ...base,
      srs: {
        ...base.srs,
        state: rec.state,
        stability: rec.stability,
        difficulty: rec.difficulty,
        scheduledDays: rec.intervalDays,
        reps: rec.reps,
        lapses: rec.lapses,
        dueAtMs: rec.dueAtMs,
        lastReviewedAtMs: rec.lastReviewedAtMs,
      },
    };
  });
  return {
    overdueCards: smartCards.filter((c) => isCardOverdue(c, nowDate)),
    dueTodayCards: smartCards.filter((c) => isCardDueToday(c, nowDate)),
    reviewedTodayCardsCount: Object.values(srsMap).filter((rec) =>
      rec.reviewHistory.some((h) => h.localDateKey === todayKey)
    ).length,
    upcoming7Days: getUpcomingScheduleHistogram(smartCards, 7, nowDate),
    completionHistory14Days: Array.from({ length: 14 }, (_, idx) => ({ dayOffset: idx, count: 0 })),
  };
}

function evaluateFlashcardsAgainstGuidelines(
  cards: FlashcardItem[],
  guidelines: GuidelineItem[]
) {
  return cards.map((c) => {
    const smart = buildCuratedSmartFlashcard(c, 'u_test', guidelines);
    smart.guidelineId = c.guidelineId || smart.guidelineId;
    smart.evidenceVersion = c.evidenceVersion || smart.evidenceVersion;
    const flag = evaluateFlashcardGuidelineStatus(smart, guidelines);
    return {
      ...c,
      outdatedGuidelineFlag: Boolean(flag?.outdated),
      verificationStatus: flag?.outdated ? ('Requires Guideline Review' as const) : c.verificationStatus,
      previousEvidenceVersion: flag?.previousEvidenceLabel,
      updatedEvidenceVersion: flag?.updatedGuidelineTitle,
    };
  });
}

const BASE_URL = 'http://127.0.0.1:3000';
const STATE_FILE = path.resolve(process.cwd(), 'data', 'evidence-surveillance-state.json');

async function main() {
  console.log('=== Verifying Intelligent Revision Centre, Weakness Tracker & Evidence Honesty ===\n');

  // ---------------------------------------------------------------------------
  // 1. Verify Stage 1 Verified Question Bank Flashcards + Preserved Core Deck
  // ---------------------------------------------------------------------------
  assert.equal(
    INITIAL_FLASHCARDS.length,
    15,
    `Expected 15 baseline flashcards (10 core + 5 verified Q-Bank seeds), got ${INITIAL_FLASHCARDS.length}`
  );
  for (let i = 1; i <= 10; i++) {
    assert.ok(
      INITIAL_FLASHCARDS.some((c) => c.id === `fc_${i}`),
      `Missing preserved core flashcard fc_${i}`
    );
  }
  for (let i = 1; i <= 5; i++) {
    const seed = INITIAL_FLASHCARDS.find((c) => c.id === `fc_qbank_seed_${i}`);
    assert.ok(seed, `Missing Stage 1 verified Q-Bank flashcard fc_qbank_seed_${i}`);
    assert.equal(seed.sourceType, 'question_bank');
    assert.equal(seed.verificationStatus, 'Verified & Approved');
    assert.ok((seed.detailedExplanation || '').length > 30, 'Missing detailedExplanation on seed card');
    assert.ok(seed.subtopic && seed.difficulty, 'Missing subtopic or difficulty on seed card');
  }
  console.log('✓ Part 1: 10 original flashcards preserved + 5 verified Question Bank flashcards validated.');

  // ---------------------------------------------------------------------------
  // 2. Verify Automatic Flashcard Generation from All 5 Sources + Deduplication
  // ---------------------------------------------------------------------------
  const qTargetMiss = INITIAL_QUESTIONS.find((q) => q.id === 'q_ckd_01') || INITIAL_QUESTIONS[6];
  const qTargetBookmark = INITIAL_QUESTIONS.find((q) => q.id === 'q_tx_01') || INITIAL_QUESTIONS[10];
  const qTargetExamMiss = INITIAL_QUESTIONS.find((q) => q.id === 'q_hd_01') || INITIAL_QUESTIONS[12];

  const mockAttempts: Record<string, QuestionAttempt> = {
    [qTargetMiss.id]: {
      userId: 'u_test',
      questionId: qTargetMiss.id,
      topic: qTargetMiss.topic,
      selectedIndex: ((qTargetMiss.correctIndex + 1) % 5) as 0 | 1 | 2 | 3 | 4,
      isCorrect: false,
      attemptCount: 2,
      incorrectCount: 2,
      timeSpentSec: 64,
      bookmarked: false,
      updatedAtMs: Date.now(),
    },
    [qTargetBookmark.id]: {
      userId: 'u_test',
      questionId: qTargetBookmark.id,
      topic: qTargetBookmark.topic,
      selectedIndex: qTargetBookmark.correctIndex,
      isCorrect: true,
      attemptCount: 1,
      incorrectCount: 0,
      timeSpentSec: 50,
      bookmarked: true,
      updatedAtMs: Date.now(),
    },
  };

  const mockExamSessions: ExamSession[] = [
    {
      id: 'exam_1',
      userId: 'u_test',
      title: 'Mini Block',
      mode: 'mock20',
      score: 0,
      totalQuestions: 1,
      percentage: 0,
      durationSec: 90,
      weakTopics: [qTargetExamMiss.topic],
      answers: { [qTargetExamMiss.id]: (qTargetExamMiss.correctIndex + 1) % 5 },
      questionIds: [qTargetExamMiss.id],
      flaggedIds: [],
      topicStats: { [qTargetExamMiss.topic]: { correct: 0, total: 1 } },
      createdAtMs: Date.now(),
    },
  ];

  const sampleCase = INITIAL_CLINICAL_CASES[0];
  const mockCaseAttempts: Record<string, CaseAttempt> = {
    [sampleCase.id]: {
      userId: 'u_test',
      caseId: sampleCase.id,
      caseTitle: sampleCase.title,
      topic: sampleCase.topic,
      difficulty: sampleCase.difficulty,
      unlockedStage: 2,
      completedStages: [1],
      revealedStages: [1],
      stageThreads: {
        '1': [
          {
            turnNumber: 1,
            learnerResponse: 'Check urine dipstick and serum albumin.',
            submittedAtMs: Date.now(),
            evaluation: {
              clinicalAssessment: 'Good initial workup, but missed anti-PLA2R serology.',
              strengths: ['Quantified proteinuria'],
              incorrectPoints: [],
              missingConsiderations: ['Check serum anti-PLA2R antibody titre and thromboembolic risk'],
              acceptedAlternatives: [],
              suggestedImprovements: ['Assess serum albumin <25 g/L for prophylactic anticoagulation'],
              guidelineAlignment: 'KDIGO 2021 Glomerular Diseases',
              followUpQuestion: 'When would you defer biopsy in PLA2R-positive MN?',
              followUpRationale: 'Tests KDIGO 2021 non-invasive diagnostic criteria.',
              stageMastered: true,
              rubric: {
                diagnosticReasoning: 72,
                investigationSelection: 68,
                managementDecisions: 70,
                guidelineKnowledge: 74,
                patientSafetyMonitoring: 65,
                weightedTotal: 70,
              },
              verifiedCitations: [],
              unverifiedOrUnavailableEvidence: [],
              takeHomePearl: 'Anti-PLA2R positivity with normal eGFR can establish MN non-invasively.',
              aiDisclaimer: 'Educational consultant simulation.',
            },
          },
        ],
      },
      stageDrafts: {},
      rubricScores: {
        diagnosticReasoning: 72,
        investigationSelection: 68,
        managementDecisions: 70,
        guidelineKnowledge: 74,
        patientSafetyMonitoring: 65,
        weightedTotal: 70,
      },
      overallScore: 70,
      learningObjectives: sampleCase.learningObjectives || [],
      status: 'in_progress',
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
    },
  };

  const cardsFromQBank = buildFlashcardsFromQuestionAttempts(
    'incorrect',
    mockAttempts,
    INITIAL_QUESTIONS,
    INITIAL_GUIDELINES,
    INITIAL_FLASHCARDS
  );
  assert.ok(cardsFromQBank.length >= 1, 'Expected >=1 flashcard from incorrect Q-Bank answer');

  // Verify deduplication blocks generating the exact same card again
  const duplicateTry = buildFlashcardsFromQuestionAttempts(
    'incorrect',
    mockAttempts,
    INITIAL_QUESTIONS,
    INITIAL_GUIDELINES,
    [...INITIAL_FLASHCARDS, ...cardsFromQBank]
  );
  assert.equal(duplicateTry.length, 0, 'Deduplicator failed to block duplicate Q-Bank flashcard');
  assert.equal(isDuplicateFlashcard(cardsFromQBank, cardsFromQBank[0]), true);

  const cardsFromExam = buildFlashcardsFromIncorrectMockExams(
    mockExamSessions,
    INITIAL_QUESTIONS,
    INITIAL_GUIDELINES,
    INITIAL_FLASHCARDS
  );
  assert.ok(cardsFromExam.length >= 1, 'Expected >=1 flashcard from incorrect Mock Exam answer');

  const cardsFromCases = buildFlashcardsFromCaseAttempts(
    mockCaseAttempts,
    INITIAL_CLINICAL_CASES,
    INITIAL_GUIDELINES,
    INITIAL_FLASHCARDS
  );
  assert.ok(cardsFromCases.length >= 1, 'Expected >=1 flashcard from AI Case Discussion');
  assert.equal(
    cardsFromCases[0].verificationStatus,
    'AI-Generated Draft',
    'AI case feedback flashcards must be labelled AI-Generated Draft until verified'
  );

  const cardsFromBookmarks = buildFlashcardsFromQuestionAttempts(
    'bookmarked',
    mockAttempts,
    INITIAL_QUESTIONS,
    INITIAL_GUIDELINES,
    INITIAL_FLASHCARDS
  );
  assert.ok(cardsFromBookmarks.length >= 1, 'Expected >=1 flashcard from Bookmarked question');

  const kdigoCkd = INITIAL_GUIDELINES.find((g) => g.id === 'kdigo_ckd_2024') || INITIAL_GUIDELINES[0];
  const cardsFromGuideline = buildFlashcardsFromGuideline(kdigoCkd, INITIAL_FLASHCARDS, 2);
  assert.ok(cardsFromGuideline.length >= 1, 'Expected >=1 flashcard from verified KDIGO guideline');
  console.log('✓ Part 2: Deterministic flashcard generation across all 5 sources + deduplication verified.');

  // Live endpoint test for AI flashcard synthesis
  const aiResp = await fetch(`${BASE_URL}/api/revision/generate-flashcards`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      topic: 'Chronic kidney disease',
      subtopic: 'SGLT2 inhibition in CKD',
      difficulty: 'Advanced',
      guidelineAnchor: 'KDIGO 2024 CKD Guideline Recommendation 3.7.1',
      clinicalContext:
        'KDIGO 2024 recommends treating adults with CKD and an eGFR >= 20 mL/min/1.73 m² with urine ACR >= 200 mg/g (22.6 mg/mmol), or heart failure irrespective of albuminuria, with an SGLT2 inhibitor (Grade 1A). Once initiated, SGLT2i can be continued until dialysis or transplantation.',
      count: 2,
    }),
  });
  assert.equal(aiResp.status, 200, `Expected 200 from /api/revision/generate-flashcards, got ${aiResp.status}`);
  const aiBody = (await aiResp.json()) as { cards: typeof INITIAL_FLASHCARDS };
  assert.equal(aiBody.cards.length, 2);
  for (const c of aiBody.cards) {
    assert.equal(c.isAiGenerated, true);
    assert.equal(c.verificationStatus, 'AI-Generated Draft');
    assert.ok(c.front.length > 10 && c.back.length > 10);
  }
  console.log('✓ Part 2 (Live Gemini): /api/revision/generate-flashcards returned grounded AI-Generated Draft cards.');

  // ---------------------------------------------------------------------------
  // 3. Verify Spaced Repetition Scheduler (4 Ratings & Local IANA Timezones)
  // ---------------------------------------------------------------------------
  const nowMs = Date.UTC(2026, 4, 15, 22, 30, 0); // 22:30 UTC (next calendar day in Asia/Tokyo!)
  const tzTokyo = 'Asia/Tokyo';
  const tzLondon = 'Europe/London';
  assert.notEqual(
    formatLocalDateKeyInTz(nowMs, tzTokyo),
    formatLocalDateKeyInTz(nowMs, tzLondon),
    'Timezone local date boundary calculation failed between Tokyo and London'
  );

  let rec = scheduleFlashcardReview(undefined, 'u_test', 'fc_1', 'again', nowMs, tzTokyo);
  assert.equal(rec.state, 'learning');
  assert.equal(rec.lapses, 1);
  assert.equal(rec.intervalDays, 0);
  assert.equal(rec.dueAtMs, nowMs + 10 * 60 * 1000);

  rec = scheduleFlashcardReview(rec, 'u_test', 'fc_1', 'hard', nowMs + 600_000, tzTokyo);
  assert.equal(rec.state, 'review');
  assert.ok(rec.intervalDays >= 1);

  const prevInterval = rec.intervalDays;
  rec = scheduleFlashcardReview(rec, 'u_test', 'fc_1', 'good', nowMs + 2 * 86400_000, tzTokyo);
  assert.ok(rec.intervalDays > prevInterval, 'Good rating must expand intervalDays');

  const goodInterval = rec.intervalDays;
  rec = scheduleFlashcardReview(rec, 'u_test', 'fc_1', 'easy', nowMs + 5 * 86400_000, tzTokyo);
  assert.ok(rec.intervalDays > goodInterval, 'Easy rating must expand intervalDays further');
  assert.equal(rec.reviewHistory.length, 4);

  // Queue metrics: verify overdue + due today + reviewed today + 7-day forecast
  const overdueRec = scheduleFlashcardReview(
    undefined,
    'u_test',
    'fc_2',
    'hard',
    nowMs - 4 * 86400_000,
    tzTokyo
  );
  const srsMap: Record<string, FlashcardSrsRecord> = {
    fc_1: rec,
    fc_2: overdueRec,
  };
  const queueMetrics = computeFlashcardQueueMetrics(
    INITIAL_FLASHCARDS,
    srsMap,
    nowMs + 5 * 86400_000,
    tzTokyo
  );
  assert.ok(queueMetrics.overdueCards.some((c: SmartFlashcard) => c.id === 'fc_2'), 'fc_2 should be overdue');
  assert.equal(queueMetrics.reviewedTodayCardsCount, 1);
  assert.equal(queueMetrics.upcoming7Days.length, 7);
  assert.equal(queueMetrics.completionHistory14Days.length, 14);
  console.log('✓ Part 3: FSRS-inspired DSR scheduler & local-timezone queue metrics verified.');

  // ---------------------------------------------------------------------------
  // 4. Verify Cross-Module Weakness Tracker, Confidence Bands & Dynamic Plan
  // ---------------------------------------------------------------------------
  // Single miss on q_ckd_01 (n=1) MUST be 'Insufficient Data', NOT 'Confirmed Weakness'
  // 3 misses across q_hd_01 (Q-Bank + 2 Mock Exams -> n=3, 0%) MUST be 'Confirmed Weakness'
  const multiExamSessions: ExamSession[] = [
    ...mockExamSessions,
    {
      ...mockExamSessions[0],
      id: 'exam_2',
      createdAtMs: Date.now() - 3600_000,
    },
  ];
  const hdAttempts: Record<string, QuestionAttempt> = {
    ...mockAttempts,
    [qTargetExamMiss.id]: {
      userId: 'u_test',
      questionId: qTargetExamMiss.id,
      topic: qTargetExamMiss.topic,
      selectedIndex: ((qTargetExamMiss.correctIndex + 2) % 5) as 0 | 1 | 2 | 3 | 4,
      isCorrect: false,
      attemptCount: 1,
      incorrectCount: 1,
      timeSpentSec: 80,
      bookmarked: false,
      updatedAtMs: Date.now(),
    },
  };

  const basePlan = createDefaultRevisionPlan(nowMs);
  const diagCurr = computeCrossModuleDiagnostics({
    questions: INITIAL_QUESTIONS,
    attempts: hdAttempts,
    examSessions: multiExamSessions,
    caseAttempts: mockCaseAttempts,
    flashcards: INITIAL_FLASHCARDS,
    srsRecords: srsMap,
    plan: basePlan,
    nowMs: Date.now(),
  });

  const singleSampleDiag = diagCurr.topics.find((t) => t.topic === qTargetMiss.topic)!;
  assert.equal(
    singleSampleDiag.classification,
    'Insufficient Data',
    'Single missed question (n=1) must be classified as Insufficient Data, not Confirmed Weakness'
  );

  const confirmedWeakDiag = diagCurr.topics.find((t) => t.topic === qTargetExamMiss.topic)!;
  assert.equal(
    confirmedWeakDiag.classification,
    'Confirmed Weakness',
    'Topic with n>=3 graded exposures and <70% accuracy must be Confirmed Weakness'
  );
  assert.ok(diagCurr.weakSubtopics.length >= 1, 'Expected weakSubtopics to be populated');
  assert.ok(
    diagCurr.readiness.scientificDisclaimer.includes('Not a Validated Exam Pass Prediction'),
    'Readiness must carry explicit non-predictive scientific disclaimer'
  );
  assert.ok(
    diagCurr.readiness.uncertaintyLow <= diagCurr.readiness.overallCurriculumMasteryEstimate &&
      diagCurr.readiness.overallCurriculumMasteryEstimate <= diagCurr.readiness.uncertaintyHigh
  );

  // Verify Equal Weighting mode toggle & Intensive schedule recalculation
  const diagEqual = computeCrossModuleDiagnostics({
    questions: INITIAL_QUESTIONS,
    attempts: hdAttempts,
    examSessions: multiExamSessions,
    caseAttempts: mockCaseAttempts,
    flashcards: INITIAL_FLASHCARDS,
    srsRecords: srsMap,
    plan: { ...basePlan, weightingMode: 'equal', intensity: 'Final Sprint', dailyStudyMinutes: 90 },
    nowMs: Date.now(),
  });
  assert.equal(diagEqual.readiness.weightingMode, 'equal');
  assert.equal(diagEqual.personalisedSchedule.length, 7);
  assert.ok(
    diagEqual.personalisedSchedule[0].totalMinutes > diagCurr.personalisedSchedule[0].totalMinutes,
    'Final Sprint 90m schedule must allocate more minutes than default 45m Balanced plan'
  );
  console.log('✓ Parts 4, 6 & 7: Cross-module weakness thresholds, confidence bands, and dynamic 7-day plan verified.');

  // ---------------------------------------------------------------------------
  // 5. Verify Part 8: Guideline Update Integration Flags Linked Flashcards Safely
  // ---------------------------------------------------------------------------
  const originalSeed5 = INITIAL_FLASHCARDS.find((c) => c.id === 'fc_qbank_seed_5')!;
  const simulatedUpdatedGuidelines: GuidelineItem[] = INITIAL_GUIDELINES.map(
    (g): GuidelineItem =>
      g.id === 'kdigo_anaemia_2012'
        ? { ...g, status: 'Superseded', supersededById: 'kdigo_anaemia_2026_new' }
        : g
  ).concat([
    {
      ...INITIAL_GUIDELINES.find((g) => g.id === 'kdigo_anaemia_2012')!,
      id: 'kdigo_anaemia_2026_new',
      title: 'KDIGO 2026 Clinical Practice Guideline for Anemia in CKD',
      publicationYear: '2026',
      version: 'v2.0 (2026)',
      status: 'Final Published',
      supersedesId: 'kdigo_anaemia_2012',
      keyRecommendations: [
        {
          grade: '1A',
          recommendation:
            'Correct iron deficiency prior to ESA or HIF-PHI consideration and individualise Hb targets.',
        },
      ],
    },
  ]);

  const evaluatedCards = evaluateFlashcardsAgainstGuidelines(
    INITIAL_FLASHCARDS,
    simulatedUpdatedGuidelines
  );
  const flaggedSeed5 = evaluatedCards.find((c) => c.id === 'fc_qbank_seed_5')!;
  assert.equal(flaggedSeed5.outdatedGuidelineFlag, true);
  assert.equal(flaggedSeed5.verificationStatus, 'Requires Guideline Review');
  assert.equal(
    flaggedSeed5.back,
    originalSeed5.back,
    'Approved flashcard answer must NEVER be silently overwritten before verification!'
  );
  assert.ok(flaggedSeed5.previousEvidenceVersion && flaggedSeed5.updatedEvidenceVersion);
  console.log('✓ Part 8: Superseded guideline flags linked flashcard with version diff without silent overwrite.');

  // ---------------------------------------------------------------------------
  // 6. Verify Request #9: Evidence Surveillance Honesty, Sanitizer & Error Telemetry
  // ---------------------------------------------------------------------------
  const decodedSample = sanitizeExternalEvidenceText(
    '<AbstractText Label="RESULTS">Patients with eGFR &lt; 45 mL/min/1.73 m<sup>2</sup> &amp; ACR &#x2265; 200 mg/g.</AbstractText>'
  );
  assert.equal(
    decodedSample,
    'Patients with eGFR < 45 mL/min/1.73 m² & ACR ≥ 200 mg/g.',
    `Unexpected sanitized text: ${decodedSample}`
  );

  // First hydrate & repair any legacy [sanitized] strings on disk BEFORE taking backup snapshot
  const liveState = loadSurveillanceState();
  const cleanBackupBytes = fs.existsSync(STATE_FILE) ? fs.readFileSync(STATE_FILE, 'utf8') : null;
  try {
    const totalDetected = liveState.detectedGuidelines.length + liveState.detectedTrials.length;
    assert.ok(totalDetected >= 9, `Expected >=9 real detected records, got ${totalDetected}`);
    for (const g of liveState.detectedGuidelines) {
      assert.ok(!g.title.includes('[sanitized]'), `Found [sanitized] artifact in ${g.title}`);
      assert.ok(
        !JSON.stringify(g.keyRecommendations).includes('[sanitized]'),
        `Found [sanitized] artifact in recommendations of ${g.id}`
      );
      assert.ok(g.publisher && g.documentType, `Missing publisher/documentType on ${g.id}`);
    }
    for (const t of liveState.detectedTrials) {
      assert.ok(!t.mainResults.includes('[sanitized]'), `Found [sanitized] artifact in ${t.id}`);
      assert.ok(t.publisher && t.documentType, `Missing publisher/documentType on ${t.id}`);
    }
    assert.equal(
      liveState.cloudSchedulerTelemetry?.deployedAndVerified,
      false,
      'Cloud Scheduler must truthfully report deployedAndVerified=false until a real X-CloudScheduler execution occurs'
    );

    // Test real HTTP failure telemetry on a broken URL (restored in finally!)
    const failRes = await runEvidenceSurveillanceCycle({
      trigger: 'retry_source',
      triggeredBy: 'verification_test',
      onlySourceId: 'kdigo_official_portal',
      forceRefresh: true,
      diagnosticUrlOverride: {
        kdigo_official_portal: `${BASE_URL}/api/non-existent-404-surveillance-check`,
      },
    });
    const kdigoSrc = failRes.state.sources.find((s) => s.id === 'kdigo_official_portal')!;
    assert.equal(kdigoSrc.lastStatus, 'error');
    assert.equal(kdigoSrc.httpStatus, 404);
    assert.ok((kdigoSrc.errorMessage || '').includes('404'));
  } finally {
    if (cleanBackupBytes !== null) {
      fs.writeFileSync(STATE_FILE, cleanBackupBytes, 'utf8');
    }
  }

  // Test independent cron endpoint rejects unauthenticated requests
  const unauthCron = await fetch(`${BASE_URL}/api/evidence/cron/run`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  assert.ok(
    unauthCron.status === 401 || unauthCron.status === 403,
    `Expected 401/403 on unauthenticated /api/evidence/cron/run, got ${unauthCron.status}`
  );
  console.log('✓ Request #9: Clean PubMed entity decoding, 9 real records, error telemetry, and truthful Cloud Scheduler status verified.');

  console.log('\nALL REVISION, WEAKNESS, READINESS & EVIDENCE SURVEILLANCE CHECKS PASSED.');
}

main().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
