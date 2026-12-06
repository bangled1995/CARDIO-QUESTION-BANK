import assert from 'assert';
import fs from 'fs';
import path from 'path';
import {
  revealTutorQuestionInServerSession,
  startServerEcgExamSession,
  submitServerEcgExamSession,
  updateServerEcgExamProgress,
} from '../server/ecgExamService';
import { ECG_PILOT_QUESTION_DRAFTS } from '../src/data/ecgPilotQuestionDrafts';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
  CARDIOLOGY_STORAGE_KEYS,
} from '../src/lib/cardiologyIsolation';
import type { CardiologyQuestionAttempt } from '../src/types/cardiology';
import {
  EMPTY_STRUCTURED_ECG_INTERPRETATION,
  type CardiologyEcgQuestionRecord,
} from '../src/types/ecg';
import { computeAdaptiveEcgRevisionPlan } from '../src/utils/ecgAdaptiveRevision';
import { computeEcgAnalyticsSummary, MIN_MEANINGFUL_ECG_SAMPLE_SIZE } from '../src/utils/ecgAnalytics';
import {
  applyOptionPermutationToSanitizedQuestion,
  buildIntelligentEcgExamSelection,
  buildStructuredEcgVivaEvaluation,
  computeDailyEcgStreak,
  computeRemainingSecondsFromDeadline,
  createDefaultEcgExamConfig,
  detectWithdrawnExamQuestions,
  ECG_EXAM_MODES,
  filterEligibleEcgExamPool,
  isExamSessionExpired,
  remapCanonicalIndexToDisplayed,
  remapSelectedIndexToCanonical,
  scoreEcgExamSession,
  selectDailyEcgChallengeQuestion,
} from '../src/utils/ecgExamEngine';
import { sanitizeEcgQuestionForPreSubmission } from '../src/utils/ecgQuestionGovernance';

let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`  [PASS] ${name}`);
}

console.log('\n=== CARDIOLOGY MASTERCLASS PHASE 3D VERIFICATION SUITE ===\n');

// 1. Isolation & Zero Static Client Bundle Leakage
check('Dedicated Firestore database & cardio_*/cm_* namespaces preserved', () => {
  assert.strictEqual(
    CARDIOLOGY_FIRESTORE_DATABASE_ID,
    'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb'
  );
  assert.strictEqual(CARDIOLOGY_COLLECTIONS.ecgLearnerQuestions, 'cardio_ecg_learner_questions');
  for (const val of Object.values(CARDIOLOGY_COLLECTIONS)) {
    assert(val.startsWith('cardio_'), `Collection ${val} must use cardio_ prefix`);
  }
  for (const val of Object.values(CARDIOLOGY_STORAGE_KEYS)) {
    assert(val.startsWith('cm_'), `Storage key ${val} must use cm_ prefix`);
  }
});

check('Zero client-side imports of ecgPilotQuestionDrafts under src/components, src/utils, or src/context', () => {
  const dirsToScan = [
    path.resolve('src/components'),
    path.resolve('src/utils'),
    path.resolve('src/context'),
  ];
  const offenders: string[] = [];
  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(entry.name)) {
        const txt = fs.readFileSync(full, 'utf8');
        if (txt.includes('ecgPilotQuestionDrafts')) {
          offenders.push(path.relative(process.cwd(), full));
        }
      }
    }
  };
  dirsToScan.forEach(walk);
  assert.deepStrictEqual(offenders, [], `Found forbidden client imports: ${offenders.join(', ')}`);
});

// 2. All 14 Examination Modes & Configuration
check('All 14 ECG Examination Centre modes configured cleanly', () => {
  assert.strictEqual(ECG_EXAM_MODES.length, 14);
  for (const mode of ECG_EXAM_MODES) {
    const cfg = createDefaultEcgExamConfig(mode.id);
    assert.strictEqual(cfg.modeId, mode.id);
    assert(cfg.questionCount >= 1);
  }
});

