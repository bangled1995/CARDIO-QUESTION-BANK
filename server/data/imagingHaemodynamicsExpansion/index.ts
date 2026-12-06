/**
 * Phase 7D — Unified Server-Side Index for Advanced Cardiovascular Imaging & Haemodynamics Expansion (+180 items)
 *
 * Preserves ALL 4 original pilot banks untouched:
 * - ANGIO_PILOT_QUESTIONS (30) + ANGIO_EXPANSION_QUESTIONS (70) = ANGIO_FULL_BANK (100)
 * - CMR_PILOT_QUESTIONS   (30) + CMR_EXPANSION_QUESTIONS   (45) = CMR_FULL_BANK   (75)
 * - CT_PILOT_QUESTIONS    (30) + CT_EXPANSION_QUESTIONS    (45) = CT_FULL_BANK    (75)
 * - HAEMODYNAMICS_PILOT_QUESTIONS (30) + HAEMO_EXPANSION_QUESTIONS (20) = HAEMO_FULL_BANK (50)
 *
 * Strictly server-side only (never imported by src/ client bundles).
 * All items remain unpublished Draft (published: false, workflowStatus: 'Draft').
 */

import { ANGIO_PILOT_QUESTIONS } from '../angioPilotQuestions.ts';
import { CMR_PILOT_QUESTIONS } from '../cmrPilotQuestions.ts';
import { CT_PILOT_QUESTIONS } from '../ctPilotQuestions.ts';
import { HAEMODYNAMICS_PILOT_QUESTIONS } from '../haemodynamicsPilotQuestions.ts';

import { ANGIO_EXPANSION_BATCH_01 } from './angioBatch01.ts';
import { ANGIO_EXPANSION_BATCH_02 } from './angioBatch02.ts';
import { ANGIO_EXPANSION_BATCH_03 } from './angioBatch03.ts';
import { ANGIO_EXPANSION_BATCH_04 } from './angioBatch04.ts';
import { ANGIO_EXPANSION_BATCH_05 } from './angioBatch05.ts';

import { CMR_EXPANSION_BATCH_01 } from './cmrBatch01.ts';
import { CMR_EXPANSION_BATCH_02 } from './cmrBatch02.ts';
import { CMR_EXPANSION_BATCH_03 } from './cmrBatch03.ts';

import { CT_EXPANSION_BATCH_01 } from './ctBatch01.ts';
import { CT_EXPANSION_BATCH_02 } from './ctBatch02.ts';
import { CT_EXPANSION_BATCH_03 } from './ctBatch03.ts';

import { HAEMO_EXPANSION_BATCH_01 } from './haemoBatch01.ts';
import { HAEMO_EXPANSION_BATCH_02 } from './haemoBatch02.ts';

import type { AngioPilotQuestionRecord } from '../../../src/types/angiography.ts';
import type { CmrPilotQuestionRecord } from '../../../src/types/cmr.ts';
import type { CtPilotQuestionRecord } from '../../../src/types/ct.ts';
import type { HaemodynamicPilotQuestion } from '../../../src/types/haemodynamics.ts';

export const ANGIO_EXPANSION_QUESTIONS: AngioPilotQuestionRecord[] = [
  ...ANGIO_EXPANSION_BATCH_01,
  ...ANGIO_EXPANSION_BATCH_02,
  ...ANGIO_EXPANSION_BATCH_03,
  ...ANGIO_EXPANSION_BATCH_04,
  ...ANGIO_EXPANSION_BATCH_05,
];

export const CMR_EXPANSION_QUESTIONS: CmrPilotQuestionRecord[] = [
  ...CMR_EXPANSION_BATCH_01,
  ...CMR_EXPANSION_BATCH_02,
  ...CMR_EXPANSION_BATCH_03,
];

export const CT_EXPANSION_QUESTIONS: CtPilotQuestionRecord[] = [
  ...CT_EXPANSION_BATCH_01,
  ...CT_EXPANSION_BATCH_02,
  ...CT_EXPANSION_BATCH_03,
];

export const HAEMO_EXPANSION_QUESTIONS: HaemodynamicPilotQuestion[] = [
  ...HAEMO_EXPANSION_BATCH_01,
  ...HAEMO_EXPANSION_BATCH_02,
];

export const ANGIO_FULL_BANK: AngioPilotQuestionRecord[] = [
  ...ANGIO_PILOT_QUESTIONS,
  ...ANGIO_EXPANSION_QUESTIONS,
];

export const CMR_FULL_BANK: CmrPilotQuestionRecord[] = [
  ...CMR_PILOT_QUESTIONS,
  ...CMR_EXPANSION_QUESTIONS,
];

export const CT_FULL_BANK: CtPilotQuestionRecord[] = [
  ...CT_PILOT_QUESTIONS,
  ...CT_EXPANSION_QUESTIONS,
];

export const HAEMO_FULL_BANK: HaemodynamicPilotQuestion[] = [
  ...HAEMODYNAMICS_PILOT_QUESTIONS,
  ...HAEMO_EXPANSION_QUESTIONS,
];

export function getPhase7DSummary() {
  return {
    angio: {
      pilot: ANGIO_PILOT_QUESTIONS.length,
      expansion: ANGIO_EXPANSION_QUESTIONS.length,
      total: ANGIO_FULL_BANK.length,
      target: 100,
    },
    cmr: {
      pilot: CMR_PILOT_QUESTIONS.length,
      expansion: CMR_EXPANSION_QUESTIONS.length,
      total: CMR_FULL_BANK.length,
      target: 75,
    },
    ct: {
      pilot: CT_PILOT_QUESTIONS.length,
      expansion: CT_EXPANSION_QUESTIONS.length,
      total: CT_FULL_BANK.length,
      target: 75,
    },
    haemodynamics: {
      pilot: HAEMODYNAMICS_PILOT_QUESTIONS.length,
      expansion: HAEMO_EXPANSION_QUESTIONS.length,
      total: HAEMO_FULL_BANK.length,
      target: 50,
    },
    expansionTotal:
      ANGIO_EXPANSION_QUESTIONS.length +
      CMR_EXPANSION_QUESTIONS.length +
      CT_EXPANSION_QUESTIONS.length +
      HAEMO_EXPANSION_QUESTIONS.length,
    combinedTotal:
      ANGIO_FULL_BANK.length +
      CMR_FULL_BANK.length +
      CT_FULL_BANK.length +
      HAEMO_FULL_BANK.length,
    combinedTarget: 300,
  };
}
