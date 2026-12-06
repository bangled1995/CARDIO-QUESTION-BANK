import fs from 'fs';
import path from 'path';
import { INITIAL_QUESTIONS } from '../src/data/questions';
import {
  getQuestionVerificationLabel,
  isQuestionExamEligible,
  type EvidenceSourceRecord,
  type Question,
} from '../src/types/nephrology';
import { normalizeCuratedEvidence, rankAndFilterEvidence } from '../src/utils/evidenceRetriever';
import {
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

function buildSampleLupusQuestion(overrides?: Partial<Question>): Question {
  const baseEv: EvidenceSourceRecord = {
    id: 'kdigo_2024_ln',
    title: 'KDIGO 2024 Clinical Practice Guideline for the Management of Lupus Nephritis',
    sourceType: 'KDIGO Guideline',
    publicationStatus: 'Final Published',
    year: '2024',
    publisher: 'KDIGO',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38182286/',
    doiOrPmid: 'PMID: 38182286',
    lastReviewedDate: '2025-03-01',
    excerpt: 'Recommends triple immunosuppressive induction (GC + MPA + belimumab or CNI) in active Class III/IV lupus nephritis.',
  };

  return {
    id: 'ai_q_verify_ln_01',
    topic: 'Lupus nephritis',
    subtopic: 'Active Class IV Lupus Nephritis Induction',
    difficulty: 'Advanced',
    stem: 'A 29-year-old woman with systemic lupus erythematosus presents with new peripheral oedema, active urinary sediment with dysmorphic red blood cells, serum creatinine 138 µmol/L, eGFR 48 mL/min/1.73m2, and uPCR 380 mg/mmol. Kidney biopsy confirms active Class IV-G (A) lupus nephritis with 15% cellular crescents and minimal chronicity. She has preserved blood counts and normal liver function tests. Alongside hydroxychloroquine and reduced-dose glucocorticoids, which initial immunosuppressive induction regimen best reflects KDIGO 2024 final published recommendations?',
    labs: [
      {
        parameter: 'Serum Creatinine',
        value: '138 µmol/L',
        referenceRange: '45–84 µmol/L',
        flag: 'High',
      },
      {
        parameter: 'uPCR',
        value: '380 mg/mmol',
        referenceRange: '<15 mg/mmol',
        flag: 'High',
      },
      {
        parameter: 'Serum Albumin',
        value: '24 g/L',
        referenceRange: '35–50 g/L',
        flag: 'Low',
      },
    ],
    options: [
      'Mycophenolic acid analogue plus voclosporin (or belimumab) triple induction therapy',
      'Azathioprine monotherapy without mycophenolate or calcineurin inhibition',
      'High-dose intravenous methylprednisolone pulses followed by glucocorticoid monotherapy alone',
      'Rituximab monotherapy without glucocorticoids or antiproliferative therapy',
      'Immediate commencement of maintenance cyclophosphamide orally for 24 months',
    ],
    correctIndex: 0,
    explanation: {
      correctRationale:
        'KDIGO 2024 recommends initial triple immunosuppression combining reduced-dose glucocorticoids with mycophenolic acid analogue plus either voclosporin (AURORA 1) or belimumab (BLISS-LN) for active Class III/IV lupus nephritis with preserved eGFR >45 mL/min/1.73m2.',
      optionBreakdowns: [
        'Option A is the best choice: KDIGO 2024 endorses triple therapy with MPA + voclosporin or belimumab alongside reduced-dose glucocorticoids and hydroxychloroquine.',
        'Option B is incorrect: Azathioprine is reserved for maintenance or pregnancy rather than initial Class IV induction.',
        'Option C is incorrect: Glucocorticoid monotherapy carries unacceptable flare rates and steroid toxicity.',
        'Option D is incorrect: Rituximab is primarily reserved for refractory/relapsing disease rather than first-line monotherapy.',
        'Option E is incorrect: Prolonged 24-month oral cyclophosphamide causes excessive gonadal, marrow, and malignancy toxicity.',
      ],
      pathophysiology:
        'Subendothelial immune-complex deposition drives complement activation and endocapillary proliferation with crescent formation.',
      clinicalReasoning:
        'Synthesise biopsy class, crescent burden, nephrotic-range proteinuria, and eGFR >45 mL/min/1.73m2 to select multitarget induction.',
      kdigoRecommendation:
        'KDIGO 2024 Lupus Nephritis Guideline recommends MPAA + GC with optional early addition of voclosporin (when eGFR >45) or belimumab.',
      europeanAndAmericanGuidelines:
        'EULAR/ERA 2023 and ACR 2024 align on early triple combination therapy for high-risk active Class III/IV LN.',
      supportingTrials:
        'AURORA 1 (Lancet 2021) demonstrated higher complete renal response at 52 weeks with voclosporin + MMF vs placebo + MMF; BLISS-LN (NEJM 2020) supported belimumab.',
      examPearls: [
        'Check baseline eGFR (>45 mL/min/1.73m2) before initiating voclosporin.',
        'Hydroxychloroquine remains foundational in all lupus nephritis patients unless contraindicated.',
      ],
      takeHomeMessage:
        'Active Class IV lupus nephritis with eGFR >45 mL/min/1.73m2 is a prime indication for KDIGO 2024 triple induction (GC + MPA + voclosporin or belimumab).',
      references: [
        {
          citation: 'KDIGO 2024 Clinical Practice Guideline for the Management of Lupus Nephritis. Kidney Int. 2024.',
          year: '2024',
          doiOrPmid: 'PMID: 38182286',
          url: 'https://pubmed.ncbi.nlm.nih.gov/38182286/',
        },
      ],
    },
    guidelineReferences: ['KDIGO 2024 Lupus Nephritis Guideline'],
    clinicalTrialReferences: ['AURORA 1 (Lancet 2021)', 'BLISS-LN (NEJM 2020)'],
    evidenceVersion: '2026-11-16',
    evidenceProvenance: [baseEv],
    ...overrides,
  };
}

async function run(): Promise<void> {
  // 1. Evidence retrieval prioritization (Uploaded Docs + Final Published > Draft)
  const curated = normalizeCuratedEvidence({
    uploadedDocs: [
      {
        id: 'upload_ln_1',
        title: 'UKKA & Local Hospital Lupus Nephritis Protocol 2025',
        category: 'Consensus Statement',
        organization: 'Renal Unit Guideline Committee',
        publicationDate: '2025-02',
        fileName: 'ln_protocol_2025.pdf',
        fileUrl: '/uploads/ln_protocol_2025.pdf',
        fileSizeBytes: 120000,
        notes: 'Triple therapy guidance for Class IV lupus nephritis and voclosporin eGFR threshold.',
        uploadedBy: 'admin@test',
        createdAtMs: Date.now(),
      },
    ],
  });

  const allLn = rankAndFilterEvidence(curated, {
    topic: 'Lupus nephritis',
    subtopic: 'Class IV induction',
    evidenceSource: 'All verified sources',
    maxItems: 8,
  });
  assert(allLn.length >= 2, 'Lupus nephritis matches curated + uploaded evidence');
  assertEqual(
    allLn[0].sourceType,
    'Uploaded Document',
    'Administrator uploaded document prioritised first'
  );

  const kdigoOnly = rankAndFilterEvidence(curated, {
    topic: 'Lupus nephritis',
    evidenceSource: 'KDIGO',
    maxItems: 5,
  });
  assert(
    kdigoOnly.every((r) => r.sourceType === 'KDIGO Guideline'),
    'KDIGO filter excludes non-KDIGO sources'
  );

  // 2. Clean AI draft QC + strict AI vs Human verification separation
  const evidencePool: EvidenceSourceRecord[] = [
    ...allLn,
    {
      id: 'kdigo_2024_ln',
      title: 'KDIGO 2024 Lupus Nephritis Guideline',
      sourceType: 'KDIGO Guideline',
      publicationStatus: 'Final Published',
      year: '2024',
      publisher: 'KDIGO',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38182286/',
      doiOrPmid: 'PMID: 38182286',
      lastReviewedDate: '2025-03-01',
    },
  ];

  const cleanCandidate = buildSampleLupusQuestion({
    verificationStatus: 'Verified & Approved', // Deliberately attempt auto-approval; governance must strip it!
    published: true,
    reviewedBy: 'auto-bot',
  });
  const qcClean = runClinicalQualityChecks(cleanCandidate, {
    existingQuestions: INITIAL_QUESTIONS,
    verifiedEvidencePool: evidencePool,
  });
  assertEqual(qcClean.passed, true, 'Clean lupus nephritis AI draft passes automated QC');
  assertEqual(qcClean.errors.length, 0, 'Clean draft has 0 QC errors');

  const governedClean = enforceAiDraftGovernance(cleanCandidate, qcClean, {
    email: 'reviewer@hospital.org',
    uid: 'uid_rev',
  });
  assertEqual(governedClean.isAiGenerated, true, 'isAiGenerated preserved');
  assertEqual(governedClean.published, false, 'AI draft strictly forced unpublished');
  assertEqual(governedClean.reviewedBy, undefined, 'AI draft strips unapproved reviewedBy');
  assertEqual(
    governedClean.verificationStatus,
    'AI-Generated Draft',
    'Clean AI draft labeled AI-Generated Draft (not Verified & Approved)'
  );
  assertEqual(
    getQuestionVerificationLabel(governedClean),
    'AI-Generated Draft',
    'Display label confirms AI-Generated Draft'
  );
  assertEqual(
    isQuestionExamEligible(governedClean),
    false,
    'Unapproved AI draft strictly excluded from mock exams'
  );

  // Attempting to mark AI question Verified & Approved without reviewedBy still blocks exam eligibility
  assertEqual(
    isQuestionExamEligible({
      ...governedClean,
      verificationStatus: 'Verified & Approved',
      published: true,
      reviewedBy: '',
    }),
    false,
    'AI question without human reviewedBy blocked from exam eligibility'
  );

  // Only once human reviewer approves, sets reviewedBy, and publishes does it become eligible
  const humanApproved: Question = {
    ...governedClean,
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'consultant@nhs.net',
  };
  assertEqual(isQuestionExamEligible(humanApproved), true, 'Human-approved AI item becomes eligible');
  assertEqual(
    getQuestionVerificationLabel(humanApproved),
    'Human Verified & Approved',
    'Human-approved item carries Human Verified & Approved label'
  );

  // 3. Adversarial QC catches: duplicate stem, fake PMID, contradicting breakdown, anion gap error, draft source
  const dupCandidate = buildSampleLupusQuestion({
    id: 'ai_q_dup_test',
    stem: INITIAL_QUESTIONS[0].stem,
  });
  const qcDup = runClinicalQualityChecks(dupCandidate, {
    existingQuestions: INITIAL_QUESTIONS,
    verifiedEvidencePool: evidencePool,
  });
  assertEqual(qcDup.passed, false, 'Duplicate stem caught as QC failure');
  assert(
    qcDup.checks.some((c) => c.name === 'Duplicate Stem Detection' && c.status === 'fail'),
    'Duplicate check marks fail'
  );

  const fakePmidCandidate = buildSampleLupusQuestion({
    id: 'ai_q_fake_pmid',
    explanation: {
      ...buildSampleLupusQuestion().explanation,
      references: [
        {
          citation: 'Fabricated Study 2025',
          year: '2025',
          doiOrPmid: 'PMID: 99999999',
          url: 'https://pubmed.ncbi.nlm.nih.gov/99999999/',
        },
      ],
    },
  });
  const qcFake = runClinicalQualityChecks(fakePmidCandidate, {
    existingQuestions: INITIAL_QUESTIONS,
    verifiedEvidencePool: evidencePool,
  });
  assertEqual(qcFake.passed, false, 'Unverified fabricated PMID fails QC');
  const governedFlagged = enforceAiDraftGovernance(fakePmidCandidate, qcFake);
  assertEqual(
    governedFlagged.verificationStatus,
    'Needs Expert Review',
    'Flagged AI draft routes to Needs Expert Review'
  );

  const agMismatchCandidate = buildSampleLupusQuestion({
    id: 'ai_q_ag_warn',
    stem: 'A 45-year-old patient has metabolic acidosis with an anion gap of 24 mmol/L and serum creatinine 150 µmol/L.',
    labs: [
      { parameter: 'Sodium (Na)', value: '140 mmol/L', referenceRange: '135–145', flag: 'Normal' },
      { parameter: 'Chloride (Cl)', value: '105 mmol/L', referenceRange: '98–107', flag: 'Normal' },
      { parameter: 'Bicarbonate (HCO3)', value: '24 mmol/L', referenceRange: '22–28', flag: 'Normal' },
    ],
  });
  const qcAg = runClinicalQualityChecks(agMismatchCandidate, {
    existingQuestions: INITIAL_QUESTIONS,
    verifiedEvidencePool: evidencePool,
  });
  assert(
    qcAg.warnings.some((w) => w.includes('anion gap')),
    'Biochemical anion gap discrepancy flagged as warning'
  );

  // 4. Live Server HTTP Security Checks against localhost:3000
  const healthRes = await fetch('http://localhost:3000/api/health');
  assertEqual(healthRes.status, 200, '/api/health HTTP 200');
  const healthJson = (await healthRes.json()) as { ok: boolean; geminiConfigured: boolean };
  assertEqual(healthJson.ok, true, '/api/health ok=true');

  const unauthGen = await fetch('http://localhost:3000/api/questions/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic: 'Lupus nephritis', count: 5 }),
  });
  assertEqual(unauthGen.status, 401, 'Unauthenticated POST /api/questions/generate rejected 401');

  const badTokenPreview = await fetch('http://localhost:3000/api/questions/evidence-preview', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer forged.invalid.token',
    },
    body: JSON.stringify({ topic: 'Lupus nephritis' }),
  });
  assertEqual(
    badTokenPreview.status,
    401,
    'Forged Bearer token on /api/questions/evidence-preview rejected 401'
  );

  // 5. Live Firestore Security Rules Check: unauthenticated write to /questions must return 403
  const fbCfg = JSON.parse(
    fs.readFileSync(path.resolve(process.cwd(), 'firebase-applet-config.json'), 'utf8')
  ) as { projectId: string; firestoreDatabaseId: string };
  const fsProbe = await fetch(
    `https://firestore.googleapis.com/v1/projects/${fbCfg.projectId}/databases/${fbCfg.firestoreDatabaseId}/documents/questions/ai_q_unauth_probe`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          stem: { stringValue: 'Unauthorized probe' },
          published: { booleanValue: true },
        },
      }),
    }
  );
  assert(
    fsProbe.status === 401 || fsProbe.status === 403,
    `Unauthenticated Firestore /questions write denied (${fsProbe.status})`
  );

  console.log(
    `ALL AI QUESTION GENERATOR & GOVERNANCE CHECKS PASSED (geminiConfigured=${String(
      healthJson.geminiConfigured
    )}, HTTP 401 auth gate verified, Firestore ${fsProbe.status} write denial verified).`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