// 3. Zero-Published Empty State & Incomplete Template Exclusion
check('Zero-published learner pool blocks unpublished drafts and incomplete templates', () => {
  const cfg = createDefaultEcgExamConfig('standard_10');
  const learnerEligibility = filterEligibleEcgExamPool({
    pool: ECG_PILOT_QUESTION_DRAFTS,
    config: cfg,
    allowAdminPreviewDrafts: false,
  });
  assert.strictEqual(learnerEligibility.eligibleQuestions.length, 0);
  assert.strictEqual(learnerEligibility.excludedUnpublishedCount, 60);

  // Admin preview excludes all 20 incomplete measurement templates cleanly
  const adminEligibility = filterEligibleEcgExamPool({
    pool: ECG_PILOT_QUESTION_DRAFTS,
    config: cfg,
    allowAdminPreviewDrafts: true,
  });
  assert.strictEqual(adminEligibility.eligibleQuestions.length, 40);
  assert.strictEqual(adminEligibility.excludedIncompleteTemplatesCount, 20);
  assert(
    adminEligibility.eligibleQuestions.every(
      (q) => q.draftCompletenessStatus === 'complete_draft' && q.ecgDomain !== 'measurement'
    )
  );
});

check('Server startServerEcgExamSession rejects non-admin learner with HTTP 409 when 0 published', () => {
  let threw = false;
  try {
    startServerEcgExamSession({
      userId: 'learner_uid_001',
      isAdminCaller: false,
      allowAdminPreview: true, // learner attempts to forge admin preview flag
      config: createDefaultEcgExamConfig('quick_5'),
    });
  } catch (err) {
    threw = true;
    const statusCode = (err as Error & { statusCode?: number }).statusCode;
    assert.strictEqual(statusCode, 409);
  }
  assert.strictEqual(threw, true);
});

// 4. Intelligent Anti-Repeat Selection + Randomized Option Permutation + Grading
const syntheticPublishedPool: CardiologyEcgQuestionRecord[] = ECG_PILOT_QUESTION_DRAFTS.filter(
  (q) => q.draftCompletenessStatus === 'complete_draft'
).map((q) => ({
  ...q,
  workflowStatus: 'Published',
  published: true,
}));

check('Anti-repeat enforcement prevents duplicate ECG recordings by default and allows opt-in teaching mode', () => {
  const strict = buildIntelligentEcgExamSelection({
    eligiblePool: syntheticPublishedPool,
    requestedCount: 25,
    allowRepeatAssetInTeachingMode: false,
    randomizeQuestionOrder: true,
    randomizeOptionOrder: true,
    seed: 'phase3d_strict_test',
  });
  // Only 20 unique recordings exist in pilot -> capped at 20 with 0 duplicate assets
  assert.strictEqual(strict.selected.length, 20);
  assert.strictEqual(strict.uniqueAssetCount, 20);
  assert.strictEqual(strict.cappedByUniqueRecordings, true);
  assert.strictEqual(new Set(strict.selected.map((q) => q.opaqueWaveformAssetId)).size, 20);

  const teaching = buildIntelligentEcgExamSelection({
    eligiblePool: syntheticPublishedPool,
    requestedCount: 25,
    allowRepeatAssetInTeachingMode: true,
    randomizeQuestionOrder: true,
    randomizeOptionOrder: true,
    seed: 'phase3d_teaching_test',
  });
  assert.strictEqual(teaching.selected.length, 25);
  assert.strictEqual(teaching.cappedByUniqueRecordings, false);
});

check('Option permutation & canonical remapping preserve exact option text and grading accuracy', () => {
  const sample = syntheticPublishedPool[0];
  const sanitized = sanitizeEcgQuestionForPreSubmission(sample, []);
  const perm: [number, number, number, number, number] = [3, 0, 4, 1, 2];
  const permuted = applyOptionPermutationToSanitizedQuestion(sanitized, perm);
  assert.strictEqual(permuted.options[0], sanitized.options[3]);
  assert.strictEqual(permuted.options[1], sanitized.options[0]);
  const displayedCorrect = remapCanonicalIndexToDisplayed(sample.correctIndex, perm);
  assert(displayedCorrect !== null);
  assert.strictEqual(remapSelectedIndexToCanonical(displayedCorrect!, perm), sample.correctIndex);
  assert.strictEqual(permuted.options[displayedCorrect!], sample.options[sample.correctIndex]);
});

