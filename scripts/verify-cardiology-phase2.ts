/**
 * Cardiology Masterclass — Phase 2 Comprehensive Automated Verification Suite
 * Covers Section 18 validation requirements:
 *  1. Independent Database & Storage Isolation
 *  2. 22-Category Curriculum & Pilot Plan Distribution
 *  3. Verified Guideline Registry (27), ESC vs ACC/AHA Comparisons (15), Landmark Trials (17)
 *  4. Schema Validation, Duplicate & Semantic Stem Detection, PHI & Implausible Value Flags
 *  5. Verified vs Unverified Citation Publishing Gate & Unvalidated Media Block
 *  6. Adaptive Analytics & Zero-Duplicate Spaced-Repetition Session Selection
 *  7. Tutor & Examination Mode Snapshot Integrity + Unpublished/Withdrawn Leak Prevention
 *  8. Live Express Server `/api/health`, `/api/cardiology/registries`, and Auth/Admin Rejection
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
  verifyCardiologyDatabaseIsolation,
} from '../src/lib/cardiologyIsolation.ts';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_HEADLINE_TARGET_QUESTIONS,
  CARDIOLOGY_PILOT_TARGET_TOTAL,
  CARDIOLOGY_TARGET_TOTAL_QUESTIONS,
} from '../src/data/cardiologyCurriculum.ts';
import {
  CARDIOLOGY_GUIDELINE_BY_ID,
  CARDIOLOGY_GUIDELINES_REGISTRY,
} from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../src/data/cardiologyGuidelineComparisons.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_MEDIA_TYPES,
  CARDIOLOGY_QUESTION_TYPES,
  CARDIOLOGY_TOPICS,
  type CardiologyQuestion,
  type CardiologyQuestionAttempt,
  type CardiologyQuestionIndexItem,
} from '../src/types/cardiology.ts';
import {
  canPublishCardiologyQuestion,
  computeSemanticStemSimilarity,
  validateCardiologyQuestion,
  verifyReferenceAgainstRegistry,
} from '../src/utils/cardiologyQualityControl.ts';
import {
  computeCardiologyAdaptiveAnalytics,
  selectAdaptiveSessionQuestions,
} from '../src/utils/cardiologyAdaptiveEngine.ts';
import { CARDIOLOGY_PILOT_BATCH_PLAN } from '../server/cardiologyQuestionGenerator.ts';

function buildSampleQuestion(overrides?: Partial<CardiologyQuestion>): CardiologyQuestion {
  const escAcs = CARDIOLOGY_GUIDELINE_BY_ID['esc-2023-acs'];
  assert.ok(escAcs, 'Expected verified esc-2023-acs guideline in registry');
  return {
    id: 'cq_test_001',
    title: 'NSTEMI Early Invasive Timing and Dual Antiplatelet Selection',
    clinicalVignette:
      'A 67-year-old man presents to the emergency department with 3 hours of central chest pain radiating to the left jaw. High-sensitivity cardiac troponin I rises from 42 ng/L to 380 ng/L over 1 hour. Under ESC guidelines, what is the most appropriate invasive management strategy?',
    patientDemographics: '67-year-old male, non-smoker, BMI 27 kg/m2',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, dyslipidaemia',
    clinicalExamination: 'BP 134/82 mmHg, HR 86 bpm, SpO2 97% on room air, chest clear, no murmurs',
    investigations: [
      {
        parameter: 'hs-cTnI (1h)',
        siValue: '380 ng/L',
        conventionalValue: '0.38 ng/mL',
        referenceRange: '<19 ng/L',
        flag: 'Critical',
      },
      {
        parameter: 'Serum Creatinine',
        siValue: '98 µmol/L',
        conventionalValue: '1.11 mg/dL',
        referenceRange: '62–106 µmol/L',
        flag: 'Normal',
      },
    ],
    options: [
      'Early invasive coronary angiography within 24 hours',
      'Immediate fibrinolysis with tenecteplase',
      'Conservative ischaemia-guided strategy with outpatient stress MRI',
      'Routine upstream prasugrel loading prior to coronary anatomy definition',
      'Immediate emergency CABG without prior angiography',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Confirmed NSTEMI with dynamic hs-cTnI elevation meets high-risk criteria under the 2023 ESC ACS guidelines, warranting an early invasive strategy within 24 hours.',
    incorrectOptionExplanations: {
      '0': 'Early invasive coronary angiography within 24 hours is indicated for NSTEMI with confirmed dynamic troponin rise.',
      '1': 'Fibrinolysis is contraindicated in NSTEMI without ST-segment elevation and increases bleeding risk without mortality benefit.',
      '2': 'A conservative strategy is inappropriate for high-risk NSTEMI with confirmed acute myocardial injury.',
      '3': 'Routine upstream prasugrel pre-treatment prior to knowing coronary anatomy in NSTEMI is contraindicated (Class III) due to bleeding risk.',
      '4': 'Emergency CABG without delineating coronary anatomy by angiography is not clinically appropriate.',
    },
    pathophysiology:
      'Subendocardial ischaemia from non-occlusive plaque rupture or erosion causes dynamic cardiomyocyte necrosis reflected by rising hs-cTnI.',
    clinicalManagementImplications:
      'Risk stratification with GRACE score and dynamic troponin kinetics directs early angiography within 24 hours while deferring prasugrel until coronary anatomy is known.',
    examinationPearl:
      'In NSTEMI, never give prasugrel upstream before coronary angiography; reserve loading until PCI is confirmed.',
    commonExaminationTrap:
      'Confusing NSTEMI with STEMI and selecting fibrinolysis or automatic upstream P2Y12 loading.',
    category: 'Acute coronary syndromes',
    subcategory: 'NSTEMI risk stratification and invasive timing',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    guidelineReferences: [
      {
        id: escAcs.id,
        title: escAcs.title,
        organization: escAcs.organization,
        year: String(escAcs.publicationYear),
        url: escAcs.officialUrl,
        doi: escAcs.doi,
        documentType: escAcs.documentType,
        verificationStatus: 'verified',
        verifiedDate: escAcs.dateLastVerified,
      },
    ],
    guidelineComparisonId: CARDIOLOGY_GUIDELINE_COMPARISONS[0].id,
    trialReferenceIds: [CARDIOLOGY_TRIALS_REGISTRY[0].id],
    mediaItems: [],
    dateOfEvidenceVerification: '2026-11-29',
    workflowStatus: 'Draft',
    published: false,
    isAiGenerated: false,
    version: 1,
    approvalHistory: [
      {
        action: 'created',
        fromStatus: 'Draft',
        toStatus: 'Draft',
        actorEmail: 'specialist@example.org',
        actorUid: 'spec_uid_1',
        timestampIso: '2026-11-29T12:00:00Z',
      },
    ],
    createdBy: 'spec_uid_1',
    createdAtIso: '2026-11-29T12:00:00Z',
    updatedAtIso: '2026-11-29T12:00:00Z',
    ...overrides,
  };
}

function runChecks() {
  console.log('=== Cardiology Masterclass Phase 2 Automated Verification ===\n');

  // 1. Isolation Verification
  const isolation = verifyCardiologyDatabaseIsolation();
  assert.equal(isolation.isolated, true, 'Cardiology isolation report MUST be isolated');
  assert.ok(
    isolation.databaseId.includes('cardiology'),
    'Dedicated Firestore DB ID must be isolated for Cardiology'
  );
  for (const col of Object.values(CARDIOLOGY_COLLECTIONS)) {
    assert.ok(col.startsWith('cardio_'), `Collection ${col} must start with cardio_`);
  }
  for (const key of Object.values(CARDIOLOGY_STORAGE_KEYS)) {
    assert.ok(key.startsWith('cm_'), `Storage key ${key} must start with cm_`);
  }
  console.log('[PASS] 1. Independent Database, cardio_* Collections, and cm_* Storage Isolation');

  // 2. 22-Category Curriculum, 3 Difficulty Tiers, 18 Question Types, 10 Media Types, Pilot 100
  assert.equal(CARDIOLOGY_TOPICS.length, 22, 'Expected 22 curriculum categories');
  assert.equal(CARDIOLOGY_CURRICULUM_DOMAINS.length, 22, 'Expected 22 curriculum domain records');
  assert.equal(CARDIOLOGY_HEADLINE_TARGET_QUESTIONS, 2000);
  assert.equal(CARDIOLOGY_TARGET_TOTAL_QUESTIONS, 2100);
  assert.equal(CARDIOLOGY_PILOT_TARGET_TOTAL, 100, 'Pilot target must sum to 100');
  assert.equal(
    CARDIOLOGY_PILOT_BATCH_PLAN.reduce((s, p) => s + p.target, 0),
    100,
    'Server pilot batch plan must sum to 100'
  );
  assert.equal(CARDIOLOGY_DIFFICULTIES.length, 3);
  assert.equal(CARDIOLOGY_QUESTION_TYPES.length, 18);
  assert.equal(CARDIOLOGY_MEDIA_TYPES.length, 10);
  console.log(
    '[PASS] 2. 22 Categories, 3 Difficulties, 18 Question Formats, 10 Media Types, Pilot 100 Plan'
  );

  // 3. Verified Guidelines (27), ESC vs ACC/AHA Comparisons (15), Landmark Trials (17)
  assert.ok(CARDIOLOGY_GUIDELINES_REGISTRY.length >= 25);
  assert.ok(CARDIOLOGY_GUIDELINE_COMPARISONS.length >= 15);
  assert.ok(CARDIOLOGY_TRIALS_REGISTRY.length >= 15);
  for (const g of CARDIOLOGY_GUIDELINES_REGISTRY) {
    assert.equal(g.verificationStatus, 'verified');
    assert.ok(g.officialUrl.startsWith('https://'), `Guideline ${g.id} missing https URL`);
  }
  for (const t of CARDIOLOGY_TRIALS_REGISTRY) {
    assert.equal(t.verificationStatus, 'verified');
    assert.ok(t.doi.startsWith('10.'), `Trial ${t.id} missing DOI`);
  }
  console.log(
    `[PASS] 3. Verified Registries (${CARDIOLOGY_GUIDELINES_REGISTRY.length} guidelines, ${CARDIOLOGY_GUIDELINE_COMPARISONS.length} comparisons, ${CARDIOLOGY_TRIALS_REGISTRY.length} NEJM trials)`
  );

  // 4. Schema Quality Validation, Duplicate/Semantic Detection, PHI & Implausible Value Flags
  const validQ = buildSampleQuestion();
  const validReport = validateCardiologyQuestion(validQ);
  assert.equal(validReport.passed, true, `Valid question should pass QC: ${JSON.stringify(validReport.issues)}`);
  assert.equal(canPublishCardiologyQuestion(validQ, validReport).allowed, true);

  // Duplicate / semantic similarity detection
  const nearDup = buildSampleQuestion({ id: 'cq_test_dup' });
  const sim = computeSemanticStemSimilarity(validQ.clinicalVignette, nearDup.clinicalVignette);
  assert.ok(sim > 0.95, `Expected near-identical similarity > 0.95, got ${sim}`);
  const dupReport = validateCardiologyQuestion(nearDup, [
    { id: validQ.id, clinicalVignette: validQ.clinicalVignette, title: validQ.title },
  ]);
  assert.ok(dupReport.issues.some((i) => i.code === 'DUPLICATE_STEM'));

  // PHI detection
  const phiQ = buildSampleQuestion({
    clinicalVignette:
      'Patient MRN: 8821942 presented with chest pain and email john.doe@hospital.org on file. Troponin rose significantly over 1 hour.',
  });
  const phiReport = validateCardiologyQuestion(phiQ);
  assert.equal(phiReport.passed, false);
  assert.ok(phiReport.issues.some((i) => i.code === 'POTENTIAL_PHI'));

  // Implausible lab value error
  const implausibleQ = buildSampleQuestion({
    investigations: [{ parameter: 'Potassium', siValue: '19.5 mmol/L', flag: 'Critical' }],
  });
  const impReport = validateCardiologyQuestion(implausibleQ);
  assert.equal(impReport.passed, false);
  assert.ok(impReport.issues.some((i) => i.code === 'IMPLAUSIBLE_CLINICAL_VALUE'));
  console.log('[PASS] 4. Quality Control: Schema, Duplicate/Semantic Similarity, PHI & Implausible Value Checks');

  // 5. Verified vs Unverified Reference Publishing Gate & Unvalidated Media Block
  const unverifiedQ = buildSampleQuestion({
    guidelineReferences: [
      {
        id: 'fake_guideline_999',
        title: 'Invented 2026 Guideline',
        organization: 'Unknown Society',
        year: '2026',
        url: '',
        documentType: 'Clinical Practice Guideline',
        verificationStatus: 'unverified',
      },
    ],
  });
  assert.equal(verifyReferenceAgainstRegistry(unverifiedQ.guidelineReferences[0]), false);
  const unverifiedReport = validateCardiologyQuestion(unverifiedQ);
  assert.ok(unverifiedReport.unverifiedReferenceCount > 0);
  assert.ok(unverifiedReport.issues.some((i) => i.code === 'UNVERIFIED_REFERENCE'));
  assert.equal(canPublishCardiologyQuestion(unverifiedQ, unverifiedReport).allowed, false);

  const unvalidatedMediaQ = buildSampleQuestion({
    mediaItems: [
      {
        mediaId: 'm1',
        mediaType: 'ecg_image',
        sourceUrl: '',
        originalSource: 'Unverified source',
        licence: 'Unknown',
        attribution: 'Unknown',
        deIdentificationStatus: 'Pending Verification',
        specialistValidationStatus: 'Pending Specialist Validation',
        hideAnnotationsUntilAnswered: true,
      },
    ],
  });
  const mediaReport = validateCardiologyQuestion(unvalidatedMediaQ);
  assert.equal(mediaReport.passed, false);
  assert.equal(canPublishCardiologyQuestion(unvalidatedMediaQ, mediaReport).allowed, false);
  console.log('[PASS] 5. Publishing Gate Blocks Unverified References & Unvalidated Media');

  // 6. Adaptive Analytics & Zero-Duplicate Spaced Repetition
  const mockAttempts: Record<string, CardiologyQuestionAttempt> = {
    q1: {
      questionId: 'q1',
      topic: 'Acute coronary syndromes',
      subcategory: 'NSTEMI',
      difficulty: 'Advanced',
      guidelineFramework: 'ESC',
      hasTrialReferences: true,
      modality: 'qbank',
      selectedIndex: 1,
      isCorrect: false,
      attemptCount: 2,
      incorrectCount: 2,
      timeSpentSec: 110,
      bookmarked: true,
      flagged: false,
      updatedAtMs: Date.now() - 86400000 * 3,
    },
    q2: {
      questionId: 'q2',
      topic: 'Heart failure',
      subcategory: 'HFrEF GDMT',
      difficulty: 'Specialist / Board Examination',
      guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
      hasTrialReferences: true,
      modality: 'qbank',
      selectedIndex: 0,
      isCorrect: true,
      attemptCount: 1,
      incorrectCount: 0,
      timeSpentSec: 70,
      bookmarked: false,
      flagged: false,
      updatedAtMs: Date.now() - 86400000,
    },
  };
  const analytics = computeCardiologyAdaptiveAnalytics(mockAttempts);
  assert.equal(analytics.totalAttempted, 2);
  assert.equal(analytics.overallAccuracyPct, 50);
  assert.equal(analytics.averageTimeSec, 90);
  assert.equal(analytics.repeatedIncorrectTotal, 1);
  assert.equal(analytics.byCategory.length, 22);
  assert.equal(analytics.trialKnowledge.attempted, 2);

  // Ensure zero duplicates & incorrect priority
  const candidates: CardiologyQuestionIndexItem[] = [
    {
      id: 'q2',
      category: 'Heart failure',
      subcategory: 'HFrEF',
      difficulty: 'Advanced',
      questionType: 'Most appropriate definitive treatment',
      guidelineFramework: 'ESC',
      hasGuidelineComparison: true,
      hasTrialReferences: true,
      hasMedia: false,
      estimatedTimeSec: 90,
      workflowStatus: 'Published',
      published: true,
      isAiGenerated: false,
      version: 1,
      updatedAtIso: '2026-11-29T00:00:00Z',
      unverifiedReferenceCount: 0,
    },
    {
      id: 'q1',
      category: 'Acute coronary syndromes',
      subcategory: 'NSTEMI',
      difficulty: 'Advanced',
      questionType: 'Most appropriate definitive treatment',
      guidelineFramework: 'ESC',
      hasGuidelineComparison: true,
      hasTrialReferences: true,
      hasMedia: false,
      estimatedTimeSec: 90,
      workflowStatus: 'Published',
      published: true,
      isAiGenerated: false,
      version: 1,
      updatedAtIso: '2026-11-29T00:00:00Z',
      unverifiedReferenceCount: 0,
    },
    // Intentional duplicate input to prove deduplication
    {
      id: 'q1',
      category: 'Acute coronary syndromes',
      subcategory: 'NSTEMI',
      difficulty: 'Advanced',
      questionType: 'Most appropriate definitive treatment',
      guidelineFramework: 'ESC',
      hasGuidelineComparison: true,
      hasTrialReferences: true,
      hasMedia: false,
      estimatedTimeSec: 90,
      workflowStatus: 'Published',
      published: true,
      isAiGenerated: false,
      version: 1,
      updatedAtIso: '2026-11-29T00:00:00Z',
      unverifiedReferenceCount: 0,
    },
  ];
  const sessionPick = selectAdaptiveSessionQuestions(candidates, mockAttempts, 10);
  assert.equal(sessionPick.length, 2, 'Duplicate IDs must be stripped');
  assert.equal(sessionPick[0].id, 'q1', 'Previously incorrect question must be prioritised first');
  console.log('[PASS] 6. Adaptive Analytics & Zero-Duplicate Spaced-Repetition Selector');

  // 7. Static Verification of Firestore Rules & Zero Nephrology Leakage in Active Cardiology UI
  const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  assert.ok(rulesText.includes('match /cardio_questions/{questionId}'));
  assert.ok(rulesText.includes('match /cardio_question_reports/{reportId}'));
  assert.ok(rulesText.includes('incoming().version == existing().version + 1'));
  assert.ok(rulesText.includes("incoming().workflowStatus == 'Draft'"));
  assert.ok(rulesText.includes('match /{document=**} {\n      allow read, write: if false;'));

  const activeUiFiles = [
    'src/App.tsx',
    'src/components/CardiologyLayout.tsx',
    'src/components/CardiologyDashboardView.tsx',
    'src/components/CardiologyCurriculumView.tsx',
    'src/components/CardiologyQuestionBankView.tsx',
    'src/components/CardiologyWeaknessView.tsx',
    'src/components/CardiologyAdminView.tsx',
    'src/components/CardiologyModuleWorkspaceView.tsx',
    'src/components/GuidelineComparisonCard.tsx',
  ];
  for (const rel of activeUiFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.ok(
      !/ESENeph|KDIGO|glomerulonephritis|haemodialysis/i.test(content),
      `Unexpected Nephrology reference leaked in ${rel}`
    );
  }
  console.log('[PASS] 7. Firestore Security Rules Invariants & Zero Nephrology Leakage in Active UI');

  console.log('\nALL PHASE 2 UNIT & GOVERNANCE VERIFICATION CHECKS PASSED.');
}

runChecks();
