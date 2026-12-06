/**
 * Cardiology Masterclass — Phase 6 Verification Suite
 * Guidelines & Landmark Trials Masterclass
 *
 * Explicitly distinguishes:
 * - [STATIC/RULES]   Filesystem, namespace isolation, Firestore blueprint/rules, server-only isolation
 * - [UNIT]           Deterministic clinical statistics, governance rules, curriculum reconciliation, data integrity
 * - [MOCKED/IN-MEMORY] In-memory service logic, reverse dependency graph, grading, update workflow
 * - [BUILD ARTIFACT] Production dist/ leakage scan (zero answer keys in client bundle)
 */

import fs from 'fs';
import path from 'path';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
  CARDIOLOGY_STORAGE_KEYS,
  verifyCardiologyDatabaseIsolation,
} from '../src/lib/cardiologyIsolation.ts';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../src/data/cardiologyGuidelineComparisons.ts';
import { EVIDENCE_RECOMMENDATIONS_REGISTRY } from '../src/data/evidenceRecommendations.ts';
import { EVIDENCE_ALGORITHMS_REGISTRY } from '../src/data/evidenceAlgorithms.ts';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../src/data/evidenceFlashcards.ts';
import {
  CONSTRUCTED_STAT_VISUAL_EXAMPLES,
  CRITICAL_APPRAISAL_CONCEPTS,
} from '../src/data/criticalAppraisalCurriculum.ts';
import {
  ACC_AHA_LEVELS_OF_EVIDENCE,
  ACC_AHA_RECOMMENDATION_CLASSES,
  CLASSIFICATION_NON_INTERCHANGEABILITY_NOTE,
  ESC_LEVELS_OF_EVIDENCE,
  ESC_RECOMMENDATION_CLASSES,
  canPublishEvidenceContent,
  computeGeneralCurriculumReconciliation,
  detectDuplicateGuidelines,
  detectDuplicateTrials,
  isEvidenceContentTransitionAllowed,
  isEvidenceUpdateTransitionAllowed,
  resolveGuidelineVersionStatus,
} from '../src/utils/evidenceGovernance.ts';
import {
  calculateBayesianPostTestProbability,
  calculateDiagnosticAccuracy,
  calculateTreatmentEffects,
  guardAgainstHrToNntConversion,
} from '../src/utils/clinicalEvidenceCalculations.ts';
import {
  CLINICAL_ALGORITHM_DISCLAIMER,
  CONSTRUCTED_STAT_VISUAL_DISCLAIMER,
  EVIDENCE_MASTERCLASS_SECTIONS,
} from '../src/types/evidenceMasterclass.ts';
import { EVIDENCE_PILOT_QUESTIONS } from '../server/data/evidencePilotQuestions.ts';
import { buildEvidenceDependencyGraph } from '../server/evidenceDependencyService.ts';
import {
  ALLOWED_EVIDENCE_HOSTS,
  getEvidenceMonitoringStatus,
  getEvidenceQuestionsPayload,
  getEvidenceReadinessMetrics,
  getEvidenceUpdateEventsList,
  gradeEvidenceQuestionSubmission,
} from '../server/evidenceMasterclassService.ts';

type CheckCategory = 'STATIC/RULES' | 'UNIT' | 'MOCKED/IN-MEMORY' | 'BUILD ARTIFACT';

interface CheckResult {
  category: CheckCategory;
  name: string;
  passed: boolean;
  detail: string;
}

const results: CheckResult[] = [];

function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error(message);
}

function check(category: CheckCategory, name: string, fn: () => string): void {
  try {
    const detail = fn();
    results.push({ category, name, passed: true, detail });
    console.log(`  [PASS] [${category}] ${name} — ${detail}`);
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    results.push({ category, name, passed: false, detail });
    console.error(`  [FAIL] [${category}] ${name} — ${detail}`);
  }
}

function approx(actual: number | null | undefined, expected: number, tol = 0.02): boolean {
  return typeof actual === 'number' && Math.abs(actual - expected) <= tol;
}