// 5. Server Session Security, Zero Premature Disclosure, Timer Persistence & Auto-Submit
check('Server exam session strips all answer keys, blocks exam-mode reveal (403), persists deadline, and grades accurately', () => {
  const examConfig = createDefaultEcgExamConfig('quick_5');
  examConfig.deliveryMode = 'exam';
  examConfig.timed = true;
  examConfig.durationMinutes = 8;

  const started = startServerEcgExamSession({
    userId: 'learner_exam_user',
    isAdminCaller: false,
    config: examConfig,
    externalQuestionPool: syntheticPublishedPool,
  });

  // Zero answer disclosure check on serialized session payload
  const serialized = JSON.stringify(started.session);
  assert(!serialized.includes('correctIndex'), 'Active exam session must not contain correctIndex');
  assert(
    !serialized.includes('correctAnswerExplanation'),
    'Active exam session must not contain correctAnswerExplanation'
  );
  assert(
    !serialized.includes('incorrectOptionExplanations'),
    'Active exam session must not contain incorrectOptionExplanations'
  );
  assert(
    !serialized.includes('structuredEcgInterpretation'),
    'Active exam session must not contain structuredEcgInterpretation'
  );

  // Persisted deadline timer check across simulated page reload (3 minutes later)
  const reloadNow = started.session.startedAtMs + 180_000;
  const remainingAfterReload = computeRemainingSecondsFromDeadline(
    started.session.deadlineMs,
    reloadNow
  );
  assert.strictEqual(remainingAfterReload, 300);
  assert.strictEqual(isExamSessionExpired(started.session, reloadNow), false);
  assert.strictEqual(isExamSessionExpired(started.session, started.session.deadlineMs! + 1000), true);

  // Premature reveal MUST fail with HTTP 403 in Exam Mode
  const firstQId = started.session.questionIds[0];
  let revealBlocked = false;
  try {
    revealTutorQuestionInServerSession({
      sessionId: started.session.sessionId,
      userId: 'learner_exam_user',
      isAdminCaller: false,
      questionId: firstQId,
      selectedDisplayIndex: 0,
    });
  } catch (err) {
    revealBlocked = true;
    assert.strictEqual((err as Error & { statusCode?: number }).statusCode, 403);
  }
  assert.strictEqual(revealBlocked, true);

  // Interrupted session resume / progress update
  const updated = updateServerEcgExamProgress({
    sessionId: started.session.sessionId,
    userId: 'learner_exam_user',
    isAdminCaller: false,
    currentIndex: 2,
    selectedDisplayAnswers: { [firstQId]: 0 },
    confidenceByQuestion: { [firstQId]: 'low' },
    flaggedIds: [firstQId],
  });
  assert.strictEqual(updated.status, 'in_progress');
  assert.strictEqual(updated.expired, false);

  // Auto-submit on expiry
  const submitted = submitServerEcgExamSession({
    sessionId: started.session.sessionId,
    userId: 'learner_exam_user',
    isAdminCaller: false,
    autoExpired: true,
    selectedDisplayAnswers: { [firstQId]: 0 },
    timeSpentByQuestionSec: { [firstQId]: 45 },
  });
  assert.strictEqual(submitted.session.status, 'expired');
  assert.strictEqual(submitted.resultSummary.totalQuestions, 5);
  assert.strictEqual(submitted.resultSummary.scoredQuestions, 5);
  assert(
    submitted.resultSummary.disclaimer.includes('does not represent an official EECC'),
    'Result disclaimer must explicitly reject fabricated pass marks'
  );
  // Zero invented passMark / passProbability keys
  assert(!('passMark' in submitted.resultSummary));
  assert(!('passProbability' in submitted.resultSummary));
});

