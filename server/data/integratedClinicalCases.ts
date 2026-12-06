/**
 * Server-only barrel aggregating all 15 Phase 5E Pilot Integrated Clinical Cases.
 * - Type A (Authentic Same-Patient Longitudinal): 0 cases
 * - Type B (Constructed Multimodality Educational): 13 cases (Cases 1–4, 6–14)
 * - Type C (Fully Constructed Educational): 2 cases (Case 5 Exercise HFpEF, Case 15 AMI Cardiogenic Shock)
 * All 15 cases are held in Draft (`published: false`, `examinationEligible: false`) pending specialist review.
 */

import type { IntegratedClinicalCase } from '../../src/types/integratedClinicalCases.ts';
import { INTEGRATED_CASES_PART_1A } from './integratedCasesPart1A.ts';
import { INTEGRATED_CASES_PART_1B } from './integratedCasesPart1B.ts';
import { INTEGRATED_CASES_PART_2A } from './integratedCasesPart2A.ts';
import { INTEGRATED_CASES_PART_2B } from './integratedCasesPart2B.ts';

export const INTEGRATED_PILOT_CASES: IntegratedClinicalCase[] = [
  ...INTEGRATED_CASES_PART_1A,
  ...INTEGRATED_CASES_PART_1B,
  ...INTEGRATED_CASES_PART_2A,
  ...INTEGRATED_CASES_PART_2B,
];
