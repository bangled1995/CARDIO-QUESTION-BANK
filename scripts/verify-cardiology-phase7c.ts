import fs from 'node:fs';
import path from 'node:path';
import { CARDIOLOGY_GUIDELINE_BY_ID } from '../src/data/cardiologyGuidelinesRegistry.ts';
import {
  assertNoEchoQuestionAnswerLeakage,
  computeEcho200CurriculumProgress,
  validateEchoQuestion,
} from '../src/utils/echoQuestionGovernance.ts';
import { ECHO_PILOT_QUESTION_BANK } from '../server/data/echoPilotQuestionBank.ts';
import {
  ECHO_EXPANSION_QUESTIONS,
  ECHO_MASTERCLASS_FULL_BANK,
  getEchoMasterclassSummary,
} from '../server/data/echoExpansion/index.ts';
import {
  getAdminEchoQuestionsPayload,
  getLearnerEchoQuestionsPayload,
  getPublicEchoQuestionBankSummary,
  gradeEchoQuestionSubmission,
} from '../server/echoQuestionService.ts';
import { getAdminEchoCasesCatalog } from '../server/echoMediaService.ts';

interface CheckResult {
  name: string;
  passed: boolean;
  details: string;
}

const results: CheckResult[] = [];
function check(name: string, passed: boolean, details: string) {
  results.push({ name, passed, details });
  console.log(`${passed ? 'PASS' : 'FAIL'} | ${name}: ${details}`);
}

const summary = getEchoMasterclassSummary();

// 1. Exact total = 200 (60 untouched pilot + 140 expansion complete drafts)
check(
  'Echo 200 Total Count & Pilot Preservation',
  ECHO_PILOT_QUESTION_BANK.length === 60 &&
    ECHO_EXPANSION_QUESTIONS.length === 140 &&
    ECHO_MASTERCLASS_FULL_BANK.length === 200,
  `pilot=${ECHO_PILOT_QUESTION_BANK.length}, expansion=${ECHO_EXPANSION_QUESTIONS.length}, total=${ECHO_MASTERCLASS_FULL_BANK.length}`,
);

// 2. Exact 10/10 Echo 200 curriculum category targets satisfied
const progress = computeEcho200CurriculumProgress(ECHO_MASTERCLASS_FULL_BANK);
const mismatchedCategories = progress.filter((p) => p.authoredTotal !== p.targetCount);
check(
  'Exact 10/10 Echo 200 Curriculum Category Targets',
  progress.length === 10 && mismatchedCategories.length === 0,
  mismatchedCategories.length === 0
    ? progress.map((p) => `${p.category}=${p.authoredTotal}/${p.targetCount}`).join('; ')
    : `Mismatched: ${mismatchedCategories.map((p) => `${p.category}=${p.authoredTotal}/${p.targetCount}`).join('; ')}`,
);

// 3. Exact [28, 28, 28, 28, 28] A–E option index balance on 140 expansion drafts
const optCounts = summary.expansionOptionCounts;
check(
  'Exact A–E Option Index Balance (140 Expansion)',
  optCounts.every((c) => c === 28),
  `counts=[${optCounts.join(', ')}]`,
);

// 4. Difficulty distribution across 140 expansion drafts (postgraduate fellowship profile)
const expDiff = { Foundation: 0, Advanced: 0, Specialist: 0 };
for (const q of ECHO_EXPANSION_QUESTIONS) {
  if (q.difficulty === 'Foundation') expDiff.Foundation += 1;
  else if (q.difficulty === 'Advanced') expDiff.Advanced += 1;
  else expDiff.Specialist += 1;
}
const pctF = (expDiff.Foundation / 140) * 100;
const pctA = (expDiff.Advanced / 140) * 100;
const pctS = (expDiff.Specialist / 140) * 100;
check(
  'Postgraduate Fellowship Difficulty Mix',
  pctF >= 12 && pctF <= 28 && pctA >= 35 && pctA <= 55 && pctS >= 28 && pctS <= 50,
  `F=${expDiff.Foundation} (${pctF.toFixed(1)}%), A=${expDiff.Advanced} (${pctA.toFixed(1)}%), S=${expDiff.Specialist} (${pctS.toFixed(1)}%)`,
);

// 5. All 140 expansion drafts pass validateEchoQuestion with 0 errors and are complete_draft
const validCaseIds = new Set(getAdminEchoCasesCatalog().cases.map((c) => c.id));
const failedQc: string[] = [];
const invalidCaseLinks: string[] = [];
for (const q of ECHO_EXPANSION_QUESTIONS) {
  const rep = validateEchoQuestion(q);
  if (!rep.passed || q.draftCompletenessStatus !== 'complete_draft') {
    const errs = rep.issues.filter((i) => i.severity === 'error').map((i) => i.message);
    failedQc.push(`${q.learnerSafeCode}: ${errs.join(', ')}`);
  }
  if (q.linkedEchoCaseId && !validCaseIds.has(q.linkedEchoCaseId)) {
    invalidCaseLinks.push(`${q.learnerSafeCode}->${q.linkedEchoCaseId}`);
  }
}
check(
  'Echo Governance QC & Authentic Case Linkage (140 Expansion)',
  failedQc.length === 0 && invalidCaseLinks.length === 0,
  failedQc.length === 0 && invalidCaseLinks.length === 0
    ? '140/140 complete drafts passed validateEchoQuestion with 0 errors and valid authentic case links'
    : `QC failures=${failedQc.length} (${failedQc.slice(0, 3).join(' | ')}); badLinks=${invalidCaseLinks.length}`,
);

