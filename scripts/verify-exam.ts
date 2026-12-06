import { INITIAL_QUESTIONS } from '../src/data/questions';
import {
  computeExamGrade,
  EXAM_PRESET_CONFIG,
  filterEligibleExamQuestions,
  formatHMS,
  getPresetAvailability,
  getRemainingSeconds,
  isFiveMinuteWarning,
  selectExamQuestions,
} from '../src/utils/examEngine';
import { ESENEPH_TOPICS, type Question, type QuestionDifficulty } from '../src/types/nephrology';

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

function buildSyntheticVerifiedBank(count: number): Question[] {
  const base = INITIAL_QUESTIONS[0];
  const difficulties: QuestionDifficulty[] = [
    'Basic',
    'Intermediate',
    'Advanced',
    'Expert / Consultant',
  ];
  const out: Question[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      ...base,
      id: `q_test_mock_${String(i + 1).padStart(3, '0')}`,
      topic: ESENEPH_TOPICS[i % ESENEPH_TOPICS.length],
      difficulty: difficulties[i % difficulties.length],
      correctIndex: (i % 5) as 0 | 1 | 2 | 3 | 4,
      verificationStatus: 'Verified & Approved',
      published: true,
    });
  }
  return out;
}

function runExamVerification(): void {
  // 1. Verify baseline bank governance filtering
  const eligibleBaseline = filterEligibleExamQuestions(INITIAL_QUESTIONS, 'ALL', 'ALL');
  assertEqual(eligibleBaseline.length, 28, 'eligible verified baseline questions');
  assert(
    !eligibleBaseline.some((q) => q.id === 'q_mbd_01' || q.id === 'q_glom_02'),
    'unverified baseline items excluded'
  );

  // Inject an unpublished verified item + Draft item -> both must be excluded
  const dirtyBank: Question[] = [
    ...INITIAL_QUESTIONS,
    {
      ...INITIAL_QUESTIONS[0],
      id: 'q_test_unpublished',
      verificationStatus: 'Verified & Approved',
      published: false,
    },
    {
      ...INITIAL_QUESTIONS[0],
      id: 'q_test_draft',
      verificationStatus: 'Draft / Unverified',
      published: true,
    },
  ];
  const eligibleFromDirty = filterEligibleExamQuestions(dirtyBank, 'ALL', 'ALL');
  assertEqual(eligibleFromDirty.length, 28, 'unpublished & draft items strictly excluded');

  // 2. Verify preset availability gating with 28 baseline questions
  assertEqual(getPresetAvailability(eligibleBaseline, 'mock10').available, true, '10Q available at 28');
  assertEqual(getPresetAvailability(eligibleBaseline, 'mock20').available, true, '20Q available at 28');

  const mock30Avail = getPresetAvailability(eligibleBaseline, 'mock30');
  assertEqual(mock30Avail.available, false, '30Q disabled at 28');
  assert(
    Boolean(mock30Avail.disabledReason && mock30Avail.disabledReason.includes('30')),
    '30Q disabled explains required count'
  );

  const mock50Avail = getPresetAvailability(eligibleBaseline, 'mock50');
  assertEqual(mock50Avail.available, false, '50Q disabled at 28');

  const paper1AvailAt28 = getPresetAvailability(eligibleBaseline, 'paper1');
  assertEqual(paper1AvailAt28.available, false, 'Paper 1 disabled at 28');

  const paper2AvailAt28 = getPresetAvailability(eligibleBaseline, 'paper2');
  assertEqual(paper2AvailAt28.available, false, 'Paper 2 disabled at 28');

  // 3. Verify Topic + Difficulty filtering updates availability accurately
  const advBaseline = filterEligibleExamQuestions(INITIAL_QUESTIONS, 'ALL', 'Advanced');
  assert(advBaseline.length > 0 && advBaseline.length < 28, 'difficulty filter narrows pool');
  if (advBaseline.length < 20) {
    assertEqual(
      getPresetAvailability(advBaseline, 'mock20').available,
      false,
      'filtered pool disables presets exceeding count'
    );
  }

  // 4. Verify randomisation without duplicates on 10-question and 20-question mocks
  const sel10 = selectExamQuestions(eligibleBaseline, 'mock10');
  assertEqual(sel10.length, 10, '10Q mock count');
  assertEqual(new Set(sel10.map((q) => q.id)).size, 10, '10Q unique IDs');

  const sel20 = selectExamQuestions(eligibleBaseline, 'mock20');
  assertEqual(sel20.length, 20, '20Q mock count');
  assertEqual(new Set(sel20.map((q) => q.id)).size, 20, '20Q unique IDs');

  // Attempting disabled preset throws cleanly
  let threwOnUnavailable = false;
  try {
    selectExamQuestions(eligibleBaseline, 'paper1');
  } catch {
    threwOnUnavailable = true;
  }
  assert(threwOnUnavailable, 'selecting unavailable preset throws error');

  // 5. Verify 100Q Paper 1 vs Separate 100Q Paper 2 with 210 verified test questions
  const largeBank = buildSyntheticVerifiedBank(210);
  const p1Avail = getPresetAvailability(largeBank, 'paper1');
  const p2Avail = getPresetAvailability(largeBank, 'paper2');
  assertEqual(p1Avail.available, true, 'Paper 1 unlocked at 210');
  assertEqual(p2Avail.available, true, 'Paper 2 unlocked at 210');

  const paper1Items = selectExamQuestions(largeBank, 'paper1');
  const paper2Items = selectExamQuestions(largeBank, 'paper2');
  assertEqual(paper1Items.length, 100, 'Paper 1 has exactly 100 questions');
  assertEqual(paper2Items.length, 100, 'Paper 2 has exactly 100 questions');
  assertEqual(new Set(paper1Items.map((q) => q.id)).size, 100, 'Paper 1 zero duplicates');
  assertEqual(new Set(paper2Items.map((q) => q.id)).size, 100, 'Paper 2 zero duplicates');

  const p1Set = new Set(paper1Items.map((q) => q.id));
  const overlap = paper2Items.filter((q) => p1Set.has(q.id));
  assertEqual(overlap.length, 0, 'Paper 1 and Paper 2 are strictly non-overlapping');

  assertEqual(EXAM_PRESET_CONFIG.paper1.minutes, 180, 'Paper 1 duration 180 min');
  assertEqual(EXAM_PRESET_CONFIG.paper2.minutes, 180, 'Paper 2 duration 180 min');

  // 6. Verify Grading Accuracy (Correct, Incorrect, Unanswered, Topic & Difficulty Stats, Flagged)
  const sample5 = sel10.slice(0, 5);
  const testAnswers: Record<string, number> = {
    [sample5[0].id]: sample5[0].correctIndex, // Correct
    [sample5[1].id]: sample5[1].correctIndex, // Correct
    [sample5[2].id]: ((sample5[2].correctIndex + 1) % 5), // Incorrect
    [sample5[3].id]: ((sample5[3].correctIndex + 2) % 5), // Incorrect
    // sample5[4] omitted -> Unanswered
  };
  const testFlagged: Record<string, boolean> = {
    [sample5[1].id]: true,
    [sample5[4].id]: true,
  };

  const grade = computeExamGrade(sample5, testAnswers, testFlagged, 512);
  assertEqual(grade.total, 5, 'grade total');
  assertEqual(grade.correct, 2, 'grade correct');
  assertEqual(grade.incorrect, 2, 'grade incorrect');
  assertEqual(grade.unanswered, 1, 'grade unanswered');
  assertEqual(grade.percentage, 40, 'grade percentage');
  assertEqual(grade.incorrectIds.length, 2, 'incorrect IDs');
  assertEqual(grade.unansweredIds.length, 1, 'unanswered IDs');
  assertEqual(grade.flaggedIds.length, 2, 'flagged IDs');

  const topicTotalSum = Object.values(grade.topicStats).reduce((s, x) => s + x.total, 0);
  const diffTotalSum = Object.values(grade.difficultyStats).reduce((s, x) => s + x.total, 0);
  assertEqual(topicTotalSum, 5, 'topicStats total matches question count');
  assertEqual(diffTotalSum, 5, 'difficultyStats total matches question count');

  // 7. Verify Timer Wall-Clock Math, 5-Minute Warning, Expiry & HMS Formatting
  const now = 1_700_000_000_000;
  assertEqual(getRemainingSeconds(now + 301_000, now), 301, 'remaining > 5 min');
  assertEqual(isFiveMinuteWarning(301), false, '301s is not 5-min warning yet');
  assertEqual(isFiveMinuteWarning(300), true, '300s triggers 5-min warning');
  assertEqual(isFiveMinuteWarning(1), true, '1s triggers 5-min warning');
  assertEqual(isFiveMinuteWarning(0), false, '0s is expired');
  assertEqual(getRemainingSeconds(now - 5000, now), 0, 'expired deadline clamps to 0');
  assertEqual(formatHMS(10800), '03:00:00', '180 min formats cleanly');

  console.log(
    `ALL MOCK EXAM ENGINE VERIFICATIONS PASSED (Baseline eligible: ${eligibleBaseline.length}, Disjoint Paper 1/Paper 2: 100+100=200, Grading & Timer invariants verified).`
  );
}

runExamVerification();
