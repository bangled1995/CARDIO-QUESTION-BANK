import fs from 'node:fs';
import path from 'node:path';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { ECG_PILOT_QUESTION_DRAFTS } from '../src/data/ecgPilotQuestionDrafts.ts';
import {
  ECG_EXPANSION_QUESTIONS,
  ECG_MASTERCLASS_FULL_BANK,
  getEcgMasterclassSummary,
} from '../server/data/ecgExpansion/index.ts';
import {
  getAdminEcgDraftsCatalogPayload,
  getPublicEcgExamBankSummary,
  getServerDailyEcgChallenge,
  startServerEcgExamSession,
} from '../server/ecgExamService.ts';
import { GENERAL_CARDIOLOGY_QUESTION_BANK as GENERAL_CARDIOLOGY_QUESTIONS } from '../server/data/generalCardiology/index.ts';

let passed = 0;
let failed = 0;

function check(label: string, condition: boolean, detail?: string) {
  if (condition) {
    passed += 1;
    console.log(`  [PASS] ${label}${detail ? ` — ${detail}` : ''}`);
  } else {
    failed += 1;
    console.error(`  [FAIL] ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

console.log('=== Phase 7B Verification: ECG Masterclass Full Bank (300 Questions) ===');

const summary = getEcgMasterclassSummary();

// 1. Exact total counts & baseline preservation
check(
  'ECG Masterclass reaches exact 300/300 target (60 untouched pilot + 240 expansion)',
  ECG_MASTERCLASS_FULL_BANK.length === 300 &&
    ECG_PILOT_QUESTION_DRAFTS.length === 60 &&
    ECG_EXPANSION_QUESTIONS.length === 240,
  `total=${ECG_MASTERCLASS_FULL_BANK.length}, pilot=${ECG_PILOT_QUESTION_DRAFTS.length}, expansion=${ECG_EXPANSION_QUESTIONS.length}`,
);

// 2. All 240 expansion drafts strictly unpublished complete drafts with simulated disclosure
const allUnpublishedComplete = ECG_EXPANSION_QUESTIONS.every(
  (q) =>
    q.published === false &&
    q.workflowStatus === 'Draft' &&
    q.draftCompletenessStatus === 'complete_draft' &&
    q.specialistMeasurementValidated === true &&
    q.simulatedScenarioDisclosed === true &&
    q.isAiGenerated === false,
);
check(
  'All 240 Phase 7B ECG drafts strictly unpublished complete_draft with disclosure',
  allUnpublishedComplete && summary.publishedCount === 0,
  `completeDrafts=${summary.completeDraftCount}/300, published=${summary.publishedCount}`,
);

// 3. All 20 authentic PTB-XL cases covered evenly (12 expansion per case = 15 total per case)
const caseCounts = Object.entries(summary.byCaseId);
const expansionPerCase: Record<string, number> = {};
for (const q of ECG_EXPANSION_QUESTIONS) {
  expansionPerCase[q.linkedEcgCaseId] = (expansionPerCase[q.linkedEcgCaseId] ?? 0) + 1;
}
const all20CasesEven =
  caseCounts.length === 20 &&
  Object.keys(expansionPerCase).length === 20 &&
  Object.values(expansionPerCase).every((c) => c === 12);
check(
  'All 20 authentic PTB-XL recordings linked evenly (12 expansion / 15 total per case)',
  all20CasesEven,
  `cases=${caseCounts.length}, minExp=${Math.min(...Object.values(expansionPerCase))}, maxExp=${Math.max(...Object.values(expansionPerCase))}`,
);

// 4. Difficulty split within postgraduate fellowship target band (Foundation 15–22%, Advanced 45–55%, Specialist 30–38%)
const diff = summary.expansionDifficultyDistribution;
const fPct = (diff.Foundation / 240) * 100;
const aPct = (diff.Advanced / 240) * 100;
const sPct = (diff.Specialist / 240) * 100;
check(
  'Postgraduate fellowship difficulty distribution (F 15–22% / A 45–55% / S 30–38%)',
  fPct >= 15 && fPct <= 22 && aPct >= 45 && aPct <= 55 && sPct >= 30 && sPct <= 38,
  `F=${diff.Foundation} (${fPct.toFixed(1)}%), A=${diff.Advanced} (${aPct.toFixed(1)}%), S=${diff.Specialist} (${sPct.toFixed(1)}%)`,
);

// 5. Answer index A–E strictly balanced [48, 48, 48, 48, 48]
const ans = summary.expansionAnswerDistribution;
check(
  'Balanced A–E answer distribution [48, 48, 48, 48, 48]',
  ans.every((n) => n === 48),
  `[${ans.join(', ')}]`,
);

// 6. Unique IDs & zero exact title duplicates against pilot ECG or 2,100 General Cardiology
const idSet = new Set(ECG_MASTERCLASS_FULL_BANK.map((q) => q.id));
const normTitle = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const titleSet = new Set(ECG_MASTERCLASS_FULL_BANK.map((q) => normTitle(q.title)));
const generalTitleSet = new Set(GENERAL_CARDIOLOGY_QUESTIONS.map((q) => normTitle(q.title)));
const crossBankExactDupes = ECG_EXPANSION_QUESTIONS.filter((q) => generalTitleSet.has(normTitle(q.title))).length;
check(
  'Zero duplicate IDs, zero duplicate titles within ECG or across 2,100 General Cardiology',
  idSet.size === 300 && titleSet.size === 300 && crossBankExactDupes === 0,
  `uniqueIds=${idSet.size}, uniqueTitles=${titleSet.size}, crossBankDupes=${crossBankExactDupes}`,
);

// 7. Verified non-superseded clinical guideline references on every expansion item
const validGuidelineIds = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
const allRefsVerified = ECG_EXPANSION_QUESTIONS.every(
  (q) =>
    q.guidelineReferences.length >= 1 &&
    q.guidelineReferences.every((r) => validGuidelineIds.has(r.id) && r.verificationStatus === 'verified'),
);
check('All 240 ECG expansion questions have verified active guideline references', allRefsVerified);

// 8. Complete 5-option explanations and clinical structure on every expansion item
const allStructuredComplete = ECG_EXPANSION_QUESTIONS.every(
  (q) =>
    q.options.length === 5 &&
    ['0', '1', '2', '3', '4'].every((k) => Boolean(q.incorrectOptionExplanations[k as '0']) && q.incorrectOptionExplanations[k as '0'].length > 15) &&
    q.correctAnswerExplanation.length > 80 &&
    q.pathophysiology.length > 30 &&
    q.examinationPearl.length > 20,
);
check('Every expansion question has 5 options, all 5 explanations, pathophysiology, and exam pearl', allStructuredComplete);

// 9. Server ecgExamService integration & fail-closed learner security
const pubSummary = getPublicEcgExamBankSummary();
const adminPayload = getAdminEcgDraftsCatalogPayload();
let learnerBlocked = false;
try {
  startServerEcgExamSession({
    userId: 'learner_test_uid',
    isAdminCaller: false,
    allowAdminPreview: false,
    config: {
      modeId: 'standard_10',
      title: 'Learner Security Check',
      questionCount: 10,
      deliveryMode: 'exam',
      timed: true,
      durationMinutes: 10,
      selectedCategories: [],
      difficulties: [],
      domains: [],
      guidelineFramework: 'ALL',
      statusFilter: 'all',
      randomizeQuestionOrder: true,
      randomizeOptionOrder: true,
      allowRepeatAssetInTeachingMode: false,
      includeStructuredInterpretationForm: false,
    },
  });
} catch (err) {
  learnerBlocked = (err as { statusCode?: number }).statusCode === 409;
}
const adminSession = startServerEcgExamSession({
  userId: 'admin_test_uid',
  isAdminCaller: true,
  allowAdminPreview: true,
  config: {
    modeId: 'standard_10',
    title: 'Admin Preview Check',
    questionCount: 20,
    deliveryMode: 'exam',
    timed: true,
    durationMinutes: 20,
    selectedCategories: [],
    difficulties: [],
    domains: [],
    guidelineFramework: 'ALL',
    statusFilter: 'all',
    randomizeQuestionOrder: true,
    randomizeOptionOrder: true,
    allowRepeatAssetInTeachingMode: false,
    includeStructuredInterpretationForm: false,
  },
});
const serializedSession = JSON.stringify(adminSession.session);
const zeroPreSubmitLeak =
  !serializedSession.includes('correctIndex') &&
  !serializedSession.includes('correctAnswerExplanation') &&
  !serializedSession.includes('incorrectOptionExplanations');

const dailyLearner = getServerDailyEcgChallenge({ isAdminCaller: false, allowAdminPreview: false });
const dailyAdmin = getServerDailyEcgChallenge({ isAdminCaller: true, allowAdminPreview: true });

check(
  'Server ecgExamService exposes 300 draft bank to admin, blocks learners (409), zero pre-submission leak',
  pubSummary.draftCatalogCount === 300 &&
    pubSummary.publishedQuestionCount === 0 &&
    adminPayload.drafts.length === 300 &&
    learnerBlocked &&
    adminSession.session.questionIds.length === 20 &&
    zeroPreSubmitLeak &&
    dailyLearner.available === false &&
    dailyAdmin.available === true,
  `draftCount=${pubSummary.draftCatalogCount}, eligibleAdminPool=${adminSession.eligiblePoolCount}`,
);

// 10. Zero client bundle leakage (no src/ imports of server/data/ecgExpansion)
function walkSrc(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkSrc(full));
    else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}
const srcFiles = walkSrc(path.resolve(process.cwd(), 'src'));
const leakedFiles = srcFiles.filter((f) => {
  const txt = fs.readFileSync(f, 'utf8');
  return txt.includes('ecgExpansion') || txt.includes('ECG_EXPANSION_') || txt.includes('ECG-EXP-');
});
check('Zero client leakage of Phase 7B ECG expansion into src/', leakedFiles.length === 0, `leaked=${leakedFiles.length}`);

console.log(`\nPhase 7B Verification Complete: ${passed}/${passed + failed} checks passed.`);
if (failed > 0) process.exit(1);
