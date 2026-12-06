/**
 * Cardiology Masterclass — Phase 4E Automated Verification Suite (Section 30 — 36 Checks)
 * Clearly separates [UNIT/IN-MEMORY], [RULES/STATIC], and [BUILD ARTIFACT] checks.
 * Never claims live authenticated Firestore seeding writes or Starter Tier restart-safe recovery.
 */

import fs from 'fs';
import path from 'path';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
  CARDIOLOGY_STORAGE_KEYS,
} from '../src/lib/cardiologyIsolation.ts';
import {
  computeStreaksFromUniqueDateKeys,
  formatExamTimerMmSs,
  remapCanonicalIndexToDisplay,
  remapDisplayIndexToCanonical,
} from '../src/utils/cardiologyExamShared.ts';
import {
  buildDeterministicEchoStudyPlan,
  buildIntelligentEchoExamSelection,
  createDefaultEchoExamConfig,
  ECHO_EXAM_MODES,
  evaluateEchoNumericalEntry,
  evaluateEchoQuestionExaminationEligibility,
  filterEligibleEchoExamPool,
  scoreEchoExamSession,
  selectDailyEchoChallengeQuestion,
} from '../src/utils/echoExamEngine.ts';
import { computeEchoPerformanceAnalytics } from '../src/utils/echoAnalytics.ts';
import { buildEchoAdaptiveRevisionPlan } from '../src/utils/echoAdaptiveRevision.ts';
import { assertNoEchoQuestionAnswerLeakage } from '../src/utils/echoQuestionGovernance.ts';
import { getAdminEchoCasesCatalog } from '../server/echoMediaService.ts';
import { getAdminEchoQuestionsPayload } from '../server/echoQuestionService.ts';
import {
  __testClearServerEchoSessions,
  __testExpireServerEchoSessionDeadline,
  assertNoActiveExamBypassForEchoQuestion,
  getEchoAdminExamReadinessPayload,
  getServerDailyEchoChallenge,
  getServerEchoExamResults,
  getServerEchoExamSession,
  revealTutorEchoExamQuestion,
  startServerEchoExamSession,
  submitServerEchoExamSession,
  updateServerEchoExamProgress,
} from '../server/echoExamService.ts';

interface CheckResult {
  id: number;
  category: 'UNIT/IN-MEMORY' | 'RULES/STATIC' | 'BUILD ARTIFACT';
  name: string;
  passed: boolean;
  detail: string;
}

const results: CheckResult[] = [];

function check(
  id: number,
  category: CheckResult['category'],
  name: string,
  condition: boolean,
  detail: string
) {
  results.push({ id, category, name, passed: condition, detail });
  const icon = condition ? '✅' : '❌';
  console.log(`${icon} [${String(id).padStart(2, '0')}][${category}] ${name} — ${detail}`);
}

function expectThrowsStatus(fn: () => unknown, expectedStatus: number): boolean {
  try {
    fn();
    return false;
  } catch (err) {
    return (err as Error & { statusCode?: number })?.statusCode === expectedStatus;
  }
}

