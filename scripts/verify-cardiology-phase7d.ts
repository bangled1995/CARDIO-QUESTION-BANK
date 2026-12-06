/**
 * Phase 7D Verification Script — Advanced Cardiovascular Imaging & Haemodynamics (+180 -> 300 combined)
 * Verifies:
 * 1. Exact totals: Angio 100 (30+70), CMR 75 (30+45), CT 75 (30+45), Haemo 50 (30+20) = 300 combined; all 4 pilots untouched
 * 2. Exact 8/8 curriculum category blueprint targets on CMR (75), CT (75), and Haemodynamics (50)
 * 3. Exact A–E answer key balance: Angio [14×5], CMR [9×5], CT [9×5], Haemo [4×5]
 * 4. Complete metadata, 5 options, 5 option explanations, scenario disclosures, and 0 incomplete templates in expansion
 * 5. Active verified guideline & trial IDs with ZERO superseded guidelines across all 180 expansion questions
 * 6. Zero duplicate IDs, learnerSafeCodes, or normalized stems across all 300 combined items
 * 7. Governance state: 0 published, 100% workflowStatus === 'Draft' in all 180 expansion items
 * 8. Server-side fail-closed learner protection across all 4 services (0 learner questions, 403/blocked non-admin grading)
 * 9. Sanitized Admin preview across all 4 services with ZERO leaked protected keys (correctIndex/diagnosticTitle/explanations)
 * 10. Zero leakage of server/data/imagingHaemodynamicsExpansion into src/
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  ANGIO_EXPANSION_QUESTIONS,
  ANGIO_FULL_BANK,
  CMR_EXPANSION_QUESTIONS,
  CMR_FULL_BANK,
  CT_EXPANSION_QUESTIONS,
  CT_FULL_BANK,
  HAEMO_EXPANSION_QUESTIONS,
  HAEMO_FULL_BANK,
  getPhase7DSummary,
} from '../server/data/imagingHaemodynamicsExpansion/index.ts';
import { ANGIO_PILOT_QUESTIONS } from '../server/data/angioPilotQuestions.ts';
import { CMR_PILOT_QUESTIONS } from '../server/data/cmrPilotQuestions.ts';
import { CT_PILOT_QUESTIONS } from '../server/data/ctPilotQuestions.ts';
import { HAEMODYNAMICS_PILOT_QUESTIONS } from '../server/data/haemodynamicsPilotQuestions.ts';
import { CARDIOLOGY_GUIDELINE_BY_ID } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIAL_BY_ID } from '../src/data/cardiologyTrialsRegistry.ts';
import { CMR_75_QUESTION_BLUEPRINT } from '../src/data/cmrCurriculum.ts';
import { CT_75_QUESTION_BLUEPRINT } from '../src/data/ctCurriculum.ts';
import { HAEMO_50_QUESTION_BLUEPRINT } from '../src/data/haemodynamicsCurriculum.ts';
import {
  getLearnerAngioQuestionsPayload,
  gradeAngioQuestionSubmission,
} from '../server/angioQuestionService.ts';
import {
  getLearnerCmrQuestionsPayload,
  gradeCmrQuestionSubmission,
} from '../server/cmrQuestionService.ts';
import {
  getLearnerCtQuestionsPayload,
  gradeCtQuestionSubmission,
} from '../server/ctQuestionService.ts';
import {
  getLearnerHaemoQuestionsPayload,
  gradeHaemoQuestionSubmission,
} from '../server/haemodynamicsQuestionService.ts';

interface CheckResult {
  name: string;
  passed: boolean;
  detail: string;
}

const results: CheckResult[] = [];
function check(name: string, passed: boolean, detail: string) {
  results.push({ name, passed, detail });
}

function countIndices(items: Array<{ correctIndex: number }>): number[] {
  const counts = [0, 0, 0, 0, 0];
  for (const q of items) counts[q.correctIndex] = (counts[q.correctIndex] || 0) + 1;
  return counts;
}

function walkFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

// 1. Exact totals & untouched pilots
const summary = getPhase7DSummary();
check(
  '1. Exact Phase 7D counts (100/75/75/50 = 300) & pilots untouched (30 each)',
  ANGIO_PILOT_QUESTIONS.length === 30 &&
    CMR_PILOT_QUESTIONS.length === 30 &&
    CT_PILOT_QUESTIONS.length === 30 &&
    HAEMODYNAMICS_PILOT_QUESTIONS.length === 30 &&
    summary.angio.total === 100 &&
    summary.cmr.total === 75 &&
    summary.ct.total === 75 &&
    summary.haemodynamics.total === 50 &&
    summary.expansionTotal === 180 &&
    summary.combinedTotal === 300,
  `angio=${summary.angio.pilot}+${summary.angio.expansion}=${summary.angio.total}, cmr=${summary.cmr.pilot}+${summary.cmr.expansion}=${summary.cmr.total}, ct=${summary.ct.pilot}+${summary.ct.expansion}=${summary.ct.total}, haemo=${summary.haemodynamics.pilot}+${summary.haemodynamics.expansion}=${summary.haemodynamics.total}`
);

// 2. Exact 8/8 curriculum category blueprint targets on CMR, CT, and Haemodynamics
const cmrCatCounts: Record<string, number> = {};
for (const q of CMR_FULL_BANK) cmrCatCounts[q.cmrCurriculumCategory] = (cmrCatCounts[q.cmrCurriculumCategory] || 0) + 1;
const cmrMismatches = CMR_75_QUESTION_BLUEPRINT.filter(
  (row) => (cmrCatCounts[row.category] || 0) !== row.targetFinalCount
).map((row) => `${row.category}:${cmrCatCounts[row.category] || 0}/${row.targetFinalCount}`);

const ctCatCounts: Record<string, number> = {};
for (const q of CT_FULL_BANK) ctCatCounts[q.ctCurriculumCategory] = (ctCatCounts[q.ctCurriculumCategory] || 0) + 1;
const ctMismatches = CT_75_QUESTION_BLUEPRINT.filter(
  (row) => (ctCatCounts[row.category] || 0) !== row.targetQuestions
).map((row) => `${row.category}:${ctCatCounts[row.category] || 0}/${row.targetQuestions}`);

const haemoCatCounts: Record<string, number> = {};
for (const q of HAEMO_FULL_BANK) haemoCatCounts[q.haemodynamicsCurriculumCategory] = (haemoCatCounts[q.haemodynamicsCurriculumCategory] || 0) + 1;
const haemoMismatches = HAEMO_50_QUESTION_BLUEPRINT.filter(
  (row) => (haemoCatCounts[row.category] || 0) !== row.targetQuestions
).map((row) => `${row.category}:${haemoCatCounts[row.category] || 0}/${row.targetQuestions}`);

check(
  '2. Exact 8/8 curriculum blueprint category match across CMR (75), CT (75), and Haemodynamics (50)',
  cmrMismatches.length === 0 && ctMismatches.length === 0 && haemoMismatches.length === 0,
  `cmrMismatches=${cmrMismatches.length}, ctMismatches=${ctMismatches.length}, haemoMismatches=${haemoMismatches.length}${
    cmrMismatches.length + ctMismatches.length + haemoMismatches.length > 0
      ? ' => ' + [...cmrMismatches, ...ctMismatches, ...haemoMismatches].join('; ')
      : ' (24/24 categories exact!)'
  }`
);

// 3. Exact A–E balance across all 4 expansion banks
const angioDist = countIndices(ANGIO_EXPANSION_QUESTIONS);
const cmrDist = countIndices(CMR_EXPANSION_QUESTIONS);
const ctDist = countIndices(CT_EXPANSION_QUESTIONS);
const haemoDist = countIndices(HAEMO_EXPANSION_QUESTIONS);
check(
  '3. Exact A–E answer key balance across all 4 expansion banks',
  angioDist.every((c) => c === 14) &&
    cmrDist.every((c) => c === 9) &&
    ctDist.every((c) => c === 9) &&
    haemoDist.every((c) => c === 4),
  `angio=[${angioDist.join(',')}], cmr=[${cmrDist.join(',')}], ct=[${ctDist.join(',')}], haemo=[${haemoDist.join(',')}]`
);

// 4. Structural completeness of all 180 expansion questions
const structuralIssues: string[] = [];
const allExpansion = [
  ...ANGIO_EXPANSION_QUESTIONS,
  ...CMR_EXPANSION_QUESTIONS,
  ...CT_EXPANSION_QUESTIONS,
  ...HAEMO_EXPANSION_QUESTIONS,
];
for (const q of allExpansion) {
  if (q.options.length !== 5 || q.options.some((o) => !o || o.trim().length < 5)) {
    structuralIssues.push(`${q.id}: invalid options`);
  }
  if (q.correctIndex < 0 || q.correctIndex > 4) {
    structuralIssues.push(`${q.id}: invalid correctIndex`);
  }
  if (!q.clinicalVignette || q.clinicalVignette.trim().length < 60) {
    structuralIssues.push(`${q.id}: short vignette`);
  }
  if (!q.correctAnswerExplanation || q.correctAnswerExplanation.trim().length < 50) {
    structuralIssues.push(`${q.id}: short explanation`);
  }
  for (const k of ['0', '1', '2', '3', '4'] as const) {
    if (!q.incorrectOptionExplanations?.[k] || q.incorrectOptionExplanations[k].trim().length < 15) {
      structuralIssues.push(`${q.id}: missing opt explanation ${k}`);
    }
  }
  if (q.draftCompletenessStatus !== 'complete_draft') {
    structuralIssues.push(`${q.id}: not complete_draft`);
  }
  if (!q.scenarioDisclosure || q.scenarioDisclosure.trim().length < 20) {
    structuralIssues.push(`${q.id}: missing scenarioDisclosure`);
  }
}
check(
  '4. All 180 Phase 7D expansion items are structurally complete drafts',
  structuralIssues.length === 0,
  `complete=180, issues=${structuralIssues.length}${structuralIssues.length ? ' (' + structuralIssues.slice(0, 5).join('; ') + ')' : ''}`
);

// 5. Verified non-superseded guideline references & verified trials across all 180 expansion items
const refIssues: string[] = [];
for (const q of ANGIO_EXPANSION_QUESTIONS) {
  if (!q.guidelineReferences.length) refIssues.push(`${q.id}: no guidelines`);
  for (const r of q.guidelineReferences) {
    const rec = CARDIOLOGY_GUIDELINE_BY_ID[r.guidelineId];
    if (!rec) refIssues.push(`${q.id}: unknown guideline ${r.guidelineId}`);
    else if (rec.superseded) refIssues.push(`${q.id}: SUPERSEDED guideline ${r.guidelineId}`);
  }
  for (const tid of q.trialReferenceIds || []) {
    if (!CARDIOLOGY_TRIAL_BY_ID[tid]) refIssues.push(`${q.id}: unknown trial ${tid}`);
  }
}
for (const q of [...CMR_EXPANSION_QUESTIONS, ...CT_EXPANSION_QUESTIONS, ...HAEMO_EXPANSION_QUESTIONS]) {
  if (!q.guidelineReferenceIds.length) refIssues.push(`${q.id}: no guidelines`);
  for (const gid of q.guidelineReferenceIds) {
    const rec = CARDIOLOGY_GUIDELINE_BY_ID[gid];
    if (!rec) refIssues.push(`${q.id}: unknown guideline ${gid}`);
    else if (rec.superseded) refIssues.push(`${q.id}: SUPERSEDED guideline ${gid}`);
  }
}
check(
  '5. Active verified guideline & trial references (0 superseded, 0 missing)',
  refIssues.length === 0,
  `issues=${refIssues.length}${refIssues.length ? ' (' + refIssues.slice(0, 6).join('; ') + ')' : ''}`
);

// 6. Zero duplicate IDs, learnerSafeCodes, or normalized stems across all 300 items
const all300 = [...ANGIO_FULL_BANK, ...CMR_FULL_BANK, ...CT_FULL_BANK, ...HAEMO_FULL_BANK];
const idSet = new Set<string>();
const codeSet = new Set<string>();
const stemSet = new Set<string>();
let dupCount = 0;
for (const q of all300) {
  const normStem = q.clinicalVignette.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (idSet.has(q.id) || codeSet.has(q.learnerSafeCode) || stemSet.has(normStem)) {
    dupCount++;
  }
  idSet.add(q.id);
  codeSet.add(q.learnerSafeCode);
  stemSet.add(normStem);
}
check(
  '6. Zero duplicate IDs, codes, or stems across all 300 combined items',
  dupCount === 0 && idSet.size === 300,
  `uniqueIds=${idSet.size}/300, duplicates=${dupCount}`
);

// 7. Governance state: 0 published, 100% Draft
const publishedCount = all300.filter((q) => q.published === true).length;
const nonDraftExpansion = allExpansion.filter((q) => q.workflowStatus !== 'Draft').length;
check(
  '7. Governance enforcement (0 published, 180/180 expansion Draft)',
  publishedCount === 0 && nonDraftExpansion === 0,
  `published=${publishedCount}, nonDraftExpansion=${nonDraftExpansion}`
);

// 8. Fail-closed learner protection across all 4 services
const angioLearner = getLearnerAngioQuestionsPayload({ isAdmin: false, includeDrafts: true });
const cmrLearner = getLearnerCmrQuestionsPayload({ isAdmin: false, includeDrafts: true });
const ctLearner = getLearnerCtQuestionsPayload({ isAdmin: false, includeDrafts: true });
const haemoLearner = getLearnerHaemoQuestionsPayload({ isAdmin: false, includeDrafts: true });

function captureGradeStatus(fn: () => unknown): number {
  try {
    const res = fn() as { status?: number };
    return typeof res?.status === 'number' ? res.status : 200;
  } catch (err: unknown) {
    const e = err as { statusCode?: number; status?: number };
    return e?.statusCode ?? e?.status ?? 500;
  }
}

const angioGradeStatus = captureGradeStatus(() =>
  gradeAngioQuestionSubmission({ questionId: 'cardio_angio_exp_001', selectedIndex: 0, isAdmin: false })
);
const cmrGradeStatus = captureGradeStatus(() =>
  gradeCmrQuestionSubmission({ questionId: 'cardio_cmr_exp_001', selectedIndex: 0, isAdmin: false })
);
const ctGradeStatus = captureGradeStatus(() =>
  gradeCtQuestionSubmission({ questionId: 'ct_exp_001', selectedIndex: 0, isAdmin: false })
);
const haemoGradeStatus = captureGradeStatus(() =>
  gradeHaemoQuestionSubmission({ questionId: 'haemo_exp_001', selectedIndex: 0, isAdmin: false })
);

check(
  '8. Fail-closed learner protection across all 4 services (0 visible, non-admin grading 403)',
  angioLearner.questions.length === 0 &&
    cmrLearner.questions.length === 0 &&
    ctLearner.questions.length === 0 &&
    haemoLearner.questions.length === 0 &&
    angioGradeStatus === 403 &&
    cmrGradeStatus === 403 &&
    ctGradeStatus === 403 &&
    haemoGradeStatus === 403,
  `learnerVisible=[${angioLearner.questions.length},${cmrLearner.questions.length},${ctLearner.questions.length},${haemoLearner.questions.length}], gradeStatuses=[${angioGradeStatus},${cmrGradeStatus},${ctGradeStatus},${haemoGradeStatus}]`
);

// 9. Sanitized Admin previews across all 4 services with 0 leaked keys
const angioAdmin = getLearnerAngioQuestionsPayload({ isAdmin: true, includeDrafts: true });
const cmrAdmin = getLearnerCmrQuestionsPayload({ isAdmin: true, includeDrafts: true });
const ctAdmin = getLearnerCtQuestionsPayload({ isAdmin: true, includeDrafts: true });
const haemoAdmin = getLearnerHaemoQuestionsPayload({ isAdmin: true, includeDrafts: true });
const forbiddenKeys = ['correctIndex', 'correctAnswerExplanation', 'incorrectOptionExplanations', 'diagnosticTitle'];
const adminPreviewItems = [
  ...angioAdmin.questions,
  ...cmrAdmin.questions,
  ...ctAdmin.questions,
  ...haemoAdmin.questions,
];
let leakedKeys = 0;
for (const item of adminPreviewItems) {
  for (const fk of forbiddenKeys) {
    if (fk in item) leakedKeys++;
  }
}
check(
  '9. Sanitized Admin previews return all 300 questions with ZERO leaked protected keys',
  angioAdmin.questions.length === 100 &&
    cmrAdmin.questions.length === 75 &&
    ctAdmin.questions.length === 75 &&
    haemoAdmin.questions.length === 50 &&
    leakedKeys === 0,
  `adminPreviews=[${angioAdmin.questions.length},${cmrAdmin.questions.length},${ctAdmin.questions.length},${haemoAdmin.questions.length}], leakedKeys=${leakedKeys}`
);

// 10. Zero client bundle leakage into src/
const srcFiles = walkFiles(path.resolve(process.cwd(), 'src'));
const leakageHits: string[] = [];
for (const file of srcFiles) {
  const txt = fs.readFileSync(file, 'utf8');
  if (
    txt.includes('imagingHaemodynamicsExpansion') ||
    txt.includes('cardio_angio_exp_') ||
    txt.includes('cardio_cmr_exp_') ||
    txt.includes('ct_exp_001') ||
    txt.includes('haemo_exp_001')
  ) {
    leakageHits.push(path.relative(process.cwd(), file));
  }
}
check(
  '10. Zero leakage of Phase 7D server banks into src/',
  leakageHits.length === 0,
  `leakageHits=${leakageHits.length}`
);

let failed = 0;
for (const r of results) {
  const badge = r.passed ? 'PASS' : 'FAIL';
  if (!r.passed) failed++;
  console.log(`[${badge}] ${r.name} :: ${r.detail}`);
}
console.log(`\nPhase 7D Verification Summary: ${results.length - failed}/${results.length} PASS`);
process.exit(failed === 0 ? 0 : 1);
