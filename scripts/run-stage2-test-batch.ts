import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import {
  getExpansionDashboardStatus,
  queryPaginatedQuestions,
  runSingleControlledExpansionBatch,
} from '../server/questionBankStore';

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    console.log('GEMINI_API_KEY not configured in environment; skipping live Gemini call.');
    return;
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  console.log('Running Stage 2 controlled 10-question expansion test batch...');
  const batch = await runSingleControlledExpansionBatch({
    ai,
    triggeredByEmail: 'bangled1995@gmail.com',
    triggeredByUid: 'stage2_validation_admin',
    bucketId: 'glomerular_diseases',
    difficulty: 'Advanced',
    count: 10,
  });

  console.log('Batch completed:', JSON.stringify(batch, null, 2));

  // Verify learner-facing query NEVER returns these unapproved AI drafts
  const learnerQuery = queryPaginatedQuestions({
    page: 1,
    pageSize: 100,
    ids: batch.questionIds,
    allowDraftsForAdmin: false,
  });
  if (learnerQuery.questions.length !== 0) {
    throw new Error('SECURITY FAILURE: Unapproved AI draft leaked into learner-facing query!');
  }

  // Verify admin query retrieves them with full 16-field validation
  const adminQuery = queryPaginatedQuestions({
    page: 1,
    pageSize: 20,
    ids: batch.questionIds,
    allowDraftsForAdmin: true,
  });

  console.log(`Validated ${adminQuery.questions.length} saved AI draft questions:`);
  for (const q of adminQuery.questions) {
    if (q.options.length !== 5) throw new Error(`Invalid option count on ${q.id}`);
    if (q.published !== false || q.verificationStatus !== 'Pending Medical Verification') {
      throw new Error(`Invalid draft governance on ${q.id}`);
    }
    if (!q.explanation.correctRationale || q.explanation.optionBreakdowns.length !== 5) {
      throw new Error(`Missing explanation breakdown on ${q.id}`);
    }
    if ((q.explanation.references || []).length === 0) {
      throw new Error(`Missing verified citation on ${q.id}`);
    }
    console.log(
      `  ✓ ${q.id} | ${q.subtopic} | Key=${q.correctIndex} | Status=${q.verificationStatus} | Refs=${q.explanation.references.length}`
    );
  }

  const status = getExpansionDashboardStatus();
  console.log(
    `Summary after Stage 2 test batch: Stored=${status.summary.totalStored}, Approved=${status.summary.approvedPublished}, PendingDrafts=${status.summary.draftPendingVerification}`
  );
}

main().catch((err) => {
  console.error('Stage 2 test batch error:', err);
  process.exit(1);
});
