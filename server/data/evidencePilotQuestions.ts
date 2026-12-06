/**
 * Cardiology Masterclass — Phase 6: 50-Question Evidence Interpretation Pilot Bank Index
 *
 * SERVER-ONLY — MUST NEVER BE IMPORTED BY CLIENT CODE UNDER src/.
 * Tracked SEPARATELY from the 900-item specialist visual/clinical curriculum.
 * Distribution:
 * - 15 Guideline recommendations
 * - 10 ESC versus ACC/AHA differences
 * - 10 Landmark trial interpretation
 * - 10 Clinical statistics and critical appraisal
 * - 5 Evidence-based clinical decision-making
 * Difficulty: 8 Foundation (16%), 25 Advanced (50%), 17 Specialist / Board Examination (34%)
 * Completeness: 48 complete_draft, 2 incomplete_template
 * Governance: 0 published, 0 examinationEligible, 0 specialistReviewed
 */

import type { EvidencePilotQuestion } from '../../src/types/evidenceMasterclass.ts';
import { EVIDENCE_PILOT_QUESTIONS_PART_1 } from './evidencePilotQuestionsPart1.ts';
import { EVIDENCE_PILOT_QUESTIONS_PART_2 } from './evidencePilotQuestionsPart2.ts';

export const EVIDENCE_PILOT_QUESTIONS: readonly EvidencePilotQuestion[] = [
  ...EVIDENCE_PILOT_QUESTIONS_PART_1,
  ...EVIDENCE_PILOT_QUESTIONS_PART_2,
];

export const EVIDENCE_PILOT_QUESTION_BY_ID: ReadonlyMap<string, EvidencePilotQuestion> = new Map(
  EVIDENCE_PILOT_QUESTIONS.map((q) => [q.id, q])
);
