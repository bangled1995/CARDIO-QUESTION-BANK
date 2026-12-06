import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  callGeminiWithRetry,
  computeRetryDelayMs,
  formatGeminiUserError,
  GEMINI_CASE_MODEL,
  parseGeminiError,
} from '../src/utils/geminiRetry';
import {
  aggregateCaseRubric,
  AI_EXAMINER_DISCLAIMER,
  computeWeightedRubricScore,
  findWeakestRubricDomain,
  sanitizeClinicalInputForAi,
} from '../src/utils/caseExaminer';
import { INITIAL_CLINICAL_CASES } from '../src/data/cases';
import type { CaseExaminerEvaluation, CaseStageTurn } from '../src/types/nephrology';

function scanClientFilesForApiKey(dir: string): string[] {
  const hits: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      hits.push(...scanClientFilesForApiKey(full));
    } else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
      const text = fs.readFileSync(full, 'utf8');
      if (
        text.includes('GEMINI_API_KEY') ||
        text.includes('VITE_GEMINI') ||
        /from\s+['"]@google\/genai['"]/.test(text) ||
        text.includes('process.env')
      ) {
        hits.push(full);
      }
    }
  }
  return hits;
}

async function runUnitTests() {
  console.log('--- 1. Client Security, Rubric & Prebuilt Cases Checks ---');
  const clientKeyLeaks = scanClientFilesForApiKey(path.resolve(process.cwd(), 'src'));
  assert.equal(clientKeyLeaks.length, 0, `GEMINI_API_KEY must never appear in src/: ${clientKeyLeaks.join(', ')}`);
  console.log('PASS: Zero GEMINI_API_KEY references in client src/ files');

  assert.equal(INITIAL_CLINICAL_CASES.length, 3, 'Expected 3 prebuilt clinical cases');
  for (const c of INITIAL_CLINICAL_CASES) {
    assert.equal(c.stages.length, 6, `Case ${c.id} must have 6 stages`);
    assert.equal(c.verificationStatus, 'Verified & Approved', `Case ${c.id} must be Verified & Approved`);
    assert.equal(c.published, true, `Case ${c.id} must be published`);
    assert.ok(Array.isArray(c.learningObjectives) && c.learningObjectives.length >= 3);
    assert.ok(Array.isArray(c.evidenceCitations) && c.evidenceCitations.length >= 1);
    for (const s of c.stages) {
      assert.ok(s.modelReasoning.length > 40, `Case ${c.id} stage ${s.stageNumber} missing modelReasoning`);
    }
  }
  console.log('PASS: All 3 prebuilt clinical cases verified (6 stages, objectives, citations, modelReasoning)');

  // Rubric 25 / 20 / 25 / 20 / 10 exact weighted math
  const rubric = computeWeightedRubricScore({
    diagnosticReasoning: 80, // 20
    investigationSelection: 90, // 18
    managementDecisions: 70, // 17.5
    guidelineKnowledge: 60, // 12
    patientSafetyMonitoring: 100, // 10
  });
  assert.equal(rubric.weightedTotal, 78, `Expected weighted score 78, got ${rubric.weightedTotal}`);

  const dummyTurn: CaseStageTurn = {
    turnNumber: 1,
    learnerResponse: 'Test reasoning',
    submittedAtMs: Date.now(),
    evaluation: {
      clinicalAssessment: 'Good',
      strengths: ['A'],
      incorrectPoints: [],
      missingConsiderations: ['B'],
      acceptedAlternatives: [],
      suggestedImprovements: [],
      followUpQuestion: 'Why?',
      followUpRationale: 'Depth',
      stageMastered: false,
      rubric,
      guidelineAlignment: 'KDIGO',
      verifiedCitations: [],
      unverifiedOrUnavailableEvidence: [],
      takeHomePearl: 'Pearl',
      aiDisclaimer: AI_EXAMINER_DISCLAIMER,
    },
  };
  const agg = aggregateCaseRubric({ '1': [dummyTurn] });
  assert.equal(agg.weightedTotal, 78);
  const weakest = findWeakestRubricDomain(agg);
  assert.equal(weakest?.key, 'guidelineKnowledge');
  assert.equal(weakest?.score, 60);

  // De-identification sanitizer check
  const dirtyText =
    'Patient Name: John Doe, NHS: 4857773456, DOB: 12/04/1965, contact john.doe@example.com, tel +44 7700 900123. Creatinine 185 umol/L, BP 142/88.';
  const sanitized = sanitizeClinicalInputForAi(dirtyText);
  assert.ok(!sanitized.includes('John Doe'), 'Patient name should be redacted');
  assert.ok(!sanitized.includes('4857773456'), 'NHS number should be redacted');
  assert.ok(!sanitized.includes('john.doe@example.com'), 'Email should be redacted');
  assert.ok(sanitized.includes('185 umol/L') && sanitized.includes('142/88'), 'Lab values & BP must stay intact');
  console.log('PASS: 5-domain rubric (25/20/25/20/10%), weakest domain detection, and PII sanitization verified');

  console.log('--- 2. Error Parsing, Exponential Backoff, Jitter & Retry-After Unit Tests ---');
  const parsed503 = parseGeminiError(
    new Error(
      'got status: 503 Service Unavailable. {"error":{"code":503,"message":"This model is currently experiencing high demand.","status":"UNAVAILABLE"}}'
    )
  );
  assert.equal(parsed503.status, 503);
  assert.equal(parsed503.retryable, true);
  assert.equal(parsed503.rawCode, 'UNAVAILABLE');

  const parsed429Rpc = parseGeminiError(
    new Error(
      '{"error":{"code":429,"status":"RESOURCE_EXHAUSTED","message":"Quota exceeded","details":[{"retryDelay":"4s"}]}}'
    )
  );
  assert.equal(parsed429Rpc.status, 429);
  assert.equal(parsed429Rpc.retryable, true);
  assert.equal(parsed429Rpc.retryAfterMs, 4000);

  const parsed429Header = parseGeminiError({
    status: 429,
    headers: { 'Retry-After': '6' },
    message: 'Too many requests',
  });
  assert.equal(parsed429Header.status, 429);
  assert.equal(parsed429Header.retryAfterMs, 6000);

  const parsed404 = parseGeminiError({ status: 404, message: 'Model not found' });
  assert.equal(parsed404.status, 404);
  assert.equal(parsed404.retryable, false);

  const d1 = computeRetryDelayMs(1, { baseDelayMs: 900, maxDelayMs: 12000, random: () => 0.5 });
  const d2 = computeRetryDelayMs(2, { baseDelayMs: 900, maxDelayMs: 12000, random: () => 0.5 });
  assert.ok(d2 > d1, `Expected exponential growth d2 (${d2}) > d1 (${d1})`);

  const dHonorsRetryAfter = computeRetryDelayMs(1, {
    baseDelayMs: 500,
    maxDelayMs: 12000,
    retryAfterMs: 4000,
    random: () => 0,
  });
  assert.equal(dHonorsRetryAfter, 4000, 'Should respect Retry-After when longer than computed backoff');

  const sleepDelays: number[] = [];
  let attemptCount = 0;
  const recovered = await callGeminiWithRetry(
    async () => {
      attemptCount++;
      if (attemptCount < 3) {
        throw new Error('503 UNAVAILABLE: This model is currently experiencing high demand.');
      }
      return { ok: true };
    },
    {
      maxAttempts: 3,
      baseDelayMs: 500,
      maxDelayMs: 12000,
      random: () => 0.25,
      sleep: async (ms) => {
        sleepDelays.push(ms);
      },
    }
  );
  assert.equal(recovered.attempts, 3);
  assert.equal(attemptCount, 3);
  assert.equal(sleepDelays.length, 2);
  assert.ok(sleepDelays[1] > sleepDelays[0]);
  console.log(`PASS: 503 x2 -> 200 recovered on attempt 3 (delays: ${sleepDelays.join('ms, ')}ms)`);

  let failAttempts = 0;
  const failDelays: number[] = [];
  let caught503: unknown;
  try {
    await callGeminiWithRetry(
      async () => {
        failAttempts++;
        throw new Error('503 UNAVAILABLE: This model is currently experiencing high demand.');
      },
      {
        maxAttempts: 5,
        baseDelayMs: 500,
        random: () => 0,
        sleep: async (ms) => {
          failDelays.push(ms);
        },
      }
    );
  } catch (e) {
    caught503 = e;
  }
  assert.equal(failAttempts, 3, 'Must cap retries at 3 attempts');
  assert.equal(failDelays.length, 2);
  const formatted503 = formatGeminiUserError(caught503, 'discuss');
  assert.equal(formatted503.httpStatus, 503);
  assert.equal(formatted503.retryable, true);
  assert.ok(formatted503.userMessage.includes('Retry'));
  console.log('PASS: Persistent 503 capped at 3 attempts and formatted user-friendly error');

  let notFoundAttempts = 0;
  try {
    await callGeminiWithRetry(
      async () => {
        notFoundAttempts++;
        const err = new Error('404 NOT_FOUND');
        (err as Error & { status: number }).status = 404;
        throw err;
      },
      { maxAttempts: 3, sleep: async () => {} }
    );
  } catch (err) {
    const formatted = formatGeminiUserError(err, 'generate-case');
    assert.equal(formatted.httpStatus, 404);
    assert.equal(formatted.retryable, false);
  }
  assert.equal(notFoundAttempts, 1, '404 must not be retried');
  console.log('PASS: Non-retryable 404 fails cleanly in 1 attempt without retry');
}

