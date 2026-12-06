import assert from 'node:assert/strict';
import { INITIAL_QUESTIONS } from '../src/data/questions';
import { INITIAL_GUIDELINES } from '../src/data/guidelines';
import { INITIAL_TRIALS } from '../src/data/trials';
import { INITIAL_CLINICAL_CASES } from '../src/data/cases';
import { ESENEPH_CURRICULUM } from '../src/data/curriculum';
import { computeIntelligentWeaknessReport } from '../src/utils/adaptiveLearningEngine';
import { formatGeminiUserError } from '../src/utils/geminiRetry';
import {
  TUTOR_MODES,
  TUTOR_DIFFICULTIES,
  buildLearnerPerformanceSnapshot,
  computeNextAdaptiveDifficulty,
  createNewTutorConversation,
} from '../src/utils/personalTutorEngine';
import {
  type CaseAttempt,
  type ExamSession,
  type FlashcardReviewLog,
  type QuestionAttempt,
  type SmartFlashcard,
} from '../src/types/nephrology';

async function main() {
  console.log('1. Verifying Tutor modes & difficulties...');
  assert.equal(TUTOR_MODES.length, 4);
  assert.deepEqual(
    TUTOR_MODES.map((m) => m.id),
    ['explain', 'socratic', 'exam_prep', 'weakness_revision']
  );
  assert.deepEqual([...TUTOR_DIFFICULTIES], ['Intermediate', 'Advanced', 'Expert']);

  console.log('2. Verifying sparse-data anti-fabrication rules...');
  const emptyWeakness = computeIntelligentWeaknessReport({
    questions: INITIAL_QUESTIONS,
    attempts: {},
    examSessions: [],
    caseAttempts: {},
    flashcards: [],
    reviewLogs: [],
    curriculum: ESENEPH_CURRICULUM,
  });
  const sparseSnapshot = buildLearnerPerformanceSnapshot({
    userId: 'learner_sparse',
    isAuthenticated: true,
    questions: INITIAL_QUESTIONS,
    attempts: {},
    examSessions: [],
    smartFlashcards: [],
    flashcardReviewLogs: [],
    caseAttempts: {},
    clinicalCases: INITIAL_CLINICAL_CASES,
    guidelines: INITIAL_GUIDELINES,
    weaknessReport: emptyWeakness,
  });

  assert.equal(sparseSnapshot.hasSufficientData, false);
  assert.equal(sparseSnapshot.totalGradedInteractions, 0);
  assert.ok(sparseSnapshot.limitedDataNotice && sparseSnapshot.limitedDataNotice.length > 20);
  assert.equal(sparseSnapshot.verifiedWeakTopics.length, 0);
  assert.equal(sparseSnapshot.recommendedPriorityTopic, null);
  assert.ok(sparseSnapshot.factualPromptSummary.includes('DATA ADEQUACY: LIMITED'));

  console.log('3. Verifying real multi-module learner personalisation (including Renal Pathology)...');
  const countsByTopic = new Map<string, typeof INITIAL_QUESTIONS>();
  for (const q of INITIAL_QUESTIONS) {
    const arr = countsByTopic.get(q.topic) || [];
    arr.push(q);
    countsByTopic.set(q.topic, arr);
  }
  const [targetTopicStr, topicQuestions] = Array.from(countsByTopic.entries()).sort(
    (a, b) => b[1].length - a[1].length
  )[0];
  const targetTopic = targetTopicStr as typeof INITIAL_QUESTIONS[0]['topic'];
  const sampleQs = topicQuestions.slice(0, Math.min(4, topicQuestions.length));
  assert.ok(sampleQs.length >= 1, 'Expected questions in bank');

  const populatedAttempts: Record<string, QuestionAttempt> = {};
  for (let i = 0; i < sampleQs.length; i++) {
    const q = sampleQs[i];
    const isCorrect = false; // 0% accuracy -> Critical Weakness
    populatedAttempts[q.id] = {
      userId: 'learner_rich',
      questionId: q.id,
      topic: q.topic,
      selectedIndex: (q.correctIndex + 1) % 5,
      isCorrect,
      attemptCount: 2,
      incorrectCount: 2,
      timeSpentSec: 52,
      bookmarked: i === 0,
      updatedAtMs: Date.now() - 1000 * 60 * 30,
    };
  }

  const sampleExam: ExamSession = {
    id: 'exam_test_1',
    userId: 'learner_rich',
    title: 'ESENeph Practice Sitting',
    mode: 'mock10',
    totalQuestions: 10,
    score: 5,
    percentage: 50,
    durationSec: 420,
    topicStats: {
      [targetTopic]: { correct: 1, total: 4 },
      'Electrolyte disorders': { correct: 4, total: 6 },
    },
    weakTopics: [targetTopic],
    questionIds: sampleQs.map((q) => q.id),
    answers: {},
    createdAtMs: Date.now() - 3600_000,
  };

  const sampleFlashcards: SmartFlashcard[] = [
    {
      id: 'fc_1',
      userId: 'learner_rich',
      topic: targetTopic,
      subtopic: 'Core Mechanism',
      difficulty: 'Advanced',
      front: 'Primary target antigen in primary membranous nephropathy?',
      conciseAnswer: 'PLA2R (phospholipase A2 receptor).',
      detailedExplanation: 'Anti-PLA2R antibodies correlate with immunological disease activity.',
      guidelineAnchor: 'KDIGO 2021 Glomerular Diseases',
      sourceType: 'custom',
      objectiveKey: 'mn_pla2r',
      verificationStatus: 'Verified & Approved',
      isAiGenerated: false,
      bookmarked: false,
      personalNotes: '',
      srs: {
        state: 'relearning',
        stability: 1.2,
        difficulty: 6.5,
        elapsedDays: 1,
        scheduledDays: 1,
        reps: 2,
        lapses: 2,
        dueAtMs: Date.now() - 10_000,
        lastReviewedAtMs: Date.now() - 86400_000,
      },
      createdAtMs: Date.now() - 86400_000,
      updatedAtMs: Date.now() - 3600_000,
    },
  ];

  const sampleReviewLogs: FlashcardReviewLog[] = [
    {
      id: 'rev_1',
      userId: 'learner_rich',
      cardId: 'fc_1',
      topic: targetTopic,
      rating: 'again',
      localDateKey: '2026-11-17',
      reviewedAtMs: Date.now() - 3600_000,
      previousState: 'review',
      nextState: 'relearning',
      scheduledDays: 1,
    },
  ];

  const sampleCaseAttempts: Record<string, CaseAttempt> = {
    rp_case_mn_biopsy_01: {
      userId: 'learner_rich',
      caseId: 'rp_case_mn_biopsy_01',
      caseTitle: 'Membranous Nephropathy Biopsy Case',
      topic: 'Glomerular diseases',
      difficulty: 'Advanced',
      status: 'in_progress',
      unlockedStage: 3,
      completedStages: [1, 2],
      revealedStages: [1, 2, 3],
      stageThreads: {},
      stageDrafts: {},
      rubricScores: {
        diagnosticReasoning: 70,
        investigationSelection: 75,
        managementDecisions: 70,
        guidelineKnowledge: 75,
        patientSafetyMonitoring: 70,
        weightedTotal: 72,
      },
      overallScore: 72,
      learningObjectives: [],
      createdAtMs: Date.now() - 7200_000,
      updatedAtMs: Date.now() - 1800_000,
    },
    case_aki_01: {
      userId: 'learner_rich',
      caseId: 'case_aki_01',
      caseTitle: 'AKI Consultant Case',
      topic: 'AKI and acute kidney disease',
      difficulty: 'Advanced',
      status: 'completed',
      unlockedStage: 6,
      completedStages: [1, 2, 3, 4, 5, 6],
      revealedStages: [1, 2, 3, 4, 5, 6],
      stageThreads: {},
      stageDrafts: {},
      rubricScores: {
        diagnosticReasoning: 80,
        investigationSelection: 80,
        managementDecisions: 82,
        guidelineKnowledge: 82,
        patientSafetyMonitoring: 80,
        weightedTotal: 81,
      },
      overallScore: 81,
      learningObjectives: [],
      createdAtMs: Date.now() - 9200_000,
      updatedAtMs: Date.now() - 2800_000,
    },
  };

  const populatedWeakness = computeIntelligentWeaknessReport({
    questions: INITIAL_QUESTIONS,
    attempts: populatedAttempts,
    examSessions: [sampleExam],
    caseAttempts: sampleCaseAttempts,
    flashcards: sampleFlashcards,
    reviewLogs: sampleReviewLogs,
    curriculum: ESENEPH_CURRICULUM,
  });

  const richSnapshot = buildLearnerPerformanceSnapshot({
    userId: 'learner_rich',
    isAuthenticated: true,
    questions: INITIAL_QUESTIONS,
    attempts: populatedAttempts,
    examSessions: [sampleExam],
    smartFlashcards: sampleFlashcards,
    flashcardReviewLogs: sampleReviewLogs,
    caseAttempts: sampleCaseAttempts,
    clinicalCases: INITIAL_CLINICAL_CASES,
    guidelines: INITIAL_GUIDELINES,
    weaknessReport: populatedWeakness,
  });

  assert.equal(richSnapshot.hasSufficientData, true);
  assert.equal(richSnapshot.limitedDataNotice, null);
  assert.equal(richSnapshot.pathologyCasesStarted, 1);
  assert.equal(richSnapshot.pathologyStagesCompleted, 2);
  assert.equal(richSnapshot.clinicalCasesStarted, 1);
  assert.equal(richSnapshot.clinicalCasesCompleted, 1);
  assert.equal(richSnapshot.dueFlashcardsCount, 1);
  assert.equal(richSnapshot.recommendedPriorityTopic, targetTopic);

  console.log('4. Verifying Adaptive Difficulty transitions...');
  const step1 = computeNextAdaptiveDifficulty({
    currentDifficulty: 'Intermediate',
    adaptiveEnabled: true,
    demonstratedUnderstanding: 'strong',
    previousConsecutiveStrong: 0,
  });
  assert.equal(step1.nextDifficulty, 'Advanced');
  assert.ok(step1.transitionNote?.includes('Intermediate to Advanced'));

  const step2a = computeNextAdaptiveDifficulty({
    currentDifficulty: 'Advanced',
    adaptiveEnabled: true,
    demonstratedUnderstanding: 'strong',
    previousConsecutiveStrong: 0,
  });
  assert.equal(step2a.nextDifficulty, 'Advanced');
  assert.equal(step2a.nextConsecutiveStrong, 1);

  const step2b = computeNextAdaptiveDifficulty({
    currentDifficulty: 'Advanced',
    adaptiveEnabled: true,
    demonstratedUnderstanding: 'strong',
    previousConsecutiveStrong: step2a.nextConsecutiveStrong,
  });
  assert.equal(step2b.nextDifficulty, 'Expert');
  assert.ok(step2b.transitionNote?.includes('Advanced to Expert'));

  const stepDown = computeNextAdaptiveDifficulty({
    currentDifficulty: 'Expert',
    adaptiveEnabled: true,
    demonstratedUnderstanding: 'struggling',
    previousConsecutiveStrong: 0,
  });
  assert.equal(stepDown.nextDifficulty, 'Advanced');
  assert.ok(stepDown.transitionNote?.includes('Expert to Advanced'));

  console.log('5. Verifying conversation creation, mode switching without history loss, & error helper...');
  const conv = createNewTutorConversation({
    userId: 'learner_rich',
    topic: 'Glomerular diseases',
    mode: 'explain',
    difficulty: 'Advanced',
  });
  conv.messages.push({
    id: 'm1',
    role: 'learner',
    content: 'Explain PLA2R monitoring in membranous nephropathy.',
    modeAtTurn: 'explain',
    difficultyAtTurn: 'Advanced',
    topicAtTurn: 'Glomerular diseases',
    timestampMs: Date.now(),
  });
  const switched = { ...conv, mode: 'socratic' as const };
  assert.equal(switched.messages.length, 1);
  assert.equal(switched.mode, 'socratic');

  const errMsg503 = formatGeminiUserError(new Error('503 UNAVAILABLE overloaded'), 'tutor');
  assert.ok(errMsg503.userMessage.includes('preserved'));

  console.log('6. Verifying live /api/tutor/chat endpoint & Gemini structured responses...');
  const badRes = await fetch('http://localhost:3000/api/tutor/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ learnerMessage: '   ', mode: 'explain', topic: 'Glomerular diseases' }),
  });
  assert.equal(badRes.status, 400);

  const validSourceIds = new Set([
    ...INITIAL_GUIDELINES.map((g) => g.id),
    ...INITIAL_TRIALS.map((t) => t.id),
    ...INITIAL_TRIALS.map((t) => `trial_${t.id}`),
  ]);

  const explainRes = await fetch('http://localhost:3000/api/tutor/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mode: 'explain',
      topic: 'Glomerular diseases',
      difficulty: 'Advanced',
      learnerMessage:
        'Explain risk stratification and immunosuppressive therapy selection in primary anti-PLA2R positive membranous nephropathy, including key clinical trials and ESENeph exam traps.',
      conversationHistory: [],
      learnerPerformanceSummary: richSnapshot.factualPromptSummary,
      hasSufficientLearnerData: richSnapshot.hasSufficientData,
      customGuidelines: INITIAL_GUIDELINES,
      customTrials: INITIAL_TRIALS,
      uploadedDocs: [],
    }),
  });
  assert.equal(explainRes.status, 200, `Expected 200 on explain mode, got ${explainRes.status}`);
  const explainData = await explainRes.json();
  assert.ok(typeof explainData.mainExplanation === 'string' && explainData.mainExplanation.length > 150);
  assert.ok(Array.isArray(explainData.suggestedFollowUps) && explainData.suggestedFollowUps.length >= 2);
  assert.ok(Array.isArray(explainData.citedEvidence));
  for (const ev of explainData.citedEvidence) {
    assert.ok(validSourceIds.has(ev.id), `Every cited source ID must exist in Evidence Library: ${ev.id}`);
  }
  console.log(
    `   -> Explain mode OK (${explainData.mainExplanation.length} chars, ${explainData.citedEvidence.length} verified citations)`
  );

  // Test Socratic Learner Answer -> Formative Feedback (without numerical scores)
  const socraticRes = await fetch('http://localhost:3000/api/tutor/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mode: 'socratic',
      topic: 'Electrolyte disorders',
      difficulty: 'Advanced',
      conversationHistory: [
        {
          role: 'tutor',
          modeAtTurn: 'socratic',
          content:
            'Let us examine acute severe hyponatraemia management in chronic alcohol excess.',
          socraticOrFollowUpQuestion:
            'A 58-year-old man with chronic alcohol excess presents with serum sodium 106 mmol/L and confusion. Four hours after hypertonic saline, his sodium rises to 118 mmol/L. What is the immediate priority and underlying osmotic risk?',
        },
      ],
      learnerMessage:
        'He has overcorrected by 12 mmol/L in 4 hours, putting him at high risk of osmotic demyelination syndrome (especially with chronic alcohol excess). I would stop hypertonic saline immediately and administer 5% dextrose water plus desmopressin (DDAVP) to re-lower serum sodium safely toward a <6-8 mmol/L 24-hour target, while also checking and replacing potassium and thiamine.',
      learnerPerformanceSummary: richSnapshot.factualPromptSummary,
      hasSufficientLearnerData: richSnapshot.hasSufficientData,
      customGuidelines: INITIAL_GUIDELINES,
      customTrials: INITIAL_TRIALS,
      uploadedDocs: [],
    }),
  });
  assert.equal(socraticRes.status, 200, `Expected 200 on socratic mode, got ${socraticRes.status}`);
  const socraticData = await socraticRes.json();
  assert.ok(['strong', 'partial', 'struggling'].includes(socraticData.demonstratedUnderstanding));
  assert.ok(socraticData.learningFeedback, 'Expected structured learningFeedback on Socratic answer');
  assert.ok(Array.isArray(socraticData.learningFeedback.understoodCorrectly));
  assert.ok(
    typeof socraticData.learningFeedback.conciseTeachingExplanation === 'string' &&
      socraticData.learningFeedback.conciseTeachingExplanation.length > 20
  );
  assert.ok(
    typeof socraticData.learningFeedback.followUpQuestion === 'string' &&
      socraticData.learningFeedback.followUpQuestion.length > 10
  );
  console.log(
    `   -> Socratic feedback mode OK (demonstratedUnderstanding=${socraticData.demonstratedUnderstanding}, followUpQuestion present)`
  );

  console.log('ALL AI PERSONAL TUTOR VERIFICATION CHECKS PASSED SUCCESSFULLY!');
}

main().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