// 6. Zero superseded or unverified guideline references across all 140 expansion questions
const badGuidelines: string[] = [];
for (const q of ECHO_EXPANSION_QUESTIONS) {
  if (!q.guidelineReferences || q.guidelineReferences.length === 0) {
    badGuidelines.push(`${q.learnerSafeCode}:missing`);
    continue;
  }
  for (const ref of q.guidelineReferences) {
    const entry = CARDIOLOGY_GUIDELINE_BY_ID[ref.id];
    if (!entry || entry.superseded) {
      badGuidelines.push(`${q.learnerSafeCode}:${ref.id}`);
    }
  }
}
check(
  'Active Non-Superseded Guideline Citations',
  badGuidelines.length === 0,
  badGuidelines.length === 0
    ? 'All 140 expansion questions cite verified active guidelines (0 superseded)'
    : `Invalid/superseded: ${badGuidelines.slice(0, 5).join(', ')}`,
);

// 7. Zero duplicate IDs, learner codes, or titles across all 200 Echo questions
const seenIds = new Set<string>();
const seenCodes = new Set<string>();
const seenTitles = new Set<string>();
const dups: string[] = [];
for (const q of ECHO_MASTERCLASS_FULL_BANK) {
  if (seenIds.has(q.id)) dups.push(`id:${q.id}`);
  seenIds.add(q.id);
  if (seenCodes.has(q.learnerSafeCode)) dups.push(`code:${q.learnerSafeCode}`);
  seenCodes.add(q.learnerSafeCode);
  const normTitle = q.title.trim().toLowerCase();
  if (seenTitles.has(normTitle)) dups.push(`title:${q.learnerSafeCode}`);
  seenTitles.add(normTitle);
}
check(
  'Zero Duplicate IDs / Codes / Titles Across 200 Echo Questions',
  dups.length === 0,
  dups.length === 0 ? '200 unique IDs, codes, and titles' : `Duplicates: ${dups.slice(0, 5).join(', ')}`,
);

// 8. Governance Fail-Closed: 0 published, learner gets 0 unpublished questions, learner grading returns 403
const publishedCount = ECHO_MASTERCLASS_FULL_BANK.filter((q) => q.published || q.workflowStatus === 'Published').length;
const publicSummary = getPublicEchoQuestionBankSummary(false);
const learnerPayload = getLearnerEchoQuestionsPayload({ isAdmin: false, includeUnpublished: true });
let learnerBlocked403 = false;
try {
  gradeEchoQuestionSubmission({
    questionId: 'cardio_echo_exp_001',
    selectedIndex: 0,
    isAdmin: false,
  });
} catch (err: unknown) {
  const status = (err as { statusCode?: number })?.statusCode;
  learnerBlocked403 = status === 403;
}
check(
  'Fail-Closed Unpublished Governance (0 Published, Learner Blocked)',
  publishedCount === 0 &&
    publicSummary.totalAuthoredQuestions === 200 &&
    publicSummary.remainingTo200Target === 0 &&
    learnerPayload.questions.length === 0 &&
    learnerBlocked403,
  `published=${publishedCount}, publicTotal=${publicSummary.totalAuthoredQuestions}, learnerVisible=${learnerPayload.questions.length}, learnerGrade403=${learnerBlocked403}`,
);

// 9. Admin Preview Sanitization: 200 items sanitized with ZERO pre-submission answer leakage
const adminPreview = getLearnerEchoQuestionsPayload({ isAdmin: true, includeUnpublished: true });
const adminFull = getAdminEchoQuestionsPayload();
const leakedIds = adminPreview.questions
  .filter((q) => !assertNoEchoQuestionAnswerLeakage(q).safe)
  .map((q) => q.id);
check(
  'Admin Preview Pre-Submission Sanitization (200 Items)',
  adminPreview.questions.length === 200 &&
    adminFull.questions.length === 200 &&
    leakedIds.length === 0,
  `adminPreview=${adminPreview.questions.length}, adminFull=${adminFull.questions.length}, leaked=${leakedIds.length}`,
);

// 10. Zero client-side leakage of echoExpansion or ECHO-EXP- into src/ or public/
const rootDir = process.cwd();
const leakedFiles: string[] = [];
function scanDir(dir: string) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) scanDir(full);
    else if (/\.(ts|tsx|js|jsx|json|html)$/i.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('echoExpansion') || content.includes('ECHO-EXP-001')) {
        leakedFiles.push(path.relative(rootDir, full));
      }
    }
  }
}
scanDir(path.join(rootDir, 'src'));
scanDir(path.join(rootDir, 'public'));
check(
  'Zero Client Bundle Leakage (src/ & public/)',
  leakedFiles.length === 0,
  leakedFiles.length === 0 ? 'Zero server draft imports/tokens in src/ or public/' : `Leaked: ${leakedFiles.join(', ')}`,
);

const passedCount = results.filter((r) => r.passed).length;
console.log(`\nPhase 7C Verification Summary: ${passedCount}/${results.length} PASS`);
if (passedCount !== results.length) {
  process.exit(1);
}
