import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import {
  computeEcho200CurriculumProgress,
  validateEchoQuestion,
} from '../../../src/utils/echoQuestionGovernance.ts';
import { ECHO_PILOT_QUESTION_BANK } from '../echoPilotQuestionBank.ts';
import { balanceEchoAnswerIndices } from './echoExpansionHelpers.ts';
import { ECHO_EXPANSION_BATCH_01 } from './batch01.ts';
import { ECHO_EXPANSION_BATCH_02 } from './batch02.ts';
import { ECHO_EXPANSION_BATCH_03 } from './batch03.ts';
import { ECHO_EXPANSION_BATCH_04 } from './batch04.ts';
import { ECHO_EXPANSION_BATCH_05 } from './batch05.ts';
import { ECHO_EXPANSION_BATCH_06 } from './batch06.ts';
import { ECHO_EXPANSION_BATCH_07 } from './batch07.ts';
import { ECHO_EXPANSION_BATCH_08 } from './batch08.ts';
import { ECHO_EXPANSION_BATCH_09 } from './batch09.ts';
import { ECHO_EXPANSION_BATCH_10 } from './batch10.ts';

/**
 * Phase 7C — Complete Echocardiography Masterclass Question Bank (200 / 200)
 *
 * Strictly protected server-side storage. NEVER import in src/ or bundle to dist/.
 * Preserves the original 60 Phase 4D pilot questions untouched (`ECHO_PILOT_QUESTION_BANK`)
 * and appends 140 original postgraduate complete drafts (`ECHO-EXP-001` to `ECHO-EXP-140`)
 * balanced to exact [28, 28, 28, 28, 28] A–E correct-option distribution across all 10
 * Echo 200 curriculum categories.
 *
 * All drafts remain unpublished (`published: false`, `workflowStatus: 'Draft'`).
 */
const RAW_ECHO_EXPANSION_QUESTIONS: CardiologyEchoQuestionRecord[] = [
  ...ECHO_EXPANSION_BATCH_01,
  ...ECHO_EXPANSION_BATCH_02,
  ...ECHO_EXPANSION_BATCH_03,
  ...ECHO_EXPANSION_BATCH_04,
  ...ECHO_EXPANSION_BATCH_05,
  ...ECHO_EXPANSION_BATCH_06,
  ...ECHO_EXPANSION_BATCH_07,
  ...ECHO_EXPANSION_BATCH_08,
  ...ECHO_EXPANSION_BATCH_09,
  ...ECHO_EXPANSION_BATCH_10,
];

export const ECHO_EXPANSION_QUESTIONS: CardiologyEchoQuestionRecord[] = balanceEchoAnswerIndices(
  RAW_ECHO_EXPANSION_QUESTIONS,
).map((q) => ({
  ...q,
  qualityReport: validateEchoQuestion(q),
}));

export const ECHO_MASTERCLASS_FULL_BANK: CardiologyEchoQuestionRecord[] = [
  ...ECHO_PILOT_QUESTION_BANK,
  ...ECHO_EXPANSION_QUESTIONS,
];

export const ECHO_MASTERCLASS_BY_ID: Record<string, CardiologyEchoQuestionRecord> = Object.fromEntries(
  ECHO_MASTERCLASS_FULL_BANK.map((q) => [q.id, q]),
);

export function getEchoMasterclassSummary() {
  const curriculumProgress = computeEcho200CurriculumProgress(ECHO_MASTERCLASS_FULL_BANK);
  const difficultyCounts = { Foundation: 0, Advanced: 0, Specialist: 0 };
  const expansionOptionCounts = [0, 0, 0, 0, 0];
  let completeDrafts = 0;
  let incompleteTemplates = 0;

  for (const q of ECHO_MASTERCLASS_FULL_BANK) {
    if (q.difficulty === 'Foundation') difficultyCounts.Foundation += 1;
    else if (q.difficulty === 'Advanced') difficultyCounts.Advanced += 1;
    else difficultyCounts.Specialist += 1;
    if (q.draftCompletenessStatus === 'complete_draft') completeDrafts += 1;
    else incompleteTemplates += 1;
  }

  for (const q of ECHO_EXPANSION_QUESTIONS) {
    expansionOptionCounts[q.correctIndex] += 1;
  }

  return {
    phase: '7C',
    targetTotal: 200,
    totalAuthored: ECHO_MASTERCLASS_FULL_BANK.length,
    pilotPreservedCount: ECHO_PILOT_QUESTION_BANK.length,
    expansionAuthoredCount: ECHO_EXPANSION_QUESTIONS.length,
    completeDrafts,
    incompleteTemplates,
    publishedCount: ECHO_MASTERCLASS_FULL_BANK.filter((q) => q.published).length,
    difficultyCounts,
    expansionOptionCounts,
    curriculumProgress,
  };
}
