/**
 * Cardiology Masterclass — Public Guest Access Verification Suite
 *
 * Verifies unauthenticated guest learning mode, 9-bank eligibility counts
 * (3,050 authored / 3,037 eligible / 13 incomplete excluded / 0 published),
 * cryptographic in-memory guest tokens, answer-free pre-submission payloads,
 * post-submission explanation delivery, cross-guest session isolation,
 * bulk extraction rate protection, Primary Admin guest pause/resume controls,
 * and preservation of existing security rules & storage namespaces.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
} from '../src/lib/cardiologyIsolation.ts';
import { EDUCATIONAL_BETA_NOTICE } from '../src/types/sharedBeta.ts';
import {
  completePublicGuestSession,
  createPublicGuestSession,
  exportReadOnlyNineBankAuditPayload,
  getPublicGuestStatus,
  getServerAdminAuthorizationState,
  issuePublicGuestToken,
  listPublicGuestQuestions,
  performAdminUserAction,
  PRIMARY_ADMIN_EMAIL,
  resetSharedBetaStateForTests,
  resolveOrRegisterUser,
  setBetaStoragePathForTests,
  SharedBetaHttpError,
  submitPublicGuestSessionAnswer,
  togglePublicGuestSessionFlag,
  updateBetaSystemSettings,
  verifyPublicGuestToken,
} from '../server/sharedBetaAccessService.ts';

interface CheckResult {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

const results: CheckResult[] = [];

function record(id: string, label: string, passed: boolean, detail: string) {
  results.push({ id, label, passed, detail });
  console.log(`[${passed ? 'PASS' : 'FAIL'}] ${id} — ${label}: ${detail}`);
}

function expectThrowsStatus(fn: () => unknown, expectedStatus: number): boolean {
  try {
    fn();
    return false;
  } catch (err) {
    return err instanceof SharedBetaHttpError && err.statusCode === expectedStatus;
  }
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cardio-public-guest-test-'));
const tmpFile = path.join(tmpDir, 'beta-registry.json');

try {
  setBetaStoragePathForTests(tmpFile);
  resetSharedBetaStateForTests();

  // 1. Public guest status contract & 9-bank inventory integrity
  const status = getPublicGuestStatus();
  const statusJson = JSON.stringify(status);
  const expectedDisclaimer =
    'Cardiology Masterclass is a postgraduate study resource. Some questions still need independent clinical validation. Practice scores are for self-assessment. Consult the current guideline for clinical decisions.';
  const bankTargets: Record<string, number> = {
    general: 2100,
    ecg: 300,
    echo: 200,
    angio: 100,
    cmr: 75,
    ct: 75,
    haemodynamics: 50,
    integratedCases: 100,
    evidence: 50,
  };
  const allBanksMatch =
    status.catalogOverview.banks.length === 9 &&
    status.catalogOverview.banks.every((b) => bankTargets[b.bankKey] === b.authoredCount);
  const noLeakedKeysInStatus =
    !statusJson.includes('correctIndex') &&
    !statusJson.includes('correctAnswerExplanation') &&
    !statusJson.includes('examinationPearl') &&
    !('publicGuestDraftAccessActivatedBy' in status);

  record(
    'PG-01',
    'Public Guest Status & 3,050-Item Inventory Integrity',
    status.publicGuestAccessEnabled === true &&
      status.scoredLearnerExamsEnabled === false &&
      status.overallProductionReady === false &&
      status.betaNotice === expectedDisclaimer &&
      EDUCATIONAL_BETA_NOTICE === expectedDisclaimer &&
      status.catalogOverview.totalAuthoredQuestions === 3050 &&
      status.catalogOverview.totalBetaEligibleDrafts === 3037 &&
      status.catalogOverview.totalIncompleteExcluded === 13 &&
      status.catalogOverview.totalHeldForSpecialistReview === 0 &&
      status.catalogOverview.totalPublished === 0 &&
      allBanksMatch &&
      noLeakedKeysInStatus,
    `authored=${status.catalogOverview.totalAuthoredQuestions}, eligible=${status.catalogOverview.totalBetaEligibleDrafts}, incomplete=${status.catalogOverview.totalIncompleteExcluded}, heldSpecialistReview=${status.catalogOverview.totalHeldForSpecialistReview}, published=${status.catalogOverview.totalPublished}, banks=${status.catalogOverview.banks.length}`
  );

  // 2. Cryptographic temporary guest token issuance & invalid token rejection
  const guestA = issuePublicGuestToken('10.0.0.10');
  const guestB = issuePublicGuestToken('10.0.0.11');
  const verifiedA = verifyPublicGuestToken(guestA.guestToken);
  const missingRejected = expectThrowsStatus(() => verifyPublicGuestToken(''), 401);
  const forgedRejected = expectThrowsStatus(
    () => verifyPublicGuestToken('gst_forged_token_000000000000000000000000000000'),
    401
  );

  record(
    'PG-02',
    'Cryptographic Guest Token Minting & Rejection of Forged Tokens',
    guestA.guestToken.startsWith('gst_') &&
      guestA.guestToken.length >= 60 &&
      guestA.guestId !== guestB.guestId &&
      verifiedA.guestId === guestA.guestId &&
      missingRejected &&
      forgedRejected,
    `guestA=${guestA.guestId}, guestB=${guestB.guestId}, forged/missing rejected with 401`
  );

  // 3. Bounded pagination, answer-free pre-submission browse & incomplete exclusion
  const browsePage = listPublicGuestQuestions(guestA.guestToken, '10.0.0.10', {
    limit: 500, // should be capped to 20
    page: 1,
  });
  const browseJson = JSON.stringify(browsePage.items);
  const hasAnswerLeak =
    browseJson.includes('correctIndex') ||
    browseJson.includes('correctAnswerExplanation') ||
    browseJson.includes('incorrectOptionExplanations') ||
    browseJson.includes('examinationPearl') ||
    browseJson.includes('commonExaminationTrap');
  const hasIncompleteTemplate = browsePage.items.some((q) =>
    q.stem.toLowerCase().includes('placeholder')
  );

  record(
    'PG-03',
    'Bounded Pagination & Answer-Free Browse Payload',
    browsePage.limit === 20 &&
      browsePage.items.length === 20 &&
      browsePage.total === 3037 &&
      !hasAnswerLeak &&
      !hasIncompleteTemplate,
    `cappedLimit=${browsePage.limit}, returned=${browsePage.items.length}, total=${browsePage.total}, answerLeak=${hasAnswerLeak}`
  );

  // 4. Guest Tutor Mode session: answer-free initial payload -> explanation strictly post-submission
  const tutorSession = createPublicGuestSession(guestA.guestToken, '10.0.0.10', {
    preset: 'custom',
    mode: 'tutor',
    banks: ['general', 'ecg', 'echo'],
    questionCount: 5,
  });
  const tutorSessionJson = JSON.stringify(tutorSession.questions);
  const tutorPreLeak =
    tutorSessionJson.includes('correctIndex') ||
    tutorSessionJson.includes('correctAnswerExplanation');

  const firstQ = tutorSession.questions[0];
  const gradeRes = submitPublicGuestSessionAnswer(
    guestA.guestToken,
    tutorSession.session.sessionId,
    { questionId: firstQ.id, selectedIndex: 0 }
  );
  const flagRes = togglePublicGuestSessionFlag(
    guestA.guestToken,
    tutorSession.session.sessionId,
    firstQ.id
  );
  const completedTutor = completePublicGuestSession(
    guestA.guestToken,
    tutorSession.session.sessionId
  );

  record(
    'PG-04',
    'Guest Tutor Mode Session, Grading, Flagging & Completion',
    !tutorPreLeak &&
      tutorSession.questions.length === 5 &&
      Boolean(gradeRes.feedback && gradeRes.feedback.correctAnswerExplanation.length > 10) &&
      flagRes.flaggedIds.includes(firstQ.id) &&
      completedTutor.resultLabel === 'Educational Practice Result' &&
      completedTutor.items.length === 5,
    `preLeak=${tutorPreLeak}, postExplanationLen=${gradeRes.feedback?.correctAnswerExplanation.length ?? 0}, resultLabel="${completedTutor.resultLabel}"`
  );

  // 5. Guest Timed Practice Mode: no premature explanation before completion
  const timedSession = createPublicGuestSession(guestA.guestToken, '10.0.0.10', {
    preset: 'custom',
    mode: 'timed_exam',
    banks: ['ecg'],
    questionCount: 5,
  });
  const timedQ0 = timedSession.questions[0];
  const timedAnswerRes = submitPublicGuestSessionAnswer(
    guestA.guestToken,
    timedSession.session.sessionId,
    { questionId: timedQ0.id, selectedIndex: 1 }
  );
  const timedCompleted = completePublicGuestSession(
    guestA.guestToken,
    timedSession.session.sessionId
  );

  record(
    'PG-05',
    'Guest Timed Practice Mode Withholds Explanations Until Completion',
    timedSession.questions.every((q) => q.bankKey === 'ecg') &&
      timedAnswerRes.feedback === null &&
      timedCompleted.items[0].correctAnswerExplanation.length > 10,
    `bankKey=ecg, midSessionFeedback=${timedAnswerRes.feedback}, postCompletionExplanationLen=${timedCompleted.items[0].correctAnswerExplanation.length}`
  );

  // 6. Strict cross-guest session ownership isolation
  const guestASession = createPublicGuestSession(guestA.guestToken, '10.0.0.10', {
    preset: 'custom',
    mode: 'tutor',
    banks: ['general'],
    questionCount: 5,
  });
  const crossAnswerBlocked = expectThrowsStatus(
    () =>
      submitPublicGuestSessionAnswer(guestB.guestToken, guestASession.session.sessionId, {
        questionId: guestASession.questions[0].id,
        selectedIndex: 0,
      }),
    403
  );
  const crossFlagBlocked = expectThrowsStatus(
    () =>
      togglePublicGuestSessionFlag(
        guestB.guestToken,
        guestASession.session.sessionId,
        guestASession.questions[0].id
      ),
    403
  );
  const crossCompleteBlocked = expectThrowsStatus(
    () => completePublicGuestSession(guestB.guestToken, guestASession.session.sessionId),
    403
  );

  record(
    'PG-06',
    'Cross-Guest Session Ownership Isolation (403)',
    crossAnswerBlocked && crossFlagBlocked && crossCompleteBlocked,
    `crossAnswer=${crossAnswerBlocked}, crossFlag=${crossFlagBlocked}, crossComplete=${crossCompleteBlocked}`
  );

  // 7. Primary Admin pause & resume of publicGuestAccessEnabled (and non-admin blocked)
  resolveOrRegisterUser({
    uid: 'uid-primary-admin',
    email: PRIMARY_ADMIN_EMAIL,
    displayName: 'Primary Admin',
  });
  resolveOrRegisterUser({
    uid: 'uid-regular-learner',
    email: 'fellow@example.org',
    displayName: 'Cardiology Fellow',
  });

  const nonAdminToggleBlocked = expectThrowsStatus(
    () => updateBetaSystemSettings('uid-regular-learner', { publicGuestAccessEnabled: false }),
    403
  );

  const pausedSettings = updateBetaSystemSettings('uid-primary-admin', {
    publicGuestAccessEnabled: false,
  });
  const guestBrowseBlockedWhenPaused = expectThrowsStatus(
    () => listPublicGuestQuestions(guestA.guestToken, '10.0.0.10', { limit: 5 }),
    403
  );
  const guestSessionBlockedWhenPaused = expectThrowsStatus(
    () =>
      createPublicGuestSession(guestA.guestToken, '10.0.0.10', {
        preset: 'custom',
        mode: 'tutor',
        questionCount: 5,
      }),
    403
  );

  const resumedSettings = updateBetaSystemSettings('uid-primary-admin', {
    publicGuestAccessEnabled: true,
  });
  const statusAfterResume = getPublicGuestStatus();

  record(
    'PG-07',
    'Primary Admin Control Over Public Guest Access (Pause / Resume / Non-Admin Blocked)',
    nonAdminToggleBlocked &&
      pausedSettings.publicGuestAccessEnabled === false &&
      guestBrowseBlockedWhenPaused &&
      guestSessionBlockedWhenPaused &&
      resumedSettings.publicGuestAccessEnabled === true &&
      statusAfterResume.catalogOverview.totalPublished === 0,
    `nonAdminBlocked=${nonAdminToggleBlocked}, pausedBlocked=${guestBrowseBlockedWhenPaused && guestSessionBlockedWhenPaused}, resumed=${resumedSettings.publicGuestAccessEnabled}`
  );

  // 8. Bulk extraction protection (429 after exceeding hourly guest item budget)
  const scraperGuest = issuePublicGuestToken('10.0.0.99');
  let hitBulkCap = false;
  for (let i = 0; i < 16; i += 1) {
    try {
      listPublicGuestQuestions(scraperGuest.guestToken, '10.0.0.99', {
        page: i + 1,
        limit: 20,
      });
    } catch (err) {
      if (err instanceof SharedBetaHttpError && err.statusCode === 429) {
        hitBulkCap = true;
        break;
      }
      throw err;
    }
  }

  record(
    'PG-08',
    'Hourly Bulk Extraction Protection (429)',
    hitBulkCap,
    `bulkCapTriggered=${hitBulkCap}`
  );

  // 9. Isolation namespaces, Firestore rules integrity & SW API cache bypass
  const collectionsCount = Object.keys(CARDIOLOGY_COLLECTIONS).length;
  const storageKeysCount = Object.keys(CARDIOLOGY_STORAGE_KEYS).length;
  const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  const swText = fs.readFileSync(path.resolve(process.cwd(), 'public/sw.js'), 'utf8');
  const rulesIntact =
    rulesText.includes('allow read, write: if false;') &&
    rulesText.includes('bangled1995@gmail.com') &&
    !rulesText.includes('allow read: if true;');
  const swBlocksApi =
    swText.includes("'/api/'") &&
    swText.includes('FORBIDDEN_PATH_PATTERNS') &&
    swText.includes('isStrictlyForbiddenToCache') &&
    swText.includes('no-store');

  record(
    'PG-09',
    'Preserved 39 Collections, 61 Storage Keys, Strict Firestore Rules & SW API Bypass',
    collectionsCount === 39 && storageKeysCount === 61 && rulesIntact && swBlocksApi,
    `collections=${collectionsCount}, storageKeys=${storageKeysCount}, rulesIntact=${rulesIntact}, swBlocksApi=${swBlocksApi}`
  );

  // 10. Read-only 9-bank audit export: reconciled inventory, SHA-256 checksums, zero PII/private URLs
  const auditExport = exportReadOnlyNineBankAuditPayload();
  const auditExportJson = JSON.stringify(auditExport);
  const recomputedQuestionsSha = crypto
    .createHash('sha256')
    .update(JSON.stringify(auditExport.questions), 'utf8')
    .digest('hex');
  const recomputedManifestSha = crypto
    .createHash('sha256')
    .update(JSON.stringify(auditExport.manifest), 'utf8')
    .digest('hex');
  const questionsJson = JSON.stringify(auditExport.questions);
  const globalForbiddenLeaks = [
    PRIMARY_ADMIN_EMAIL,
    '@gmail.com',
    'actorEmail',
    'actorUid',
    'streamUrl',
    'signedUrl',
    'idToken',
    'guestToken',
  ];
  const questionForbiddenLeaks = ['privateMediaUrl', 'learnerProgress'];
  const detectedLeaks = [
    ...globalForbiddenLeaks.filter((needle) => auditExportJson.includes(needle)),
    ...questionForbiddenLeaks.filter((needle) => questionsJson.includes(needle)),
  ];
  const anyPrivateMediaUrlInLinkedIds = auditExport.questions.some((q) =>
    q.linkedMediaIds.some((id) => /^https?:\/\//i.test(id) || id.startsWith('/'))
  );

  record(
    'PG-10',
    'Read-Only 9-Bank Audit Export Integrity, Reconciliation & Sensitive Field Exclusion',
    auditExport.readOnly === true &&
      auditExport.manifest.totalBanks === 9 &&
      auditExport.manifest.totalAuthored === 3050 &&
      auditExport.manifest.totalCompleteDrafts === 3037 &&
      auditExport.manifest.totalIncompleteTemplates === 13 &&
      auditExport.manifest.totalHeldForSpecialistReview === 0 &&
      auditExport.manifest.totalGuestEligible === 3037 &&
      auditExport.manifest.totalPublished === 0 &&
      auditExport.questions.length === 3050 &&
      auditExport.questionsSha256 === recomputedQuestionsSha &&
      auditExport.manifestSha256 === recomputedManifestSha &&
      detectedLeaks.length === 0 &&
      !anyPrivateMediaUrlInLinkedIds,
    `items=${auditExport.questions.length}, guestEligible=${auditExport.manifest.totalGuestEligible}, incomplete=${auditExport.manifest.totalIncompleteTemplates}, heldReview=${auditExport.manifest.totalHeldForSpecialistReview}, leaks=${detectedLeaks.length}, sha256Valid=${auditExport.questionsSha256 === recomputedQuestionsSha}`
  );

  // 11. All 6 audited items revised (v2, Specialist Review, revision history preserved, available for guest practice)
  const auditedIds = ['GC-1204', 'GC-1212', 'GC-0529', 'GC-0676', 'GC-0084', 'GC-1367'];
  const auditedRecords = auditedIds.map((id) => auditExport.questions.find((q) => q.id === id));
  const allSixRevisedAndAvailable = auditedRecords.every(
    (q) =>
      q &&
      q.version === 2 &&
      q.workflowStatus === 'Specialist Review' &&
      q.published === false &&
      q.guestEligible === true &&
      q.guestExclusionReason === null &&
      q.revisionHistory.length >= 2
  );

  // Specific clinical accuracy checks on each of the 6 revised drafts
  const q1204 = auditedRecords[0]!;
  const q1212 = auditedRecords[1]!;
  const q0529 = auditedRecords[2]!;
  const q0676 = auditedRecords[3]!;
  const q0084 = auditedRecords[4]!;
  const q1367 = auditedRecords[5]!;

  const clinicalChecksPassed =
    q1204.rationales.correctAnswerExplanation.includes('1 to 4 weeks') &&
    q1204.rationales.correctAnswerExplanation.includes('ISTH major or clinically relevant nonmajor') &&
    q1212.rationales.correctAnswerExplanation.includes('NOT be based solely on the presence of an LV apical aneurysm') &&
    q1212.rationales.correctAnswerExplanation.includes('2024 AHA/ACC HCM') &&
    q0529.rationales.correctAnswerExplanation.includes('8.2 mm² in the proximal left main stem above the polygon of confluence') &&
    q0529.rationales.correctAnswerExplanation.includes('7.2 mm² at the POC') &&
    q0676.rationales.correctAnswerExplanation.includes('BMI ≥27 kg/m²') &&
    !q0676.rationales.correctAnswerExplanation.includes('BMI >27') &&
    q0676.rationales.correctAnswerExplanation.toLowerCase().includes('hypothesis') &&
    q0084.stem.includes('480 nmol/L') &&
    !q0084.stem.includes('215 mg/dL') &&
    q0084.rationales.correctAnswerExplanation.includes('discouraged') &&
    !q1367.rationales.correctAnswerExplanation.toLowerCase().includes('virtual elimination') &&
    q1367.rationales.correctAnswerExplanation.includes('without mandatory routine post-procedure surveillance');

  record(
    'PG-11',
    '6 Audited Questions Revised (v2, Specialist Review, Clinical Checks, Available for Guest Practice)',
    allSixRevisedAndAvailable && clinicalChecksPassed,
    `allSixRevisedAndAvailable=${allSixRevisedAndAvailable}, clinicalChecksPassed=${clinicalChecksPassed}`
  );

  // 12. Server admin authorization role boundaries (Primary Admin vs Pending User vs Approved Learner)
  const pendingAuth = getServerAdminAuthorizationState('uid-regular-learner', 'fellow@example.org');
  performAdminUserAction('uid-primary-admin', 'uid-regular-learner', { action: 'approve' });
  const approvedLearnerAuth = getServerAdminAuthorizationState(
    'uid-regular-learner',
    'fellow@example.org'
  );
  const primaryAuth = getServerAdminAuthorizationState('uid-primary-admin', PRIMARY_ADMIN_EMAIL);
  const unknownAuth = getServerAdminAuthorizationState('uid-unregistered', 'guest@example.org');

  record(
    'PG-12',
    'Server-Authoritative Admin Role Verification (Primary Admin vs Ordinary Learner)',
    primaryAuth.isAuthorizedAdmin === true &&
      primaryAuth.role === 'PRIMARY_ADMINISTRATOR' &&
      pendingAuth.isAuthorizedAdmin === false &&
      approvedLearnerAuth.isAuthorizedAdmin === false &&
      approvedLearnerAuth.role === 'LEARNER' &&
      unknownAuth.isAuthorizedAdmin === false,
    `primary=${primaryAuth.role}(${primaryAuth.isAuthorizedAdmin}), pending=${pendingAuth.role}(${pendingAuth.isAuthorizedAdmin}), learner=${approvedLearnerAuth.role}(${approvedLearnerAuth.isAuthorizedAdmin}), unknown=${unknownAuth.role}(${unknownAuth.isAuthorizedAdmin})`
  );

  for (const [index, bank] of status.catalogOverview.banks.entries()) {
    const ip = `192.0.2.${index + 1}`;
    const { guestToken } = issuePublicGuestToken(ip);
    const { session, questions } = createPublicGuestSession(guestToken, ip, {
      preset: 'custom',
      mode: 'tutor',
      banks: [bank.bankKey],
      questionCount: 5,
    });
    const { feedback } = submitPublicGuestSessionAnswer(guestToken, session.sessionId, {
      questionId: questions[0].id,
      selectedIndex: 0,
    });
    const review = completePublicGuestSession(guestToken, session.sessionId);
    record(
      `PG-BANK-${index + 1}`,
      `Guest practice through review for ${bank.bankKey}`,
      questions.length === 5 &&
        questions.every((question) => question.bankKey === bank.bankKey) &&
        Boolean(feedback?.correctAnswerExplanation) &&
        review.items.length === questions.length,
      `sessionItems=${questions.length}, reviewItems=${review.items.length}`
    );
  }

  const fullBankIp = '192.0.2.40';
  const fullBankGuest = issuePublicGuestToken(fullBankIp);
  const fullBankInput = {
    preset: 'custom',
    mode: 'tutor',
    banks: status.catalogOverview.banks.map(({ bankKey }) => bankKey),
    deckFilter: 'unanswered',
    questionCount: 40,
  } as const;
  const firstBlock = createPublicGuestSession(fullBankGuest.guestToken, fullBankIp, {
    ...fullBankInput,
    priorAttemptedIds: [],
  });
  const answeredQuestionId = firstBlock.questions[0].id;
  submitPublicGuestSessionAnswer(fullBankGuest.guestToken, firstBlock.session.sessionId, {
    questionId: answeredQuestionId,
    selectedIndex: 0,
  });
  completePublicGuestSession(fullBankGuest.guestToken, firstBlock.session.sessionId);
  const nextBlock = createPublicGuestSession(fullBankGuest.guestToken, fullBankIp, {
    ...fullBankInput,
    priorAttemptedIds: [answeredQuestionId],
  });
  record(
    'PG-FULL-BANK',
    'Full-bank practice continues with unanswered questions',
    firstBlock.questions.length === 40 &&
      nextBlock.questions.length === 40 &&
      nextBlock.questions.every(({ id }) => id !== answeredQuestionId),
    'Two 40-question blocks; the answered question was excluded from the next block.'
  );

  const eligibleQuestions = auditExport.questions.filter((question) => question.guestEligible);
  const incompleteFeedback = eligibleQuestions.filter(({ options, correctIndex, rationales, references }) =>
    !rationales.correctAnswerExplanation.trim() ||
    options.some((_, index) =>
      index !== correctIndex &&
      !rationales.incorrectOptionExplanations[String(index) as '0' | '1' | '2' | '3' | '4']?.trim()
    ) ||
    (references.guidelines.length === 0 && references.trials.length === 0)
  );
  record(
    'PG-FEEDBACK-COVERAGE',
    'Guest items have keyed explanations, distractor explanations and reference metadata',
    incompleteFeedback.length === 0,
    `checked=${eligibleQuestions.length}, incomplete=${incompleteFeedback.length}`
  );

  const visualTestIp = '192.0.2.41';
  const { guestToken: visualTestToken } = issuePublicGuestToken(visualTestIp);
  const matchedMediaIds = [
    'cardio_ecg_q_019_b', 'cardio_echo_q_003', 'cardio_echo_q_013', 'cardio_echo_q_017', 'cardio_echo_q_019', 'cardio_echo_q_027', 'cardio_echo_q_037',
    'cardio_cmr_q_007', 'cardio_cmr_q_008', 'ct_pilot_q_009', 'ct_pilot_q_010',
    'cardio_ecg_q_011_b', 'cardio_echo_q_011', 'cardio_echo_q_023', 'cardio_echo_q_029', 'cardio_ecg_q_006_b', 'cardio_echo_q_007', 'cardio_ecg_q_010_b', 'cardio_echo_q_035', 'cardio_ecg_q_005_b', 'cardio_echo_q_005', 'cardio_ecg_q_007_b', 'cardio_echo_q_015', 'cardio_ecg_q_003_b', 'cardio_echo_q_025', 'cardio_echo_q_021', 'cardio_echo_q_031', 'cardio_echo_q_009', 'cardio_echo_q_033', 'cardio_echo_q_001', 'cardio_angio_q_009', 'cardio_angio_q_010',
    'cardio_echo_q_002', 'cardio_echo_exp_002', 'cardio_echo_exp_003', 'cardio_echo_exp_020',
    'cardio_angio_q_006', 'cardio_angio_q_007', 'cardio_echo_q_010', 'cardio_echo_q_032',
    'cardio_echo_q_034', 'ECG-EXP-048', 'ECG-EXP-049',
  ];
  const { questions: visualQuestions } = createPublicGuestSession(visualTestToken, visualTestIp, {
    preset: 'custom',
    mode: 'tutor',
    banks: ['echo', 'angio', 'ecg', 'cmr', 'ct'],
    deckFilter: 'bookmarked',
    bookmarkedIds: matchedMediaIds,
    questionCount: matchedMediaIds.length,
  });
  record(
    'PG-LINKED-MEDIA',
    'Matched clinical clips are available before answering',
    visualQuestions.length === matchedMediaIds.length &&
      visualQuestions.every((question) =>
        matchedMediaIds.includes(question.id) &&
        question.clinicalMedia?.every(({ src }) => src.startsWith('/clinical-examples/')
          ? fs.existsSync(path.join('public', src))
          : src.startsWith('https://litfl.com/wp-content/uploads/')) &&
        question.clinicalMedia.length > 0 &&
        !question.requiresUnavailableMedia &&
        !('correctIndex' in question)
      ),
    `checked=${visualQuestions.length}`
  );

  const failed = results.filter((r) => !r.passed);
  console.log(`\nSummary: ${results.length - failed.length}/${results.length} checks passed.`);
  if (failed.length > 0) {
    console.error('Failed checks:', failed.map((f) => f.id).join(', '));
    process.exitCode = 1;
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