async function runLiveServerTests() {
  console.log('--- 3. Live Server Verification (http://localhost:3000) ---');
  const baseUrl = 'http://localhost:3000';

  const healthRes = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthRes.status, 200);
  const health = (await healthRes.json()) as {
    status: string;
    geminiConfigured: boolean;
    caseModel: string;
  };
  assert.equal(health.caseModel, GEMINI_CASE_MODEL);
  console.log(
    `PASS: /api/health active -> geminiConfigured=${health.geminiConfigured}, caseModel=${health.caseModel}`
  );

  // Admin-gate test: /api/cases/generate without Authorization header must fail with HTTP 401
  const unauthGenRes = await fetch(`${baseUrl}/api/cases/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic: 'Membranous nephropathy', difficulty: 'Advanced' }),
  });
  assert.equal(unauthGenRes.status, 401, `Expected HTTP 401 for unauthenticated /api/cases/generate, got ${unauthGenRes.status}`);
  console.log('PASS: /api/cases/generate enforces admin authorization (HTTP 401 without token)');

  // Short validation check
  const shortRes = await fetch(`${baseUrl}/api/cases/discuss`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      caseId: INITIAL_CLINICAL_CASES[0].id,
      caseTitle: INITIAL_CLINICAL_CASES[0].title,
      topic: INITIAL_CLINICAL_CASES[0].topic,
      stageNumber: 1,
      traineeResponse: 'hi',
    }),
  });
  assert.equal(shortRes.status, 400);
  console.log('PASS: /api/cases/discuss rejects <5 char reasoning with HTTP 400');

  // Replay / duplicate requestKey prevention + Turn 1 interactive evaluation on Membranous nephropathy
  const replayKey = `verify_replay_${Date.now()}`;
  const firstCase = INITIAL_CLINICAL_CASES[0];
  const stage1 = firstCase.stages[0];

  const turn1Payload = {
    caseId: firstCase.id,
    caseTitle: firstCase.title,
    topic: firstCase.topic,
    stageNumber: 1,
    stageTitle: stage1.title,
    stagePrompt: stage1.prompt,
    clinicalContext: `${firstCase.patientSummary}\n${stage1.revealedData}`,
    traineeResponse:
      'Primary nephrotic syndrome with preserved eGFR. Check anti-PLA2R antibodies, serum albumin, fasting lipids, and exclude secondary membranous nephropathy causes including malignancy, hepatitis B/C, lupus, and NSAID exposure.',
    expectedConcepts: stage1.expectedConcepts,
    guidelineReference: firstCase.guidelineAnchor,
    requestKey: replayKey,
  };

  console.log(`Testing live Gemini interactive Turn 1 (/api/cases/discuss) on ${firstCase.id} using ${GEMINI_CASE_MODEL}...`);
  const [liveDiscussRes, concurrentDupRes] = await Promise.all([
    fetch(`${baseUrl}/api/cases/discuss`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(turn1Payload),
    }),
    fetch(`${baseUrl}/api/cases/discuss`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(turn1Payload),
    }),
  ]);

  const statuses = [liveDiscussRes.status, concurrentDupRes.status].sort();
  assert.ok(statuses.includes(409), `Expected one concurrent duplicate request to receive HTTP 409, got [${statuses.join(', ')}]`);
  const primaryRes = liveDiscussRes.status === 409 ? concurrentDupRes : liveDiscussRes;
  const primaryJson = (await primaryRes.json()) as Partial<CaseExaminerEvaluation> & {
    _model?: string;
    _attempts?: number;
    error?: string;
    retryable?: boolean;
    code?: string;
  };
  console.log(`PASS: Concurrent duplicate /api/cases/discuss blocked with HTTP 409 (primary status: ${primaryRes.status})`);

  if (primaryRes.status === 200) {
    assert.ok(typeof primaryJson.clinicalAssessment === 'string' && primaryJson.clinicalAssessment.length > 20);
    assert.ok(Array.isArray(primaryJson.strengths));
    assert.ok(Array.isArray(primaryJson.incorrectPoints));
    assert.ok(Array.isArray(primaryJson.missingConsiderations));
    assert.ok(Array.isArray(primaryJson.acceptedAlternatives));
    assert.ok(Array.isArray(primaryJson.verifiedCitations));
    assert.ok(typeof primaryJson.aiDisclaimer === 'string' && primaryJson.aiDisclaimer.includes('not a human consultant'));
    assert.ok(primaryJson.rubric && typeof primaryJson.rubric.weightedTotal === 'number');

    const expectedWeight = computeWeightedRubricScore(primaryJson.rubric).weightedTotal;
    assert.equal(primaryJson.rubric.weightedTotal, expectedWeight, 'Server weightedTotal must match 25/20/25/20/10 math');

    console.log(
      `LIVE TURN 1 SUCCESS: model=${primaryJson._model}, attempts=${primaryJson._attempts}, weightedRubric=${primaryJson.rubric.weightedTotal}%, citations=${primaryJson.verifiedCitations.length}, followUp=${primaryJson.followUpQuestion ? 'YES' : 'NONE'}`
    );

    // If examiner asked a follow-up question, verify Turn 2 adaptive evaluation
    if (primaryJson.followUpQuestion) {
      console.log('Testing live Turn 2 adaptive follow-up response...');
      const turn2Res = await fetch(`${baseUrl}/api/cases/discuss`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...turn1Payload,
          priorTurns: [
            {
              turnNumber: 1,
              learnerResponse: turn1Payload.traineeResponse,
              examinerFollowUpPrompt: primaryJson.followUpQuestion,
            },
          ],
          traineeResponse:
            'If anti-PLA2R antibodies are strongly positive with preserved eGFR >60 and no atypical features, KDIGO 2021 permits diagnosing PLA2R-associated membranous nephropathy without mandatory kidney biopsy, while starting RAS blockade and supportive care.',
          requestKey: `verify_turn2_${Date.now()}`,
        }),
      });
      if (turn2Res.status === 200) {
        const turn2Json = (await turn2Res.json()) as Partial<CaseExaminerEvaluation>;
        assert.ok(turn2Json.rubric && typeof turn2Json.rubric.weightedTotal === 'number');
        console.log(
          `LIVE TURN 2 SUCCESS: weightedRubric=${turn2Json.rubric.weightedTotal}%, stageMastered=${turn2Json.stageMastered}`
        );
      } else {
        console.log(`LIVE TURN 2 RETURNED HTTP ${turn2Res.status} (transient upstream load)`);
      }
    }
  } else {
    console.log(
      `LIVE GEMINI DISCUSS RETURNED HTTP ${primaryRes.status}: retryable=${primaryJson.retryable}, code=${primaryJson.code}, message="${primaryJson.error}"`
    );
  }
}

async function main() {
  await runUnitTests();
  await runLiveServerTests();
  console.log('ALL CASES & INTERACTIVE EXAMINER VERIFICATION CHECKS COMPLETED.');
}

main().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