check('Tutor Mode permits per-question reveal after selection', () => {
  const tutorCfg = createDefaultEcgExamConfig('quick_5');
  tutorCfg.deliveryMode = 'tutor';
  tutorCfg.timed = false;
  const started = startServerEcgExamSession({
    userId: 'learner_tutor_user',
    isAdminCaller: false,
    config: tutorCfg,
    externalQuestionPool: syntheticPublishedPool,
  });
  const firstQId = started.session.questionIds[0];
  const revealed = revealTutorQuestionInServerSession({
    sessionId: started.session.sessionId,
    userId: 'learner_tutor_user',
    isAdminCaller: false,
    questionId: firstQId,
    selectedDisplayIndex: 0,
  });
  assert.strictEqual(revealed.questionId, firstQId);
  assert(revealed.correctAnswerExplanation.length > 20);
});

// 6. Withdrawn Question Handling Mid-Exam & Unvalidated Measurement Safety
check('Withdrawn question mid-exam excluded safely from scoring denominator', () => {
  const q1 = syntheticPublishedPool[0];
  const q2 = syntheticPublishedPool[1];
  const withdrawnSet = detectWithdrawnExamQuestions([q1.id, q2.id], {
    [q1.id]: { published: true, workflowStatus: 'Published' },
    [q2.id]: { published: false, workflowStatus: 'Withdrawn' },
  });
  assert.deepStrictEqual(withdrawnSet, [q2.id]);

  const summary = scoreEcgExamSession({
    session: {
      sessionId: 'sess_withdrawn_test',
      modeId: 'quick_5',
      title: 'Withdrawn Item Test',
      startedAtMs: Date.now() - 90_000,
      questionIds: [q1.id, q2.id],
      optionOrders: {
        [q1.id]: [0, 1, 2, 3, 4],
        [q2.id]: [0, 1, 2, 3, 4],
      },
      selectedDisplayAnswers: {
        [q1.id]: q1.correctIndex,
        [q2.id]: (q2.correctIndex + 1) % 5,
      },
      measurementInputs: {},
      timeSpentByQuestionSec: { [q1.id]: 60, [q2.id]: 30 },
      withdrawnQuestionIds: withdrawnSet,
      isAdminPreview: false,
    },
    fullQuestionsById: {
      [q1.id]: q1,
      [q2.id]: q2,
    },
  });
  assert.strictEqual(summary.totalQuestions, 2);
  assert.strictEqual(summary.scoredQuestions, 1);
  assert.strictEqual(summary.withdrawnCount, 1);
  assert.strictEqual(summary.correctCount, 1);
  assert.strictEqual(summary.percentageScore, 100);
});

