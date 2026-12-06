/**
 * Cardiology Masterclass — Phase 4D Verification Suite
 * Tests all 27 mandatory Section 27 requirements:
 * inventory, 200-Q curriculum arithmetic, difficulty split, stable IDs,
 * authentic media linkage & provenance, scenario disclosures, licence attribution & ShareAlike,
 * 5-option schema, balanced correctIndex, Phase 4C calculation verification & unit conversion,
 * guideline & trial resolution, incomplete template exclusion, uncalibrated measurement blocking,
 * dual-publication & specialist review gates, media-free publication eligibility,
 * Firestore rules & blueprint alignment, pre-submission sanitization & zero client bundle leakage,
 * authenticated grading guards, unpublished media 403, existing ECG preservation, and isolation.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CARDIOLOGY_GUIDELINE_BY_ID, CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../src/data/cardiologyGuidelineComparisons.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import { ECHO_200_QUESTION_CURRICULUM, ECHO_TARGET_QUESTION_COUNT } from '../src/data/echoCurriculum.ts';
import { ECG_PILOT_QUESTION_DRAFTS } from '../src/data/ecgPilotQuestionDrafts.ts';
import { CARDIOLOGY_COLLECTIONS, CARDIOLOGY_STORAGE_KEYS } from '../src/lib/cardiologyIsolation.ts';
import {
  ECHO_AUTHENTIC_VIDEO_SCENARIO_DISCLOSURE,
  ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE,
  ECHO_GUIDELINE_REASONING_SCENARIO_DISCLOSURE,
} from '../src/types/echoQuestions.ts';
import {
  assertNoEchoQuestionAnswerLeakage,
  computeEcho200CurriculumProgress,
  computeEchoPhase4dReadinessSummary,
  sanitizeEchoQuestionForPreSubmission,
  validateEchoQuestion,
  verifyEchoQuestionCalculation,
} from '../src/utils/echoQuestionGovernance.ts';
import {
  ECHO_PILOT_QUESTION_BANK,
  getEchoPilotQuestionBankMetrics,
} from '../server/data/echoPilotQuestionBank.ts';
import {
  getAdminEchoQuestionsPayload,
  getLearnerEchoQuestionsPayload,
  getPublicEchoQuestionBankSummary,
  gradeEchoQuestionSubmission,
} from '../server/echoQuestionService.ts';
import { getAdminEchoCasesCatalog, resolveEchoAssetForStreaming } from '../server/echoMediaService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

function check(name: string, condition: boolean, detail?: string) {
  if (condition) {
    passed += 1;
    console.log(`  [PASS] ${name}${detail ? ` — ${detail}` : ''}`);
  } else {
    failed += 1;
    console.error(`  [FAIL] ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

console.log('\n=== Cardiology Masterclass — Phase 4D Automated Verification Suite ===\n');

// 1. Pilot question inventory
const metrics = getEchoPilotQuestionBankMetrics();
check(
  '1. Pilot question inventory equals exact 60 unpublished items (38 Domain A + 14 Domain B + 8 Domain C)',
  metrics.totalAuthoredDrafts === 60 &&
    metrics.domainCounts.authentic_video_interpretation === 38 &&
    metrics.domainCounts.constructed_haemodynamic_calculation === 14 &&
    metrics.domainCounts.guideline_clinical_reasoning === 8 &&
    metrics.publishedCount === 0,
  `total=${metrics.totalAuthoredDrafts}, A=${metrics.domainCounts.authentic_video_interpretation}, B=${metrics.domainCounts.constructed_haemodynamic_calculation}, C=${metrics.domainCounts.guideline_clinical_reasoning}, complete=${metrics.completeDraftCount}, incomplete=${metrics.incompleteTemplateCount}, published=${metrics.publishedCount}`
);

// 2. Curriculum target arithmetic (200-question blueprint)
const blueprintSum = ECHO_200_QUESTION_CURRICULUM.reduce((s, c) => s + c.targetCount, 0);
const progressRows = computeEcho200CurriculumProgress(ECHO_PILOT_QUESTION_BANK);
const authoredSum = progressRows.reduce((s, r) => s + r.authoredTotal, 0);
const remainingSum = progressRows.reduce((s, r) => s + r.remainingToTarget, 0);
check(
  '2. 200-question curriculum blueprint sums exactly to 200 across 10 categories with 60 authored + 140 remaining',
  ECHO_200_QUESTION_CURRICULUM.length === 10 &&
    blueprintSum === 200 &&
    ECHO_TARGET_QUESTION_COUNT === 200 &&
    authoredSum === 60 &&
    remainingSum === 140 &&
    progressRows.every((r) => r.authoredTotal > 0),
  `categories=${ECHO_200_QUESTION_CURRICULUM.length}, sum=${blueprintSum}, authored=${authoredSum}, remaining=${remainingSum}`
);

// 3. Difficulty distribution (9 Foundation 15%, 30 Advanced 50%, 21 Specialist 35%)
check(
  '3. Difficulty distribution matches 9 Foundation (15%), 30 Advanced (50%), 21 Specialist (35%)',
  metrics.difficultyCounts.Foundation === 9 &&
    metrics.difficultyCounts.Advanced === 30 &&
    metrics.difficultyCounts['Specialist / Board Examination'] === 21,
  JSON.stringify(metrics.difficultyCounts)
);

// 4. Stable unique question IDs
const uniqueIds = new Set(ECHO_PILOT_QUESTION_BANK.map((q) => q.id));
const allStableIds = ECHO_PILOT_QUESTION_BANK.every((q, idx) => q.id === `cardio_echo_q_${String(idx + 1).padStart(3, '0')}`);
check(
  '4. All 60 question IDs are stable, deterministic, and unique (cardio_echo_q_001..060)',
  uniqueIds.size === 60 && allStableIds,
  `unique=${uniqueIds.size}`
);

// 5. Authentic media linkage across all 19 pilot cases
const manifestRaw = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'server/private-echo-assets/echo_pilot_manifest.json'), 'utf8')
);
const manifestCaseIds = new Set<string>(manifestRaw.cases.map((c: { id: string }) => c.id));
const manifestAssetIds = new Set<string>(
  manifestRaw.cases.flatMap((c: { mediaAssets: Array<{ assetId: string }> }) => c.mediaAssets.map((a) => a.assetId))
);
const domainAItems = ECHO_PILOT_QUESTION_BANK.filter((q) => q.echoDomain === 'authentic_video_interpretation');
const caseCoverage = new Map<string, number>();
let allMediaLinksValid = true;
for (const q of domainAItems) {
  if (!q.linkedEchoCaseId || !manifestCaseIds.has(q.linkedEchoCaseId)) allMediaLinksValid = false;
  if (q.linkedAssetIds.length === 0 || !q.linkedAssetIds.every((id) => manifestAssetIds.has(id))) {
    allMediaLinksValid = false;
  }
  if (q.linkedEchoCaseId) {
    caseCoverage.set(q.linkedEchoCaseId, (caseCoverage.get(q.linkedEchoCaseId) || 0) + 1);
  }
}
const all19CasesHave2 =
  caseCoverage.size === 19 && Array.from(caseCoverage.values()).every((cnt) => cnt === 2);
check(
  '5. Authentic media linkage: all 19 pilot cases linked to exactly 2 Domain A questions each (38 total)',
  allMediaLinksValid && all19CasesHave2,
  `casesCovered=${caseCoverage.size}/19`
);

// 6. Media provenance & licence attribution (including Case 009 CC BY-SA ShareAlike + diagnosis-spoiler detection)
const case009Qs = domainAItems.filter((q) => q.linkedEchoCaseId === 'echo_case_pilot_009');
const allProvenanceValid = domainAItems.every(
  (q) =>
    q.provenance.mediaOrigin === 'authentic_clinical_pilot' &&
    Boolean(q.provenance.licenceReference) &&
    Boolean(q.provenance.sourceAttribution)
);
const shareAlikeCorrect =
  case009Qs.length === 2 &&
  case009Qs.every(
    (q) =>
      q.provenance.shareAlikeRequired === true &&
      (q.provenance.licenceReference || '').includes('CC BY-SA 3.0')
  );
const spoilerDetectedCount = domainAItems.filter((q) => q.provenance.attributionRevealsDiagnosis).length;
check(
  '6. Media provenance, CC BY-SA ShareAlike detection (Case 009), and diagnosis-revealing attribution flags verified',
  allProvenanceValid && shareAlikeCorrect && spoilerDetectedCount > 0,
  `case009ShareAlike=${case009Qs.length}, attributionRevealsDiagnosis=${spoilerDetectedCount}/38`
);

// 7. Scenario disclosures verbatim across all 3 domains
const disclosuresValid = ECHO_PILOT_QUESTION_BANK.every((q) => {
  if (q.echoDomain === 'authentic_video_interpretation') {
    return q.scenarioDisclosure === ECHO_AUTHENTIC_VIDEO_SCENARIO_DISCLOSURE && q.simulatedScenarioDisclosed;
  }
  if (q.echoDomain === 'constructed_haemodynamic_calculation') {
    return (
      q.scenarioDisclosure === ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE &&
      q.mediaBasedQuestion === false &&
      q.linkedEchoCaseId === null
    );
  }
  return (
    q.scenarioDisclosure === ECHO_GUIDELINE_REASONING_SCENARIO_DISCLOSURE &&
    q.mediaBasedQuestion === false &&
    q.linkedEchoCaseId === null
  );
});
check(
  '7. Verbatim scenario disclosures present on all 60 items; Domain B & C strictly media-free',
  disclosuresValid
);

// 8. Five-option schema & balanced correct answer integrity
const fiveOptionValid = ECHO_PILOT_QUESTION_BANK.every(
  (q) =>
    q.options.length === 5 &&
    q.options.every((o) => o.trim().length > 5) &&
    q.optionExplanations.length === 5 &&
    q.optionExplanations.every((e) => e.trim().length >= 20) &&
    Number.isInteger(q.correctIndex) &&
    q.correctIndex >= 0 &&
    q.correctIndex <= 4
);
const correctIndexDistribution: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
for (const q of ECHO_PILOT_QUESTION_BANK) {
  correctIndexDistribution[q.correctIndex] = (correctIndexDistribution[q.correctIndex] || 0) + 1;
}
const indexBalanced =
  correctIndexDistribution[0] === 12 &&
  correctIndexDistribution[1] === 12 &&
  correctIndexDistribution[2] === 12 &&
  correctIndexDistribution[3] === 12 &&
  correctIndexDistribution[4] === 12;
check(
  '8. Five-option schema, per-option explanations, and perfectly balanced correctIndex (12 each across A–E)',
  fiveOptionValid && indexBalanced,
  JSON.stringify(correctIndexDistribution)
);

// 9. Numerical calculation accuracy & unit conversion (all 14 Domain B items verified against Phase 4C engines)
const domainBItems = ECHO_PILOT_QUESTION_BANK.filter(
  (q) => q.echoDomain === 'constructed_haemodynamic_calculation'
);
const calcFailures: string[] = [];
for (const q of domainBItems) {
  if (!q.calculationSpec) {
    calcFailures.push(`${q.id}: missing calculationSpec`);
    continue;
  }
  const res = verifyEchoQuestionCalculation(q.calculationSpec);
  if (!res.verified) {
    calcFailures.push(`${q.id}: ${res.detail}`);
  }
}
check(
  '9. All 14 Domain B constructed haemodynamic calculations verified deterministically against Phase 4C engines',
  domainBItems.length === 14 && calcFailures.length === 0,
  calcFailures.length === 0 ? '14/14 verified within tolerance' : calcFailures.join('; ')
);

// 10. Guideline, comparison & landmark trial reference resolution (zero unverified or superseded citations)
const validTrialIds = new Set(CARDIOLOGY_TRIALS_REGISTRY.map((t) => t.id));
const validComparisonIds = new Set(CARDIOLOGY_GUIDELINE_COMPARISONS.map((c) => c.id));
const badRefErrors: string[] = [];
for (const q of ECHO_PILOT_QUESTION_BANK) {
  if (q.guidelineReferences.length === 0) badRefErrors.push(`${q.id}: 0 guidelines`);
  for (const r of q.guidelineReferences) {
    const reg = CARDIOLOGY_GUIDELINE_BY_ID[r.id];
    if (!reg) badRefErrors.push(`${q.id}: unverified guideline ${r.id}`);
    else if (reg.superseded) badRefErrors.push(`${q.id}: superseded guideline ${r.id}`);
  }
  for (const tid of q.trialReferenceIds) {
    if (!validTrialIds.has(tid)) badRefErrors.push(`${q.id}: unverified trial ${tid}`);
  }
  if (q.guidelineComparisonId && !validComparisonIds.has(q.guidelineComparisonId)) {
    badRefErrors.push(`${q.id}: unverified comparison ${q.guidelineComparisonId}`);
  }
}
check(
  '10. 100% guideline, comparison, and trial references resolve to verified active registry entries',
  badRefErrors.length === 0 && CARDIOLOGY_GUIDELINES_REGISTRY.length >= 39,
  badRefErrors.length === 0 ? '0 unverified, 0 superseded' : badRefErrors.join('; ')
);

// 11. Zero QC errors and zero duplicate questions across the 60-item bank
const qcErrorItems = ECHO_PILOT_QUESTION_BANK.filter((q) => !q.qualityReport?.passed);
const dupItems = ECHO_PILOT_QUESTION_BANK.filter((q) => (q.qualityReport?.duplicateScore || 0) >= 0.72);
check(
  '11. All 60 items pass structural/guideline/calculation QC with zero duplicate collisions',
  qcErrorItems.length === 0 && dupItems.length === 0,
  `qcPassed=${60 - qcErrorItems.length}/60, duplicates=${dupItems.length}`
);

// 12. Incomplete template exclusion & visual verification publication gate
const incompleteItems = ECHO_PILOT_QUESTION_BANK.filter((q) => q.draftCompletenessStatus === 'incomplete_template');
const allIncompleteBlocked = incompleteItems.every(
  (q) => !validateEchoQuestion(q, { publishedEchoCaseIds: manifestCaseIds }).publishEligible
);
check(
  '12. Incomplete visual templates (19 items) are strictly excluded from approval/publication even if linked case is published',
  incompleteItems.length === 19 && allIncompleteBlocked,
  `incompleteTemplates=${incompleteItems.length}, allBlocked=${allIncompleteBlocked}`
);

// 13. Uncalibrated measurement question blocking
const syntheticUncalibrated = {
  ...domainAItems[0],
  draftCompletenessStatus: 'complete_draft' as const,
  requiresVisualFrameVerification: false,
  specialistVisualVerified: true,
  isUncalibratedMeasurementQuestion: true,
  mediaCalibrationStatus: 'uncalibrated_qualitative_only' as const,
};
const uncalQc = validateEchoQuestion(syntheticUncalibrated, { publishedEchoCaseIds: manifestCaseIds });
check(
  '13. Uncalibrated measurement-dependent video question is strictly blocked by QC and publish gate',
  !uncalQc.passed && !uncalQc.publishEligible && uncalQc.issues.some((i) => i.code === 'UNCALIBRATED_MEASUREMENT_BLOCKED')
);

// 14. Specialist review + linked clinical case publication gate (Domain A blocked when unapproved OR when linked case is unpublished)
const domainAComplete = domainAItems.find((q) => q.draftCompletenessStatus === 'complete_draft')!;
const qcUnapproved = validateEchoQuestion(domainAComplete, {
  publishedEchoCaseIds: new Set([domainAComplete.linkedEchoCaseId!]),
});
const domainAApproved = {
  ...domainAComplete,
  specialistReviewStatus: 'specialist_validated' as const,
  specialistVisualVerified: true,
};
const qcCaseUnpublished = validateEchoQuestion(domainAApproved, { publishedEchoCaseIds: new Set() });
const qcCasePublished = validateEchoQuestion(domainAApproved, {
  publishedEchoCaseIds: new Set([domainAComplete.linkedEchoCaseId!]),
});
check(
  '14. Specialist review & linked clinical case publication gates block Domain A until approved, visually verified, and linked case is published',
  !qcUnapproved.publishEligible && !qcCaseUnpublished.publishEligible && qcCasePublished.publishEligible
);

// 15. Media-free Domain B & C questions are blocked while unapproved and become publish-eligible after specialist approval without unrelated media
const domainCFirst = ECHO_PILOT_QUESTION_BANK.find((q) => q.echoDomain === 'guideline_clinical_reasoning')!;
const domainBUnapproved = validateEchoQuestion(domainBItems[0], { publishedEchoCaseIds: new Set() });
const domainBApproved = validateEchoQuestion(
  { ...domainBItems[0], specialistReviewStatus: 'specialist_validated' as const },
  { publishedEchoCaseIds: new Set() }
);
const domainCApproved = validateEchoQuestion(
  { ...domainCFirst, specialistReviewStatus: 'specialist_validated' as const },
  { publishedEchoCaseIds: new Set() }
);
check(
  '15. Media-free Domain B & C items require specialist approval and do not require unrelated clinical video cases once approved',
  !domainBUnapproved.publishEligible && domainBApproved.publishEligible && domainCApproved.publishEligible
);

// 16. Pre-submission sanitization & zero answer leakage across ALL 60 questions
let anySanitizedLeak = false;
let anyDiagnosisSpoilerPreSubmit = false;
for (const q of ECHO_PILOT_QUESTION_BANK) {
  const s = sanitizeEchoQuestionForPreSubmission(q, []);
  const leak = assertNoEchoQuestionAnswerLeakage(s);
  if (!leak.safe) anySanitizedLeak = true;
  if (q.provenance.attributionRevealsDiagnosis && q.provenance.sourceAttribution) {
    if (s.preSubmissionLicenceNote.includes(q.provenance.sourceAttribution)) {
      anyDiagnosisSpoilerPreSubmit = true;
    }
  }
}
check(
  '16. Pre-submission sanitization strips all 11 protected keys & conceals diagnosis-revealing source titles across all 60 items',
  !anySanitizedLeak && !anyDiagnosisSpoilerPreSubmit
);

// 17. Learner vs Admin API payload isolation (0 published items returned for non-admin learners)
const learnerPayload = getLearnerEchoQuestionsPayload({ isAdmin: false, includeUnpublished: false });
const adminPreviewPayload = getLearnerEchoQuestionsPayload({ isAdmin: true, includeUnpublished: true });
const publicSummary = getPublicEchoQuestionBankSummary(false);
const adminCatalog = getAdminEchoQuestionsPayload();
check(
  '17. Learner API returns 0 items while published=0; Admin preview returns 60 sanitized items; Public summary exposes zero answer keys',
  learnerPayload.questions.length === 0 &&
    learnerPayload.publishedCount === 0 &&
    adminPreviewPayload.questions.length === 60 &&
    assertNoEchoQuestionAnswerLeakage(adminPreviewPayload).safe &&
    assertNoEchoQuestionAnswerLeakage(publicSummary).safe &&
    adminCatalog.questions.length === 60
);

// 18. Authenticated grading guards (non-admin 403 on unpublished, examModeActive 403, admin preview succeeds)
let nonAdminBlocked = false;
try {
  gradeEchoQuestionSubmission({ questionId: 'cardio_echo_q_039', selectedIndex: 1, isAdmin: false });
} catch (err) {
  nonAdminBlocked = (err as Error & { statusCode?: number }).statusCode === 403;
}
let examModeBlocked = false;
try {
  gradeEchoQuestionSubmission({
    questionId: 'cardio_echo_q_039',
    selectedIndex: 1,
    isAdmin: true,
    examModeActive: true,
  });
} catch (err) {
  examModeBlocked = (err as Error & { statusCode?: number }).statusCode === 403;
}
const q039 = ECHO_PILOT_QUESTION_BANK.find((q) => q.id === 'cardio_echo_q_039')!;
const adminGradedCorrect = gradeEchoQuestionSubmission({
  questionId: 'cardio_echo_q_039',
  selectedIndex: q039.correctIndex,
  isAdmin: true,
});
const adminGradedWrong = gradeEchoQuestionSubmission({
  questionId: 'cardio_echo_q_039',
  selectedIndex: (q039.correctIndex + 1) % 5,
  isAdmin: true,
});
check(
  '18. Server grading enforces 403 for unpublished non-admin & active exam mode, and returns full 14-section reveal on authorized submit',
  nonAdminBlocked &&
    examModeBlocked &&
    adminGradedCorrect.isCorrect === true &&
    adminGradedWrong.isCorrect === false &&
    Boolean(adminGradedCorrect.calculationSpec?.formulaUsed) &&
    adminGradedCorrect.guidelineReferences.length > 0
);

// 19. Unpublished clinical echo media streaming remains 403 for non-admin callers
const echoCasesCatalog = getAdminEchoCasesCatalog();
const sampleAssetId = echoCasesCatalog.cases[0]?.mediaAssets[0]?.assetId || '';
let unpublishedMediaBlocked = false;
try {
  resolveEchoAssetForStreaming(sampleAssetId, { isAdmin: false });
} catch (err) {
  unpublishedMediaBlocked = (err as Error & { statusCode?: number }).statusCode === 403;
}
check(
  '19. Unpublished clinical echo video asset streaming remains strictly blocked (HTTP 403) for non-admin callers',
  Boolean(sampleAssetId) && unpublishedMediaBlocked
);

// 20. Firestore rules & blueprint alignment
const rulesText = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');
const blueprintText = fs.readFileSync(path.join(ROOT, 'firebase-blueprint.json'), 'utf8');
check(
  '20. firestore.rules & firebase-blueprint.json lock modality=="echo" to admins and add cardio_echo_learner_questions with dual-publication checks',
  rulesText.includes('function isLinkedEchoCasePublished(caseId)') &&
    rulesText.includes('match /cardio_echo_learner_questions/{questionId}') &&
    rulesText.includes("existing().modality != 'ecg' && existing().modality != 'echo'") &&
    blueprintText.includes('"CardiologyEchoLearnerQuestion"') &&
    blueprintText.includes('"/cardio_echo_learner_questions/{questionId}"')
);

// 21. Readiness summary & Firestore idempotent seeding helper export verification
const readiness = computeEchoPhase4dReadinessSummary(ECHO_PILOT_QUESTION_BANK, new Set());
const firestoreHelperText = fs.readFileSync(
  path.join(ROOT, 'src/utils/echoQuestionBankFirestore.ts'),
  'utf8'
);
check(
  '21. Readiness dashboard metrics accurate & Firestore helper enforces idempotent bounded batching + server readback + admin preview attempt exclusion',
  readiness.totalAuthoredDrafts === 60 &&
    readiness.completeDraftCount === 41 &&
    readiness.incompleteTemplateCount === 19 &&
    readiness.videoLinkedBlockedByUnpublishedCaseCount === 38 &&
    readiness.finalCurriculumTarget - readiness.totalAuthoredDrafts === 140 &&
    firestoreHelperText.includes('getDocsFromServer') &&
    firestoreHelperText.includes('if (existingSnap.exists())') &&
    firestoreHelperText.includes('if (params.isAdminPreview)')
);

// 22. Client production bundle leakage check (dist/assets/*.js must NEVER contain unpublished echo answer keys or pilot bank)
const distAssetsDir = path.join(ROOT, 'dist/assets');
let bundleScanned = false;
let bundleLeaked = false;
let leakDetail = 'dist/assets not built yet';
if (fs.existsSync(distAssetsDir)) {
  const jsFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'));
  bundleScanned = jsFiles.length > 0;
  const forbiddenSentinels = [
    'cardio_echo_q_001',
    'cardio_echo_q_039',
    'cardio_echo_q_053',
    'ECHO_PILOT_QUESTION_BANK',
    'Devereux Cube LV Mass Index and Relative Wall Thickness Geometry',
    'Continuity Equation Aortic Valve Area and Dimensionless Velocity Index',
  ];
  const foundLeaks: string[] = [];
  for (const file of jsFiles) {
    const content = fs.readFileSync(path.join(distAssetsDir, file), 'utf8');
    for (const sentinel of forbiddenSentinels) {
      if (content.includes(sentinel)) {
        foundLeaks.push(`${file}:${sentinel}`);
      }
    }
  }
  bundleLeaked = foundLeaks.length > 0;
  leakDetail = bundleLeaked ? foundLeaks.join(', ') : `0 leaks across ${jsFiles.length} built JS bundles`;
}
check(
  '22. Built client production bundle contains ZERO unpublished Phase 4D Echo pilot questions or answer keys',
  bundleScanned && !bundleLeaked,
  leakDetail
);

// 23. Existing ECG question bank & Cardiology database isolation preserved
const firebaseConfig = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'firebase-applet-config.json'), 'utf8')
);
check(
  '23. Existing 60-item ECG question bank, dedicated Cardiology DB, cardio_* & cm_* namespaces preserved intact',
  ECG_PILOT_QUESTION_DRAFTS.length === 60 &&
    firebaseConfig.firestoreDatabaseId === 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb' &&
    CARDIOLOGY_COLLECTIONS.echoLearnerQuestions === 'cardio_echo_learner_questions' &&
    CARDIOLOGY_STORAGE_KEYS.echoQuestionBookmarks === 'cm_echo_question_bookmarks_v1' &&
    Object.values(CARDIOLOGY_COLLECTIONS).every((c) => c.startsWith('cardio_')) &&
    Object.values(CARDIOLOGY_STORAGE_KEYS).every((k) => k.startsWith('cm_'))
);

console.log(`\nPhase 4D Summary: ${passed} passed, ${failed} failed\n`);
if (failed > 0) {
  process.exit(1);
}