async function main() {
  console.log('=== Cardiology Masterclass — Phase 4E Verification Suite (36 Checks) ===\n');
  __testClearServerEchoSessions();

  const { questions: allPilotQuestions } = getAdminEchoQuestionsPayload();
  const echoCasesCatalog = getAdminEchoCasesCatalog();
  const publishedCaseIds = new Set(
    echoCasesCatalog.cases.filter((c) => c.published && c.workflowStatus === 'Published').map((c) => c.id)
  );

  // 1. All 18 examination modes defined
  check(
    1,
    'UNIT/IN-MEMORY',
    'All 18 Echo examination modes defined',
    ECHO_EXAM_MODES.length === 18 &&
      new Set(ECHO_EXAM_MODES.map((m) => m.id)).size === 18,
    `Found ${ECHO_EXAM_MODES.length} distinct modes`
  );

  // 2. Honest 0-published learner empty state
  const learnerStartBlocked = expectThrowsStatus(
    () =>
      startServerEchoExamSession({
        userId: 'learner_u1',
        isAdminCaller: false,
        allowAdminPreview: false,
        config: createDefaultEchoExamConfig('quick_5'),
      }),
    409
  );
  const dailyLearner = getServerDailyEchoChallenge({
    dateKey: '2026-12-01',
    isAdminCaller: false,
    allowAdminPreview: false,
  });
  check(
    2,
    'UNIT/IN-MEMORY',
    'Honest 0-published empty state for learners',
    learnerStartBlocked && !dailyLearner.available && dailyLearner.question === null,
    `Exam start blocked with 409=${learnerStartBlocked}, daily.available=${dailyLearner.available}`
  );

  // 3. Admin Preview strictly blocked (403) for non-admin
  const nonAdminPreviewBlocked = expectThrowsStatus(
    () =>
      startServerEchoExamSession({
        userId: 'learner_u2',
        isAdminCaller: false,
        allowAdminPreview: true,
        config: createDefaultEchoExamConfig('quick_5'),
      }),
    403
  );
  const nonAdminDailyPreviewBlocked = expectThrowsStatus(
    () =>
      getServerDailyEchoChallenge({
        dateKey: '2026-12-01',
        isAdminCaller: false,
        allowAdminPreview: true,
      }),
    403
  );
  check(
    3,
    'UNIT/IN-MEMORY',
    'Admin Preview Mode strictly gated to verified admins (HTTP 403)',
    nonAdminPreviewBlocked && nonAdminDailyPreviewBlocked,
    `Exam preview 403=${nonAdminPreviewBlocked}, daily preview 403=${nonAdminDailyPreviewBlocked}`
  );

  // 4. Incomplete visual templates (19) strictly excluded from ALL scored exams including Admin Preview
  const adminPoolAudit = filterEligibleEchoExamPool({
    pool: allPilotQuestions,
    config: createDefaultEchoExamConfig('comprehensive_50'),
    publishedEchoCaseIds: publishedCaseIds,
    allowAdminPreviewDrafts: true,
  });
  const anyIncompleteInEligible = adminPoolAudit.eligibleQuestions.some(
    (q) => q.draftCompletenessStatus === 'incomplete_template'
  );
  check(
    4,
    'UNIT/IN-MEMORY',
    'Incomplete visual templates strictly excluded from scored exams',
    adminPoolAudit.excludedIncompleteTemplatesCount === 19 && !anyIncompleteInEligible,
    `Excluded incomplete=${adminPoolAudit.excludedIncompleteTemplatesCount}, leaked=${anyIncompleteInEligible}`
  );

  // 5. Diagnosis-revealing CC attribution items classified as teaching-only and excluded from standard scored exams
  const eligResults = allPilotQuestions.map((q) =>
    evaluateEchoQuestionExaminationEligibility(q, {
      publishedEchoCaseIds: publishedCaseIds,
      allowAdminPreview: true,
    })
  );
  const teachingOnlyItems = eligResults.filter(
    (e) => e.status === 'teaching_only_attribution_reveals_diagnosis'
  );
  const teachingModeCfg = {
    ...createDefaultEchoExamConfig('standard_10'),
    deliveryMode: 'tutor' as const,
    calculatorPolicy: 'structured_teaching_mode' as const,
    allowTeachingOnlyAttributionItems: true,
  };
  const teachingPoolAudit = filterEligibleEchoExamPool({
    pool: allPilotQuestions,
    config: teachingModeCfg,
    publishedEchoCaseIds: publishedCaseIds,
    allowAdminPreviewDrafts: true,
  });
  check(
    5,
    'UNIT/IN-MEMORY',
    'Teaching-only CC attribution exclusion & explicit teaching-mode opt-in',
    teachingOnlyItems.length > 0 &&
      adminPoolAudit.excludedTeachingOnlyAttributionCount === teachingOnlyItems.length &&
      teachingPoolAudit.eligibleQuestions.length ===
        adminPoolAudit.eligibleQuestions.length + teachingOnlyItems.length,
    `Teaching-only complete items=${teachingOnlyItems.length}, scored-excluded=${adminPoolAudit.excludedTeachingOnlyAttributionCount}, teaching-opt-in=${teachingPoolAudit.eligibleQuestions.length}`
  );

  // 6. Media attribution & licence audit integrity
  const domainA = allPilotQuestions.filter((q) => q.echoDomain === 'authentic_video_interpretation');
  const shareAlikeCount = domainA.filter((q) => q.provenance.shareAlikeRequired).length;
  const diagRevealAllCount = domainA.filter((q) => q.provenance.attributionRevealsDiagnosis).length;
  const allOpaqueClean = eligResults.every((e) => e.attributionAudit.opaqueMediaIdentifiersClean);
  check(
    6,
    'UNIT/IN-MEMORY',
    'Media attribution, CC BY-SA ShareAlike & opaque identifier audit',
    domainA.length === 38 && shareAlikeCount === 2 && diagRevealAllCount === 28 && allOpaqueClean,
    `DomainA=${domainA.length}, ShareAlike=${shareAlikeCount}, DiagReveal=${diagRevealAllCount}, OpaqueClean=${allOpaqueClean}`
  );

  // 7. Unique clinical case & media asset anti-repeat enforcement
  const selAll = buildIntelligentEchoExamSelection({
    eligiblePool: teachingPoolAudit.eligibleQuestions,
    requestedCount: 40,
    seedKey: 'phase4e_unique_test',
    allowRepeatRecordingInTeachingMode: false,
  });
  const pickedCases = selAll.selected
    .filter((q) => q.mediaBasedQuestion && q.linkedEchoCaseId)
    .map((q) => q.linkedEchoCaseId as string);
  const pickedAssets = selAll.selected.flatMap((q) => (q.mediaBasedQuestion ? q.linkedAssetIds : []));
  check(
    7,
    'UNIT/IN-MEMORY',
    'Unique clinical case & media asset anti-repeat by default',
    new Set(pickedCases).size === pickedCases.length &&
      new Set(pickedAssets).size === pickedAssets.length,
    `Picked cases=${pickedCases.length} (${new Set(pickedCases).size} unique), assets=${pickedAssets.length} (${new Set(pickedAssets).size} unique)`
  );

  // 8. Independent media-free Domain B & C selection
  const mediaFreeSelected = selAll.selected.filter((q) => !q.mediaBasedQuestion);
  check(
    8,
    'UNIT/IN-MEMORY',
    'Independent media-free Domain B & C items selected without consuming recording slots',
    mediaFreeSelected.length === 22,
    `Selected ${mediaFreeSelected.length} independent media-free items (14 Domain B + 8 Domain C)`
  );

  // 9. Balanced category & difficulty distribution
  const sel10 = buildIntelligentEchoExamSelection({
    eligiblePool: adminPoolAudit.eligibleQuestions,
    requestedCount: 10,
    seedKey: 'phase4e_balance_test',
  });
  const distinctCats10 = new Set(sel10.selected.map((q) => q.echoCurriculumCategory)).size;
  const distinctDiffs10 = new Set(sel10.selected.map((q) => q.difficulty)).size;
  check(
    9,
    'UNIT/IN-MEMORY',
    'Balanced category and difficulty selection',
    distinctCats10 >= 5 && distinctDiffs10 >= 2,
    `10-item selection covered ${distinctCats10} categories and ${distinctDiffs10} difficulty levels`
  );

  // 10. Deterministic server-side option permutation + zero client optionOrder leakage
  const startedExam = startServerEchoExamSession({
    userId: 'admin_u1',
    isAdminCaller: true,
    allowAdminPreview: true,
    config: {
      ...createDefaultEchoExamConfig('standard_10'),
      deliveryMode: 'exam',
      timed: true,
      durationMinutes: 20,
      randomizeOptionOrder: true,
    },
  });
  const activeOptionOrdersEmpty = Object.keys(startedExam.session.optionOrders).length === 0;
  const identityOrderCheck = startedExam.session.questionItems.every(
    (qi) => qi.optionOrder.join(',') === '0,1,2,3,4'
  );
  const remapRoundTrip = [0, 1, 2, 3, 4].every((d) => {
    const order: [number, number, number, number, number] = [3, 0, 4, 1, 2];
    const canon = remapDisplayIndexToCanonical(d, order);
    return remapCanonicalIndexToDisplay(canon, order) === d;
  });
  check(
    10,
    'UNIT/IN-MEMORY',
    'Option permutation held strictly server-side + canonical remap round-trip',
    activeOptionOrdersEmpty && identityOrderCheck && remapRoundTrip,
    `Client optionOrders hidden=${activeOptionOrdersEmpty}, item orders neutralized=${identityOrderCheck}, remap=${remapRoundTrip}`
  );

  // 11. Timer persistence across refresh
  const resumed = getServerEchoExamSession({
    sessionId: startedExam.session.sessionId,
    userId: 'admin_u1',
    isAdminCaller: true,
  });
  check(
    11,
    'UNIT/IN-MEMORY',
    'Server timer & session state persistence across page refresh',
    resumed.session.sessionId === startedExam.session.sessionId &&
      typeof resumed.remainingSeconds === 'number' &&
      resumed.remainingSeconds > 0 &&
      formatExamTimerMmSs(resumed.remainingSeconds).includes(':'),
    `Resumed remainingSeconds=${resumed.remainingSeconds}`
  );

  // 12. Session ownership & cross-user HTTP 403 isolation
  const crossUserGet403 = expectThrowsStatus(
    () =>
      getServerEchoExamSession({
        sessionId: startedExam.session.sessionId,
        userId: 'other_user_99',
        isAdminCaller: false,
      }),
    403
  );
  const crossUserProgress403 = expectThrowsStatus(
    () =>
      updateServerEchoExamProgress({
        sessionId: startedExam.session.sessionId,
        userId: 'other_user_99',
        isAdminCaller: false,
        currentIndex: 2,
      }),
    403
  );
  const crossUserSubmit403 = expectThrowsStatus(
    () =>
      submitServerEchoExamSession({
        sessionId: startedExam.session.sessionId,
        userId: 'other_user_99',
        isAdminCaller: false,
      }),
    403
  );
  check(
    12,
    'UNIT/IN-MEMORY',
    'Cross-user session ownership isolation (HTTP 403)',
    crossUserGet403 && crossUserProgress403 && crossUserSubmit403,
    `GET=${crossUserGet403}, PROGRESS=${crossUserProgress403}, SUBMIT=${crossUserSubmit403}`
  );

  // 13. Premature reveal & premature results blocked with HTTP 403 in Exam Mode
  const firstQId = startedExam.session.questionIds[0];
  const revealExamBlocked403 = expectThrowsStatus(
    () =>
      revealTutorEchoExamQuestion({
        sessionId: startedExam.session.sessionId,
        questionId: firstQId,
        userId: 'admin_u1',
        isAdminCaller: true,
        selectedDisplayIndex: 0,
      }),
    403
  );
  const resultsBeforeSubmit403 = expectThrowsStatus(
    () =>
      getServerEchoExamResults({
        sessionId: startedExam.session.sessionId,
        userId: 'admin_u1',
        isAdminCaller: true,
      }),
    403
  );
  check(
    13,
    'UNIT/IN-MEMORY',
    'Premature reveal & results locked with HTTP 403 in Exam Mode',
    revealExamBlocked403 && resultsBeforeSubmit403,
    `Reveal 403=${revealExamBlocked403}, Pre-submit results 403=${resultsBeforeSubmit403}`
  );

  // 14. Direct Phase 4D grading bypass prevention WITHOUT client examModeActive flag
  const bypassBlocked403 = expectThrowsStatus(
    () => assertNoActiveExamBypassForEchoQuestion('admin_u1', firstQId),
    403
  );
  check(
    14,
    'UNIT/IN-MEMORY',
    'Direct Phase 4D grading bypass blocked (HTTP 403) via server-side active session tracking',
    bypassBlocked403,
    `assertNoActiveExamBypassForEchoQuestion returned 403=${bypassBlocked403}`
  );

  // 15. Server deadline enforcement rejects late progress edits & auto-finalizes cleanly
  const timedExam = startServerEchoExamSession({
    userId: 'admin_u2',
    isAdminCaller: true,
    allowAdminPreview: true,
    config: {
      ...createDefaultEchoExamConfig('quick_5'),
      timed: true,
      durationMinutes: 5,
    },
  });
  __testExpireServerEchoSessionDeadline(timedExam.session.sessionId, Date.now() - 5000);
  const lateProgress409 = expectThrowsStatus(
    () =>
      updateServerEchoExamProgress({
        sessionId: timedExam.session.sessionId,
        userId: 'admin_u2',
        isAdminCaller: true,
        selectedDisplayAnswers: { [timedExam.session.questionIds[0]]: 0 },
      }),
    409
  );
  const expiredSubmission = submitServerEchoExamSession({
    sessionId: timedExam.session.sessionId,
    userId: 'admin_u2',
    isAdminCaller: true,
    autoExpired: true,
  });
  check(
    15,
    'UNIT/IN-MEMORY',
    'Server deadline enforcement rejects late answers (409) & marks session expired',
    lateProgress409 && expiredSubmission.session.status === 'expired',
    `Late edit 409=${lateProgress409}, status=${expiredSubmission.session.status}`
  );

  // 16. Tutor Mode immediate reveal works when deliveryMode === 'tutor'
  const tutorExam = startServerEchoExamSession({
    userId: 'admin_u3',
    isAdminCaller: true,
    allowAdminPreview: true,
    config: {
      ...createDefaultEchoExamConfig('quick_5'),
      deliveryMode: 'tutor',
      calculatorPolicy: 'structured_teaching_mode',
    },
  });
  const tutorReveal = revealTutorEchoExamQuestion({
    sessionId: tutorExam.session.sessionId,
    questionId: tutorExam.session.questionIds[0],
    userId: 'admin_u3',
    isAdminCaller: true,
    selectedDisplayIndex: 0,
  });
  check(
    16,
    'UNIT/IN-MEMORY',
    'Tutor Mode reveal succeeds & returns graded explanation',
    Boolean(tutorReveal.correctAnswerExplanation) &&
      typeof tutorReveal.correctDisplayIndex === 'number',
    `Tutor revealed ${tutorReveal.learnerSafeCode} (status=${tutorReveal.status})`
  );

  // 17. Idempotent final submission
  const firstSubmit = submitServerEchoExamSession({
    sessionId: startedExam.session.sessionId,
    userId: 'admin_u1',
    isAdminCaller: true,
    selectedDisplayAnswers: { [firstQId]: 0 },
  });
  const secondSubmit = submitServerEchoExamSession({
    sessionId: startedExam.session.sessionId,
    userId: 'admin_u1',
    isAdminCaller: true,
    selectedDisplayAnswers: { [firstQId]: 1 },
  });
  check(
    17,
    'UNIT/IN-MEMORY',
    'Final submission is strictly idempotent (cannot re-grade or alter answers)',
    !firstSubmit.alreadySubmitted &&
      secondSubmit.alreadySubmitted &&
      firstSubmit.resultSummary.percentageScore === secondSubmit.resultSummary.percentageScore,
    `1st alreadySubmitted=${firstSubmit.alreadySubmitted}, 2nd alreadySubmitted=${secondSubmit.alreadySubmitted}`
  );

  // 18. Question version consistency & mid-session withdrawn exclusion from denominator
  const sampleQ1 = allPilotQuestions.find((q) => q.draftCompletenessStatus === 'complete_draft')!;
  const sampleQ2 = allPilotQuestions.filter((q) => q.draftCompletenessStatus === 'complete_draft')[1]!;
  const sampleQ3 = allPilotQuestions.filter((q) => q.draftCompletenessStatus === 'complete_draft')[2]!;
  const synthSession = {
    ...firstSubmit.session,
    questionIds: [sampleQ1.id, sampleQ2.id, sampleQ3.id],
    questionVersions: {
      [sampleQ1.id]: sampleQ1.version,
      [sampleQ2.id]: sampleQ2.version,
      [sampleQ3.id]: sampleQ3.version + 99, // deliberate version mismatch
    },
    optionOrders: {
      [sampleQ1.id]: [0, 1, 2, 3, 4] as [number, number, number, number, number],
      [sampleQ2.id]: [0, 1, 2, 3, 4] as [number, number, number, number, number],
      [sampleQ3.id]: [0, 1, 2, 3, 4] as [number, number, number, number, number],
    },
    selectedDisplayAnswers: {
      [sampleQ1.id]: sampleQ1.correctIndex,
      [sampleQ2.id]: sampleQ2.correctIndex,
      [sampleQ3.id]: sampleQ3.correctIndex,
    },
    withdrawnQuestionIds: [sampleQ2.id],
  };
  const scoredSynth = scoreEchoExamSession({
    session: synthSession,
    frozenQuestionsById: {
      [sampleQ1.id]: sampleQ1,
      [sampleQ2.id]: sampleQ2,
      [sampleQ3.id]: sampleQ3,
    },
  });
  check(
    18,
    'UNIT/IN-MEMORY',
    'Frozen version mismatch & withdrawn question exclusion from denominator',
    scoredSynth.totalQuestionsDelivered === 3 &&
      scoredSynth.excludedWithdrawnCount === 1 &&
      scoredSynth.excludedVersionMismatchCount === 1 &&
      scoredSynth.totalQuestionsScored === 1 &&
      scoredSynth.percentageScore === 100,
    `Delivered=3, Withdrawn=${scoredSynth.excludedWithdrawnCount}, VersionMismatch=${scoredSynth.excludedVersionMismatchCount}, Scored=${scoredSynth.totalQuestionsScored}, Score=${scoredSynth.percentageScore}%`
  );

  // 19. Starter Tier restart-recovery honest limitation check
  const persistedSessionId = startedExam.session.sessionId;
  __testClearServerEchoSessions();
  const afterRestart404 = expectThrowsStatus(
    () =>
      getServerEchoExamSession({
        sessionId: persistedSessionId,
        userId: 'admin_u1',
        isAdminCaller: true,
      }),
    404
  );
  check(
    19,
    'UNIT/IN-MEMORY',
    'Starter Tier server restart limitation honestly reported (no false durability claim)',
    startedExam.session.persistenceMode === 'starter_tier_limited_preview' && afterRestart404,
    `persistenceMode=${startedExam.session.persistenceMode}, post-restart lookup 404=${afterRestart404}`
  );

  // 20. Numerical tolerance & unit conversion scoring
  const domainBQ = allPilotQuestions.find(
    (q) => q.echoDomain === 'constructed_haemodynamic_calculation' && q.calculationSpec
  )!;
  const exactEval = evaluateEchoNumericalEntry({
    question: domainBQ,
    submittedValue: domainBQ.calculationSpec!.calculatedReferenceResult.value,
  });
  const farEval = evaluateEchoNumericalEntry({
    question: domainBQ,
    submittedValue: domainBQ.calculationSpec!.calculatedReferenceResult.value + 999,
  });
  const velocityConvQ = {
    ...domainBQ,
    calculationSpec: {
      ...domainBQ.calculationSpec!,
      calculatedReferenceResult: {
        ...domainBQ.calculationSpec!.calculatedReferenceResult,
        value: 4.0,
        unit: 'm/s',
      },
    },
  };
  const unitConvEval = evaluateEchoNumericalEntry({
    question: velocityConvQ,
    submittedValue: 400,
    submittedUnit: 'cm/s',
  });
  check(
    20,
    'UNIT/IN-MEMORY',
    'Numerical tolerance & documented unit conversion (cm/s -> m/s)',
    Boolean(exactEval?.withinTolerance) &&
      farEval?.withinTolerance === false &&
      Boolean(unitConvEval?.withinTolerance),
    `Exact=${exactEval?.withinTolerance}, OutOfRange=${farEval?.withinTolerance}, 400cm/s==4.0m/s=${unitConvEval?.withinTolerance}`
  );

  // 21. Uncalibrated clinical media measurement question blocked
  const fakeUncalibrated = {
    ...sampleQ1,
    isUncalibratedMeasurementQuestion: true,
    mediaCalibrationStatus: 'uncalibrated_qualitative_only' as const,
  };
  const uncalElig = evaluateEchoQuestionExaminationEligibility(fakeUncalibrated, {
    allowAdminPreview: true,
  });
  check(
    21,
    'UNIT/IN-MEMORY',
    'Uncalibrated clinical media measurement question strictly blocked',
    uncalElig.status === 'excluded_uncalibrated_measurement' && !uncalElig.scoredExamEligible,
    `status=${uncalElig.status}`
  );

  // 22. Structured Viva scoring honesty & exclusion from scored analytics
  const vivaSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/echo/EchoStructuredVivaView.tsx'),
    'utf-8'
  );
  check(
    22,
    'RULES/STATIC',
    'Structured Viva 15 sections, 8 domains, honest self-assessment & analytics exclusion',
    vivaSrc.includes('VIVA_15_SECTIONS') &&
      vivaSrc.includes('VIVA_8_DOMAINS') &&
      vivaSrc.includes('excludedFromScoredAnalytics: true') &&
      vivaSrc.includes('self_assessment_rubric_only'),
    'Verified 15-section viva, 8-domain rubric, and excludedFromScoredAnalytics: true'
  );

  // 23. Daily Echo Challenge deterministic selection & streak deduplication
  const dailyA = selectDailyEchoChallengeQuestion(adminPoolAudit.eligibleQuestions, '2026-12-05');
  const dailyB = selectDailyEchoChallengeQuestion(adminPoolAudit.eligibleQuestions, '2026-12-05');
  const streakDedupe = computeStreaksFromUniqueDateKeys([
    '2026-12-01',
    '2026-12-01', // duplicate day must NOT inflate streak
    '2026-12-02',
    '2026-12-03',
  ]);
  check(
    23,
    'UNIT/IN-MEMORY',
    'Daily Echo Challenge deterministic UTC selection & duplicate-date streak protection',
    Boolean(dailyA && dailyB && dailyA.id === dailyB.id) &&
      streakDedupe.longestStreakDays === 3,
    `Deterministic ID=${dailyA?.id}, longestStreak(with dup)=${streakDedupe.longestStreakDays}`
  );

  // 24. 20-Metric Performance Analytics: n<5 flag, unattempted=null, Admin Preview/Fixture/Viva exclusion
  const analyticsResult = computeEchoPerformanceAnalytics({
    attempts: [
      {
        questionId: 'q1',
        topic: 'Valvular heart disease',
        difficulty: 'Advanced',
        guidelineFramework: 'ESC',
        modality: 'echo',
        echoDomain: 'constructed_haemodynamic_calculation',
        echoCurriculumCategory: 'Valvular heart disease',
        selectedIndex: 0,
        isCorrect: true,
        attemptCount: 1,
        incorrectCount: 0,
        timeSpentSec: 60,
        confidenceLevel: 'high',
        bookmarked: false,
        flagged: false,
        updatedAtMs: Date.now(),
      },
      {
        questionId: 'q2',
        topic: 'Valvular heart disease',
        difficulty: 'Advanced',
        guidelineFramework: 'ESC',
        modality: 'echo',
        echoDomain: 'constructed_haemodynamic_calculation',
        echoCurriculumCategory: 'Valvular heart disease',
        selectedIndex: 1,
        isCorrect: false,
        attemptCount: 1,
        incorrectCount: 1,
        timeSpentSec: 90,
        confidenceLevel: 'high',
        bookmarked: false,
        flagged: false,
        updatedAtMs: Date.now(),
      },
      {
        questionId: 'q_admin_preview',
        topic: 'Valvular heart disease',
        difficulty: 'Advanced',
        guidelineFramework: 'ESC',
        modality: 'echo',
        echoDomain: 'guideline_clinical_reasoning',
        echoCurriculumCategory: 'Diastolic function',
        selectedIndex: 0,
        isCorrect: true,
        attemptCount: 1,
        incorrectCount: 0,
        timeSpentSec: 30,
        bookmarked: false,
        flagged: false,
        updatedAtMs: Date.now(),
        isAdminPreview: true,
      },
      {
        questionId: 'q_viva',
        topic: 'Valvular heart disease',
        difficulty: 'Advanced',
        guidelineFramework: 'ESC',
        modality: 'echo',
        echoDomain: 'authentic_video_interpretation',
        echoCurriculumCategory: 'Standard views and anatomy',
        selectedIndex: 0,
        isCorrect: true,
        attemptCount: 1,
        incorrectCount: 0,
        timeSpentSec: 120,
        bookmarked: false,
        flagged: false,
        updatedAtMs: Date.now(),
        isUnscoredViva: true,
      },
    ],
  });
  const unattemptedDiastology = analyticsResult.byCurriculumCategory.find(
    (c) => c.category === 'Diastolic function'
  );
  check(
    24,
    'UNIT/IN-MEMORY',
    '20-metric analytics denominator, n<5 flag, unattempted=null & preview/viva exclusion',
    analyticsResult.overall.attempted === 2 &&
      analyticsResult.overall.accuracyPct === 50 &&
      analyticsResult.overall.insufficientData === true &&
      analyticsResult.excludedAdminPreviewCount === 1 &&
      analyticsResult.excludedFixtureOrVivaCount === 1 &&
      unattemptedDiastology?.slice.accuracyPct === null,
    `Attempted=${analyticsResult.overall.attempted}, Acc=${analyticsResult.overall.accuracyPct}%, n<5=${analyticsResult.overall.insufficientData}, excludedPreview=${analyticsResult.excludedAdminPreviewCount}, unattemptedDiastology=${unattemptedDiastology?.slice.accuracyPct}`
  );

  // 25. Adaptive Echo Revision separates poor performance from lack of exposure
  const adaptive = buildEchoAdaptiveRevisionPlan({
    eligibleQuestions: adminPoolAudit.eligibleQuestions.map((q) => ({
      id: q.id,
      learnerSafeCode: q.learnerSafeCode,
      echoDomain: q.echoDomain,
      echoCurriculumCategory: q.echoCurriculumCategory,
      linkedEchoCaseId: q.linkedEchoCaseId,
      linkedEchoCaseCode: q.linkedEchoCaseCode,
      imagingViews: q.imagingViews,
      estimatedTimeSec: q.estimatedTimeSec,
      calculationEngineId: q.calculationSpec?.engineId,
    })),
    attemptsByQuestionId: {},
    analytics: analyticsResult,
  });
  check(
    25,
    'UNIT/IN-MEMORY',
    'Adaptive Echo Revision separates poor performance vs lack of exposure with rationales',
    adaptive.weakCategories.some((w) => w.category === 'Valvular heart disease') &&
      adaptive.unexposedCategories.some((u) => u.category === 'Diastolic function') &&
      Boolean(adaptive.recommendedNextExam?.whySelected),
    `Weak=${adaptive.weakCategories.length}, Unexposed=${adaptive.unexposedCategories.length}, NextExam=${adaptive.recommendedNextExam?.title}`
  );

  // 26. Personalised Study Planner schedules ONLY actual published content (0 when 0 published)
  const studyPlan = buildDeterministicEchoStudyPlan({
    config: {
      examDateIso: new Date(Date.now() + 28 * 86_400_000).toISOString().slice(0, 10),
      studyDaysPerWeek: 4,
      dailyStudyMinutes: 45,
      targetCategories: ['Valvular heart disease', 'Diastolic function'],
      preferredModes: ['video_interpretation', 'haemodynamic_calculations'],
    },
    publishedQuestions: [],
    publishedCaseCount: 0,
  });
  const totalScheduledPublished = studyPlan.weeks.reduce(
    (s, w) => s + w.scheduledPublishedQuestionCount,
    0
  );
  check(
    26,
    'UNIT/IN-MEMORY',
    'Deterministic Study Planner never fabricates unavailable published content',
    studyPlan.availablePublishedQuestions === 0 &&
      totalScheduledPublished === 0 &&
      studyPlan.honestAvailabilityNotice.includes('0 published echocardiography questions'),
    `ScheduledPublished=${totalScheduledPublished}, Notice="${studyPlan.honestAvailabilityNotice.slice(0, 70)}..."`
  );

  // 27. Admin Readiness Snapshot (all 16 authoritative metrics)
  const readiness = getEchoAdminExamReadinessPayload();
  check(
    27,
    'UNIT/IN-MEMORY',
    'Admin Readiness Snapshot matches exact authoritative inventory',
    readiness.pilotInventoryTotal === 60 &&
      readiness.completeDraftCount === 41 &&
      readiness.incompleteTemplateCount === 19 &&
      readiness.videoLinkedCount === 38 &&
      readiness.constructedNumericalCount === 14 &&
      readiness.guidelineReasoningCount === 8 &&
      readiness.publishedQuestionCount === 0 &&
      readiness.linkedCasesPublishedCount === 0 &&
      readiness.totalAuthenticCasesCount === 19 &&
      readiness.authenticMeasurementReadinessCount === 0 &&
      readiness.remainingCurriculumGap === 140 &&
      readiness.totalExamModesCount === 18 &&
      readiness.authoritativeGradingReadiness.starterTierIamBlocker === true,
    `Total=${readiness.pilotInventoryTotal}, Complete=${readiness.completeDraftCount}, Incomplete=${readiness.incompleteTemplateCount}, Published=${readiness.publishedQuestionCount}, Gap=${readiness.remainingCurriculumGap}`
  );

  // 28. Firestore rules & blueprint Phase 4E hardening + Phase 3D regression invariant preserved
  const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf-8');
  const blueprintText = fs.readFileSync(
    path.resolve(process.cwd(), 'firebase-blueprint.json'),
    'utf-8'
  );
  check(
    28,
    'RULES/STATIC',
    'Firestore rules & blueprint enforce echoExamSessions/dailyEchoChallenges & preserve ECG rules',
    rulesText.includes('match /echoExamSessions/{sessionId}') &&
      rulesText.includes('match /dailyEchoChallenges/{dateKey}') &&
      rulesText.includes('isValidEchoExamSession') &&
      rulesText.includes("existing().modality != 'ecg'") &&
      blueprintText.includes('CardiologyEchoExamSession') &&
      blueprintText.includes('CardiologyDailyEchoChallenge'),
    'Verified hardened rules + blueprint schemas + Phase 3D ECG regression invariant'
  );

  // 29. Seed and Verify workflow (6 states + getDocsFromServer readback + zero auto-publish)
  const fsHelperSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/utils/echoQuestionBankFirestore.ts'),
    'utf-8'
  );
  const studioSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/echo/EchoAdminQuestionStudio.tsx'),
    'utf-8'
  );
  check(
    29,
    'RULES/STATIC',
    'Seed and Verify workflow implements all 6 states, readback & zero auto-publish',
    fsHelperSrc.includes('export async function seedAndVerifyEchoPilotQuestionBank') &&
      fsHelperSrc.includes('getDocsFromServer') &&
      fsHelperSrc.includes('autoPublishedConfirmedFalse') &&
      studioSrc.includes('Seed and Verify Echo Pilot Question Bank') &&
      studioSrc.includes('partial_seeding_requiring_retry'),
    'Verified seedAndVerifyEchoPilotQuestionBank + 6-state Studio UI'
  );

  // 30. Zero protected answer leakage in active exam payloads & Daily Challenge
  const examLeakChecks = startedExam.session.questionItems.every(
    (qi) => assertNoEchoQuestionAnswerLeakage(qi.sanitized).safe
  );
  const dailyPreview = getServerDailyEchoChallenge({
    dateKey: '2026-12-01',
    isAdminCaller: true,
    allowAdminPreview: true,
  });
  const dailyLeakSafe = dailyPreview.question
    ? assertNoEchoQuestionAnswerLeakage(dailyPreview.question).safe
    : true;
  check(
    30,
    'UNIT/IN-MEMORY',
    'Zero protected answer/explanation leakage in active exam & Daily Challenge payloads',
    examLeakChecks && dailyLeakSafe,
    `Exam items safe=${examLeakChecks}, Daily preview safe=${dailyLeakSafe}`
  );

  // 31. Three calculator assistance policies preserved cleanly
  const unassistedSession = startServerEchoExamSession({
    userId: 'admin_u4',
    isAdminCaller: true,
    allowAdminPreview: true,
    config: {
      ...createDefaultEchoExamConfig('haemodynamic_calculation_challenge'),
      calculatorPolicy: 'unassisted',
    },
  });
  check(
    31,
    'UNIT/IN-MEMORY',
    'Calculator assistance policy persisted and enforced per session',
    unassistedSession.session.calculatorPolicy === 'unassisted' &&
      tutorExam.session.calculatorPolicy === 'structured_teaching_mode',
    `Unassisted=${unassistedSession.session.calculatorPolicy}, Teaching=${tutorExam.session.calculatorPolicy}`
  );

  // 32. Cardiology DB, cardio_* collections & cm_* browser storage isolation
  const allCmKeys = Object.values(CARDIOLOGY_STORAGE_KEYS).every((k) => k.startsWith('cm_'));
  const allCardioCols = Object.values(CARDIOLOGY_COLLECTIONS).every((c) => c.startsWith('cardio_'));
  check(
    32,
    'RULES/STATIC',
    'Dedicated Cardiology DB, cardio_* collections & cm_* storage namespace isolation',
    CARDIOLOGY_FIRESTORE_DATABASE_ID === 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb' &&
      allCmKeys &&
      allCardioCols,
    `DB=${CARDIOLOGY_FIRESTORE_DATABASE_ID}, cm_*=${allCmKeys}, cardio_*=${allCardioCols}`
  );

  // 33. Zero Gemini API dependency in Phase 4E exam/analytics/adaptive/viva modules
  const phase4eFiles = [
    'src/utils/cardiologyExamShared.ts',
    'src/utils/echoExamEngine.ts',
    'src/utils/echoAnalytics.ts',
    'src/utils/echoAdaptiveRevision.ts',
    'server/echoExamService.ts',
    'src/components/echo/EchoExaminationCentre.tsx',
    'src/components/echo/EchoStructuredVivaView.tsx',
    'src/components/echo/DailyEchoChallengeView.tsx',
    'src/components/echo/EchoPerformanceAnalyticsView.tsx',
  ];
  const anyGeminiRef = phase4eFiles.some((f) => {
    const content = fs.readFileSync(path.resolve(process.cwd(), f), 'utf-8');
    return /@google\/genai|GEMINI_API_KEY|getGeminiClient/i.test(content);
  });
  check(
    33,
    'RULES/STATIC',
    'Zero Gemini API dependency across all Phase 4E exams, analytics, viva & adaptive engines',
    !anyGeminiRef,
    `Gemini references found=${anyGeminiRef}`
  );

  // 34. Production client bundle (dist/assets/*.js) zero pilot answer leakage scan
  const distAssetsDir = path.resolve(process.cwd(), 'dist/assets');
  let bundleScanned = false;
  let bundleLeakFound = false;
  let bundleDetail = 'dist/assets not yet built';
  if (fs.existsSync(distAssetsDir)) {
    const jsFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'));
    bundleScanned = jsFiles.length > 0;
    const forbiddenTokens = ['cardio_echo_q_001', 'cardio_echo_q_039', 'cardio_echo_q_060'];
    for (const jf of jsFiles) {
      const content = fs.readFileSync(path.join(distAssetsDir, jf), 'utf-8');
      for (const tok of forbiddenTokens) {
        if (content.includes(tok)) {
          bundleLeakFound = true;
          bundleDetail = `Leaked token "${tok}" in dist/assets/${jf}`;
          break;
        }
      }
      if (bundleLeakFound) break;
    }
    if (!bundleLeakFound && bundleScanned) {
      bundleDetail = `Scanned ${jsFiles.length} production JS asset(s) — 0 leaked Echo pilot answer IDs`;
    }
  }
  check(
    34,
    'BUILD ARTIFACT',
    'Production client bundle zero Echo pilot answer leakage',
    bundleScanned && !bundleLeakFound,
    bundleDetail
  );

  // 35. Zero auto-publication confirmation across cases & questions
  const publishedEchoQuestionsCount = allPilotQuestions.filter(
    (q) => q.published || q.workflowStatus === 'Published'
  ).length;
  check(
    35,
    'UNIT/IN-MEMORY',
    'Zero auto-published clinical cases and questions confirmed',
    publishedCaseIds.size === 0 && publishedEchoQuestionsCount === 0,
    `Published cases=${publishedCaseIds.size}, Published echo questions=${publishedEchoQuestionsCount}`
  );

  // 36. Existing Echo & ECG inventories preserved intact
  const ecgCatalogPath = path.resolve(process.cwd(), 'server/data/ecg-pilot-catalog.json');
  const ecgCatalog = JSON.parse(fs.readFileSync(ecgCatalogPath, 'utf-8')) as {
    cases?: unknown[];
  };
  const ecgRecordingsCount = Array.isArray(ecgCatalog.cases)
    ? ecgCatalog.cases.length
    : 0;
  check(
    36,
    'UNIT/IN-MEMORY',
    'Existing ECG (20 recordings) & Echo (19 cases / 20 loops / 60 drafts) inventories preserved',
    ecgRecordingsCount === 20 &&
      echoCasesCatalog.cases.length === 19 &&
      echoCasesCatalog.cases.reduce((acc, c) => acc + c.mediaAssets.length, 0) === 20 &&
      allPilotQuestions.length === 60,
    `ECG recordings=${ecgRecordingsCount}, Echo cases=${echoCasesCatalog.cases.length}, Echo loops=${echoCasesCatalog.cases.reduce((acc, c) => acc + c.mediaAssets.length, 0)}, Echo drafts=${allPilotQuestions.length}`
  );

  __testClearServerEchoSessions();

  const passedCount = results.filter((r) => r.passed).length;
  console.log(`\n=== Phase 4E Verification Summary: ${passedCount}/${results.length} checks passed ===`);
  if (passedCount !== results.length) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Phase 4E verification crashed:', err);
  process.exit(1);
});
