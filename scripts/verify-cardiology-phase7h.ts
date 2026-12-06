/**
 * Cardiology Masterclass — Phase 7H Verification Suite
 *
 * Automated verification of Shared Learning Beta RBAC, cryptographic invitations,
 * 3,050-question eligibility filtering (2,999 complete / 51 incomplete excluded),
 * cross-user session isolation, community question reporting, aggregate analytics
 * safeguards, QR generator, deterministic study planner, Firestore rules integrity,
 * and preservation of all 39 cardio_* collections & 61 cm_* storage keys.
 *
 * NOTE: Multi-user backend checks simulate distinct verified Google UIDs directly
 * against server/sharedBetaAccessService.ts using an isolated temporary test registry.
 * Live external non-admin Google Sign-In on the Shared App URL requires manual testing
 * with a separate Google account by the administrator.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
} from '../src/lib/cardiologyIsolation.ts';
import {
  EDUCATIONAL_BETA_NOTICE,
  SHARED_APP_HOSTING_URL,
} from '../src/types/sharedBeta.ts';
import { generateQrMatrix, qrMatrixToSvgPath } from '../src/utils/qrSvgGenerator.ts';
import {
  buildDeterministicBetaStudyPlan,
  DEFAULT_BETA_STUDY_PLANNER_CONFIG,
} from '../src/utils/betaStudyPlanner.ts';
import {
  completeBetaPracticeSession,
  createBetaInvitation,
  createBetaPracticeSession,
  getBetaAggregateAnalytics,
  getBetaInventoryEligibilityAudit,
  getPublicBetaStatus,
  listBetaUsersForAdmin,
  listCommunityReportsForTriage,
  listMyCommunityReports,
  listSanitizedBetaQuestions,
  performAdminUserAction,
  PRIMARY_ADMIN_EMAIL,
  redeemBetaInvitation,
  resetSharedBetaStateForTests,
  resolveOrRegisterUser,
  revokeBetaInvitation,
  setBetaStoragePathForTests,
  setQuestionClinicalSafetyFlag,
  SharedBetaHttpError,
  submitAccessRequestNote,
  submitBetaSessionAnswer,
  submitCommunityQuestionReport,
  triageCommunityReport,
  updateBetaSystemSettings,
  updateOwnUserProfile,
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
  const mark = passed ? 'PASS' : 'FAIL';
  console.log(`[${mark}] ${id} — ${label}: ${detail}`);
}

function expectThrowsStatus(fn: () => unknown, expectedStatus: number): boolean {
  try {
    fn();
    return false;
  } catch (err) {
    return err instanceof SharedBetaHttpError && err.statusCode === expectedStatus;
  }
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cardio-phase7h-'));
const tmpRegistryPath = path.join(tmpDir, 'beta_registry_test.json');
resetSharedBetaStateForTests(tmpRegistryPath);

try {
  // 1. Preservation of exact 39 cardio_* collections & 61 cm_* storage keys
  const collectionCount = Object.keys(CARDIOLOGY_COLLECTIONS).length;
  const storageKeyCount = Object.keys(CARDIOLOGY_STORAGE_KEYS).length;
  record(
    '7H-01',
    'Preserved 39 cardio_* collections & 61 cm_* browser keys',
    collectionCount === 39 && storageKeyCount === 61,
    `collections=${collectionCount}, storageKeys=${storageKeyCount}`
  );

  // 2. 3,050-question Beta Content Eligibility Audit (2,999 complete / 51 incomplete / 6 held in Specialist Review / 2,993 eligible / 0 published)
  const audit = getBetaInventoryEligibilityAudit();
  record(
    '7H-02',
    'Beta eligibility audit counts across all 9 banks',
    audit.totalAuthored === 3050 &&
      audit.totalCompleteDrafts === 2999 &&
      audit.totalIncompleteTemplates === 51 &&
      audit.totalHeldForSpecialistReview === 6 &&
      audit.totalBetaAccessEligible === 2993 &&
      audit.totalPublished === 0 &&
      audit.totalExaminationEligible === 0 &&
      audit.scoredLearnerExamsEnabled === false &&
      audit.overallProductionReady === false &&
      audit.mediaLicenceCheck.totalAuthenticCases === 86 &&
      audit.mediaLicenceCheck.totalAuthenticAssets === 97,
    `authored=${audit.totalAuthored}, complete=${audit.totalCompleteDrafts}, incompleteExcluded=${audit.totalIncompleteTemplates}, heldSpecialistReview=${audit.totalHeldForSpecialistReview}, betaEligible=${audit.totalBetaAccessEligible}, published=${audit.totalPublished}, cases=${audit.mediaLicenceCheck.totalAuthenticCases}, media=${audit.mediaLicenceCheck.totalAuthenticAssets}`
  );

  // 3. Public landing status exposes ZERO clinical stems or answer keys
  const publicStatus = getPublicBetaStatus();
  const publicJson = JSON.stringify(publicStatus);
  record(
    '7H-03',
    'Public landing status exposes zero protected content or answer keys',
    !publicJson.includes('correctIndex') &&
      !publicJson.includes('clinicalVignette') &&
      publicStatus.sharedAppUrl === SHARED_APP_HOSTING_URL &&
      publicStatus.betaNotice === EDUCATIONAL_BETA_NOTICE,
    `registrationMode=${publicStatus.registrationMode}, banks=${publicStatus.catalogOverview.totalBanks}`
  );

  // 4. Primary Admin registration & immutable protection + separate Clinical Reviewer status
  const adminMe = resolveOrRegisterUser({
    uid: 'uid-primary-admin',
    email: PRIMARY_ADMIN_EMAIL,
    displayName: 'Primary Admin',
  });
  const cannotDemotePrimary = expectThrowsStatus(
    () => performAdminUserAction('uid-primary-admin', 'uid-primary-admin', { action: 'suspend' }),
    403
  );
  record(
    '7H-04',
    'Immutable Primary Admin & explicit Admin vs Clinical Reviewer separation',
    adminMe.account.role === 'PRIMARY_ADMINISTRATOR' &&
      adminMe.permissions.isPrimaryAdmin === true &&
      adminMe.account.clinicalReviewerAppointed === false &&
      adminMe.permissions.isClinicalReviewer === false &&
      cannotDemotePrimary,
    `role=${adminMe.account.role}, reviewerAutoAssigned=${adminMe.account.clinicalReviewerAppointed}, suspendBlocked=${cannotDemotePrimary}`
  );

  // 5. Default Invitation-Only mode gates new Google user as PENDING_USER
  const learnerAMe = resolveOrRegisterUser({
    uid: 'uid-learner-a',
    email: 'fellow.a@hospital.org',
    displayName: 'Dr Fellow A',
  });
  const pendingBlockedFromBeta = expectThrowsStatus(
    () => listSanitizedBetaQuestions('uid-learner-a', { page: 1, limit: 10 }),
    403
  );
  const pendingBlockedFromAdmin = expectThrowsStatus(
    () => listBetaUsersForAdmin('uid-learner-a'),
    403
  );
  record(
    '7H-05',
    'Default Mode A (Invitation Only) blocks pending users from beta content and admin APIs',
    learnerAMe.account.role === 'PENDING_USER' &&
      learnerAMe.account.accessStatus === 'pending' &&
      pendingBlockedFromBeta &&
      pendingBlockedFromAdmin,
    `role=${learnerAMe.account.role}, betaBlocked=${pendingBlockedFromBeta}, adminBlocked=${pendingBlockedFromAdmin}`
  );

  // 6. Cryptographic Invitation creation, SHA-256-only disk storage, redemption & never grants admin
  const invite = createBetaInvitation('uid-primary-admin', {
    label: 'Cohort Alpha',
    restrictedEmail: 'fellow.a@hospital.org',
    expiresInHours: 48,
    maxUses: 1,
  });
  const diskText = fs.readFileSync(tmpRegistryPath, 'utf8');
  const rawTokenNotOnDisk = Boolean(invite.rawToken) && !diskText.includes(invite.rawToken!);
  const redeemedA = redeemBetaInvitation('uid-learner-a', invite.rawToken!);
  record(
    '7H-06',
    'Cryptographic invitation stores SHA-256 hash only and activates LEARNER role only',
    rawTokenNotOnDisk &&
      redeemedA.account.role === 'LEARNER' &&
      redeemedA.account.accessStatus === 'active' &&
      redeemedA.permissions.isAdmin === false &&
      redeemedA.permissions.isPrimaryAdmin === false,
    `rawTokenExcludedFromDisk=${rawTokenNotOnDisk}, activatedRole=${redeemedA.account.role}, isAdmin=${redeemedA.permissions.isAdmin}`
  );

  // 7. Exhausted & Revoked invitations rejected cleanly
  const learnerBMe = resolveOrRegisterUser({
    uid: 'uid-learner-b',
    email: 'fellow.b@hospital.org',
    displayName: 'Dr Fellow B',
  });
  const exhaustedRejected = expectThrowsStatus(
    () => redeemBetaInvitation('uid-learner-b', invite.rawToken!),
    410
  );
  const revocableInvite = createBetaInvitation('uid-primary-admin', {
    label: 'Revocable Test',
    maxUses: 5,
  });
  revokeBetaInvitation('uid-primary-admin', revocableInvite.id);
  const revokedRejected = expectThrowsStatus(
    () => redeemBetaInvitation('uid-learner-b', revocableInvite.rawToken!),
    410
  );
  record(
    '7H-07',
    'Exhausted and revoked invitations rejected (HTTP 410)',
    exhaustedRejected && revokedRejected && learnerBMe.account.accessStatus === 'pending',
    `exhaustedRejected=${exhaustedRejected}, revokedRejected=${revokedRejected}`
  );

  // 8. Primary Admin betaDraftAccessEnabled switch defaults FALSE (blocks active learner until explicitly enabled)
  const blockedBeforeRelease = expectThrowsStatus(
    () =>
      createBetaPracticeSession('uid-learner-a', {
        preset: 'quick_20',
        mode: 'tutor',
        questionCount: 5,
      }),
    403
  );
  const updatedSettings = updateBetaSystemSettings('uid-primary-admin', {
    betaDraftAccessEnabled: true,
    registrationMode: 'admin_approval',
  });
  record(
    '7H-08',
    'Explicit Primary Admin betaDraftAccessEnabled release switch governs learner access',
    blockedBeforeRelease &&
      updatedSettings.betaDraftAccessEnabled === true &&
      updatedSettings.registrationMode === 'admin_approval',
    `blockedBeforeSwitch=${blockedBeforeRelease}, enabledAfterSwitch=${updatedSettings.betaDraftAccessEnabled}`
  );

  // 9. Mode B Admin Approval workflow & profile update ignores privilege escalation fields
  submitAccessRequestNote('uid-learner-b', {
    note: 'Cardiology SpR preparing for EECC',
    institution: 'Royal Heart Hospital',
    trainingLevel: 'ST5 Fellow',
  });
  performAdminUserAction('uid-primary-admin', 'uid-learner-b', { action: 'approve' });
  const profB = updateOwnUserProfile('uid-learner-b', {
    institution: 'Royal Heart Hospital',
    trainingLevel: 'ST6 Fellow',
    ...({ role: 'PRIMARY_ADMINISTRATOR', accessStatus: 'active' } as Record<string, string>),
  });
  record(
    '7H-09',
    'Admin approval activates learner and profile PATCH prevents role self-escalation',
    profB.role === 'LEARNER' &&
      profB.accessStatus === 'active' &&
      profB.trainingLevel === 'ST6 Fellow',
    `role=${profB.role}, institution=${profB.institution}`
  );

  // 10. Pre-submission sanitization & Cross-user session isolation (HTTP 403)
  const sessionA = createBetaPracticeSession('uid-learner-a', {
    preset: 'custom',
    mode: 'tutor',
    banks: ['general', 'ecg', 'echo', 'angio', 'cmr', 'ct', 'haemodynamics', 'integratedCases', 'evidence'],
    questionCount: 9,
  });
  const firstQ = sessionA.questions[0];
  const preSubmissionClean =
    !('correctIndex' in firstQ) &&
    !('correctAnswerExplanation' in firstQ) &&
    !('diagnosticTitle' in firstQ);
  const crossUserBlocked = expectThrowsStatus(
    () =>
      submitBetaSessionAnswer('uid-learner-b', sessionA.session.sessionId, {
        questionId: firstQ.id,
        selectedIndex: 0,
      }),
    403
  );
  record(
    '7H-10',
    'Pre-submission payloads strip answers and cross-user session access returns HTTP 403',
    preSubmissionClean && crossUserBlocked,
    `preSubmissionClean=${preSubmissionClean}, crossUserBlocked=${crossUserBlocked}`
  );

  // 11. Practice grading & "Unvalidated Educational Beta Practice Result" completion labeling
  const ansA = submitBetaSessionAnswer('uid-learner-a', sessionA.session.sessionId, {
    questionId: firstQ.id,
    selectedIndex: 0,
  });
  const compA = completeBetaPracticeSession('uid-learner-a', sessionA.session.sessionId);
  record(
    '7H-11',
    'Beta practice grading reveals feedback post-submission and labels results as Unvalidated Beta Practice',
    Boolean(ansA.feedback) &&
      compA.resultLabel === 'Unvalidated Educational Beta Practice Result' &&
      compA.scoredLearnerExamsEnabled === false,
    `resultLabel=${compA.resultLabel}, scorePct=${compA.scorePct}%`
  );

  // 12. Clinical Safety Flag excludes flagged question immediately from beta eligibility
  setQuestionClinicalSafetyFlag('uid-primary-admin', firstQ.id, true, 'Unit test safety exclusion');
  const auditAfterFlag = getBetaInventoryEligibilityAudit();
  setQuestionClinicalSafetyFlag('uid-primary-admin', firstQ.id, false, 'Cleared after test');
  record(
    '7H-12',
    'Clinical safety flag dynamically excludes flagged question from betaAccessEligible',
    auditAfterFlag.totalBetaAccessEligible === 2992 &&
      auditAfterFlag.exclusionTotals.clinical_safety_concern === 1,
    `eligibleWhileFlagged=${auditAfterFlag.totalBetaAccessEligible}, safetyExclusions=${auditAfterFlag.exclusionTotals.clinical_safety_concern}`
  );

  // 13. Community Question Reporting (8 categories, strict per-user visibility, admin triage)
  const rptA = submitCommunityQuestionReport('uid-learner-a', {
    questionId: firstQ.id,
    bankKey: firstQ.bankKey,
    questionCode: firstQ.learnerSafeCode,
    category: 'outdated_guideline',
    comment: 'Check 2024 ESC AF guideline update.',
  });
  const myReportsA = listMyCommunityReports('uid-learner-a');
  const myReportsB = listMyCommunityReports('uid-learner-b');
  const learnerCannotTriage = expectThrowsStatus(
    () => listCommunityReportsForTriage('uid-learner-b'),
    403
  );
  const triaged = triageCommunityReport('uid-primary-admin', rptA.id, {
    status: 'under_review',
    resolutionNote: 'Assigned to arrhythmia reviewer.',
  });
  record(
    '7H-13',
    'Community question reporting isolates learner views and supports reviewer triage',
    myReportsA.length === 1 &&
      !('reportedByEmail' in myReportsA[0]) &&
      myReportsB.length === 0 &&
      learnerCannotTriage &&
      triaged.status === 'under_review',
    `reportsA=${myReportsA.length}, reportsB=${myReportsB.length}, triagedStatus=${triaged.status}`
  );

  // 14. Admin preview attempts strictly excluded from aggregate learner analytics + min sample size safeguard
  const adminSess = createBetaPracticeSession('uid-primary-admin', {
    preset: 'quick_20',
    mode: 'tutor',
    questionCount: 5,
  });
  submitBetaSessionAnswer('uid-primary-admin', adminSess.session.sessionId, {
    questionId: adminSess.questions[0].id,
    selectedIndex: 0,
  });
  completeBetaPracticeSession('uid-primary-admin', adminSess.session.sessionId);
  const analytics = getBetaAggregateAnalytics('uid-primary-admin');
  record(
    '7H-14',
    'Aggregate analytics exclude admin preview sessions and enforce min sample size safeguard',
    analytics.adminPreviewExcluded === true &&
      analytics.summary.totalLearnerAttempts === 1 &&
      analytics.summary.totalPracticeSessions === 1 &&
      analytics.minSampleSizeSafeguard === 3 &&
      analytics.mostMissedQuestions.length === 0,
    `learnerAttempts=${analytics.summary.totalLearnerAttempts}, sessions=${analytics.summary.totalPracticeSessions}, missedRanked=${analytics.mostMissedQuestions.length}`
  );

  // 15. Suspension blocks access immediately while preserving historical progress counters
  performAdminUserAction('uid-primary-admin', 'uid-learner-a', {
    action: 'suspend',
    reason: 'Temporary leave',
  });
  const suspendedBlocked = expectThrowsStatus(
    () => listSanitizedBetaQuestions('uid-learner-a', { page: 1, limit: 5 }),
    403
  );
  const restoredA = performAdminUserAction('uid-primary-admin', 'uid-learner-a', {
    action: 'restore',
  });
  record(
    '7H-15',
    'Suspension revokes beta access immediately while preserving learner attempt history on restore',
    suspendedBlocked &&
      restoredA.accessStatus === 'active' &&
      restoredA.totalBetaAttempts === 1 &&
      restoredA.totalPracticeSessionsCompleted === 1,
    `suspendedBlocked=${suspendedBlocked}, preservedAttempts=${restoredA.totalBetaAttempts}`
  );

  // 16. Delegated Administrator limited authority + Clinical Reviewer separate appointment
  const delegatedB = performAdminUserAction('uid-primary-admin', 'uid-learner-b', {
    action: 'set_role',
    role: 'DELEGATED_ADMINISTRATOR',
    delegatedPermissions: ['manage_invitations'],
  });
  const delegatedCannotChangeSettings = expectThrowsStatus(
    () => updateBetaSystemSettings('uid-learner-b', { betaDraftAccessEnabled: false }),
    403
  );
  const delegatedCanCreateInvite = Boolean(
    createBetaInvitation('uid-learner-b', { label: 'Delegated Cohort', maxUses: 3 }).id
  );
  const revokedB = performAdminUserAction('uid-primary-admin', 'uid-learner-b', {
    action: 'revoke_delegated_admin',
  });
  record(
    '7H-16',
    'Delegated Admin has scoped permissions only and cannot modify security settings',
    delegatedB.role === 'DELEGATED_ADMINISTRATOR' &&
      delegatedCannotChangeSettings &&
      delegatedCanCreateInvite &&
      revokedB.role === 'LEARNER',
    `settingsBlocked=${delegatedCannotChangeSettings}, inviteAllowed=${delegatedCanCreateInvite}, revokedRole=${revokedB.role}`
  );

  // 17. Mode C Open Registration activates new user immediately up to learner cap
  updateBetaSystemSettings('uid-primary-admin', { registrationMode: 'open_registration' });
  const learnerC = resolveOrRegisterUser({
    uid: 'uid-learner-c',
    email: 'fellow.c@hospital.org',
    displayName: 'Dr Fellow C',
  });
  record(
    '7H-17',
    'Mode C (Open Registration) activates verified Google learner automatically',
    learnerC.account.role === 'LEARNER' && learnerC.account.accessStatus === 'active',
    `role=${learnerC.account.role}, status=${learnerC.account.accessStatus}`
  );

  // 18. Local SVG QR Code Generator encodes Shared App URL and Invite URL cleanly
  const qrMainMatrix = generateQrMatrix(SHARED_APP_HOSTING_URL);
  const qrMainPath = qrMatrixToSvgPath(qrMainMatrix);
  const qrInviteMatrix = generateQrMatrix(`${SHARED_APP_HOSTING_URL}/?invite=testToken1234567890`);
  const qrInvitePath = qrMatrixToSvgPath(qrInviteMatrix);
  record(
    '7H-18',
    'Zero-dependency SVG QR code generator produces valid matrices for shared & invite URLs',
    qrMainMatrix.size >= 21 && qrMainPath.length > 100 && qrInviteMatrix.size >= 21 && qrInvitePath.length > 100,
    `mainSize=${qrMainMatrix.size}x${qrMainMatrix.size}, inviteSize=${qrInviteMatrix.size}x${qrInviteMatrix.size}`
  );

  // 19. Deterministic Personalised Study Planner computes 7-day schedule without AI API
  const plan = buildDeterministicBetaStudyPlan({
    config: {
      ...DEFAULT_BETA_STUDY_PLANNER_CONFIG,
      targetExamDate: new Date(Date.now() + 60 * 86_400_000).toISOString().slice(0, 10),
      questionsPerDay: 25,
    },
    attempts: {},
    totalEligibleQuestions: 2993,
    weakestTopics: [],
    dueRevisionCount: 8,
  });
  record(
    '7H-19',
    'Deterministic Study Planner calculates countdown, weekly target, and 7-day schedule',
    plan.next7Days.length === 7 &&
      plan.daysRemaining !== null &&
      plan.daysRemaining >= 59 &&
      plan.weeklyQuestionTarget === 150,
    `daysRemaining=${plan.daysRemaining}, weeklyTarget=${plan.weeklyQuestionTarget}, nextSession=${plan.recommendedNextSession.title}`
  );

  // 20. Production endpoints & Firestore rules untouched/hardened
  const serverCode = fs.readFileSync(path.resolve(process.cwd(), 'server.core.ts'), 'utf8');
  const rulesCode = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  const hasSeparateBetaRoutes =
    serverCode.includes('/api/cardiology/beta/sessions') &&
    serverCode.includes('/api/cardiology/unified-exam/sessions');
  const hasBootstrappedAdminGuard = rulesCode.includes('isBootstrappedAdmin()');
  record(
    '7H-20',
    'Beta API routes remain separate from production examination routes and Firestore rules enforce owner/admin isolation',
    hasSeparateBetaRoutes && hasBootstrappedAdminGuard,
    `separateBetaRoutes=${hasSeparateBetaRoutes}, firestorePrimaryAdminGuard=${hasBootstrappedAdminGuard}`
  );
} finally {
  setBetaStoragePathForTests(null);
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

const passed = results.filter((r) => r.passed).length;
const failed = results.length - passed;
console.log(`\nPhase 7H Verification Summary: ${passed}/${results.length} PASSED, ${failed} FAILED`);
if (failed > 0) {
  process.exit(1);
}