// 7. 15-Metric ECG Analytics + Sample Size Threshold (< 5 Insufficient Data)
check('15-metric ECG Analytics handles empty state honestly and enforces n < 5 insufficient-data flag', () => {
  const empty = computeEcgAnalyticsSummary({});
  assert.strictEqual(empty.overall.attempted, 0);
  assert.strictEqual(empty.overall.accuracyPct, null);
  assert.strictEqual(empty.overall.insufficientData, true);
  assert.strictEqual(empty.uniqueRecordingsAttempted, 0);
  assert.strictEqual(empty.studyConsistency.activeStudyDays, 0);

  const now = Date.UTC(2026, 10, 30, 12, 0, 0);
  const attempts: Record<string, CardiologyQuestionAttempt> = {};
  for (let i = 0; i < 6; i += 1) {
    const isMi = i < 4;
    attempts[`q_${i}`] = {
      questionId: `q_${i}`,
      topic: isMi ? 'Acute coronary syndromes' : 'Arrhythmias',
      subcategory: isMi ? 'STEMI' : 'Atrial fibrillation',
      difficulty: i < 3 ? 'Advanced' : 'Specialist / Board Examination',
      guidelineFramework: i % 2 === 0 ? 'ESC' : 'ACC/AHA',
      modality: 'ecg',
      ecgDomain: i === 5 ? 'management' : 'diagnosis',
      ecgCategory: isMi
        ? 'Myocardial infarction / ischaemic abnormality'
        : 'Atrial fibrillation / atrial flutter',
      linkedEcgCaseId: `case_${i % 4}`,
      selectedIndex: 0,
      isCorrect: i !== 1,
      timeSpentSec: 90 + i * 10,
      confidenceLevel: i === 1 ? 'low' : 'high',
      bookmarked: false,
      flagged: false,
      attemptCount: 1,
      incorrectCount: i === 1 ? 1 : 0,
      updatedAtMs: now - (i % 3) * 86_400_000,
    };
  }
  const summary = computeEcgAnalyticsSummary(attempts, now);
  assert.strictEqual(summary.minMeaningfulSampleSize, MIN_MEANINGFUL_ECG_SAMPLE_SIZE);
  assert.strictEqual(summary.overall.attempted, 6);
  assert.strictEqual(summary.overall.insufficientData, false);
  assert.strictEqual(summary.ischaemia.attempted, 4);
  assert.strictEqual(summary.ischaemia.insufficientData, true); // n = 4 < 5
  assert.strictEqual(summary.rhythm.attempted, 2);
  assert.strictEqual(summary.uniqueRecordingsAttempted, 4);
  assert.strictEqual(summary.studyConsistency.currentStreakDays, 3);
  assert.strictEqual(summary.byGuidelineFramework.ESC.attempted, 3);
  assert.strictEqual(summary.byGuidelineFramework['ACC/AHA'].attempted, 3);
});

// 8. Daily ECG Challenge Determinism & Streak
check('Daily ECG Challenge is deterministic per UTC date key and returns null for 0 published', () => {
  assert.strictEqual(selectDailyEcgChallengeQuestion([], '2026-11-30'), null);
  const pick1 = selectDailyEcgChallengeQuestion(syntheticPublishedPool, '2026-11-30');
  const pick2 = selectDailyEcgChallengeQuestion(syntheticPublishedPool, '2026-11-30');
  assert(pick1 !== null && pick2 !== null);
  assert.strictEqual(pick1!.id, pick2!.id);

  const streak = computeDailyEcgStreak(
    [
      {
        dateKey: '2026-11-28',
        questionId: 'q1',
        linkedEcgCaseId: 'case_1',
        ecgCaseCode: 'CM-001',
        completedAtIso: '2026-11-28T10:00:00Z',
        selectedIndex: 0,
        isCorrect: true,
        timeSpentSec: 60,
      },
      {
        dateKey: '2026-11-29',
        questionId: 'q2',
        linkedEcgCaseId: 'case_2',
        ecgCaseCode: 'CM-002',
        completedAtIso: '2026-11-29T10:00:00Z',
        selectedIndex: 0,
        isCorrect: true,
        timeSpentSec: 50,
      },
      {
        dateKey: '2026-11-30',
        questionId: 'q3',
        linkedEcgCaseId: 'case_3',
        ecgCaseCode: 'CM-003',
        completedAtIso: '2026-11-30T10:00:00Z',
        selectedIndex: 0,
        isCorrect: false,
        timeSpentSec: 70,
      },
    ],
    '2026-11-30'
  );
  assert.strictEqual(streak.currentStreak, 3);
  assert.strictEqual(streak.longestStreak, 3);
});

