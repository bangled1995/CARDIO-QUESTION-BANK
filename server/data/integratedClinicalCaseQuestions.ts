/**
 * Server-only barrel aggregating all 60 Phase 5E Pilot Integrated Clinical Case Questions.
 * - Blueprint target: 100 questions across 11 categories
 * - Pilot authored: 60 questions (4 linked per case across 15 cases)
 * - Deferred: 40 questions (NOT generated in Phase 5E)
 * - Difficulty distribution: 9 Foundation, 30 Advanced, 21 Specialist / Board Examination
 * - Draft completeness: 58 complete_draft, 2 incomplete_template (ic_pilot_q_059, ic_pilot_q_060)
 * - Published: 0 (all held unpublished pending specialist validation)
 */

import type { IntegratedCaseQuestion } from '../../src/types/integratedClinicalCases.ts';
import { INTEGRATED_QUESTIONS_PART_1 } from './integratedQuestionsPart1.ts';
import { INTEGRATED_QUESTIONS_PART_2 } from './integratedQuestionsPart2.ts';
import { INTEGRATED_QUESTIONS_PART_3 } from './integratedQuestionsPart3.ts';

export const INTEGRATED_PILOT_QUESTIONS: IntegratedCaseQuestion[] = [
  ...INTEGRATED_QUESTIONS_PART_1,
  ...INTEGRATED_QUESTIONS_PART_2,
  ...INTEGRATED_QUESTIONS_PART_3,
];
