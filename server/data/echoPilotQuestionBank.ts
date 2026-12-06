import type { CardiologyEchoQuestionRecord } from '../../src/types/echoQuestions.ts';
import {
  computeEchoPhase4dReadinessSummary,
  validateEchoQuestion,
} from '../../src/utils/echoQuestionGovernance.ts';
import { ECHO_PILOT_DOMAIN_A_PART1_QUESTIONS } from './echoPilotQuestionsDomainAPart1.ts';
import { ECHO_PILOT_DOMAIN_A_PART2_QUESTIONS } from './echoPilotQuestionsDomainAPart2.ts';
import { ECHO_PILOT_DOMAIN_B_QUESTIONS } from './echoPilotQuestionsDomainB.ts';
import { ECHO_PILOT_DOMAIN_C_QUESTIONS } from './echoPilotQuestionsDomainC.ts';

/**
 * SERVER-ONLY PHASE 4D ECHOCARDIOGRAPHY PILOT QUESTION BANK (60 ORIGINAL ITEMS)
 *
 * SECURITY GUARANTEE:
 * This module lives strictly under `server/data/` and MUST NEVER be imported by any
 * client-side React component, context, or utility under `src/`. That guarantees
 * unpublished answer keys, explanations, diagnostic titles, and specialist notes
 * can NEVER leak into production Vite client JS bundles (`dist/`).
 *
 * Distribution:
 * - Domain A (Authentic Clinical Video Interpretation): 38 items (2 per each of 19 pilot cases)
 * - Domain B (Constructed Haemodynamic Calculation): 14 items (verified against Phase 4C engines)
 * - Domain C (Guideline-Based Clinical Reasoning): 8 items
 * - Total: 60 items (0 published; all unpublished Drafts pending specialist approval)
 */
const RAW_ECHO_PILOT_QUESTIONS: CardiologyEchoQuestionRecord[] = [
  ...ECHO_PILOT_DOMAIN_A_PART1_QUESTIONS,
  ...ECHO_PILOT_DOMAIN_A_PART2_QUESTIONS,
  ...ECHO_PILOT_DOMAIN_B_QUESTIONS,
  ...ECHO_PILOT_DOMAIN_C_QUESTIONS,
];

// Attach automated QC reports deterministically across the full 60-item bank
export const ECHO_PILOT_QUESTION_BANK: CardiologyEchoQuestionRecord[] =
  RAW_ECHO_PILOT_QUESTIONS.map((q) => ({
    ...q,
    qualityReport: validateEchoQuestion(q, {
      existingQuestions: RAW_ECHO_PILOT_QUESTIONS,
      publishedEchoCaseIds: new Set<string>(),
    }),
  }));

export const ECHO_PILOT_QUESTION_BY_ID: Record<string, CardiologyEchoQuestionRecord> =
  Object.fromEntries(ECHO_PILOT_QUESTION_BANK.map((q) => [q.id, q]));

export function getEchoPilotQuestionBankMetrics(
  questions: CardiologyEchoQuestionRecord[] = ECHO_PILOT_QUESTION_BANK,
  publishedEchoCaseIds: Set<string> = new Set()
) {
  return computeEchoPhase4dReadinessSummary(questions, publishedEchoCaseIds);
}