// 9. Structured ECG Viva Evaluation
check('Structured ECG Viva grades validated numeric criteria and never fabricates unvalidated measurement ground truth', () => {
  const questionWithValidatedHr: CardiologyEcgQuestionRecord = {
    ...syntheticPublishedPool[0],
    measurementChallenge: {
      parameter: 'heart_rate',
      targetLead: 'II',
      unit: 'bpm',
      instruction: 'Measure HR',
      referenceValue: 75,
      toleranceAbs: 5,
      specialistReferenceValidated: true,
      clinicalInterpretationGuidance: 'Standard resting sinus rate 60-100 bpm.',
    },
  };
  const viva = buildStructuredEcgVivaEvaluation({
    question: questionWithValidatedHr,
    learnerInterpretation: {
      ...EMPTY_STRUCTURED_ECG_INTERPRETATION,
      heartRate: '74 bpm',
      rhythm: 'Normal sinus rhythm',
      finalInterpretation: 'Normal 12-lead ECG',
      nextManagementStep: 'Clinical correlation and routine follow-up',
    },
    timeSpentSec: 120,
    selfRatings: { rhythm: 'accurate', finalInterpretation: 'partial' },
  });
  assert.strictEqual(viva.criteria.length, 17);
  assert.strictEqual(viva.deterministicCriteriaCount, 1);
  assert.strictEqual(viva.deterministicPassedCount, 1);
  const hrCrit = viva.criteria.find((c) => c.field === 'heartRate');
  assert(hrCrit && hrCrit.gradingType === 'deterministic_numeric' && hrCrit.deterministicPassed === true);
  const rhythmCrit = viva.criteria.find((c) => c.field === 'rhythm');
  assert(rhythmCrit && rhythmCrit.gradingType === 'self_assessment_rubric');
});

// 10. Deterministic Adaptive ECG Revision (7 Signals)
check('Adaptive ECG Revision prioritizes previously incorrect, low-confidence, overdue, and slow items', () => {
  const now = Date.UTC(2026, 10, 30, 12, 0, 0);
  const candidates = syntheticPublishedPool.slice(0, 6).map((q) => ({
    id: q.id,
    linkedEcgCaseId: q.linkedEcgCaseId,
    opaqueWaveformAssetId: q.opaqueWaveformAssetId,
    ecgCaseCode: q.ecgCaseCode,
    ecgCategory: q.ecgCategory,
    ecgDomain: q.ecgDomain,
    difficulty: q.difficulty,
    estimatedTimeSec: 120,
  }));
  const targetId = candidates[2].id;
  const plan = computeAdaptiveEcgRevisionPlan({
    eligibleQuestions: candidates,
    attemptsMap: {
      [targetId]: {
        questionId: targetId,
        topic: 'Arrhythmias',
        subcategory: 'ECG',
        difficulty: 'Advanced',
        guidelineFramework: 'ESC',
        modality: 'ecg',
        ecgDomain: candidates[2].ecgDomain,
        ecgCategory: candidates[2].ecgCategory,
        linkedEcgCaseId: candidates[2].linkedEcgCaseId,
        selectedIndex: 1,
        isCorrect: false,
        timeSpentSec: 260, // > 1.5x 120s
        confidenceLevel: 'low',
        bookmarked: false,
        flagged: false,
        attemptCount: 1,
        incorrectCount: 1,
        updatedAtMs: now - 5 * 86_400_000, // overdue
      },
    },
    nowMs: now,
  });
  assert.strictEqual(plan.recommendedItems[0].questionId, targetId);
  assert(plan.recommendedItems[0].reasons.includes('previously_incorrect'));
  assert(plan.recommendedItems[0].reasons.includes('low_confidence'));
  assert(plan.recommendedItems[0].reasons.includes('slow_interpretation'));
  assert(plan.recommendedItems[0].reasons.includes('overdue_spaced_repetition'));
  assert(plan.lowConfidenceCount >= 1);
  assert(plan.slowInterpretationCount >= 1);
});

// 11. Firestore Rules Security Hardening Verification
check('firestore.rules separates cardio_ecg_learner_questions and locks ECG cardio_questions to admin', () => {
  const rules = fs.readFileSync(path.resolve('firestore.rules'), 'utf8');
  assert(rules.includes('match /cardio_ecg_learner_questions/{questionId}'));
  assert(rules.includes('match /ecgExamSessions/{sessionId}'));
  assert(rules.includes('match /dailyEcgChallenges/{dateKey}'));
  assert(rules.includes("existing().modality != 'ecg'"));
});

console.log(`\nALL ${passed} PHASE 3D VERIFICATION CHECKS PASSED!\n`);
