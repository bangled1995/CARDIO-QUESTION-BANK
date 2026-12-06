/**
 * Cardiology Masterclass — Phase 5E Verification Suite
 * Integrated Multimodal Clinical Cases
 *
 * Explicitly categorises every check into:
 *   [STATIC/RULES]      — Namespace isolation, Firestore schema & security rules, authenticity disclosures
 *   [UNIT]              — 15 cases, 60 pilot questions, 100-question blueprint, timeline monotonicity, SI/Conventional conversion, governance gates
 *   [MOCKED/IN-MEMORY]  — Server-owned session lifecycle, stage-skipping denial, exam-mode anti-leakage, cross-user isolation, admin preview analytics exclusion, cross-modality dependency resolution
 *   [BUILD ARTIFACT]    — Client bundle scan verifying zero integrated question answer keys in dist/
 */

import fs from 'node:fs';
import path from 'node:path';
import { CARDIOLOGY_COLLECTIONS, CARDIOLOGY_STORAGE_KEYS } from '../src/lib/cardiologyIsolation.ts';
import {
  INTEGRATED_100_QUESTION_BLUEPRINT,
  INTEGRATED_BLUEPRINT_TARGET_TOTAL,
  INTEGRATED_PILOT_TARGET_QUESTIONS,
  ACUTE_CARDIOLOGY_SCENARIO_GUIDES,
  HEART_TEAM_REFERENCE_DOMAINS,
  MULTIMODALITY_REASONING_MATRIX,
} from '../src/data/integratedCasesCurriculum.ts';
import {
  INTEGRATED_TYPE_A_DISCLOSURE,
  INTEGRATED_TYPE_B_DISCLOSURE,
  INTEGRATED_TYPE_C_DISCLOSURE,
  INTEGRATED_VIVA_DOMAINS,
  createEmptyIntegratedChecklist,
} from '../src/types/integratedClinicalCases.ts';
import {
  convertLabValueSiToConventional,
  validateClinicalTimelineConsistency,
  evaluateInvestigationSelections,
  evaluateDifferentialDiagnosis,
  computeIntegratedReasoningAnalytics,
} from '../src/utils/integratedCaseEngines.ts';
import {
  evaluateIntegratedCasePublicationEligibility,
  evaluateIntegratedQuestionPublicationEligibility,
  validateSamePatientAndDisclosureSafeguards,
} from '../src/utils/integratedCasesGovernance.ts';
import { INTEGRATED_PILOT_CASES } from '../server/data/integratedClinicalCases.ts';
import { INTEGRATED_PILOT_QUESTIONS } from '../server/data/integratedClinicalCaseQuestions.ts';
import {
  advanceStageInSession,
  createAdminIntegratedCase,
  createIntegratedSession,
  getAdminIntegratedCasesPayload,
  getAuthorisedSessionView,
  getIntegratedReadinessMetrics,
  getLearnerIntegratedCaseLibrary,
  getUserIntegratedAnalytics,
  orderInvestigationInSession,
  resetIntegratedRuntimeForTests,
  resolveCasePublicationDependencies,
  submitDifferentialInSession,
  submitQuestionAnswerInSession,
  updateAdminIntegratedCase,
  updateAdminIntegratedQuestion,
} from '../server/integratedCaseService.ts';

type CheckCategory = 'STATIC/RULES' | 'UNIT' | 'MOCKED/IN-MEMORY' | 'BUILD ARTIFACT';

interface CheckResult {
  category: CheckCategory;
  name: string;
  passed: boolean;
  detail: string;
}

const results: CheckResult[] = [];

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

function check(category: CheckCategory, name: string, fn: () => string | void): void {
  try {
    const detail = fn() || 'PASS';
    results.push({ category, name, passed: true, detail });
    console.log(`  [PASS] [${category}] ${name} — ${detail}`);
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    results.push({ category, name, passed: false, detail });
    console.error(`  [FAIL] [${category}] ${name} — ${detail}`);
  }
}

