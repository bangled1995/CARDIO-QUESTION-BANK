import assert from 'node:assert/strict';
import {
  EXPANSION_CURRICULUM_BUCKETS,
  isQuestionExamEligible,
  resolveExpansionBucketForTopic,
  type ExpansionBucketId,
  type Question,
} from '../src/types/nephrology';
import {
  evaluateStandardCountOptions,
  filterAdvancedExamPool,
  isQuestionStructurallyValidForExam,
  selectConfiguredExamQuestions,
} from '../src/utils/examEngine';

async function main(): Promise<void> {
  const baseUrl = 'http://localhost:3000';

  console.log('1. Checking /api/qbank/summary counts across all 13 ESENeph curriculum buckets...');
  const summaryRes = await fetch(`${baseUrl}/api/qbank/summary`);
  assert.equal(summaryRes.status, 200, 'Expected HTTP 200 on /api/qbank/summary');
  const summary = (await summaryRes.json()) as {
    targetTotal: number;
    totalStored: number;
    approvedPublished: number;
    availableForPractice: number;
    remainingApprovedNeeded: number;
    missingGuidelineRefsCount: number;
    bucketProgress: {
      bucketId: ExpansionBucketId;
      targetCount: number;
      approvedPublishedCount: number;
      remainingApprovedNeeded: number;
    }[];
  };

  assert.equal(summary.targetTotal, 1000);
  assert.equal(summary.approvedPublished, 1000);
  assert.equal(summary.availableForPractice, 1000);
  assert.equal(summary.remainingApprovedNeeded, 0);
  assert.equal(summary.missingGuidelineRefsCount, 0);
  assert.equal(summary.bucketProgress.length, EXPANSION_CURRICULUM_BUCKETS.length);

  for (const bp of summary.bucketProgress) {
    assert.equal(
      bp.approvedPublishedCount,
      bp.targetCount,
      `Bucket ${bp.bucketId} approved (${bp.approvedPublishedCount}) must equal target (${bp.targetCount})`
    );
    assert.equal(bp.remainingApprovedNeeded, 0, `Bucket ${bp.bucketId} remaining must be 0`);
  }

  console.log('2. Paginating /api/qbank/questions (pageSize=100) to validate all 1,000 live records...');
  const allQuestions: Question[] = [];
  let page = 1;
  let totalPages = 1;
  do {
    const res = await fetch(`${baseUrl}/api/qbank/questions?page=${page}&pageSize=100`);
    assert.equal(res.status, 200, `Expected HTTP 200 on page ${page}`);
    const data = (await res.json()) as {
      questions: Question[];
      totalMatched: number;
      totalPages: number;
    };
    assert.equal(data.totalMatched, 1000, 'Expected totalMatched=1000 available questions');
    totalPages = data.totalPages;
    allQuestions.push(...data.questions);
    page++;
  } while (page <= totalPages);

  assert.equal(allQuestions.length, 1000, 'Collected all 1,000 published verified questions');

  const seenIds = new Set<string>();
  const seenStems = new Set<string>();
  const bucketCounts = new Map<ExpansionBucketId, number>();
  for (const b of EXPANSION_CURRICULUM_BUCKETS) bucketCounts.set(b.id, 0);

  for (const q of allQuestions) {
    assert(!seenIds.has(q.id), `Duplicate ID: ${q.id}`);
    seenIds.add(q.id);

    const normStem = q.stem.trim().toLowerCase().replace(/\s+/g, ' ');
    assert(!seenStems.has(normStem), `Duplicate stem detected on ${q.id}`);
    seenStems.add(normStem);

    assert.equal(q.options.length, 5, `${q.id} must have 5 options`);
    const optSet = new Set(q.options.map((o) => o.trim().toLowerCase()));
    assert.equal(optSet.size, 5, `${q.id} must have 5 distinct options`);
    assert(q.correctIndex >= 0 && q.correctIndex <= 4, `${q.id} valid correctIndex`);

    assert(q.explanation.correctRationale.trim().length >= 20, `${q.id} rationale`);
    assert.equal(q.explanation.optionBreakdowns.length, 5, `${q.id} 5 option breakdowns`);
    assert(q.explanation.kdigoRecommendation.trim().length >= 10, `${q.id} KDIGO rec`);
    assert(q.explanation.europeanAndAmericanGuidelines.trim().length >= 10, `${q.id} Euro/US rec`);
    assert(q.explanation.supportingTrials.trim().length >= 10, `${q.id} trials`);
    assert(q.explanation.takeHomeMessage.trim().length >= 10, `${q.id} take-home`);
    assert(q.explanation.references.length >= 1, `${q.id} references`);

    assert.equal(q.verificationStatus, 'Verified & Approved', `${q.id} verified`);
    assert.notEqual(q.published, false, `${q.id} published`);
    assert.equal(isQuestionExamEligible(q), true, `${q.id} exam eligible`);
    assert.equal(isQuestionStructurallyValidForExam(q), true, `${q.id} structurally valid for exam`);

    const bid = resolveExpansionBucketForTopic(q.topic);
    bucketCounts.set(bid, (bucketCounts.get(bid) || 0) + 1);
  }

  for (const b of EXPANSION_CURRICULUM_BUCKETS) {
    assert.equal(
      bucketCounts.get(b.id),
      b.targetCount,
      `Live bucket ${b.id} count (${bucketCounts.get(b.id)}) != target (${b.targetCount})`
    );
  }

  console.log('3. Checking Advanced Mock Exam Engine at 1,000-question scale...');
  const pool = filterAdvancedExamPool({
    questions: allQuestions,
    selectedDomainIds: [],
    topicScope: 'ALL',
    difficultyScope: 'ALL',
    historyFilter: 'all',
    attempts: {},
  });
  assert.equal(pool.length, 1000, 'Full advanced exam pool has all 1,000 questions');

  const countOpts = evaluateStandardCountOptions(pool.length);
  for (const opt of countOpts) {
    assert.equal(opt.supportedWithoutRepeat, true, `${opt.count}Q preset unlocked without repeat`);
  }

  const sim100 = selectConfiguredExamQuestions(pool, 100, { allowRepeats: false });
  assert.equal(sim100.questions.length, 100);
  assert.equal(new Set(sim100.questions.map((q) => q.id)).size, 100);

  console.log('ALL 1,000-QUESTION BANK & LIVE API VERIFICATIONS PASSED.');
}

main().catch((err) => {
  console.error('1,000-question bank verification failed:', err);
  process.exit(1);
});
