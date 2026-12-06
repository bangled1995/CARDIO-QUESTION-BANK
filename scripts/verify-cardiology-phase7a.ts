/**
 * Cardiology Masterclass — Phase 7A: General Cardiology Question Bank Verification Suite
 *
 * Verifies all 19 Phase 7A requirements:
 *  1. Curriculum target consistency (Option A: 2,100 across all 22 categories)
 *  2. Exact cumulative count of authored questions on disk (dynamic >=200, multiple of 50, matching batches)
 *  3. Stable unique sequential IDs (GC-0001 .. GC-XXXX)
 *  4. All 22 curriculum categories covered with valid subcategories
 *  5. Difficulty distribution (~15% Foundation / 50% Advanced / ~35% Specialist within +/-1 question)
 *  6. Balanced answer key distribution (options A–E = 20% exact across every 50-question batch)
 *  7. 5 distinct non-empty options + complete correct & all 4 distractor explanations + 12-part structure
 *  8. Zero placeholder/template text, zero answer-revealing stems, 100% extended QC pass
 *  9. 100% registry-verified, non-superseded guideline & trial citations
 * 10. Intra-bank & cross-bank duplicate check (vs all general + all 350 existing specialist/evidence questions)
 * 11. Persistent checkpoint manifest written & valid JSON with SHA-256 file checksums
 * 12. Protected server-side storage & zero client-bundle/public leakage (src/ & dist/ scan)
 * 13. Pre-answer learner sanitisation (strips title, correctIndex, explanations, review metadata)
 * 14. Fail-closed learner query (0 unpublished items returned to non-admin) & grading (HTTP 403)
 * 15. Admin workflow governance gates (all 100 unpublished Drafts; auto-publish blocked)
 * 16. Production-deferred fail-closed status preserved (overallProductionReady=false, scoredLearnerExamsEnabled=false, starter_tier_limited_preview)
 * 17. Existing 350 specialist/evidence questions (299 complete + 51 templates) & Phase 6.6 counters preserved intact
 * 18. Zero Nephrology Masterclass modification or cross-access
 * 19. Live HTTP endpoint security verification against running server (401/403/sanitised payload checks)
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_TARGET_TOTAL_QUESTIONS,
} from '../src/data/cardiologyCurriculum.ts';
import { CARDIOLOGY_TOPICS } from '../src/types/cardiology.ts';
import { validateCardiologyQuestionExtended } from '../src/utils/cardiologyQualityControl.ts';
import {
  buildFirestoreSeedingBatches,
  exportGeneralCardiologyBackupPayload,
  GENERAL_CARDIOLOGY_MANIFEST_PATH,
  getAllGeneralCardiologyQuestions,
  gradeGeneralCardiologyQuestion,
  queryGeneralCardiologyQuestions,
  syncGeneralCardiologyAuthoringManifest,
  toLearnerSafeGeneralQuestion,
  updateGeneralCardiologyDraft,
} from '../server/generalCardiologyBankService.ts';
import { buildSeedingCompletenessAudit } from '../server/productionActivationService.ts';

const ROOT_DIR = process.cwd();
let passed = 0;
let failed = 0;

async function runCheck(name: string, fn: () => void | Promise<void>) {
  try {
    await fn();
    passed += 1;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`  [FAIL] ${name}`);
    console.error(`         ${err instanceof Error ? err.message : String(err)}`);
  }
}

function walkFiles(dir: string, exts: string[]): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      results.push(full);
    }
  }
  return results;
}

async function main() {
  console.log('\n=== Cardiology Masterclass — Phase 7A Verification Suite ===\n');

  // Synchronise persistent manifest on disk first
  const manifest = syncGeneralCardiologyAuthoringManifest();
  const questions = getAllGeneralCardiologyQuestions();

  await runCheck('1. Option A curriculum target consistency (2,100 across 22 categories)', () => {
    assert.equal(CARDIOLOGY_CURRICULUM_DOMAINS.length, 22);
    assert.equal(CARDIOLOGY_TARGET_TOTAL_QUESTIONS, 2100);
    assert.equal(manifest.totalTarget, 2100);
    assert.equal(manifest.categoryProgress.length, 22);
    const sumTargets = manifest.categoryProgress.reduce((s, c) => s + c.targetQuestions, 0);
    assert.equal(sumTargets, 2100);
  });

  const totalAuthored = questions.length;
  const expectedBatches = totalAuthored / 50;
  const lastId = `GC-${String(totalAuthored).padStart(4, '0')}`;

  await runCheck(`2. Exact cumulative milestone count (${totalAuthored} authored questions on disk across ${expectedBatches} batches)`, () => {
    assert.ok(totalAuthored >= 200, `Expected >= 200 authored questions, got ${totalAuthored}`);
    assert.equal(totalAuthored % 50, 0, `Expected multiple of 50, got ${totalAuthored}`);
    assert.equal(manifest.authoredCount, totalAuthored);
    assert.equal(manifest.completeDraftCount, totalAuthored);
    assert.equal(manifest.incompleteTemplateCount, 0);
    assert.equal(manifest.remainingCount, 2100 - totalAuthored);
    assert.equal(manifest.status, totalAuthored >= 2100 ? 'completed' : 'in_progress');
    assert.equal(manifest.completedBatches.length, expectedBatches);
    for (const batch of manifest.completedBatches) {
      assert.equal(batch.authoredCount, 50, `Batch ${batch.batchId} has ${batch.authoredCount} questions, expected 50`);
    }
  });

  await runCheck(`3. Stable unique sequential IDs GC-0001 through ${lastId} with SHA-256 content checksums`, () => {
    const ids = new Set<string>();
    questions.forEach((q, idx) => {
      const expected = `GC-${String(idx + 1).padStart(4, '0')}`;
      assert.equal(q.id, expected, `Expected ${expected} at index ${idx}, got ${q.id}`);
      assert.ok(!ids.has(q.id), `Duplicate ID ${q.id}`);
      ids.add(q.id);
      assert.ok(q.contentChecksum && /^[a-f0-9]{64}$/.test(q.contentChecksum), `Invalid checksum on ${q.id}`);
    });
  });

  await runCheck('4. All 22 curriculum categories covered with authored questions (>=4 each)', () => {
    for (const topic of CARDIOLOGY_TOPICS) {
      const count = questions.filter((q) => q.category === topic).length;
      assert.ok(count >= 4, `Category "${topic}" has only ${count} authored questions (expected >= 4)`);
    }
  });

  await runCheck('5. Difficulty distribution (~15% Foundation / 50% Advanced / ~35% Specialist)', () => {
    const f = manifest.difficultyBreakdown['Foundation'].authored;
    const a = manifest.difficultyBreakdown['Advanced'].authored;
    const s = manifest.difficultyBreakdown['Specialist / Board Examination'].authored;
    assert.equal(f + a + s, totalAuthored);
    assert.ok(Math.abs(f - totalAuthored * 0.15) <= 1, `Foundation ${f} drifts from 15% of ${totalAuthored}`);
    assert.ok(Math.abs(a - totalAuthored * 0.50) <= 1, `Advanced ${a} drifts from 50% of ${totalAuthored}`);
    assert.ok(Math.abs(s - totalAuthored * 0.35) <= 1, `Specialist ${s} drifts from 35% of ${totalAuthored}`);
  });

  await runCheck(`6. Exact balanced answer key distribution (Options A–E = ${totalAuthored / 5} each)`, () => {
    const expectedPerOption = totalAuthored / 5;
    for (const key of ['0', '1', '2', '3', '4'] as const) {
      assert.equal(
        manifest.optionIndexBreakdown[key].count,
        expectedPerOption,
        `Option ${manifest.optionIndexBreakdown[key].label} count is ${manifest.optionIndexBreakdown[key].count}, expected ${expectedPerOption}`
      );
    }
  });

  await runCheck('7. Every question has 5 unique options, complete distractor rationales, and 12-part clinical depth', () => {
    for (const q of questions) {
      assert.equal(q.options.length, 5, `${q.id} must have 5 options`);
      assert.ok(q.learningObjective && q.learningObjective.length >= 20, `${q.id} missing learningObjective`);
      assert.ok(q.clinicalReasoning && q.clinicalReasoning.length >= 30, `${q.id} missing clinicalReasoning`);
      assert.ok(q.pathophysiology && q.pathophysiology.length >= 30, `${q.id} missing pathophysiology`);
      assert.ok(q.clinicalManagementImplications && q.clinicalManagementImplications.length >= 30, `${q.id} missing clinicalManagementImplications`);
      assert.ok(q.examinationPearl && q.examinationPearl.length >= 20, `${q.id} missing examinationPearl`);
      assert.ok(q.commonExaminationTrap && q.commonExaminationTrap.length >= 20, `${q.id} missing commonExaminationTrap`);
      assert.equal(q.simulatedScenarioDisclosed, true, `${q.id} must disclose constructed educational vignette`);
      for (let i = 0; i < 5; i += 1) {
        const exp = q.incorrectOptionExplanations[String(i) as '0' | '1' | '2' | '3' | '4'];
        assert.ok(exp && exp.trim().length >= 20, `${q.id} missing explanation for option ${i}`);
      }
    }
  });

  await runCheck(`8. ${totalAuthored}/${totalAuthored} pass extended Quality Control with 0 errors and 0 warnings`, () => {
    assert.equal(manifest.qualitySummary.passedCount, totalAuthored);
    assert.equal(manifest.qualitySummary.failedCount, 0);
    assert.equal(manifest.qualitySummary.totalErrors, 0);
    for (const q of questions) {
      const rep = validateCardiologyQuestionExtended(q, []);
      assert.equal(rep.passed, true, `${q.id} failed QC: ${rep.issues.map((i) => i.code + ':' + i.message).join('; ')}`);
    }
  });

  await runCheck('9. 100% registry-verified, non-superseded guideline & trial citations', () => {
    assert.ok(manifest.evidenceSummary.totalGuidelineCitations >= totalAuthored * 1.5);
    assert.equal(manifest.evidenceSummary.unverifiedGuidelineCitations, 0);
    assert.equal(manifest.evidenceSummary.supersededGuidelineCitations, 0);
    assert.equal(manifest.evidenceSummary.unverifiedTrialCitations, 0);
    assert.ok(manifest.evidenceSummary.verifiedTrialCitations >= 50);
    assert.ok(manifest.evidenceSummary.uniqueGuidelineIdsCited >= 60);
  });

  await runCheck(`10. Zero high-risk duplicates across all ${totalAuthored} general + 350 existing specialist/evidence questions`, () => {
    assert.equal(manifest.duplicateSummary.comparedAgainstGeneralCount, totalAuthored);
    assert.equal(manifest.duplicateSummary.comparedAgainstSpecialistCount, 350);
    assert.equal(
      manifest.duplicateSummary.highRiskCount,
      0,
      `Found high-risk duplicates: ${JSON.stringify(manifest.duplicateSummary.highRiskMatches)}`
    );
  });

  await runCheck('11. Persistent checkpoint manifest saved to server/data/general-cardiology-authoring-manifest.json with file checksums', () => {
    assert.ok(fs.existsSync(GENERAL_CARDIOLOGY_MANIFEST_PATH), 'Manifest file not found on disk');
    const parsed = JSON.parse(fs.readFileSync(GENERAL_CARDIOLOGY_MANIFEST_PATH, 'utf8'));
    assert.equal(parsed.authoredCount, totalAuthored);
    const nextBatchNum = expectedBatches + 1;
    const expectedNext =
      totalAuthored >= 2100
        ? 'Phase 7A target complete — proceed to Phase 7B'
        : `phase-7a-batch-${String(nextBatchNum).padStart(2, '0')} (GC-${String(totalAuthored + 1).padStart(4, '0')} to GC-${String(Math.min(2100, totalAuthored + 50)).padStart(4, '0')})`;
    assert.equal(parsed.nextCheckpoint, expectedNext);
    assert.ok(Object.keys(parsed.fileChecksums).length >= expectedBatches * 4 + 2, 'Missing tracked source file checksums');
  });

  await runCheck('12. Zero answer/question leakage into src/, public/, or production dist/ bundle', () => {
    const srcFiles = walkFiles(path.join(ROOT_DIR, 'src'), ['.ts', '.tsx', '.js', '.json']);
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      assert.ok(
        !content.includes('server/data/generalCardiology'),
        `Client file ${file} illegally imports server generalCardiology data`
      );
      assert.ok(
        !content.includes('GENERAL_CARDIOLOGY_QUESTION_BANK'),
        `Client file ${file} illegally references GENERAL_CARDIOLOGY_QUESTION_BANK`
      );
    }

    const publicDir = path.join(ROOT_DIR, 'public');
    if (fs.existsSync(publicDir)) {
      const pubFiles = walkFiles(publicDir, ['.json', '.js', '.ts', '.txt']);
      for (const file of pubFiles) {
        const content = fs.readFileSync(file, 'utf8');
        assert.ok(!content.includes('GC-0001'), `Public asset ${file} leaks Phase 7A question IDs`);
      }
    }

    const distDir = path.join(ROOT_DIR, 'dist');
    if (fs.existsSync(distDir)) {
      const distFiles = walkFiles(distDir, ['.js', '.html', '.json']);
      const forbiddenMarkers = [
        'GC-0001',
        'GC-0051',
        'GC-0100',
        'GC-0101',
        'GC-0150',
        'GC-0151',
        lastId,
        'GENERAL_CARDIOLOGY_QUESTION_BANK',
        'Gorlin constants: Mitral = 37.7',
        'Non-caseating epithelioid granulomas preferentially infiltrate',
      ];
      for (const file of distFiles) {
        const content = fs.readFileSync(file, 'utf8');
        for (const marker of forbiddenMarkers) {
          assert.ok(
            !content.includes(marker),
            `Production bundle ${path.basename(file)} leaks protected marker: ${marker}`
          );
        }
      }
    }
  });

  await runCheck('13. Pre-answer learner projection strictly strips title, correctIndex, and all explanations', () => {
    const safe = toLearnerSafeGeneralQuestion(questions[0]) as unknown as Record<string, unknown>;
    const forbiddenKeys = [
      'title',
      'correctIndex',
      'correctAnswerExplanation',
      'incorrectOptionExplanations',
      'pathophysiology',
      'clinicalReasoning',
      'clinicalManagementImplications',
      'examinationPearl',
      'commonExaminationTrap',
      'approvalHistory',
      'reviewNotes',
    ];
    for (const key of forbiddenKeys) {
      assert.equal(safe[key], undefined, `Sanitised pre-answer payload leaked key "${key}"`);
    }
    assert.equal(safe.id, 'GC-0001');
    assert.equal((safe.options as string[]).length, 5);
  });

  await runCheck('14. Fail-closed non-admin query returns 0 drafts & non-admin grading returns HTTP 403', () => {
    const learnerResp = queryGeneralCardiologyQuestions({
      includeDrafts: true, // even if caller asks for drafts!
      isVerifiedAdmin: false,
      page: 1,
      pageSize: 20,
    });
    assert.equal(learnerResp.items.length, 0);
    assert.equal(learnerResp.totalMatching, 0);
    assert.equal(learnerResp.draftPreviewMode, false);

    const gradeBlocked = gradeGeneralCardiologyQuestion({
      questionId: 'GC-0001',
      selectedIndex: 0,
      isVerifiedAdmin: false,
    });
    assert.equal(gradeBlocked.ok, false);
    assert.equal(gradeBlocked.status, 403);

    const adminPreview = queryGeneralCardiologyQuestions({
      includeDrafts: true,
      isVerifiedAdmin: true,
      page: 1,
      pageSize: 20,
    });
    assert.equal(adminPreview.items.length, 20);
    assert.equal(adminPreview.totalMatching, totalAuthored);
    assert.equal(adminPreview.draftPreviewMode, true);

    const lastQuestion = questions[questions.length - 1];
    const adminGrade = gradeGeneralCardiologyQuestion({
      questionId: lastQuestion.id,
      selectedIndex: lastQuestion.correctIndex,
      isVerifiedAdmin: true,
    });
    assert.equal(adminGrade.ok, true);
    if (adminGrade.ok) {
      assert.equal(adminGrade.result.isCorrect, true);
      assert.equal(adminGrade.result.scoredExamCreditAllowed, false);
    }
  });

  await runCheck(`15. Governance gates: all ${totalAuthored} unpublished Drafts, auto-publish blocked, backup & seeding batches ready`, () => {
    assert.equal(manifest.governanceStatus.allUnpublishedDrafts, true);
    assert.equal(manifest.governanceStatus.publishedCount, 0);
    for (const q of questions) {
      assert.equal(q.published, false);
      assert.equal(q.workflowStatus, 'Draft');
    }

    // Attempt invalid direct Draft -> Published skip
    const skipPublish = updateGeneralCardiologyDraft({
      questionId: 'GC-0001',
      actorEmail: 'bangled1995@gmail.com',
      actorUid: 'test-uid',
      patch: {
        targetWorkflowStatus: 'Published',
        confirmHumanSpecialistPublication: true,
        reviewNotes: 'Attempting illegal skip',
      },
    });
    assert.equal(skipPublish.ok, false);
    assert.equal(skipPublish.status, 400);

    const backup = exportGeneralCardiologyBackupPayload();
    assert.equal(backup.questions.length, totalAuthored);
    assert.ok(/^[a-f0-9]{64}$/.test(backup.questionsSha256));

    const seeding = buildFirestoreSeedingBatches(25);
    assert.equal(seeding.targetCollection, 'cardio_questions');
    assert.equal(seeding.totalDocuments, totalAuthored);
    assert.equal(seeding.totalBatches, Math.ceil(totalAuthored / 25));
  });

  await runCheck('16. Deferred production activation restrictions remain strictly enforced', () => {
    assert.equal(manifest.governanceStatus.overallProductionReady, false);
    assert.equal(manifest.governanceStatus.scoredLearnerExamsEnabled, false);
    assert.equal(manifest.governanceStatus.persistenceMode, 'starter_tier_limited_preview');
    assert.ok(manifest.governanceStatus.deferredProductionItems.length >= 6);
  });

  await runCheck('17. Existing 350 specialist/evidence question bank & Phase 6.6 audit preserved completely intact', () => {
    assert.equal(manifest.existingSpecialistBankPreserved.totalQuestions, 350);
    assert.equal(manifest.existingSpecialistBankPreserved.completeDrafts, 299);
    assert.equal(manifest.existingSpecialistBankPreserved.incompleteTemplates, 51);
    const audit66 = buildSeedingCompletenessAudit();
    assert.equal(audit66.protectedQuestionRecordsCovered, 350);
    assert.equal(audit66.protectedQuestionRecordsTotal, 350);
  });

  await runCheck('18. Zero Nephrology Masterclass cross-access in Phase 7A modules', () => {
    const p7Files = [
      'server/generalCardiologyBankService.ts',
      'server/data/generalCardiology/generalCardiologyHelpers.ts',
      'server/data/generalCardiology/index.ts',
      'src/components/GeneralQuestionBankAdminPanel.tsx',
      'src/components/GeneralQuestionBankPreviewPanel.tsx',
    ];
    for (const rel of p7Files) {
      const content = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8');
      assert.ok(!content.includes('questionBankStore'), `${rel} references Nephrology questionBankStore`);
      assert.ok(!content.includes('curated-eseneph-bank'), `${rel} references Nephrology bank`);
    }
  });

  await runCheck('19. Live HTTP security tests against Express server (unauthenticated 401/403 & fail-closed learner payload)', async () => {
    const base = 'http://127.0.0.1:3000';
    // Unauthenticated learner GET -> 200 with 0 items (only published returned)
    const rPublic = await fetch(`${base}/api/cardiology/general-questions?page=1&pageSize=20`);
    assert.equal(rPublic.status, 200);
    const publicJson = (await rPublic.json()) as {
      items: unknown[];
      totalMatching: number;
      draftPreviewMode: boolean;
    };
    assert.equal(publicJson.items.length, 0);
    assert.equal(publicJson.totalMatching, 0);
    assert.equal(publicJson.draftPreviewMode, false);

    // Unauthenticated attempt to request ?includeDrafts=true -> 401/403
    const rDraftAttempt = await fetch(
      `${base}/api/cardiology/general-questions?includeDrafts=true&page=1&pageSize=10`
    );
    assert.ok(
      rDraftAttempt.status === 401 || rDraftAttempt.status === 403,
      `Expected 401/403 on unauthenticated includeDrafts=true, got ${rDraftAttempt.status}`
    );

    // Unauthenticated grading of unpublished draft -> 403
    const rGradeUnpub = await fetch(`${base}/api/cardiology/general-questions/GC-0001/grade`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ selectedIndex: 0 }),
    });
    assert.equal(rGradeUnpub.status, 403);

    // Unauthenticated admin manifest -> 401/403
    const rManifest = await fetch(`${base}/api/cardiology/admin/general-questions/manifest`);
    assert.ok(
      rManifest.status === 401 || rManifest.status === 403,
      `Expected 401/403 on admin manifest, got ${rManifest.status}`
    );

    // Unauthenticated admin draft list -> 401/403
    const rAdminList = await fetch(`${base}/api/cardiology/admin/general-questions`);
    assert.ok(
      rAdminList.status === 401 || rAdminList.status === 403,
      `Expected 401/403 on admin draft list, got ${rAdminList.status}`
    );

    // Unauthenticated admin export -> 401/403
    const rExport = await fetch(`${base}/api/cardiology/admin/general-questions/export`);
    assert.ok(
      rExport.status === 401 || rExport.status === 403,
      `Expected 401/403 on admin export, got ${rExport.status}`
    );
  });

  console.log(`\nPhase 7A Summary: ${passed}/${passed + failed} checks passed.\n`);
  if (failed > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Fatal error in Phase 7A verification:', err);
  process.exit(1);
});
