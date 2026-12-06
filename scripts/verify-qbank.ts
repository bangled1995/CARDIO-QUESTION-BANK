import { INITIAL_QUESTIONS } from '../src/data/questions';
import { isQuestionExamEligible, type Question } from '../src/types/nephrology';
import {
  exportQuestionsToCsv,
  normalizeImportedQuestion,
  parseCorrectIndex,
  parseQuestionsFromCsv,
  sanitizeQuestionId,
} from '../src/utils/questionCsvJson';

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function assertEqual<T>(actual: T, expected: T, message: string): void {
  if (actual !== expected) {
    throw new Error(`ASSERTION FAILED (${message}): expected "${String(expected)}", got "${String(actual)}"`);
  }
}

function runVerification(): void {
  // 1. Validate all 30 baseline questions structure & 11-part completeness
  assertEqual(INITIAL_QUESTIONS.length, 30, 'baseline question count');

  const seenIds = new Set<string>();
  for (const q of INITIAL_QUESTIONS) {
    assert(!seenIds.has(q.id), `duplicate question ID: ${q.id}`);
    seenIds.add(q.id);

    assert(q.topic.length > 0, `${q.id} topic`);
    assert(Boolean(q.subtopic && q.subtopic.trim().length > 0), `${q.id} subtopic`);
    assert(q.stem.trim().length >= 30, `${q.id} stem length`);
    assertEqual(q.options.length, 5, `${q.id} options length`);
    q.options.forEach((opt, i) => assert(opt.trim().length > 0, `${q.id} option ${i} non-empty`));
    assert(q.correctIndex >= 0 && q.correctIndex <= 4, `${q.id} valid correctIndex`);

    const e = q.explanation;
    assert(e.correctRationale.trim().length > 20, `${q.id} correctRationale`);
    assertEqual(e.optionBreakdowns.length, 5, `${q.id} optionBreakdowns length`);
    e.optionBreakdowns.forEach((b, i) =>
      assert(b.trim().length > 10, `${q.id} breakdown ${i} non-empty`)
    );
    assert(e.pathophysiology.trim().length > 15, `${q.id} pathophysiology`);
    assert(e.clinicalReasoning.trim().length > 15, `${q.id} clinicalReasoning`);
    assert(e.kdigoRecommendation.trim().length > 10, `${q.id} kdigoRecommendation`);
    assert(e.europeanAndAmericanGuidelines.trim().length > 10, `${q.id} europeanAndAmericanGuidelines`);
    assert(e.supportingTrials.trim().length > 10, `${q.id} supportingTrials`);
    assert(e.examPearls.length >= 1, `${q.id} examPearls`);
    assert(e.takeHomeMessage.trim().length > 10, `${q.id} takeHomeMessage`);
    assert(e.references.length >= 1, `${q.id} references`);
    assert(
      q.verificationStatus === 'Verified & Approved' ||
        q.verificationStatus === 'Needs Expert Review' ||
        q.verificationStatus === 'Draft / Unverified',
      `${q.id} verificationStatus`
    );
    assert(Boolean(q.lastReviewedDate && q.lastReviewedDate.trim()), `${q.id} lastReviewedDate`);
    assert((q.guidelineReferences?.length ?? 0) >= 1, `${q.id} guidelineReferences`);
    assert((q.clinicalTrialReferences?.length ?? 0) >= 1, `${q.id} clinicalTrialReferences`);
  }

  // 2. Verify HRS-AKI 2024 ADQI-ICA clinical update & corrected citations
  const hrsQ = INITIAL_QUESTIONS.find((q) => q.id === 'q_aki_01');
  assert(hrsQ, 'q_aki_01 exists');
  assert(
    hrsQ.explanation.references.some((r) => r.doiOrPmid.includes('38527522')),
    'q_aki_01 cites 2024 ADQI-ICA PMID 38527522'
  );
  assertEqual(hrsQ.correctIndex, 1, 'q_aki_01 correct answer is Option B');
  assert(
    hrsQ.options[hrsQ.correctIndex]
      .toLowerCase()
      .includes('without delaying for a rigid 48-hour albumin challenge'),
    'q_aki_01 correct option rejects mandatory 48-hour albumin challenge'
  );

  // Verify corrected PMIDs across audited bank
  const bankJson = JSON.stringify(INITIAL_QUESTIONS);
  const expectedPmids = [
    '38527522',
    '38388102',
    '40975564',
    '36343653',
    '38605438',
    '36765419',
    '30648921',
    '41485812',
    '39848759',
    '37303085',
  ];
  for (const pmid of expectedPmids) {
    assert(bankJson.includes(pmid), `verified PMID ${pmid} present in bank`);
  }
  assert(
    !bankJson.includes('CALIPSO trial (Nigwekar'),
    'inaccurate CALIPSO trial (Nigwekar) claim removed from q_mbd_01'
  );

  // 3. Verify Exam Eligibility Governance Filter
  const examEligible = INITIAL_QUESTIONS.filter((q) => isQuestionExamEligible(q));
  const flaggedReview = INITIAL_QUESTIONS.filter(
    (q) => q.verificationStatus === 'Needs Expert Review'
  );
  assertEqual(examEligible.length, 28, 'exam-eligible verified question count');
  assertEqual(flaggedReview.length, 2, 'needs expert review question count');
  assert(
    flaggedReview.some((q) => q.id === 'q_mbd_01') &&
      flaggedReview.some((q) => q.id === 'q_glom_02'),
    'q_mbd_01 and q_glom_02 flagged Needs Expert Review'
  );

  const hiddenDraft: Question = {
    ...hrsQ,
    id: 'q_hidden_test',
    verificationStatus: 'Verified & Approved',
    published: false,
  };
  assertEqual(isQuestionExamEligible(hiddenDraft), false, 'unpublished verified question excluded from exams');

  // 4. Verify CSV Export -> Parse Round-Trip Fidelity
  const sampleSubset = [INITIAL_QUESTIONS[0], INITIAL_QUESTIONS[15]];
  const csv = exportQuestionsToCsv(sampleSubset);
  const roundTripped = parseQuestionsFromCsv(csv, {
    defaultStatus: 'Needs Expert Review',
    defaultPublished: false,
  });
  assertEqual(roundTripped.length, 2, 'CSV round-trip count');
  assertEqual(roundTripped[0].id, sampleSubset[0].id, 'CSV round-trip ID 0');
  assertEqual(roundTripped[0].topic, sampleSubset[0].topic, 'CSV round-trip topic 0');
  assertEqual(roundTripped[0].subtopic, sampleSubset[0].subtopic, 'CSV round-trip subtopic 0');
  assertEqual(roundTripped[0].correctIndex, sampleSubset[0].correctIndex, 'CSV round-trip correctIndex 0');
  assertEqual(roundTripped[0].options[2], sampleSubset[0].options[2], 'CSV round-trip option C 0');
  assertEqual(
    roundTripped[0].explanation.references[0]?.doiOrPmid,
    sampleSubset[0].explanation.references[0]?.doiOrPmid,
    'CSV round-trip reference PMID'
  );
  assertEqual(
    roundTripped[1].verificationStatus,
    sampleSubset[1].verificationStatus,
    'CSV round-trip verificationStatus'
  );

  // 5. Verify Imported Default Safety & Validation Rejections
  const defaultImported = normalizeImportedQuestion({
    id: 'q custom!01',
    topic: 'IgA nephropathy',
    stem: 'A 34-year-old man presents with visible haematuria 24 hours after an upper respiratory tract infection.',
    options: ['Opt 1', 'Opt 2', 'Opt 3', 'Opt 4', 'Opt 5'],
    correctIndex: 2,
  });
  assertEqual(defaultImported.id, 'q_custom_01', 'sanitized ID');
  assertEqual(defaultImported.verificationStatus, 'Needs Expert Review', 'default import status');
  assertEqual(defaultImported.published, false, 'default import unpublished');
  assertEqual(parseCorrectIndex('D'), 3, 'parseCorrectIndex D');
  assertEqual(sanitizeQuestionId('  q test/123 '), 'q_test_123', 'sanitizeQuestionId');

  let rejectedBadStem = false;
  try {
    normalizeImportedQuestion({
      id: 'bad_1',
      stem: 'Too short',
      options: ['A', 'B', 'C', 'D', 'E'],
    });
  } catch {
    rejectedBadStem = true;
  }
  assert(rejectedBadStem, 'malformed short stem rejected');

  let rejectedBadOpts = false;
  try {
    normalizeImportedQuestion({
      id: 'bad_2',
      stem: 'Valid length vignette for nephrology test.',
      options: ['A', 'B', 'C'] as unknown as Question['options'],
    });
  } catch {
    rejectedBadOpts = true;
  }
  assert(rejectedBadOpts, 'non-5 options rejected');

  console.log(
    `ALL Q-BANK & GOVERNANCE VERIFICATIONS PASSED (${INITIAL_QUESTIONS.length} baseline questions, ${examEligible.length} exam-eligible, ${flaggedReview.length} flagged for expert review).`
  );
}

runVerification();
