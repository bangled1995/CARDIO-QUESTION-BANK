import fs from 'fs';
import path from 'path';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../src/data/cardiologyGuidelineComparisons.ts';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import {
  ECG_PILOT_QUESTION_DRAFTS,
  getEcgPilotCatalogSummary,
} from '../src/data/ecgPilotQuestionDrafts.ts';
import {
  ECG_ANNOTATION_CATEGORY_LABELS,
  ECG_SIMULATED_SCENARIO_DISCLOSURE,
  type EcgAdminCatalogRecord,
  type EcgAnnotation,
  type EcgMeasurementParameterType,
} from '../src/types/ecg.ts';
import { computeEcgAnalyticsSummary } from '../src/utils/ecgAnalytics.ts';
import {
  ECG_MEASUREMENT_PARAMETER_POLICIES,
  evaluateEcgMeasurementSubmission,
} from '../src/utils/ecgMeasurementChallenge.ts';
import {
  detectDuplicateEcgQuestions,
  mergeAuthoritativeFirestoreEcgState,
  sanitizeEcgQuestionForPreSubmission,
  selectNonRepeatingEcgExamQuestions,
  validateEcgQuestionForPublication,
  type LinkedEcgCasePublishContext,
} from '../src/utils/ecgQuestionGovernance.ts';
import type { CardiologyQuestionAttempt } from '../src/types/cardiology.ts';

let passed = 0;
let failed = 0;

