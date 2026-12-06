/**
 * Server-only barrel for Phase 7E Integrated Multimodal Clinical Cases Expansion (+40 -> 100/100).
 * Preserves all 60 Phase 5E pilot questions untouched (`INTEGRATED_PILOT_QUESTIONS`)
 * while combining them with 40 original postgraduate multimodal decision-point drafts.
 */

import type { IntegratedCaseQuestion } from '../../../src/types/integratedClinicalCases.ts';
import { INTEGRATED_PILOT_QUESTIONS } from '../integratedClinicalCaseQuestions.ts';
import { INTEGRATED_EXPANSION_BATCH_01 } from './batch01.ts';
import { INTEGRATED_EXPANSION_BATCH_02 } from './batch02.ts';
import { INTEGRATED_EXPANSION_BATCH_03 } from './batch03.ts';

export const INTEGRATED_EXPANSION_QUESTIONS: IntegratedCaseQuestion[] = [
  ...INTEGRATED_EXPANSION_BATCH_01,
  ...INTEGRATED_EXPANSION_BATCH_02,
  ...INTEGRATED_EXPANSION_BATCH_03,
];

export const INTEGRATED_CASES_FULL_BANK: IntegratedCaseQuestion[] = [
  ...INTEGRATED_PILOT_QUESTIONS,
  ...INTEGRATED_EXPANSION_QUESTIONS,
];

export function getPhase7ESummary() {
  return {
    pilotCount: INTEGRATED_PILOT_QUESTIONS.length,
    expansionCount: INTEGRATED_EXPANSION_QUESTIONS.length,
    totalCount: INTEGRATED_CASES_FULL_BANK.length,
    targetCount: 100,
    publishedCount: INTEGRATED_CASES_FULL_BANK.filter((q) => q.published).length,
    completeDrafts: INTEGRATED_CASES_FULL_BANK.filter(
      (q) => q.draftCompletenessStatus === 'complete_draft'
    ).length,
    incompleteTemplates: INTEGRATED_CASES_FULL_BANK.filter(
      (q) => q.draftCompletenessStatus === 'incomplete_template'
    ).length,
  };
}