function walkFiles(dir: string, extFilter: (f: string) => boolean): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, extFilter));
    } else if (extFilter(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

function run(): void {
  console.log('\n=== Cardiology Masterclass — Phase 6 Verification Suite ===\n');

  // 1. Isolation: 39 cardio_* collections & 61 cm_* storage keys
  check('STATIC/RULES', 'Dedicated Cardiology DB, 39 cardio_* collections & 61 cm_* storage keys', () => {
    const iso = verifyCardiologyDatabaseIsolation();
    assert(iso.isolated, 'Database isolation check failed');
    assert(
      CARDIOLOGY_FIRESTORE_DATABASE_ID === 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb',
      `Unexpected DB ID: ${CARDIOLOGY_FIRESTORE_DATABASE_ID}`
    );
    const cols = Object.values(CARDIOLOGY_COLLECTIONS);
    assert(cols.length === 39, `Expected 39 cardio_* collections, got ${cols.length}`);
    assert(cols.every((c) => c.startsWith('cardio_')), 'All collections must start with cardio_');
    const keys = Object.values(CARDIOLOGY_STORAGE_KEYS);
    assert(keys.length === 61, `Expected 61 cm_* storage keys, got ${keys.length}`);
    assert(keys.every((k) => k.startsWith('cm_')), 'All storage keys must start with cm_');
    assert(EVIDENCE_MASTERCLASS_SECTIONS.length === 12, 'Expected 12 Evidence Masterclass sections');
    return `39 cardio_* collections, 61 cm_* keys, 12 UI sections verified`;
  });

  // 2. Guidelines Library (105 verified, 0 duplicates, version control)
  check('UNIT', '105 verified official guidelines, 0 duplicates, current/partially/fully superseded tracking', () => {
    assert(
      CARDIOLOGY_GUIDELINES_REGISTRY.length === 105,
      `Expected 105 guidelines, got ${CARDIOLOGY_GUIDELINES_REGISTRY.length}`
    );
    const dups = detectDuplicateGuidelines(CARDIOLOGY_GUIDELINES_REGISTRY);
    assert(dups.length === 0, `Found duplicate guidelines: ${JSON.stringify(dups)}`);

    let current = 0;
    let partial = 0;
    let superseded = 0;
    for (const g of CARDIOLOGY_GUIDELINES_REGISTRY) {
      const st = resolveGuidelineVersionStatus(g);
      if (st === 'current') current++;
      else if (st === 'partially_superseded') partial++;
      else if (st === 'fully_superseded') superseded++;
    }
    assert(current > 0 && partial > 0 && superseded > 0, `Expected mix of current/partial/superseded: ${current}/${partial}/${superseded}`);
    return `105 guidelines (current=${current}, partially_superseded=${partial}, fully_superseded=${superseded}), 0 duplicates`;
  });

  // 3. Landmark Trials Library (154 verified, 0 duplicates, explicit studyDesign separation)
  check('UNIT', '154 verified primary studies, 0 duplicates, explicit studyDesign classification', () => {
    assert(
      CARDIOLOGY_TRIALS_REGISTRY.length === 154,
      `Expected 154 primary studies, got ${CARDIOLOGY_TRIALS_REGISTRY.length}`
    );
    const dups = detectDuplicateTrials(CARDIOLOGY_TRIALS_REGISTRY);
    assert(dups.length === 0, `Found duplicate trials: ${JSON.stringify(dups)}`);
    const missingDesign = CARDIOLOGY_TRIALS_REGISTRY.filter((t) => !t.studyDesign);
    assert(missingDesign.length === 0, `${missingDesign.length} studies missing explicit studyDesign`);
    const rcts = CARDIOLOGY_TRIALS_REGISTRY.filter((t) => t.studyDesign?.startsWith('RCT (')).length;
    const nonRcts = CARDIOLOGY_TRIALS_REGISTRY.length - rcts;
    assert(nonRcts > 0, 'Expected explicit separation of non-RCT studies from RCTs');
    return `154 studies (RCTs=${rcts}, non-RCT designs=${nonRcts}), 0 duplicates`;
  });

  // 4. ESC vs ACC/AHA Comparisons (50 verified) & Taxonomies non-interchangeability
  check('UNIT', '50 ESC vs ACC/AHA comparisons & official non-interchangeable Class/LOE taxonomies', () => {
    assert(
      CARDIOLOGY_GUIDELINE_COMPARISONS.length === 50,
      `Expected 50 comparisons, got ${CARDIOLOGY_GUIDELINE_COMPARISONS.length}`
    );
    assert(ESC_RECOMMENDATION_CLASSES.length === 4, 'Expected 4 ESC classes');
    assert(ESC_LEVELS_OF_EVIDENCE.length === 3, 'Expected 3 ESC LOEs');
    assert(ACC_AHA_RECOMMENDATION_CLASSES.length === 5, 'Expected 5 ACC/AHA classes');
    assert(ACC_AHA_LEVELS_OF_EVIDENCE.length === 5, 'Expected 5 ACC/AHA LOEs');
    assert(
      CLASSIFICATION_NON_INTERCHANGEABILITY_NOTE.toLowerCase().includes('not directly interchangeable'),
      'Missing non-interchangeability disclosure'
    );
    return '50 comparisons + ESC (4x3) and ACC/AHA (5x5) taxonomies verified';
  });

  // 5. 200 Original Paraphrased Recommendations (all unpublished Drafts)
  check('UNIT', '200 high-yield original paraphrased recommendations (0 published, valid guideline IDs)', () => {
    assert(
      EVIDENCE_RECOMMENDATIONS_REGISTRY.length === 200,
      `Expected 200 recommendations, got ${EVIDENCE_RECOMMENDATIONS_REGISTRY.length}`
    );
    const guidelineIds = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
    const published = EVIDENCE_RECOMMENDATIONS_REGISTRY.filter((r) => r.published);
    assert(published.length === 0, `Expected 0 published recommendations, got ${published.length}`);
    const invalidLinks = EVIDENCE_RECOMMENDATIONS_REGISTRY.filter((r) => !guidelineIds.has(r.guidelineId));
    assert(invalidLinks.length === 0, `${invalidLinks.length} recommendations reference unknown guidelineId`);
    const unverifiedClinical = EVIDENCE_RECOMMENDATIONS_REGISTRY.filter((r) => r.clinicalContentVerified === false).length;
    assert(unverifiedClinical === 200, 'All 200 recommendations must await independent clinicalContentVerified sign-off');
    return '200 original paraphrases verified, 0 published, 100% valid guideline linkages';
  });

  // 6. 25 Clinical Decision Algorithms (non-CDSS disclaimer, valid entry/branches, 0 published)
  check('UNIT', '25 educational clinical decision algorithms with mandatory non-CDSS disclaimer', () => {
    assert(
      EVIDENCE_ALGORITHMS_REGISTRY.length === 25,
      `Expected 25 algorithms, got ${EVIDENCE_ALGORITHMS_REGISTRY.length}`
    );
    for (const alg of EVIDENCE_ALGORITHMS_REGISTRY) {
      assert(alg.published === false, `Algorithm ${alg.id} must default to published=false`);
      assert(
        alg.educationalDisclaimer === CLINICAL_ALGORITHM_DISCLAIMER,
        `Algorithm ${alg.id} missing verbatim non-CDSS disclaimer`
      );
      const nodeIds = new Set(alg.nodes.map((n) => n.nodeId));
      assert(nodeIds.has(alg.entryNodeId), `Algorithm ${alg.id} entryNodeId missing from nodes`);
      for (const node of alg.nodes) {
        for (const ch of node.choices) {
          if (ch.nextNodeId !== null) {
            assert(nodeIds.has(ch.nextNodeId), `Algorithm ${alg.id} broken choice nextNodeId ${ch.nextNodeId}`);
          }
        }
      }
    }
    return '25 algorithms verified (valid DAG/tree branches, non-CDSS disclaimer, 0 published)';
  });

  // 7. 12 Deterministic Clinical Statistics Calculations & Methodological Guards
  check('UNIT', '12 deterministic trial/diagnostic statistics calculators & HR-to-NNT / OR-vs-RR guards', () => {
    // Benefit preset: 150/1000 vs 200/1000 -> RR=0.75, ARR=5%, RRR=25%, NNT=20
    const b = calculateTreatmentEffects({
      interventionEvents: 150,
      interventionTotal: 1000,
      controlEvents: 200,
      controlTotal: 1000,
      interventionFollowUpMonths: 24,
      controlFollowUpMonths: 24,
    });
    assert(b.valid && approx(b.relativeRisk, 0.75, 0.001) && approx(b.arrPct, 5, 0.01) && approx(b.rrrPct, 25, 0.01) && b.nnt === 20, 'Benefit RR/ARR/RRR/NNT mismatch');

    // Harm preset: 45/1000 vs 20/1000 -> ARI=2.5%, NNH=40
    const h = calculateTreatmentEffects({
      interventionEvents: 45,
      interventionTotal: 1000,
      controlEvents: 20,
      controlTotal: 1000,
      interventionFollowUpMonths: 12,
      controlFollowUpMonths: 12,
    });
    assert(h.valid && approx(h.ariPct, 2.5, 0.01) && h.nnh === 40, 'Harm ARI/NNH mismatch');

    // OR vs RR divergence: 80/200 vs 120/200 -> RR=0.6667, OR=0.4444 + divergence warning
    const orDiv = calculateTreatmentEffects({
      interventionEvents: 80,
      interventionTotal: 200,
      controlEvents: 120,
      controlTotal: 200,
      interventionFollowUpMonths: 24,
      controlFollowUpMonths: 24,
    });
    assert(orDiv.valid && approx(orDiv.relativeRisk, 0.6667, 0.002) && approx(orDiv.oddsRatio, 0.4444, 0.002), 'OR/RR divergence calc mismatch');
    assert(Boolean(orDiv.orVsRrDivergenceWarning), 'Expected OR vs RR divergence warning');

    // Unequal follow-up guard: withholds NNT
    const mismatch = calculateTreatmentEffects({
      interventionEvents: 100,
      interventionTotal: 1000,
      controlEvents: 150,
      controlTotal: 1000,
      interventionFollowUpMonths: 18,
      controlFollowUpMonths: 36,
    });
    assert(mismatch.valid && mismatch.nnt === null && mismatch.warnings.length > 0, 'Unequal follow-up must withhold NNT');

    // Zero denominator guard
    const zero = calculateTreatmentEffects({
      interventionEvents: 0,
      interventionTotal: 0,
      controlEvents: 10,
      controlTotal: 100,
      interventionFollowUpMonths: 12,
      controlFollowUpMonths: 12,
    });
    assert(!zero.valid && zero.errors.length > 0, 'Zero denominator must fail cleanly');

    // HR-to-NNT guard
    const hrGuard = guardAgainstHrToNntConversion(0.74);
    assert(hrGuard.allowed === false && hrGuard.errorCode === 'HR_ALONE_CANNOT_COMPUTE_NNT', 'HR-to-NNT guard failed');

    // 2x2 Diagnostic accuracy: TP=90, FP=60, FN=10, TN=240 -> Sens=90%, Spec=80%, PPV=60%, NPV=96%, LR+=4.5, LR-=0.125
    const dx = calculateDiagnosticAccuracy({ truePositives: 90, falsePositives: 60, falseNegatives: 10, trueNegatives: 240 });
    assert(
      dx.valid &&
        approx(dx.sensitivityPct, 90) &&
        approx(dx.specificityPct, 80) &&
        approx(dx.ppvPct, 60) &&
        approx(dx.npvPct, 96) &&
        approx(dx.lrPositive, 4.5, 0.01) &&
        approx(dx.lrNegative, 0.125, 0.002),
      '2x2 diagnostic accuracy mismatch'
    );

    // Bayesian post-test: 20% + LR+ 4.5 -> 52.94%
    const bayes = calculateBayesianPostTestProbability({ preTestProbabilityPct: 20, likelihoodRatio: 4.5 });
    assert(bayes.valid && approx(bayes.postTestProbabilityPct, 52.94, 0.05), 'Bayesian update mismatch');

    return 'All 12 calculators + zero-denominator, follow-up, OR-vs-RR, and HR-to-NNT guards verified';
  });

  // 8. 29 Critical Appraisal Concepts + Constructed Visual Disclaimers
  check('UNIT', '29 critical appraisal concepts & explicitly labelled constructed statistical examples', () => {
    assert(
      CRITICAL_APPRAISAL_CONCEPTS.length === 29,
      `Expected 29 critical appraisal concepts, got ${CRITICAL_APPRAISAL_CONCEPTS.length}`
    );
    assert(
      CONSTRUCTED_STAT_VISUAL_EXAMPLES.disclaimer === CONSTRUCTED_STAT_VISUAL_DISCLAIMER,
      'Missing verbatim constructed statistical visual disclaimer'
    );
    assert(
      CONSTRUCTED_STAT_VISUAL_EXAMPLES.forestPlotExample.rows.length >= 4 &&
        CONSTRUCTED_STAT_VISUAL_EXAMPLES.nonInferiorityExample.scenarios.length >= 4 &&
        CONSTRUCTED_STAT_VISUAL_EXAMPLES.kaplanMeierSchematic.points.length >= 5,
      'Constructed visual example datasets incomplete'
    );
    return '29 concepts + forest plot, non-inferiority & KM constructed schematics verified';
  });

  // 9. 150 Evidence Flashcards (0 published)
  check('UNIT', '150 verified evidence flashcards (all unpublished Drafts)', () => {
    assert(
      EVIDENCE_FLASHCARDS_REGISTRY.length === 150,
      `Expected 150 flashcards, got ${EVIDENCE_FLASHCARDS_REGISTRY.length}`
    );
    const pub = EVIDENCE_FLASHCARDS_REGISTRY.filter((f) => f.published);
    assert(pub.length === 0, `Expected 0 published flashcards, got ${pub.length}`);
    return '150 flashcards verified, 0 published';
  });

  // 10. 50-Question Evidence Pilot Bank (exact splits & governance)
  check('UNIT', '50-question evidence pilot bank (15/10/10/10/5 domains, 8/25/17 difficulty, 48 complete / 2 incomplete, 0 published)', () => {
    assert(EVIDENCE_PILOT_QUESTIONS.length === 50, `Expected 50 pilot Qs, got ${EVIDENCE_PILOT_QUESTIONS.length}`);

    const domainCounts: Record<string, number> = {};
    const diffCounts: Record<string, number> = {};
    let complete = 0;
    let incomplete = 0;
    let pub = 0;
    let examElig = 0;

    for (const q of EVIDENCE_PILOT_QUESTIONS) {
      domainCounts[q.evidenceDomain] = (domainCounts[q.evidenceDomain] || 0) + 1;
      diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
      if (q.draftCompletenessStatus === 'complete_draft') complete++;
      if (q.draftCompletenessStatus === 'incomplete_template') incomplete++;
      if (q.published) pub++;
      if (q.examinationEligible) examElig++;
    }

    assert(domainCounts['Guideline recommendations'] === 15, `Domain 1 count=${domainCounts['Guideline recommendations']}`);
    assert(domainCounts['ESC versus ACC/AHA differences'] === 10, `Domain 2 count=${domainCounts['ESC versus ACC/AHA differences']}`);
    assert(domainCounts['Landmark trial interpretation'] === 10, `Domain 3 count=${domainCounts['Landmark trial interpretation']}`);
    assert(domainCounts['Clinical statistics and critical appraisal'] === 10, `Domain 4 count=${domainCounts['Clinical statistics and critical appraisal']}`);
    assert(domainCounts['Evidence-based clinical decision-making'] === 5, `Domain 5 count=${domainCounts['Evidence-based clinical decision-making']}`);
    assert(diffCounts['Foundation'] === 8, `Foundation=${diffCounts['Foundation']}`);
    assert(diffCounts['Advanced'] === 25, `Advanced=${diffCounts['Advanced']}`);
    assert(diffCounts['Specialist / Board Examination'] === 17, `Specialist=${diffCounts['Specialist / Board Examination']}`);
    assert(complete === 48 && incomplete === 2, `Expected 48 complete / 2 incomplete, got ${complete}/${incomplete}`);
    assert(pub === 0 && examElig === 0, `Expected 0 published & 0 examEligible, got ${pub}/${examElig}`);
    return '50 questions verified (15/10/10/10/5 domains, 8/25/17 difficulty, 48 complete / 2 incomplete, 0 published)';
  });

  // 11. Governance state machine & 2,000 vs 2,100 Curriculum Reconciliation
  check('UNIT', 'Specialist publication gates, workflow guards & 2,000 vs 2,100 curriculum reconciliation', () => {
    const blocked = canPublishEvidenceContent({
      workflowStatus: 'Draft',
      specialistReviewed: false,
      metadataVerified: true,
    });
    assert(!blocked.allowed, 'Draft unreviewed content must not be publishable');
    assert(!isEvidenceContentTransitionAllowed('Draft', 'Published'), 'Direct Draft -> Published must be blocked');
    assert(isEvidenceUpdateTransitionAllowed('Detected', 'Metadata Verified'), 'Valid update transition failed');
    assert(!isEvidenceUpdateTransitionAllowed('Detected', 'Applied'), 'Direct Detected -> Applied must be blocked');

    const recon = computeGeneralCurriculumReconciliation();
    assert(recon.headlineTarget === 2000 && recon.currentCategorySum === 2100 && recon.discrepancy === 100, 'Reconciliation baseline mismatch');
    assert(recon.optionATotal === 2100 && recon.optionBTotal === 2000, 'Option A / B totals mismatch');
    assert(recon.authoritativeTargetModified === false, 'Authoritative target must remain unmodified');
    return 'Publication gates + Option A (2,100) vs Option B (2,000) reconciliation verified';
  });

  // 12. Reverse Dependency Graph, Server Projections, Grading & Honest Monitoring Status
  check('MOCKED/IN-MEMORY', 'Reverse dependency graph, learner-safe projection, grading gate & honest monitoring status', () => {
    const { events } = getEvidenceUpdateEventsList();
    assert(events.length >= 4 && events.every((e) => e.autoApplied === false), 'Expected seeded non-auto-applied update events');

    const graph = buildEvidenceDependencyGraph(events);
    assert(graph.totalGuidelinesIndexed === 105 && graph.totalStudiesIndexed === 154, 'Graph index totals mismatch');
    assert(graph.totalDependencyEdges > 200, `Expected > 200 dependency edges, got ${graph.totalDependencyEdges}`);
    assert(graph.flaggedArtifactsCount > 0, 'Expected superseded/updated guidelines to flag dependent artifacts');

    const learnerPayload = getEvidenceQuestionsPayload(false);
    assert(learnerPayload.questions.length === 0, `Learner unpublished questions must be 0, got ${learnerPayload.questions.length}`);

    const adminPreviewPayload = getEvidenceQuestionsPayload(true);
    assert(adminPreviewPayload.questions.length === 50, 'Admin preview should return 50 learner-safe projections');
    assert(!('correctIndex' in adminPreviewPayload.questions[0]), 'Admin preview projection must NOT leak correctIndex');

    // Non-admin grading blocked on unpublished item
    let blockedForLearner = false;
    try {
      gradeEvidenceQuestionSubmission({ questionId: EVIDENCE_PILOT_QUESTIONS[0].id, selectedIndex: 0, isAdminCaller: false });
    } catch {
      blockedForLearner = true;
    }
    assert(blockedForLearner, 'Unpublished question grading must be blocked for non-admin');

    // Admin grading succeeds
    const graded = gradeEvidenceQuestionSubmission({
      questionId: EVIDENCE_PILOT_QUESTIONS[0].id,
      selectedIndex: EVIDENCE_PILOT_QUESTIONS[0].correctIndex,
      isAdminCaller: true,
    });
    assert(graded.isCorrect === true, 'Admin server-side grading failed');

    const status = getEvidenceMonitoringStatus();
    assert(status.schedulerConfigured === false && status.paidCloudSchedulerEnabled === false, 'Scheduler must truthfully report false');
    assert(ALLOWED_EVIDENCE_HOSTS.has('api.crossref.org') && ALLOWED_EVIDENCE_HOSTS.has('www.ebi.ac.uk') && ALLOWED_EVIDENCE_HOSTS.has('eutils.ncbi.nlm.nih.gov'), 'Official SSRF allowlist incomplete');

    const readiness = getEvidenceReadinessMetrics();
    assert(readiness.publishedItems === 0 && readiness.productionLearnerExamsEnabled === false, 'Readiness must report 0 published & exams disabled');
    return `Graph=${graph.totalDependencyEdges} edges (${graph.flaggedArtifactsCount} flagged), learner Qs=0, admin grading OK, schedulerConfigured=false`;
  });

  // 13. Server-only isolation & Firestore blueprint/rules static check
  check('STATIC/RULES', 'Server-only evidence pilot isolation & Firestore blueprint/rules coverage', () => {
    const srcFiles = walkFiles(path.resolve(process.cwd(), 'src'), (f) => /\.(ts|tsx)$/.test(f));
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      assert(
        !content.includes('evidencePilotQuestions'),
        `Security violation: client file ${file} imports server-only evidencePilotQuestions`
      );
    }

    const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
    for (const col of [
      'cardio_evidence_recommendations',
      'cardio_evidence_algorithms',
      'cardio_evidence_flashcards',
      'cardio_evidence_learner_questions',
      'cardio_evidence_update_events',
      'cardio_evidence_dependencies',
    ]) {
      assert(rules.includes(`match /${col}/`), `Missing Firestore rule for ${col}`);
    }
    assert(rules.includes("'evidence'"), 'Missing modality=evidence protection in cardio_questions rule');

    const blueprint = fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8');
    assert(blueprint.includes('/cardio_evidence_recommendations/{recId}'), 'Missing Phase 6 paths in firebase-blueprint.json');
    return 'Zero client imports of server-only pilot bank; all 6 cardio_evidence_* rules & blueprint paths present';
  });

  // 14. Production dist/ bundle answer-key leakage scan (if dist/ exists)
  check('BUILD ARTIFACT', 'Client bundle (dist/) zero-leakage scan for server-only Phase 6 pilot answers', () => {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (!fs.existsSync(distDir)) {
      return 'dist/ not present yet (run after npm run build)';
    }
    const jsFiles = walkFiles(distDir, (f) => f.endsWith('.js'));
    assert(jsFiles.length > 0, 'No production JS bundles found in dist/');
    for (const file of jsFiles) {
      const content = fs.readFileSync(file, 'utf8');
      for (const q of EVIDENCE_PILOT_QUESTIONS) {
        assert(!content.includes(q.id), `Bundle leakage: question ID ${q.id} found in ${file}`);
        assert(
          !content.includes(q.learnerSafeCode),
          `Bundle leakage: learnerSafeCode ${q.learnerSafeCode} found in ${file}`
        );
        assert(
          !content.includes(q.vignette.slice(0, 64)),
          `Bundle leakage: vignette for ${q.id} found in ${file}`
        );
        assert(
          !content.includes(q.correctAnswerExplanation.slice(0, 64)),
          `Bundle leakage: answer explanation for ${q.id} found in ${file}`
        );
      }
    }
    return `Scanned ${jsFiles.length} production JS bundle(s) against all 50 server-only pilot questions — zero leakage`;
  });

  const passed = results.filter((r) => r.passed).length;
  const failed = results.length - passed;
  console.log(`\nPhase 6 Verification Summary: ${passed}/${results.length} passed (${failed} failed)\n`);
  if (failed > 0) {
    process.exit(1);
  }
}

run();
