import { INITIAL_QUESTIONS } from '../src/data/questions';
import { INITIAL_GUIDELINES } from '../src/data/guidelines';
import { INITIAL_TRIALS } from '../src/data/trials';
import { CURRICULUM_DOMAINS } from '../src/data/curriculumBlueprint';
import {
  isQuestionExamEligible,
  type EvidenceSourceRecord,
  type Question,
} from '../src/types/nephrology';
import {
  analyzeCurriculumQuestionGaps,
  embedQuestionCurriculumTag,
  mapQuestionsToCurriculum,
} from '../src/utils/curriculumEngine';
import {
  detectQuestionDuplicates,
  enforceAiDraftGovernance,
  runClinicalQualityChecks,
} from '../src/utils/questionQualityControl';

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

function assertEqual<T>(actual: T, expected: T, message: string): void {
  if (actual !== expected) {
    throw new Error(
      `ASSERTION FAILED (${message}): expected "${String(expected)}", got "${String(actual)}"`
    );
  }
}

function buildValidGeneratedDraft(overrides?: Partial<Question>): Question {
  const kdigoCk: EvidenceSourceRecord = {
    id: 'kdigo_ckd_2024',
    title: INITIAL_GUIDELINES[0]?.title || 'KDIGO 2024 CKD Guideline',
    sourceType: 'KDIGO Guideline',
    publicationStatus: 'Final Published',
    year: '2024',
    publisher: 'KDIGO',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38490803/',
    doiOrPmid: 'PMID: 38490803',
    lastReviewedDate: '2025-03-01',
  };

  return {
    id: 'ai_q_test_dom01_01',
    topic: 'Tubular disorders',
    subtopic: 'Segmental Tubular Transport & Countercurrent Mechanism',
    difficulty: 'Advanced',
    stem: 'A 41-year-old woman with recurrent hypokalaemic metabolic alkalosis, hypomagnesaemia, and marked hypocalciuria undergoes fractional excretion studies before genetic testing for SLC12A3. In which nephron segment does the affected electroneutral cotransporter normally operate to reabsorb filtered sodium chloride?',
    labs: [
      {
        parameter: 'Serum Potassium',
        value: '2.7 mmol/L',
        referenceRange: '3.5–5.1 mmol/L',
        flag: 'Low',
      },
      {
        parameter: 'Serum Magnesium',
        value: '0.48 mmol/L',
        referenceRange: '0.70–1.05 mmol/L',
        flag: 'Low',
      },
      {
        parameter: 'Urine Calcium/Creatinine Ratio',
        value: '0.09 mmol/mmol',
        referenceRange: '0.10–0.70 mmol/mmol',
        flag: 'Low',
      },
    ],
    options: [
      'Early distal convoluted tubule via the thiazide-sensitive Na+-Cl- cotransporter (NCC)',
      'Thick ascending limb of the loop of Henle via the bumetanide-sensitive NKCC2',
      'Proximal convoluted tubule S1 segment via SGLT2-coupled glucose reabsorption',
      'Cortical collecting duct principal cells via the amiloride-sensitive ENaC channel',
      'Inner medullary collecting duct via vasopressin-regulated aquaporin-2 channels',
    ],
    correctIndex: 0,
    explanation: {
      correctRationale:
        'Gitelman syndrome results from biallelic loss-of-function variants in SLC12A3 encoding the apical thiazide-sensitive Na+-Cl- cotransporter (NCC) located in the distal convoluted tubule.',
      optionBreakdowns: [
        'Option A is the best choice: NCC mediates electroneutral NaCl entry in the early distal convoluted tubule and produces hypocalciuria and hypomagnesaemia when inactivated.',
        'Option B is incorrect: NKCC2 defects cause Bartter syndrome, typically associated with hypercalciuria rather than hypocalciuria.',
        'Option C is incorrect: SGLT2 defects cause familial renal glycosuria without hypokalaemic alkalosis.',
        'Option D is incorrect: Constitutive ENaC activation causes Liddle syndrome with hypertension rather than salt-wasting.',
        'Option E is incorrect: Aquaporin-2 variants cause nephrogenic diabetes insipidus with hypernatraemia and polyuria.',
      ],
      pathophysiology:
        'Reduced distal convoluted tubule NaCl reabsorption triggers secondary hyperaldosteronism and TRPM6 downregulation causing magnesium wasting.',
      clinicalReasoning:
        'Distinguish NCC (DCT) from NKCC2 (TAL) salt-wasting tubulopathies by urinary calcium excretion and hypomagnesaemia severity.',
      kdigoRecommendation:
        'KDIGO CKD 2024 emphasises confirmation of inherited tubular transport disorders alongside electrolyte replacement and avoidance of volume depletion.',
      europeanAndAmericanGuidelines:
        'ERA/ESPN consensus aligns on lifelong potassium and magnesium supplementation targets in Gitelman syndrome.',
      supportingTrials: `${INITIAL_TRIALS[0]?.name || 'EMPA-KIDNEY'} context is unrelated; tubular physiology rests on KDIGO CKD guidance.`,
      examPearls: [
        'Gitelman syndrome (SLC12A3, DCT) mimics chronic thiazide use with hypocalciuria.',
        'Bartter syndrome (TAL, NKCC2/ROMK/ClCKB) presents with normal or elevated urinary calcium.',
      ],
      takeHomeMessage:
        'SLC12A3 encodes the distal convoluted tubule Na+-Cl- cotransporter (NCC), explaining Gitelman syndrome hypokalaemia, hypomagnesaemia, and hypocalciuria.',
      references: [
        {
          citation: 'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease.',
          year: '2024',
          doiOrPmid: 'PMID: 38490803',
          url: 'https://pubmed.ncbi.nlm.nih.gov/38490803/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2024 CKD Guideline'],
    clinicalTrialReferences: [],
    evidenceVersion: '2026-11-17',
    evidenceProvenance: [kdigoCk],
    generationMetadata: {
      model: 'gemini-4-hydrogen',
      generatedAtIso: new Date().toISOString(),
      topic: 'Tubular disorders',
      subtopic: 'Segmental Tubular Transport & Countercurrent Mechanism',
      difficulty: 'Advanced',
      requestedCount: 5,
      evidenceFilter: 'All verified sources',
      clinicalFocus: 'Target Domain 1 Renal physiology gap',
      generatorRequestId: 'gen_verify_01',
      curriculumDomainId: 'dom_01_phys_anat',
      questionType: 'Clinical vignette',
      learningObjective:
        'Localise the SLC12A3 Na+-Cl- cotransporter to the early distal convoluted tubule and distinguish Gitelman from Bartter physiology.',
    },
    ...overrides,
  };
}

async function run(): Promise<void> {
  // 1. Curriculum Gap Analysis catches empty & low-coverage domains cleanly
  const gaps = analyzeCurriculumQuestionGaps(INITIAL_QUESTIONS);
  const dom1Gap = gaps.find((g) => g.domainId === 'dom_01_phys_anat');
  const dom15Gap = gaps.find((g) => g.domainId === 'dom_15_stones');
  assert(dom1Gap && dom1Gap.gapTypes.includes('no_questions'), 'Domain 1 identified with 0 questions gap');
  assert(dom15Gap && dom15Gap.gapTypes.includes('no_questions'), 'Domain 15 identified with 0 questions gap');
  assert(gaps.every((g) => g.totalQuestions < 3 || g.advancedExpertCount < 2 || g.maxIntraDomainSimilarity >= 0.45), 'All reported gaps match objective threshold criteria');

  // 2. Clean candidate QC & governance keeps generated draft unpublished & maps to targeted domain 1
  const draft = buildValidGeneratedDraft();
  const metadataKeyCount = Object.keys(draft.generationMetadata || {}).length;
  assert(metadataKeyCount <= 12, `generationMetadata keys (${metadataKeyCount}) must be <= 12 per firestore.rules`);

  const qc = runClinicalQualityChecks(draft, {
    existingQuestions: INITIAL_QUESTIONS,
    verifiedEvidencePool: draft.evidenceProvenance || [],
  });
  assertEqual(qc.passed, true, 'Clean Domain 1 generated draft passes automated QC');
  assert(qc.checks.length <= 12, `qualityReport.checks length (${qc.checks.length}) must be <= 12 per firestore.rules`);

  const governed = enforceAiDraftGovernance(draft, qc, {
    email: 'bangled1995@gmail.com',
    uid: 'admin_uid_01',
  });
  assertEqual(governed.published, false, 'AI draft must remain published=false');
  assertEqual(isQuestionExamEligible(governed), false, 'AI draft excluded from mock exams');

  // Learner bank filtering (mirrors StudyContext `questions = allQuestionsForAdmin.filter(q => q.published !== false)`)
  const learnerVisibleBeforeApproval = [...INITIAL_QUESTIONS, governed].filter(
    (q) => q.published !== false
  );
  assert(
    !learnerVisibleBeforeApproval.some((q) => q.id === governed.id),
    'Unapproved AI draft excluded from learner-facing Question Bank'
  );

  // Provisional domain targeting routes to Domain 1 instead of Domain 5
  const provMap = mapQuestionsToCurriculum([governed], CURRICULUM_DOMAINS);
  assertEqual(provMap[governed.id]?.domainId, 'dom_01_phys_anat', 'Draft targets Domain 1 via generationMetadata.curriculumDomainId');

  // 3. Multi-dimensional duplicate detection across stem, learning objective, scenario, and reordered options
  const dupOptionsCandidate = buildValidGeneratedDraft({
    id: 'ai_q_dup_opts',
    stem: 'A completely reworded clinical vignette testing potassium wasting in a middle-aged outpatient clinic attendee undergoing workup.',
    options: [...INITIAL_QUESTIONS[0].options].reverse() as [string, string, string, string, string],
    generationMetadata: {
      ...draft.generationMetadata!,
      learningObjective: `${INITIAL_QUESTIONS[0].subtopic || ''} ${INITIAL_QUESTIONS[0].explanation.takeHomeMessage}`,
    },
  });
  const dupRes = detectQuestionDuplicates(dupOptionsCandidate, INITIAL_QUESTIONS);
  assert(dupRes.hasHighRisk || dupRes.hasModerateRisk, 'Duplicate detector catches reordered options / learning objective overlap');
  assert(dupRes.maxOptionsSimilarity >= 0.75, 'Reordered identical options achieve high options similarity');

  // 4. Internal vignette clinical consistency catches contradiction (male pregnancy + Cr/eGFR mismatch)
  const inconsistentDraft = buildValidGeneratedDraft({
    id: 'ai_q_inconsistent',
    stem: 'A 32-year-old man in his second trimester of pregnancy presents with oedema and serum creatinine 420 µmol/L while eGFR is 88 mL/min/1.73m2.',
    labs: [
      { parameter: 'Serum Creatinine', value: '420 µmol/L', referenceRange: '45–84 µmol/L', flag: 'High' },
      { parameter: 'eGFR', value: '88 mL/min/1.73m2', referenceRange: '>90', flag: 'Normal' },
    ],
  });
  const qcInconsistent = runClinicalQualityChecks(inconsistentDraft, {
    existingQuestions: INITIAL_QUESTIONS,
    verifiedEvidencePool: draft.evidenceProvenance || [],
  });
  assert(
    qcInconsistent.checks.some(
      (c) => c.name === 'Internal Vignette Consistency' && c.status === 'warn'
    ),
    'Internal Vignette Consistency check flags contradictory sex/pregnancy and Cr/eGFR values'
  );

  // 5. Reject workflow keeps published=false; Approve workflow publishes and permanently maps Domain 1
  const rejectedDraft: Question = {
    ...governed,
    verificationStatus: 'Draft / Unverified',
    published: false,
    reviewedBy: undefined,
    approvalHistory: [
      ...(governed.approvalHistory || []),
      {
        action: 'Rejected / Held',
        actorEmail: 'bangled1995@gmail.com',
        actorUid: 'admin_uid_01',
        timestampIso: new Date().toISOString(),
        evidenceVersion: '2026-11-17',
        notes: 'Needs clearer distractor wording.',
      },
    ],
  };
  assertEqual(rejectedDraft.published, false, 'Rejected question stays unpublished');
  assertEqual(isQuestionExamEligible(rejectedDraft), false, 'Rejected question excluded from exams');

  const approvedQuestion: Question = {
    ...governed,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'bangled1995@gmail.com',
    reviewNotes: embedQuestionCurriculumTag('', {
      domainId: 'dom_01_phys_anat',
      subtopicId: 'sub_phys_tubular',
      status: 'approved',
      reviewedBy: 'bangled1995@gmail.com',
      reviewedAt: '2026-11-17',
    }),
  };
  assertEqual(isQuestionExamEligible(approvedQuestion), true, 'Approved AI question enters exam simulator');
  const learnerVisibleAfterApproval = [...INITIAL_QUESTIONS, approvedQuestion].filter(
    (q) => q.published !== false
  );
  assert(
    learnerVisibleAfterApproval.some((q) => q.id === approvedQuestion.id),
    'Approved AI question enters learner-facing Question Bank'
  );
  const finalMap = mapQuestionsToCurriculum([approvedQuestion], CURRICULUM_DOMAINS);
  assertEqual(finalMap[approvedQuestion.id]?.mappingStatus, 'admin_verified', 'Approved question carries admin_verified curriculum map');
  assertEqual(finalMap[approvedQuestion.id]?.domainId, 'dom_01_phys_anat', 'Approved question mapped to Domain 1');

  // Gap disappears once 3+ questions including 2+ Advanced/Expert exist in Domain 1
  const extraDom1 = [
    approvedQuestion,
    buildValidGeneratedDraft({ id: 'ai_q_dom01_2', stem: 'A 54-year-old man undergoes furosemide infusion testing for NKCC2 thick ascending limb transport defects with hypercalciuria.' }),
    buildValidGeneratedDraft({ id: 'ai_q_dom01_3', difficulty: 'Expert / Consultant', stem: 'A 63-year-old woman develops severe hypernatraemia and central diabetes insipidus following pituitary adenoma resection with aquaporin-2 trafficking failure.' }),
  ];
  const updatedGaps = analyzeCurriculumQuestionGaps([...INITIAL_QUESTIONS, ...extraDom1]);
  assert(!updatedGaps.some((g) => g.domainId === 'dom_01_phys_anat'), 'Domain 1 gap clears once diverse Advanced/Expert coverage reaches 3+');

  // 6. Live server endpoints verify HTTP 200 health + HTTP 401 auth gate on /api/questions/generate
  const healthRes = await fetch('http://localhost:3000/api/health');
  assertEqual(healthRes.status, 200, '/api/health HTTP 200');
  const unauthGen = await fetch('http://localhost:3000/api/questions/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      topic: 'Tubular disorders',
      curriculumDomainId: 'dom_01_phys_anat',
      questionType: 'Clinical vignette',
      count: 5,
    }),
  });
  assertEqual(unauthGen.status, 401, 'Unauthenticated POST /api/questions/generate rejected 401');

  console.log('ALL QUESTION BANK EXPANSION ENGINE TESTS PASSED.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