function assertCheck(name: string, condition: boolean, detail?: string): void {
  if (condition) {
    passed += 1;
    console.log(`  [PASS] ${name}`);
  } else {
    failed += 1;
    console.error(`  [FAIL] ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

console.log('=== CARDIOLOGY MASTERCLASS — PHASE 3C VERIFICATION SUITE ===\n');

// 1. Catalog counts, 20-recording linkage, 3-per-recording, zero waveform duplication
const catalogRaw = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'server/data/ecg-pilot-catalog.json'), 'utf8')
) as { cases: EcgAdminCatalogRecord[] };
const pilotCasesById = new Map(catalogRaw.cases.map((c) => [c.caseId, c]));
const summary = getEcgPilotCatalogSummary();

assertCheck('Total Phase 3C pilot ECG questions === 60', summary.totalQuestions === 60, `got ${summary.totalQuestions}`);
assertCheck('Unique authentic PTB-XL recordings linked === 20', summary.uniqueRecordingsLinked === 20, `got ${summary.uniqueRecordingsLinked}`);
assertCheck('Published count === 0 (zero auto-publishing)', summary.publishedCount === 0, `got ${summary.publishedCount}`);
assertCheck('Complete specialist drafts === 40 (Domains A & C)', summary.completeDraftCount === 40, `got ${summary.completeDraftCount}`);
assertCheck('Incomplete measurement templates === 20 (Domain B)', summary.incompleteTemplateCount === 20, `got ${summary.incompleteTemplateCount}`);
assertCheck(
  'Domain distribution: 20 diagnosis / 20 measurement / 20 management',
  summary.byDomain.diagnosis === 20 &&
    summary.byDomain.measurement === 20 &&
    summary.byDomain.management === 20,
  JSON.stringify(summary.byDomain)
);
assertCheck(
  'Difficulty distribution: 9 Foundation (15%) / 30 Advanced (50%) / 21 Specialist (35%)',
  summary.byDifficulty.Foundation === 9 &&
    summary.byDifficulty.Advanced === 30 &&
    summary.byDifficulty['Specialist / Board Examination'] === 21,
  JSON.stringify(summary.byDifficulty)
);
assertCheck(
  'Category distribution: 6/9/6/6/6/9/12/6',
  summary.byCategory['Normal ECG'] === 6 &&
    summary.byCategory['Atrial fibrillation / atrial flutter'] === 9 &&
    summary.byCategory['Other supraventricular tachycardia'] === 6 &&
    summary.byCategory['Ventricular ectopy or ventricular rhythm abnormality'] === 6 &&
    summary.byCategory['AV conduction abnormality'] === 6 &&
    summary.byCategory['Bundle branch block or intraventricular conduction delay'] === 9 &&
    summary.byCategory['Myocardial infarction / ischaemic abnormality'] === 12 &&
    summary.byCategory['Ventricular hypertrophy or structural abnormality'] === 6,
  JSON.stringify(summary.byCategory)
);

// Verify every single one of the 20 pilot recordings has exactly 3 questions and exact opaqueAssetId match
let linkageOk = true;
const countByCase = new Map<string, number>();
for (const q of ECG_PILOT_QUESTION_DRAFTS) {
  const c = pilotCasesById.get(q.linkedEcgCaseId);
  if (!c || c.opaqueAssetId !== q.opaqueWaveformAssetId || c.caseCode !== q.ecgCaseCode) {
    linkageOk = false;
  }
  countByCase.set(q.linkedEcgCaseId, (countByCase.get(q.linkedEcgCaseId) || 0) + 1);
}
assertCheck(
  'All 60 questions link validly to exact Phase 3B caseId, caseCode, and opaqueAssetId (3 per recording, 0 waveform duplication)',
  linkageOk && countByCase.size === 20 && Array.from(countByCase.values()).every((n) => n === 3)
);

// 2. Zero auto-publishing, mandatory verbatim disclosure, zero fabricated measurement references, verified citations, zero duplicates
const guidelineIdSet = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
const trialIdSet = new Set(CARDIOLOGY_TRIALS_REGISTRY.map((t) => t.id));
const comparisonIdSet = new Set(CARDIOLOGY_GUIDELINE_COMPARISONS.map((c) => c.id));

let allDraftUnpublished = true;
let allVerbatimDisclosure = true;
let allCitationsVerified = true;
let allMeasurementTemplatesUnfabricated = true;
let zeroDuplicates = true;
let allFiveDistinctOptionsAndExplanations = true;

for (const q of ECG_PILOT_QUESTION_DRAFTS) {
  if (q.published !== false || q.workflowStatus !== 'Draft') allDraftUnpublished = false;
  if (!q.simulatedScenarioDisclosed || !q.clinicalVignette.includes(ECG_SIMULATED_SCENARIO_DISCLOSURE)) {
    allVerbatimDisclosure = false;
  }
  if (!q.guidelineReferences.length) allCitationsVerified = false;
  for (const r of q.guidelineReferences) {
    if (!r.id || !guidelineIdSet.has(r.id) || r.verificationStatus !== 'verified') {
      allCitationsVerified = false;
    }
  }
  for (const tid of q.trialReferenceIds) {
    if (!trialIdSet.has(tid)) allCitationsVerified = false;
  }
  if (q.guidelineComparisonId && !comparisonIdSet.has(q.guidelineComparisonId)) {
    allCitationsVerified = false;
  }
  if (q.measurementChallenge) {
    if (
      q.measurementChallenge.referenceValue !== null ||
      q.measurementChallenge.specialistReferenceValidated !== false ||
      q.specialistMeasurementValidated !== false ||
      q.draftCompletenessStatus !== 'incomplete_template'
    ) {
      allMeasurementTemplatesUnfabricated = false;
    }
  }
  if (
    q.options.length !== 5 ||
    new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 5 ||
    !['0', '1', '2', '3', '4'].every((k) => (q.incorrectOptionExplanations[k as '0'] || '').length >= 20)
  ) {
    allFiveDistinctOptionsAndExplanations = false;
  }
  const dup = detectDuplicateEcgQuestions(q, ECG_PILOT_QUESTION_DRAFTS);
  if (dup.duplicate) {
    zeroDuplicates = false;
    console.error(`    Duplicate detected: ${q.id} vs ${dup.matchedQuestionId} (${dup.reason})`);
  }
}

assertCheck('All 60 items strictly unpublished Draft', allDraftUnpublished);
assertCheck('All 60 items include verbatim simulated-scenario disclosure', allVerbatimDisclosure);
assertCheck('All guideline, comparison & trial IDs verified in official registries', allCitationsVerified);
assertCheck('All 20 measurement templates have referenceValue: null & specialistReferenceValidated: false (zero fabrication)', allMeasurementTemplatesUnfabricated);
assertCheck('All 60 items have 5 distinct options + 5 complete explanations', allFiveDistinctOptionsAndExplanations);
assertCheck('Zero duplicate ECG questions detected across all 60 items', zeroDuplicates);

// 3. Pre-submission sanitization & diagnosis-hiding security check
const sampleQ = ECG_PILOT_QUESTION_DRAFTS[0];
const mockAnnotations: EcgAnnotation[] = [
  {
    id: 'ann_safe',
    category: 'qrs',
    lead: 'II',
    startTimeSec: 1.0,
    label: 'Calibration marker',
    revealsAnswer: false,
  },
  {
    id: 'ann_spoiler',
    category: 'st_elevation',
    lead: 'V2',
    startTimeSec: 1.5,
    label: 'Diagnostic STEMI spoiler',
    revealsAnswer: true,
  },
];
const sanitized = sanitizeEcgQuestionForPreSubmission(sampleQ, mockAnnotations);
const sanitizedKeys = Object.keys(sanitized);
assertCheck(
  'Pre-submission sanitization strips correctIndex, explanations, title, category/subcategory, and revealsAnswer annotations',
  !sanitizedKeys.includes('correctIndex') &&
    !sanitizedKeys.includes('correctAnswerExplanation') &&
    !sanitizedKeys.includes('incorrectOptionExplanations') &&
    !sanitizedKeys.includes('title') &&
    !sanitizedKeys.includes('ecgCategory') &&
    !sanitizedKeys.includes('subcategory') &&
    !sanitizedKeys.includes('originalRecordId') &&
    sanitized.nonSpoilerAnnotations.length === 1 &&
    sanitized.nonSpoilerAnnotations[0].id === 'ann_safe'
);

// 4. Measurement challenge tolerances (all 9 parameters) & refusal to grade unvalidated authentic specs
const all9Params: EcgMeasurementParameterType[] = [
  'rr_interval',
  'heart_rate',
  'pr_interval',
  'qrs_duration',
  'qt_interval',
  'qtc_interval',
  'st_deviation',
  'wave_amplitude',
  'frontal_qrs_axis',
];
assertCheck(
  'All 9 measurement parameter policies defined with positive tolerances',
  all9Params.every((p) => ECG_MEASUREMENT_PARAMETER_POLICIES[p]?.defaultToleranceAbs > 0)
);

const unvalidatedTemplate = ECG_PILOT_QUESTION_DRAFTS.find((q) => q.measurementChallenge)!;
const unvalidatedEval = evaluateEcgMeasurementSubmission({
  spec: unvalidatedTemplate.measurementChallenge!,
  learnerValue: 160,
});
assertCheck(
  'Unvalidated authentic measurement spec refuses auto-grading (gradable: false, passed: null)',
  unvalidatedEval.gradable === false && unvalidatedEval.passed === null
);

const validatedSpec = {
  ...unvalidatedTemplate.measurementChallenge!,
  parameter: 'pr_interval' as const,
  unit: 'ms' as const,
  referenceValue: 220,
  toleranceAbs: 15,
  specialistReferenceValidated: true,
};
const passEval = evaluateEcgMeasurementSubmission({ spec: validatedSpec, learnerValue: 230 });
const failEval = evaluateEcgMeasurementSubmission({ spec: validatedSpec, learnerValue: 260 });
assertCheck(
  'Validated measurement spec passes within tolerance (230 vs 220 ± 15 ms) and fails outside (260 ms)',
  passEval.gradable === true &&
    passEval.passed === true &&
    failEval.gradable === true &&
    failEval.passed === false &&
    passEval.gridEquivalentNote.includes('small squares')
);

// 5. 8-Rule Publishing Gate enforcement (blocks unpublished linked case & incomplete templates)
const unpublishedLinkedCase: LinkedEcgCasePublishContext = {
  caseId: sampleQ.linkedEcgCaseId,
  opaqueAssetId: sampleQ.opaqueWaveformAssetId,
  workflowStatus: 'Technical Validation',
  published: false,
  qcPassed: true,
  licenceVerified: true,
  deIdentificationStatus: 'Verified De-Identified',
  specialistValidationStatus: 'Pending Specialist Validation',
};
const publishedLinkedCase: LinkedEcgCasePublishContext = {
  ...unpublishedLinkedCase,
  workflowStatus: 'Published',
  published: true,
  specialistValidationStatus: 'Validated',
};

const gateBlockedByCase = validateEcgQuestionForPublication({
  question: sampleQ,
  linkedCase: unpublishedLinkedCase,
});
const gatePassed = validateEcgQuestionForPublication({
  question: sampleQ,
  linkedCase: publishedLinkedCase,
});
const gateBlockedByTemplate = validateEcgQuestionForPublication({
  question: unvalidatedTemplate,
  linkedCase: {
    ...publishedLinkedCase,
    caseId: unvalidatedTemplate.linkedEcgCaseId,
    opaqueAssetId: unvalidatedTemplate.opaqueWaveformAssetId,
  },
});

assertCheck(
  'Publishing gate blocks publishing when linked ECG case is unpublished',
  !gateBlockedByCase.passed && gateBlockedByCase.blockingReasons.some((r) => r.includes('Published'))
);
assertCheck(
  'Publishing gate blocks incomplete measurement template even if linked ECG case is published',
  !gateBlockedByTemplate.passed &&
    gateBlockedByTemplate.blockingReasons.some((r) => r.includes('incomplete_template'))
);
assertCheck(
  'Publishing gate passes complete draft when linked ECG case is specialist-validated & published',
  gatePassed.passed && gatePassed.blockingReasons.length === 0
);

// 6. Anti-repeat Exam Selector
const examSel = selectNonRepeatingEcgExamQuestions(ECG_PILOT_QUESTION_DRAFTS, 25);
const teachingSel = selectNonRepeatingEcgExamQuestions(ECG_PILOT_QUESTION_DRAFTS, 25, {
  allowRepeatAssetInTeachingMode: true,
});
assertCheck(
  'Anti-repeat exam selector caps at 20 unique recordings with zero duplicate opaqueWaveformAssetId',
  examSel.selected.length === 20 &&
    examSel.uniqueAssetCount === 20 &&
    examSel.cappedByUniqueRecordings === true &&
    new Set(examSel.selected.map((q) => q.opaqueWaveformAssetId)).size === 20
);
assertCheck(
  'Structured teaching mode explicitly allows repeated assets (25 questions selected)',
  teachingSel.selected.length === 25 && teachingSel.uniqueAssetCount < 25
);

// 7. Authoritative Firestore merge overrides local seed catalog
const merged = mergeAuthoritativeFirestoreEcgState(catalogRaw.cases.slice(0, 2), [
  {
    id: catalogRaw.cases[0].caseId,
    workflowStatus: 'Withdrawn',
    published: false,
    version: 5,
  },
]);
assertCheck(
  'Firestore authoritative state (Withdrawn v5) overrides local seed JSON catalog',
  merged[0].workflowStatus === 'Withdrawn' && merged[0].published === false && merged[0].version === 5
);

// 8. All 15+ Section 10 Annotation Categories present
assertCheck(
  'Specialist annotation editor supports >= 15 clinical annotation categories',
  Object.keys(ECG_ANNOTATION_CATEGORY_LABELS).length >= 15
);

// 9. 10-Metric ECG Learning Analytics
const mockAttempts: Record<string, CardiologyQuestionAttempt> = {
  q1: {
    questionId: 'q1',
    topic: 'Arrhythmias',
    subcategory: 'AF',
    difficulty: 'Advanced',
    modality: 'ecg',
    ecgDomain: 'diagnosis',
    ecgCategory: 'Atrial fibrillation / atrial flutter',
    selectedIndex: 0,
    isCorrect: true,
    attemptCount: 1,
    incorrectCount: 0,
    timeSpentSec: 60,
    bookmarked: false,
    flagged: false,
    updatedAtMs: 1000,
  },
  q2: {
    questionId: 'q2',
    topic: 'Acute coronary syndromes',
    subcategory: 'STEMI',
    difficulty: 'Specialist / Board Examination',
    modality: 'ecg',
    ecgDomain: 'management',
    ecgCategory: 'Myocardial infarction / ischaemic abnormality',
    selectedIndex: 1,
    isCorrect: false,
    attemptCount: 1,
    incorrectCount: 1,
    timeSpentSec: 120,
    bookmarked: true,
    flagged: false,
    updatedAtMs: 2000,
  },
  q3: {
    questionId: 'q3',
    topic: 'Electrophysiology and cardiac devices',
    subcategory: 'AVB',
    difficulty: 'Advanced',
    modality: 'ecg',
    ecgDomain: 'measurement',
    ecgCategory: 'AV conduction abnormality',
    selectedIndex: 2,
    isCorrect: true,
    attemptCount: 1,
    incorrectCount: 0,
    timeSpentSec: 90,
    bookmarked: false,
    flagged: false,
    updatedAtMs: 3000,
  },
};
const analytics = computeEcgAnalyticsSummary(mockAttempts);
assertCheck(
  '10-metric ECG analytics computes overall, rhythm, ischaemia, conduction, measurement, management, avgTime, missed diagnoses, retry IDs & improvement blocks',
  analytics.overall.accuracyPct === 67 &&
    analytics.rhythm.accuracyPct === 100 &&
    analytics.ischaemia.accuracyPct === 0 &&
    analytics.conduction.accuracyPct === 100 &&
    analytics.measurement.accuracyPct === 100 &&
    analytics.management.accuracyPct === 0 &&
    analytics.averageTimeSec === 90 &&
    analytics.frequentlyMissedDiagnoses.length === 1 &&
    analytics.previouslyIncorrectQuestionIds.includes('q2') &&
    analytics.improvementOverTime.length === 3
);

// 10. Isolation & Firestore rules verification
const fbConfig = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'firebase-applet-config.json'), 'utf8')
) as { firestoreDatabaseId: string };
const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
assertCheck(
  'Dedicated Cardiology Firestore DB preserved (ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb)',
  fbConfig.firestoreDatabaseId === 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb'
);
assertCheck(
  'firestore.rules enforces dual-publication check (isLinkedEcgCasePublished) and simulatedScenarioDisclosed',
  rulesText.includes('function isLinkedEcgCasePublished') &&
    rulesText.includes('simulatedScenarioDisclosed') &&
    rulesText.includes('draftCompletenessStatus')
);

console.log(`\n=== SUMMARY: ${passed} passed, ${failed} failed ===`);
if (failed > 0) {
  process.exit(1);
}
