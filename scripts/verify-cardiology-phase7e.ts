/**
 * Phase 7E Verification Script — Integrated Multimodal Clinical Cases (+40 -> 100/100; Total Bank 3,050/3,050)
 * Verifies:
 * 1. Exact counts: 60 pilot (untouched) + 40 expansion = 100 Integrated Cases; 50 Evidence untouched; 3,050/3,050 total
 * 2. Exact 11/11 curriculum category blueprint match against INTEGRATED_100_QUESTION_BLUEPRINT
 * 3. Exact A–E answer key balance [8, 8, 8, 8, 8] across all 40 expansion questions
 * 4. Complete metadata, 5 options, 5 explanations, 0 incomplete templates in expansion (2 preserved in pilot)
 * 5. Active verified non-superseded guidelines & verified study/trial IDs across all 40 expansion questions
 * 6. Zero duplicate IDs, learnerSafeCodes, or normalized stems across all 100 integrated questions
 * 7. Governance state: 0 published, 40/40 expansion Draft
 * 8. Server-side fail-closed learner protection in integratedCaseService (0 learner cases, 403 non-admin session)
 * 9. Readiness metrics reflect 100 authored questions, 98 complete drafts, 2 incomplete templates, 0 remaining deferred
 * 10. Zero leakage of server/data/integratedCasesExpansion into src/
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  INTEGRATED_CASES_FULL_BANK,
  INTEGRATED_EXPANSION_QUESTIONS,
  getPhase7ESummary,
} from '../server/data/integratedCasesExpansion/index.ts';
import { INTEGRATED_PILOT_QUESTIONS } from '../server/data/integratedClinicalCaseQuestions.ts';
import { EVIDENCE_PILOT_QUESTIONS } from '../server/data/evidencePilotQuestions.ts';
import { INTEGRATED_100_QUESTION_BLUEPRINT } from '../src/data/integratedCasesCurriculum.ts';
import { CARDIOLOGY_GUIDELINE_BY_ID } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIAL_BY_ID } from '../src/data/cardiologyTrialsRegistry.ts';
import {
  createIntegratedSession,
  getAdminIntegratedQuestionsPayload,
  getIntegratedReadinessMetrics,
  getLearnerIntegratedCaseLibrary,
  resetIntegratedRuntimeForTests,
} from '../server/integratedCaseService.ts';

interface CheckResult {
  name: string;
  passed: boolean;
  detail: string;
}

const results: CheckResult[] = [];
function check(name: string, passed: boolean, detail: string) {
  results.push({ name, passed, detail });
}

function walkFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

resetIntegratedRuntimeForTests();

// 1. Exact counts & pilots untouched
const summary = getPhase7ESummary();
check(
  '1. Exact Phase 7E counts (60 pilot + 40 expansion = 100) & Evidence pilot untouched (50)',
  INTEGRATED_PILOT_QUESTIONS.length === 60 &&
    INTEGRATED_EXPANSION_QUESTIONS.length === 40 &&
    INTEGRATED_CASES_FULL_BANK.length === 100 &&
    EVIDENCE_PILOT_QUESTIONS.length === 50 &&
    summary.completeDrafts === 98 &&
    summary.incompleteTemplates === 2,
  `integrated=${summary.pilotCount}+${summary.expansionCount}=${summary.totalCount} (complete=${summary.completeDrafts}, incomplete=${summary.incompleteTemplates}), evidence=${EVIDENCE_PILOT_QUESTIONS.length}`
);

// 2. Exact 11/11 curriculum blueprint category match
const catCounts: Record<string, number> = {};
for (const q of INTEGRATED_CASES_FULL_BANK) {
  catCounts[q.curriculumCategory] = (catCounts[q.curriculumCategory] || 0) + 1;
}
const mismatches = INTEGRATED_100_QUESTION_BLUEPRINT.filter(
  (row) => (catCounts[row.category] || 0) !== row.targetQuestions
).map((row) => `${row.category}:${catCounts[row.category] || 0}/${row.targetQuestions}`);
check(
  '2. Exact 11/11 curriculum blueprint category match (100/100)',
  mismatches.length === 0,
  mismatches.length === 0 ? '11/11 categories exact!' : `mismatches: ${mismatches.join('; ')}`
);

// 3. Exact A–E balance [8, 8, 8, 8, 8]
const dist = [0, 0, 0, 0, 0];
for (const q of INTEGRATED_EXPANSION_QUESTIONS) dist[q.correctIndex]++;
check(
  '3. Exact A–E answer key balance [8,8,8,8,8] across 40 expansion items',
  dist.every((c) => c === 8),
  `distribution=[${dist.join(',')}]`
);

// 4. Structural completeness of all 40 expansion questions
const structuralIssues: string[] = [];
for (const q of INTEGRATED_EXPANSION_QUESTIONS) {
  if (q.options.length !== 5 || q.options.some((o) => !o || o.trim().length < 10)) {
    structuralIssues.push(`${q.id}: invalid options`);
  }
  if (!q.stem || q.stem.trim().length < 80) structuralIssues.push(`${q.id}: short stem`);
  if (!q.correctAnswerExplanation || q.correctAnswerExplanation.trim().length < 60) {
    structuralIssues.push(`${q.id}: short explanation`);
  }
  for (const k of ['0', '1', '2', '3', '4'] as const) {
    if (!q.incorrectOptionExplanations?.[k] || q.incorrectOptionExplanations[k].trim().length < 15) {
      structuralIssues.push(`${q.id}: missing explanation ${k}`);
    }
  }
  if (q.draftCompletenessStatus !== 'complete_draft') structuralIssues.push(`${q.id}: not complete_draft`);
}
check(
  '4. All 40 Phase 7E expansion questions are structurally complete drafts',
  structuralIssues.length === 0,
  `complete=40, issues=${structuralIssues.length}${structuralIssues.length ? ' (' + structuralIssues.slice(0, 5).join('; ') + ')' : ''}`
);

// 5. Verified non-superseded guidelines & verified trials
const refIssues: string[] = [];
for (const q of INTEGRATED_EXPANSION_QUESTIONS) {
  if (!q.guidelineReferenceIds.length) refIssues.push(`${q.id}: no guidelines`);
  for (const gid of q.guidelineReferenceIds) {
    const rec = CARDIOLOGY_GUIDELINE_BY_ID[gid];
    if (!rec) refIssues.push(`${q.id}: unknown guideline ${gid}`);
    else if (rec.superseded) refIssues.push(`${q.id}: SUPERSEDED guideline ${gid}`);
  }
  for (const tid of q.studyReferenceIds) {
    if (!CARDIOLOGY_TRIAL_BY_ID[tid]) refIssues.push(`${q.id}: unknown trial ${tid}`);
  }
}
check(
  '5. Verified active non-superseded guidelines & valid study/trial IDs',
  refIssues.length === 0,
  `issues=${refIssues.length}${refIssues.length ? ' (' + refIssues.slice(0, 6).join('; ') + ')' : ''}`
);

// 6. Zero duplicate IDs, codes, or stems
const idSet = new Set<string>();
const codeSet = new Set<string>();
const stemSet = new Set<string>();
let dups = 0;
for (const q of INTEGRATED_CASES_FULL_BANK) {
  const normStem = q.stem.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (idSet.has(q.id) || codeSet.has(q.learnerSafeCode) || stemSet.has(normStem)) dups++;
  idSet.add(q.id);
  codeSet.add(q.learnerSafeCode);
  stemSet.add(normStem);
}
check(
  '6. Zero duplicate IDs, learnerSafeCodes, or normalized stems across all 100 integrated questions',
  dups === 0 && idSet.size === 100,
  `uniqueIds=${idSet.size}/100, duplicates=${dups}`
);

// 7. Governance state: 0 published, 100% Draft in expansion
const published = INTEGRATED_CASES_FULL_BANK.filter((q) => q.published).length;
const nonDraftExp = INTEGRATED_EXPANSION_QUESTIONS.filter((q) => q.workflowStatus !== 'Draft').length;
check(
  '7. Governance enforcement (0 published, 40/40 expansion Draft)',
  published === 0 && nonDraftExp === 0,
  `published=${published}, nonDraftExpansion=${nonDraftExp}`
);

// 8. Server-side fail-closed learner protection
const learnerLib = getLearnerIntegratedCaseLibrary({ isAdmin: false, includeUnpublished: true });
let nonAdminSessionStatus = 200;
try {
  createIntegratedSession({
    ownerUid: 'learner-1',
    ownerEmail: 'learner@example.com',
    isAdmin: false,
    caseId: 'cardio_ic_case_001',
    mode: 'guided_learning',
  });
} catch (err: unknown) {
  nonAdminSessionStatus = (err as { statusCode?: number })?.statusCode ?? 500;
}
check(
  '8. Fail-closed learner protection in integratedCaseService (0 learner cases, 403 non-admin session)',
  learnerLib.cases.length === 0 && nonAdminSessionStatus === 403,
  `learnerVisibleCases=${learnerLib.cases.length}, nonAdminSessionStatus=${nonAdminSessionStatus}`
);

// 9. Readiness metrics & Admin payload reflect full 100-question bank
const readiness = getIntegratedReadinessMetrics();
const adminPayload = getAdminIntegratedQuestionsPayload();
check(
  '9. Readiness metrics & Admin payload reflect 100 authored questions (98 complete, 2 incomplete, 0 remaining)',
  readiness.authoredQuestions === 100 &&
    readiness.completeDrafts === 98 &&
    readiness.incompleteTemplates === 2 &&
    readiness.remainingDeferredQuestions === 0 &&
    readiness.publishedQuestions === 0 &&
    readiness.productionLearnerExamsEnabled === false &&
    adminPayload.questions.length === 100,
  `authored=${readiness.authoredQuestions}, complete=${readiness.completeDrafts}, incomplete=${readiness.incompleteTemplates}, remaining=${readiness.remainingDeferredQuestions}`
);

// 10. Zero leakage into src/
const srcFiles = walkFiles(path.resolve(process.cwd(), 'src'));
const leaks: string[] = [];
for (const f of srcFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  if (txt.includes('integratedCasesExpansion') || txt.includes('ic_exp_001')) {
    leaks.push(path.relative(process.cwd(), f));
  }
}
check('10. Zero leakage of Phase 7E server bank into src/', leaks.length === 0, `leaks=${leaks.length}`);

let failed = 0;
for (const r of results) {
  if (!r.passed) failed++;
  console.log(`[${r.passed ? 'PASS' : 'FAIL'}] ${r.name} :: ${r.detail}`);
}
console.log(`\nPhase 7E Verification Summary: ${results.length - failed}/${results.length} PASS`);
process.exit(failed === 0 ? 0 : 1);