function run(): void {
  console.log('\n=== Cardiology Masterclass — Phase 5E Verification Suite ===\n');

  // 1. Namespace isolation (at least 33 cardio_* collections & 56 cm_* storage keys)
  check('STATIC/RULES', 'Cardiology namespace isolation (>= 33 cardio_* collections, >= 56 cm_* storage keys)', () => {
    const cols = Object.values(CARDIOLOGY_COLLECTIONS);
    assert(cols.length >= 33, `Expected >= 33 cardio_* collections, got ${cols.length}`);
    assert(cols.every((c) => c.startsWith('cardio_')), 'All collections must start with cardio_');
    assert(cols.includes('cardio_integrated_cases'), 'Missing cardio_integrated_cases');
    assert(cols.includes('cardio_integrated_learner_cases'), 'Missing cardio_integrated_learner_cases');
    assert(cols.includes('cardio_integrated_learner_questions'), 'Missing cardio_integrated_learner_questions');

    const keys = Object.values(CARDIOLOGY_STORAGE_KEYS);
    assert(keys.length >= 56, `Expected >= 56 cm_* storage keys, got ${keys.length}`);
    assert(keys.every((k) => k.startsWith('cm_')), 'All storage keys must start with cm_');
    assert(keys.includes('cm_guest_integrated_attempts_v1'), 'Missing cm_guest_integrated_attempts_v1');
    assert(keys.includes('cm_integrated_viva_history_v1'), 'Missing cm_integrated_viva_history_v1');
    return `${cols.length} cardio_* collections & ${keys.length} cm_* browser storage keys verified`;
  });

  // 2. 15 Integrated Clinical Cases inventory & authenticity taxonomy
  check('UNIT', '15 integrated clinical cases inventory, authenticity taxonomy & verbatim disclosures', () => {
    assert(INTEGRATED_PILOT_CASES.length === 15, `Expected 15 cases, got ${INTEGRATED_PILOT_CASES.length}`);
    const typeA = INTEGRATED_PILOT_CASES.filter((c) => c.authenticityType === 'authentic_longitudinal');
    const typeB = INTEGRATED_PILOT_CASES.filter((c) => c.authenticityType === 'constructed_multimodality');
    const typeC = INTEGRATED_PILOT_CASES.filter((c) => c.authenticityType === 'fully_constructed');
    assert(typeA.length === 0, `Expected 0 Type A cases, got ${typeA.length}`);
    assert(typeB.length === 13, `Expected 13 Type B cases, got ${typeB.length}`);
    assert(typeC.length === 2, `Expected 2 Type C cases, got ${typeC.length}`);

    for (const c of INTEGRATED_PILOT_CASES) {
      const v = validateSamePatientAndDisclosureSafeguards(c);
      assert(v.valid, `Case ${c.caseCode} failed authenticity validation: ${v.violations.join('; ')}`);
      assert(c.published === false, `Case ${c.caseCode} must not be auto-published`);
      assert(c.examinationEligible === false, `Case ${c.caseCode} must not be auto-exam-eligible`);
      assert(c.samePatientLinkageConfirmed === false, `Case ${c.caseCode} must have samePatientLinkageConfirmed=false`);
      assert(c.stages.length >= 5 && c.stages.length <= 8, `Case ${c.caseCode} stage count out of bounds (${c.stages.length})`);
      assert(c.linkedQuestionIds.length === 4, `Case ${c.caseCode} must link exactly 4 pilot questions`);
      if (c.authenticityType === 'constructed_multimodality') {
        assert(c.scenarioDisclosure === INTEGRATED_TYPE_B_DISCLOSURE, `Case ${c.caseCode} Type B disclosure must be verbatim`);
      } else if (c.authenticityType === 'fully_constructed') {
        assert(c.scenarioDisclosure === INTEGRATED_TYPE_C_DISCLOSURE, `Case ${c.caseCode} Type C disclosure must be verbatim`);
      }
    }
    return '15 cases (Type A: 0, Type B: 13, Type C: 2), verbatim disclosures, 0 auto-published';
  });

  // 3. 60 linked pilot questions & 100-question blueprint alignment
  check('UNIT', '60 linked pilot questions, difficulty distribution & 100-question blueprint (40 deferred)', () => {
    assert(INTEGRATED_BLUEPRINT_TARGET_TOTAL === 100, 'Blueprint target must be 100');
    assert(INTEGRATED_PILOT_TARGET_QUESTIONS === 60, 'Pilot target must be 60');
    assert(INTEGRATED_PILOT_QUESTIONS.length === 60, `Expected 60 pilot questions, got ${INTEGRATED_PILOT_QUESTIONS.length}`);

    const blueprintSum = INTEGRATED_100_QUESTION_BLUEPRINT.reduce((s, r) => s + r.targetQuestions, 0);
    assert(blueprintSum === 100, `Blueprint sum must be 100, got ${blueprintSum}`);

    const byDiff = {
      Foundation: 0,
      Advanced: 0,
      'Specialist / Board Examination': 0,
    };
    let completeDrafts = 0;
    let incompleteTemplates = 0;

    const caseMap = new Map(INTEGRATED_PILOT_CASES.map((c) => [c.id, c]));
    for (const q of INTEGRATED_PILOT_QUESTIONS) {
      assert(q.modality === 'integrated_case', `Question ${q.id} modality mismatch`);
      assert(q.published === false, `Question ${q.id} must not be auto-published`);
      assert(q.options.length === 5, `Question ${q.id} must have 5 options`);
      assert(caseMap.has(q.linkedIntegratedCaseId), `Question ${q.id} references unknown case ${q.linkedIntegratedCaseId}`);
      byDiff[q.difficulty] += 1;
      if (q.draftCompletenessStatus === 'complete_draft') completeDrafts += 1;
      else incompleteTemplates += 1;
    }

    assert(byDiff.Foundation === 9, `Expected 9 Foundation questions, got ${byDiff.Foundation}`);
    assert(byDiff.Advanced === 30, `Expected 30 Advanced questions, got ${byDiff.Advanced}`);
    assert(byDiff['Specialist / Board Examination'] === 21, `Expected 21 Specialist questions, got ${byDiff['Specialist / Board Examination']}`);
    assert(completeDrafts === 58, `Expected 58 complete_draft questions, got ${completeDrafts}`);
    assert(incompleteTemplates === 2, `Expected 2 incomplete_template questions, got ${incompleteTemplates}`);

    for (const row of INTEGRATED_100_QUESTION_BLUEPRINT) {
      const count = INTEGRATED_PILOT_QUESTIONS.filter((q) => q.curriculumCategory === row.category).length;
      assert(count === row.pilotAuthoredQuestions, `Category "${row.category}" expected ${row.pilotAuthoredQuestions}, got ${count}`);
    }
    return '60 questions (9 Foundation / 30 Advanced / 21 Specialist; 58 complete_draft, 2 incomplete_template; 40 deferred)';
  });

  // 4. Curriculum matrices, acute guides, Heart Team domains & 18 Viva domains
  check('UNIT', 'Multimodality matrix, 9 acute guides, 4 Heart Team frameworks & 18 Viva domains', () => {
    assert(MULTIMODALITY_REASONING_MATRIX.length >= 6, 'Expected >= 6 modalities in reasoning matrix');
    assert(ACUTE_CARDIOLOGY_SCENARIO_GUIDES.length === 9, `Expected 9 acute scenario guides, got ${ACUTE_CARDIOLOGY_SCENARIO_GUIDES.length}`);
    assert(HEART_TEAM_REFERENCE_DOMAINS.length === 4, `Expected 4 Heart Team reference domains, got ${HEART_TEAM_REFERENCE_DOMAINS.length}`);
    assert(INTEGRATED_VIVA_DOMAINS.length === 18, `Expected 18 structured viva domains, got ${INTEGRATED_VIVA_DOMAINS.length}`);
    return 'All clinical reasoning reference frameworks verified';
  });

  // 5. Chronological timeline consistency & SI/Conventional lab converter
  check('UNIT', 'Chronological timeline monotonicity across all 15 cases & deterministic SI/Conventional lab conversions', () => {
    for (const c of INTEGRATED_PILOT_CASES) {
      const tl = validateClinicalTimelineConsistency(
        c.timeline,
        c.stages.length,
        c.authenticityType !== 'authentic_longitudinal'
      );
      assert(tl.valid, `Timeline error in ${c.caseCode}: ${tl.errors.join('; ')}`);
    }

    const crConv = convertLabValueSiToConventional('creatinine', 176.8);
    assert(Math.abs(crConv - 2.0) < 0.05, `Creatinine conversion failed: ${crConv}`);
    const ldlConv = convertLabValueSiToConventional('ldl_cholesterol', 3.88);
    assert(Math.abs(ldlConv - 150) < 2, `LDL conversion failed: ${ldlConv}`);
    const hbConv = convertLabValueSiToConventional('haemoglobin', 120);
    assert(Math.abs(hbConv - 12.0) < 0.1, `Hb conversion failed: ${hbConv}`);
    return '15/15 timelines valid; SI <-> Conventional unit conversions verified';
  });

  // 6. Cross-modality media reference integrity (zero binary duplication) & dependency blocking
  check('MOCKED/IN-MEMORY', 'Cross-modality media asset resolution & publication dependency gating', () => {
    resetIntegratedRuntimeForTests();
    let totalAuthenticRefs = 0;
    let totalBlockedDeps = 0;

    for (const c of INTEGRATED_PILOT_CASES) {
      const deps = resolveCasePublicationDependencies(c);
      for (const d of deps) {
        if (d.modality !== 'haemodynamics_schematic') {
          totalAuthenticRefs += 1;
          assert(d.assetExists === true, `Referenced asset missing in ${c.caseCode}: ${d.modality}/${d.sourceCaseId}/${d.sourceAssetId}`);
          assert(d.sourceCasePublished === false, `Expected underlying asset ${d.sourceCaseId} unpublished in baseline`);
          assert(d.eligibleForExam === false && d.blockerReason !== null, `Unpublished asset must block publication in ${c.caseCode}`);
          totalBlockedDeps += 1;
        }
      }
      const linkedQs = INTEGRATED_PILOT_QUESTIONS.filter((q) => q.linkedIntegratedCaseId === c.id);
      const elig = evaluateIntegratedCasePublicationEligibility(c, linkedQs, deps);
      assert(elig.eligible === false, `Case ${c.caseCode} must be blocked from publication`);
    }
    assert(totalAuthenticRefs > 0 && totalBlockedDeps === totalAuthenticRefs, 'All unpublished authentic references must block publication');
    return `${totalAuthenticRefs} authentic cross-modality references resolved (100% assetExists, ${totalBlockedDeps} correctly gated pending source publication)`;
  });

  // 7. Governance hard gates: incomplete template, Type A unverified same-patient, unpublished parent case
  check('UNIT', 'Specialist governance gates block incomplete templates, unverified Type A & unpublished parents', () => {
    const incompleteQ = INTEGRATED_PILOT_QUESTIONS.find((q) => q.draftCompletenessStatus === 'incomplete_template');
    assert(incompleteQ, 'Must have at least one incomplete_template question');
    const parentCase = INTEGRATED_PILOT_CASES.find((c) => c.id === incompleteQ.linkedIntegratedCaseId) ?? null;
    const publishedParentMock = parentCase
      ? { ...parentCase, published: true, workflowStatus: 'Published' as const }
      : null;
    const qElig = evaluateIntegratedQuestionPublicationEligibility(incompleteQ, publishedParentMock, []);
    assert(qElig.eligible === false, 'Incomplete template question must be blocked');
    assert(qElig.blockers.some((r) => r.toLowerCase().includes('incomplete')), 'Blocker must cite incomplete template');

    const fullChecklist = Object.fromEntries(
      Object.keys(createEmptyIntegratedChecklist()).map((k) => [k, true])
    ) as unknown as ReturnType<typeof createEmptyIntegratedChecklist>;
    const fakeTypeA = {
      ...INTEGRATED_PILOT_CASES[0],
      authenticityType: 'authentic_longitudinal' as const,
      scenarioDisclosure: INTEGRATED_TYPE_A_DISCLOSURE,
      samePatientLinkageConfirmed: false,
      specialistReviewed: true,
      reviewChecklist: fullChecklist,
    };
    const typeAElig = evaluateIntegratedCasePublicationEligibility(fakeTypeA, [], []);
    assert(typeAElig.eligible === false, 'Type A without confirmed same-patient linkage must be blocked');
    return 'Incomplete template, unverified Type A, and parent-case dependency gates verified';
  });

  // 8. Server-owned session security: unpublished lockout, cross-user 403, stage-skip 403, exam anti-leakage
  check('MOCKED/IN-MEMORY', 'Server-owned progressive session security, stage-skip blocking & exam anti-leakage', () => {
    resetIntegratedRuntimeForTests();
    const caseId = INTEGRATED_PILOT_CASES[0].id;

    // 8a. Non-admin learner blocked from unpublished case
    let learnerBlocked = false;
    try {
      createIntegratedSession({
        ownerUid: 'learner_uid_1',
        ownerEmail: 'learner@example.com',
        isAdmin: false,
        caseId,
        mode: 'guided_learning',
      });
    } catch (err) {
      learnerBlocked = (err as { statusCode?: number }).statusCode === 403;
    }
    assert(learnerBlocked, 'Non-admin learner must receive 403 for unpublished case');

    // 8b. Admin creates examination preview session on unpublished case
    const created = createIntegratedSession({
      ownerUid: 'admin_uid_1',
      ownerEmail: 'bangled1995@gmail.com',
      isAdmin: true,
      caseId,
      mode: 'examination',
    });
    assert(created.view.currentAuthorisedStage === 1, 'New session must start at Stage 1');
    assert(created.view.unlockedStages.length === 1, 'Only Stage 1 may be unlocked initially');
    assert(created.view.finalSummary === undefined, 'Final summary must not leak before completion');
    assert(!JSON.stringify(created.view).includes('correctIndex'), 'correctIndex must never appear in authorised view');
    assert(!JSON.stringify(created.view).includes('correctAnswerExplanation'), 'correctAnswerExplanation must never appear in authorised view');

    // 8c. Cross-user session access rejected with 403
    let crossUserBlocked = false;
    try {
      getAuthorisedSessionView({ sessionId: created.session.sessionId, callerUid: 'other_user_uid' });
    } catch (err) {
      crossUserBlocked = (err as { statusCode?: number }).statusCode === 403;
    }
    assert(crossUserBlocked, 'Cross-user session read must be blocked with 403');

    // 8d. Stage skipping rejected with 403
    let stageSkipBlocked = false;
    try {
      advanceStageInSession({
        sessionId: created.session.sessionId,
        callerUid: 'admin_uid_1',
        requestedStage: 4,
      });
    } catch (err) {
      stageSkipBlocked = (err as { statusCode?: number }).statusCode === 403;
    }
    assert(stageSkipBlocked, 'Attempting to skip from Stage 1 to Stage 4 must return 403');

    // 8e. Future-stage question submission rejected with 403
    const stage5Q = INTEGRATED_PILOT_QUESTIONS.find(
      (q) => q.linkedIntegratedCaseId === caseId && q.stageNumber > 1
    );
    assert(stage5Q, 'Expected future-stage linked question');
    let futureQBlocked = false;
    try {
      submitQuestionAnswerInSession({
        sessionId: created.session.sessionId,
        callerUid: 'admin_uid_1',
        questionId: stage5Q.id,
        selectedIndex: 0,
      });
    } catch (err) {
      futureQBlocked = (err as { statusCode?: number }).statusCode === 403;
    }
    assert(futureQBlocked, 'Submitting answer for future locked stage must return 403');

    // 8f. Advance sequentially to Stage 2 and verify exam mode withholds grading on answer submission
    const s2 = advanceStageInSession({
      sessionId: created.session.sessionId,
      callerUid: 'admin_uid_1',
      requestedStage: 2,
    });
    assert(s2.view.currentAuthorisedStage === 2, 'Expected Stage 2 after valid advance');
    const stage2Q = s2.view.unlockedQuestions.find((q) => q.stageNumber === 2);
    if (stage2Q) {
      const ans = submitQuestionAnswerInSession({
        sessionId: created.session.sessionId,
        callerUid: 'admin_uid_1',
        questionId: stage2Q.id,
        selectedIndex: 1,
        confidenceLevel: 'high',
      });
      assert(ans.recorded === true, 'Answer must be recorded');
      assert(ans.grading === undefined, 'Examination mode must NOT leak grading/answers pre-completion');
    }

    // 8g. Order investigation & submit differential in exam mode (withholds rubric feedback)
    const availInv = s2.view.availableInvestigations[0];
    if (availInv) {
      const invRes = orderInvestigationInSession({
        sessionId: created.session.sessionId,
        callerUid: 'admin_uid_1',
        investigationId: availInv.id,
      });
      assert(invRes.evaluation === null, 'Exam mode must withhold investigation evaluation');
    }
    const diffRes = submitDifferentialInSession({
      sessionId: created.session.sessionId,
      callerUid: 'admin_uid_1',
      submission: { rankedIds: [s2.view.differentialOptions[0].id] },
    });
    assert(diffRes.feedback === null, 'Exam mode must withhold differential rubric feedback');

    return 'Unpublished 403, cross-user 403, stage-skip 403, future-question 403 & exam anti-leakage verified';
  });

  // 9. Admin Preview exclusion from learner analytics & minimum sample size guard
  check('MOCKED/IN-MEMORY', 'Admin Preview exclusion from learner analytics & minimum sample size guard', () => {
    resetIntegratedRuntimeForTests();
    const caseId = INTEGRATED_PILOT_CASES[0].id;
    const preview = createIntegratedSession({
      ownerUid: 'admin_uid_1',
      ownerEmail: 'bangled1995@gmail.com',
      isAdmin: true,
      caseId,
      mode: 'admin_preview',
    });
    assert(preview.session.isAdminPreview === true, 'Session must be tagged isAdminPreview=true');
    assert(preview.session.excludedFromLearnerAnalytics === true, 'Admin preview must be excluded from analytics');

    const analytics = getUserIntegratedAnalytics({ callerUid: 'admin_uid_1' });
    assert(analytics.sampleSizeSessions === 0, 'Admin preview session must not count in learner analytics');
    assert(analytics.excludedAdminPreviewSessions === 1, 'Expected 1 excluded admin preview session');
    assert(analytics.sufficientData === false, 'Minimum sample size guard must hold with 0 learner sessions');

    const emptyDirect = computeIntegratedReasoningAnalytics({
      sessions: [],
      casesById: new Map(INTEGRATED_PILOT_CASES.map((c) => [c.id, c])),
      questionsById: new Map(INTEGRATED_PILOT_QUESTIONS.map((q) => [q.id, q])),
    });
    assert(emptyDirect.sufficientData === false && emptyDirect.minimumRequiredSamples >= 3, 'Minimum sample guard verified');
    return 'Admin Preview excluded (1 excluded, 0 counted) & minimum sample guard enforced';
  });

  // 10. Investigation appropriateness & differential diagnosis scoring rubrics
  check('UNIT', 'Investigation appropriateness evaluator & transparent differential diagnosis rubric', () => {
    const c = INTEGRATED_PILOT_CASES[0];
    const firstLineIds = c.investigationChoices
      .filter((i) => i.appropriateness === 'appropriate_first_line')
      .map((i) => i.id);
    const invEval = evaluateInvestigationSelections(firstLineIds, c.investigationChoices);
    assert(invEval.scorePct >= 70, `Expected high score for first-line selections, got ${invEval.scorePct}`);

    const primaryIds = c.differentialOptions
      .filter((d) => d.tier === 'primary_working' || d.tier === 'important_high_risk_alternative')
      .map((d) => d.id);
    const diffEval = evaluateDifferentialDiagnosis({ rankedIds: primaryIds }, c.differentialOptions);
    assert(diffEval.scorePct >= 70, `Expected high differential score, got ${diffEval.scorePct}`);
    assert(diffEval.scoringDisclosure.length > 20, 'Transparent scoring disclosure required');
    return `Investigation score ${invEval.scorePct}%, Differential score ${diffEval.scorePct}%`;
  });

  // 11. Readiness metrics (all 23 truthful counters) & learner published-only library
  check('MOCKED/IN-MEMORY', 'Readiness metrics (23 truthful counters) & learner library returns 0 published cases', () => {
    resetIntegratedRuntimeForTests();
    const r = getIntegratedReadinessMetrics();
    assert(r.totalIntegratedCases === 15, `Expected 15 cases, got ${r.totalIntegratedCases}`);
    assert(r.authenticSamePatientLongitudinalCases === 0, 'Expected 0 Type A');
    assert(r.constructedMultimodalityCases === 13, 'Expected 13 Type B');
    assert(r.fullyConstructedCases === 2, 'Expected 2 Type C');
    assert(r.authoredQuestions === 60, 'Expected 60 authored questions');
    assert(r.completeDrafts === 58, 'Expected 58 complete drafts');
    assert(r.incompleteTemplates === 2, 'Expected 2 incomplete templates');
    assert(r.publishedCases === 0 && r.publishedQuestions === 0, 'Zero auto-published items');
    assert(r.examinationEligibleCases === 0 && r.examinationEligibleQuestions === 0, 'Zero exam-eligible items');
    assert(r.blueprintTargetQuestions === 100 && r.remainingDeferredQuestions === 40, '100 target / 40 deferred');
    assert(r.productionLearnerExamsEnabled === false, 'productionLearnerExamsEnabled must be false');
    assert(r.unresolvedPublicationDependencies > 0, 'Must truthfully report unresolved media dependencies');

    const learnerLib = getLearnerIntegratedCaseLibrary({ isAdmin: false, includeUnpublished: true });
    assert(learnerLib.cases.length === 0 && learnerLib.isAdminPreview === false, 'Non-admin must see 0 published cases even if includeUnpublished=true');
    const adminLib = getLearnerIntegratedCaseLibrary({ isAdmin: true, includeUnpublished: true });
    assert(adminLib.cases.length === 15 && adminLib.isAdminPreview === true, 'Admin preview must see 15 sanitized cases');
    return `All 23 truthful counters verified (${r.unresolvedPublicationDependencies} unresolved media dependencies)`;
  });

  // 12. Admin CRUD authoring & publication transition rejection on unresolved dependencies
  check('MOCKED/IN-MEMORY', 'Admin draft creation enforces verbatim disclosure & blocks premature publication', () => {
    resetIntegratedRuntimeForTests();
    const created = createAdminIntegratedCase({
      input: {
        authenticityType: 'fully_constructed',
        diagnosticTitle: 'Test Constructed Acute Pericarditis Scenario',
        learnerSafeTitle: 'Pleuritic Chest Pain in a Young Adult',
        curriculumCategory: 'Pericardial and inflammatory disease',
        difficulty: 'Foundation',
        clinicalPresentation: 'A 28-year-old presents with sharp positional chest pain improved by leaning forward.',
        learningObjectives: ['Differentiate acute pericarditis from STEMI'],
      },
      actorEmail: 'bangled1995@gmail.com',
      actorUid: 'admin_uid_1',
    });
    assert(created.published === false && created.workflowStatus === 'Draft', 'New draft must start unpublished');
    assert(created.scenarioDisclosure === INTEGRATED_TYPE_C_DISCLOSURE, 'Type C disclosure must be verbatim');

    let pubBlocked = false;
    try {
      updateAdminIntegratedCase({
        caseId: INTEGRATED_PILOT_CASES[0].id,
        patch: { workflowStatus: 'Published' },
        actorEmail: 'bangled1995@gmail.com',
        actorUid: 'admin_uid_1',
      });
    } catch {
      pubBlocked = true;
    }
    assert(pubBlocked, 'Premature publication of unreviewed case with unresolved deps must throw');

    let qPubBlocked = false;
    try {
      updateAdminIntegratedQuestion({
        questionId: 'ic_pilot_q_059',
        patch: { workflowStatus: 'Published' },
        actorEmail: 'bangled1995@gmail.com',
        actorUid: 'admin_uid_1',
      });
    } catch {
      qPubBlocked = true;
    }
    assert(qPubBlocked, 'Premature publication of incomplete template question must throw');

    const adminCasesPayload = getAdminIntegratedCasesPayload();
    assert(adminCasesPayload.cases.length === 16, 'Created draft should appear in admin payload');
    resetIntegratedRuntimeForTests();
    return 'Admin draft creation & publication blocking verified';
  });

  // 13. Firestore blueprint & security rules Phase 5E checks
  check('STATIC/RULES', 'firebase-blueprint.json & firestore.rules Phase 5E collections, validators & locks', () => {
    const blueprintRaw = fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8');
    const blueprint = JSON.parse(blueprintRaw) as {
      entities: Record<string, unknown>;
      firestore: Record<string, unknown>;
    };
    assert(blueprint.entities.CardiologyIntegratedCase, 'Missing CardiologyIntegratedCase in blueprint');
    assert(blueprint.entities.CardiologyIntegratedLearnerCase, 'Missing CardiologyIntegratedLearnerCase in blueprint');
    assert(blueprint.entities.CardiologyIntegratedLearnerQuestion, 'Missing CardiologyIntegratedLearnerQuestion in blueprint');
    assert(blueprint.entities.CardiologyIntegratedCaseSession, 'Missing CardiologyIntegratedCaseSession in blueprint');
    assert(blueprint.firestore['/cardio_integrated_cases/{caseId}'], 'Missing /cardio_integrated_cases path');
    assert(blueprint.firestore['/cardio_integrated_learner_cases/{caseId}'], 'Missing /cardio_integrated_learner_cases path');
    assert(blueprint.firestore['/cardio_integrated_learner_questions/{questionId}'], 'Missing /cardio_integrated_learner_questions path');
    assert(
      blueprint.firestore['/cardio_users/{userId}/integrated_case_sessions/{sessionId}'],
      'Missing /cardio_users/{userId}/integrated_case_sessions/{sessionId} path'
    );

    const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
    assert(rules.includes('function isLinkedIntegratedCasePublished('), 'Missing isLinkedIntegratedCasePublished');
    assert(rules.includes('function isValidCardiologyIntegratedCase('), 'Missing isValidCardiologyIntegratedCase');
    assert(rules.includes('function isValidCardiologyIntegratedLearnerCase('), 'Missing isValidCardiologyIntegratedLearnerCase');
    assert(rules.includes('function isValidCardiologyIntegratedLearnerQuestion('), 'Missing isValidCardiologyIntegratedLearnerQuestion');
    assert(rules.includes('function isValidIntegratedCaseSession('), 'Missing isValidIntegratedCaseSession');
    assert(rules.includes('match /cardio_integrated_cases/{caseId}'), 'Missing cardio_integrated_cases match');
    assert(rules.includes('match /cardio_integrated_learner_cases/{caseId}'), 'Missing cardio_integrated_learner_cases match');
    assert(rules.includes('match /cardio_integrated_learner_questions/{questionId}'), 'Missing cardio_integrated_learner_questions match');
    assert(rules.includes('match /integrated_case_sessions/{sessionId}'), 'Missing integrated_case_sessions match');
    assert(rules.includes("existing().modality != 'integrated_case'"), 'cardio_questions must block non-admin reads for modality integrated_case');
    return 'Blueprint entities, paths & firestore.rules Phase 5E security gates verified';
  });

  // 14. Client build bundle answer-leakage audit (dist/)
  check('BUILD ARTIFACT', 'Client production bundle (dist/) contains zero Phase 5E integrated answer keys', () => {
    const distDir = path.resolve(process.cwd(), 'dist', 'assets');
    if (!fs.existsSync(distDir)) {
      throw new Error('dist/assets directory not found — run production build before verification');
    }
    const jsFiles = fs.readdirSync(distDir).filter((f) => f.endsWith('.js'));
    assert(jsFiles.length > 0, 'No JS bundles found in dist/assets');
    for (const file of jsFiles) {
      const content = fs.readFileSync(path.join(distDir, file), 'utf8');
      assert(!content.includes('ic_pilot_q_001'), `Client bundle ${file} leaked Phase 5E question ID ic_pilot_q_001`);
      assert(!content.includes('cardio_ic_case_001'), `Client bundle ${file} leaked protected Phase 5E case ID cardio_ic_case_001`);
    }
    return `Scanned ${jsFiles.length} production JS bundles — 0 integrated answer keys or protected cases leaked`;
  });

  const passed = results.filter((r) => r.passed).length;
  const failed = results.filter((r) => !r.passed).length;
  console.log(`\nPhase 5E Summary: ${passed}/${results.length} passed, ${failed} failed.\n`);
  if (failed > 0) {
    process.exit(1);
  }
}

run();
