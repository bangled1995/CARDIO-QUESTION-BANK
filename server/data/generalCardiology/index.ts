/**
 * Protected Server-Side General Cardiology Question Bank Index (Phase 7A)
 *
 * Strictly server-only. NEVER import from src/ or expose in public/ or client bundles.
 * Aggregates all 42 repository-backed Phase 7A authoring batches (2,100 questions: GC-0001 to GC-2100).
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { GENERAL_CARDIOLOGY_BATCH_01A } from './batch01a.ts';
import { GENERAL_CARDIOLOGY_BATCH_01B } from './batch01b.ts';
import { GENERAL_CARDIOLOGY_BATCH_01C } from './batch01c.ts';
import { GENERAL_CARDIOLOGY_BATCH_01D } from './batch01d.ts';
import { GENERAL_CARDIOLOGY_BATCH_02A } from './batch02a.ts';
import { GENERAL_CARDIOLOGY_BATCH_02B } from './batch02b.ts';
import { GENERAL_CARDIOLOGY_BATCH_02C } from './batch02c.ts';
import { GENERAL_CARDIOLOGY_BATCH_02D } from './batch02d.ts';
import { GENERAL_CARDIOLOGY_BATCH_03A } from './batch03a.ts';
import { GENERAL_CARDIOLOGY_BATCH_03B } from './batch03b.ts';
import { GENERAL_CARDIOLOGY_BATCH_03C } from './batch03c.ts';
import { GENERAL_CARDIOLOGY_BATCH_03D } from './batch03d.ts';
import { GENERAL_CARDIOLOGY_BATCH_04A } from './batch04a.ts';
import { GENERAL_CARDIOLOGY_BATCH_04B } from './batch04b.ts';
import { GENERAL_CARDIOLOGY_BATCH_04C } from './batch04c.ts';
import { GENERAL_CARDIOLOGY_BATCH_04D } from './batch04d.ts';
import { GENERAL_CARDIOLOGY_BATCH_05A } from './batch05a.ts';
import { GENERAL_CARDIOLOGY_BATCH_05B } from './batch05b.ts';
import { GENERAL_CARDIOLOGY_BATCH_05C } from './batch05c.ts';
import { GENERAL_CARDIOLOGY_BATCH_05D } from './batch05d.ts';
import { GENERAL_CARDIOLOGY_BATCH_06A } from './batch06a.ts';
import { GENERAL_CARDIOLOGY_BATCH_06B } from './batch06b.ts';
import { GENERAL_CARDIOLOGY_BATCH_06C } from './batch06c.ts';
import { GENERAL_CARDIOLOGY_BATCH_06D } from './batch06d.ts';
import { GENERAL_CARDIOLOGY_BATCH_07A } from './batch07a.ts';
import { GENERAL_CARDIOLOGY_BATCH_07B } from './batch07b.ts';
import { GENERAL_CARDIOLOGY_BATCH_07C } from './batch07c.ts';
import { GENERAL_CARDIOLOGY_BATCH_07D } from './batch07d.ts';
import { GENERAL_CARDIOLOGY_BATCH_08A } from './batch08a.ts';
import { GENERAL_CARDIOLOGY_BATCH_08B } from './batch08b.ts';
import { GENERAL_CARDIOLOGY_BATCH_08C } from './batch08c.ts';
import { GENERAL_CARDIOLOGY_BATCH_08D } from './batch08d.ts';
import { GENERAL_CARDIOLOGY_BATCH_09A } from './batch09a.ts';
import { GENERAL_CARDIOLOGY_BATCH_09B } from './batch09b.ts';
import { GENERAL_CARDIOLOGY_BATCH_09C } from './batch09c.ts';
import { GENERAL_CARDIOLOGY_BATCH_09D } from './batch09d.ts';
import { GENERAL_CARDIOLOGY_BATCH_10A } from './batch10a.ts';
import { GENERAL_CARDIOLOGY_BATCH_10B } from './batch10b.ts';
import { GENERAL_CARDIOLOGY_BATCH_10C } from './batch10c.ts';
import { GENERAL_CARDIOLOGY_BATCH_10D } from './batch10d.ts';
import { GENERAL_CARDIOLOGY_BATCH_11A } from './batch11a.ts';
import { GENERAL_CARDIOLOGY_BATCH_11B } from './batch11b.ts';
import { GENERAL_CARDIOLOGY_BATCH_11C } from './batch11c.ts';
import { GENERAL_CARDIOLOGY_BATCH_11D } from './batch11d.ts';
import { GENERAL_CARDIOLOGY_BATCH_12A } from './batch12a.ts';
import { GENERAL_CARDIOLOGY_BATCH_12B } from './batch12b.ts';
import { GENERAL_CARDIOLOGY_BATCH_12C } from './batch12c.ts';
import { GENERAL_CARDIOLOGY_BATCH_12D } from './batch12d.ts';
import { GENERAL_CARDIOLOGY_BATCH_13A } from './batch13a.ts';
import { GENERAL_CARDIOLOGY_BATCH_13B } from './batch13b.ts';
import { GENERAL_CARDIOLOGY_BATCH_13C } from './batch13c.ts';
import { GENERAL_CARDIOLOGY_BATCH_13D } from './batch13d.ts';
import { GENERAL_CARDIOLOGY_BATCH_14A } from './batch14a.ts';
import { GENERAL_CARDIOLOGY_BATCH_14B } from './batch14b.ts';
import { GENERAL_CARDIOLOGY_BATCH_14C } from './batch14c.ts';
import { GENERAL_CARDIOLOGY_BATCH_14D } from './batch14d.ts';
import { GENERAL_CARDIOLOGY_BATCH_15A } from './batch15a.ts';
import { GENERAL_CARDIOLOGY_BATCH_15B } from './batch15b.ts';
import { GENERAL_CARDIOLOGY_BATCH_15C } from './batch15c.ts';
import { GENERAL_CARDIOLOGY_BATCH_15D } from './batch15d.ts';
import { GENERAL_CARDIOLOGY_BATCH_16A } from './batch16a.ts';
import { GENERAL_CARDIOLOGY_BATCH_16B } from './batch16b.ts';
import { GENERAL_CARDIOLOGY_BATCH_16C } from './batch16c.ts';
import { GENERAL_CARDIOLOGY_BATCH_16D } from './batch16d.ts';
import { GENERAL_CARDIOLOGY_BATCH_17A } from './batch17a.ts';
import { GENERAL_CARDIOLOGY_BATCH_17B } from './batch17b.ts';
import { GENERAL_CARDIOLOGY_BATCH_17C } from './batch17c.ts';
import { GENERAL_CARDIOLOGY_BATCH_17D } from './batch17d.ts';
import { GENERAL_CARDIOLOGY_BATCH_18A } from './batch18a.ts';
import { GENERAL_CARDIOLOGY_BATCH_18B } from './batch18b.ts';
import { GENERAL_CARDIOLOGY_BATCH_18C } from './batch18c.ts';
import { GENERAL_CARDIOLOGY_BATCH_18D } from './batch18d.ts';
import { GENERAL_CARDIOLOGY_BATCH_19A } from './batch19a.ts';
import { GENERAL_CARDIOLOGY_BATCH_19B } from './batch19b.ts';
import { GENERAL_CARDIOLOGY_BATCH_19C } from './batch19c.ts';
import { GENERAL_CARDIOLOGY_BATCH_19D } from './batch19d.ts';
import { GENERAL_CARDIOLOGY_BATCH_20A } from './batch20a.ts';
import { GENERAL_CARDIOLOGY_BATCH_20B } from './batch20b.ts';
import { GENERAL_CARDIOLOGY_BATCH_20C } from './batch20c.ts';
import { GENERAL_CARDIOLOGY_BATCH_20D } from './batch20d.ts';
import { GENERAL_CARDIOLOGY_BATCH_21A } from './batch21a.ts';
import { GENERAL_CARDIOLOGY_BATCH_21B } from './batch21b.ts';
import { GENERAL_CARDIOLOGY_BATCH_21C } from './batch21c.ts';
import { GENERAL_CARDIOLOGY_BATCH_21D } from './batch21d.ts';
import { GENERAL_CARDIOLOGY_BATCH_22A } from './batch22a.ts';
import { GENERAL_CARDIOLOGY_BATCH_22B } from './batch22b.ts';
import { GENERAL_CARDIOLOGY_BATCH_22C } from './batch22c.ts';
import { GENERAL_CARDIOLOGY_BATCH_22D } from './batch22d.ts';
import { GENERAL_CARDIOLOGY_BATCH_23A } from './batch23a.ts';
import { GENERAL_CARDIOLOGY_BATCH_23B } from './batch23b.ts';
import { GENERAL_CARDIOLOGY_BATCH_23C } from './batch23c.ts';
import { GENERAL_CARDIOLOGY_BATCH_23D } from './batch23d.ts';
import { GENERAL_CARDIOLOGY_BATCH_24A } from './batch24a.ts';
import { GENERAL_CARDIOLOGY_BATCH_24B } from './batch24b.ts';
import { GENERAL_CARDIOLOGY_BATCH_24C } from './batch24c.ts';
import { GENERAL_CARDIOLOGY_BATCH_24D } from './batch24d.ts';
import { GENERAL_CARDIOLOGY_BATCH_25A } from './batch25a.ts';
import { GENERAL_CARDIOLOGY_BATCH_25B } from './batch25b.ts';
import { GENERAL_CARDIOLOGY_BATCH_25C } from './batch25c.ts';
import { GENERAL_CARDIOLOGY_BATCH_25D } from './batch25d.ts';
import { GENERAL_CARDIOLOGY_BATCH_26A } from './batch26a.ts';
import { GENERAL_CARDIOLOGY_BATCH_26B } from './batch26b.ts';
import { GENERAL_CARDIOLOGY_BATCH_26C } from './batch26c.ts';
import { GENERAL_CARDIOLOGY_BATCH_26D } from './batch26d.ts';
import { GENERAL_CARDIOLOGY_BATCH_27A } from './batch27a.ts';
import { GENERAL_CARDIOLOGY_BATCH_27B } from './batch27b.ts';
import { GENERAL_CARDIOLOGY_BATCH_27C } from './batch27c.ts';
import { GENERAL_CARDIOLOGY_BATCH_27D } from './batch27d.ts';
import { GENERAL_CARDIOLOGY_BATCH_28A } from './batch28a.ts';
import { GENERAL_CARDIOLOGY_BATCH_28B } from './batch28b.ts';
import { GENERAL_CARDIOLOGY_BATCH_28C } from './batch28c.ts';
import { GENERAL_CARDIOLOGY_BATCH_28D } from './batch28d.ts';
import { GENERAL_CARDIOLOGY_BATCH_29A } from './batch29a.ts';
import { GENERAL_CARDIOLOGY_BATCH_29B } from './batch29b.ts';
import { GENERAL_CARDIOLOGY_BATCH_29C } from './batch29c.ts';
import { GENERAL_CARDIOLOGY_BATCH_29D } from './batch29d.ts';
import { GENERAL_CARDIOLOGY_BATCH_30A } from './batch30a.ts';
import { GENERAL_CARDIOLOGY_BATCH_30B } from './batch30b.ts';
import { GENERAL_CARDIOLOGY_BATCH_30C } from './batch30c.ts';
import { GENERAL_CARDIOLOGY_BATCH_30D } from './batch30d.ts';
import { BATCH_31A_QUESTIONS } from './batch31a.ts';
import { BATCH_31B_QUESTIONS } from './batch31b.ts';
import { BATCH_31C_QUESTIONS } from './batch31c.ts';
import { BATCH_31D_QUESTIONS } from './batch31d.ts';
import { BATCH_32A_QUESTIONS } from './batch32a.ts';
import { BATCH_32B_QUESTIONS } from './batch32b.ts';
import { BATCH_32C_QUESTIONS } from './batch32c.ts';
import { BATCH_32D_QUESTIONS } from './batch32d.ts';
import { BATCH_33A_QUESTIONS } from './batch33a.ts';
import { BATCH_33B_QUESTIONS } from './batch33b.ts';
import { BATCH_33C_QUESTIONS } from './batch33c.ts';
import { BATCH_33D_QUESTIONS } from './batch33d.ts';
import { BATCH_34A_QUESTIONS } from './batch34a.ts';
import { BATCH_34B_QUESTIONS } from './batch34b.ts';
import { BATCH_34C_QUESTIONS } from './batch34c.ts';
import { BATCH_34D_QUESTIONS } from './batch34d.ts';
import { BATCH_35A_QUESTIONS } from './batch35a.ts';
import { BATCH_35B_QUESTIONS } from './batch35b.ts';
import { BATCH_35C_QUESTIONS } from './batch35c.ts';
import { BATCH_35D_QUESTIONS } from './batch35d.ts';
import { BATCH_36A_QUESTIONS } from './batch36a.ts';
import { BATCH_36B_QUESTIONS } from './batch36b.ts';
import { BATCH_36C_QUESTIONS } from './batch36c.ts';
import { BATCH_36D_QUESTIONS } from './batch36d.ts';
import { BATCH_37A_QUESTIONS } from './batch37a.ts';
import { BATCH_37B_QUESTIONS } from './batch37b.ts';
import { BATCH_37C_QUESTIONS } from './batch37c.ts';
import { BATCH_37D_QUESTIONS } from './batch37d.ts';
import { BATCH_38A_QUESTIONS } from './batch38a.ts';
import { BATCH_38B_QUESTIONS } from './batch38b.ts';
import { BATCH_38C_QUESTIONS } from './batch38c.ts';
import { BATCH_38D_QUESTIONS } from './batch38d.ts';
import { BATCH_39A_QUESTIONS } from './batch39a.ts';
import { BATCH_39B_QUESTIONS } from './batch39b.ts';
import { BATCH_39C_QUESTIONS } from './batch39c.ts';
import { BATCH_39D_QUESTIONS } from './batch39d.ts';
import { BATCH_40A_QUESTIONS } from './batch40a.ts';
import { BATCH_40B_QUESTIONS } from './batch40b.ts';
import { BATCH_40C_QUESTIONS } from './batch40c.ts';
import { BATCH_40D_QUESTIONS } from './batch40d.ts';
import { BATCH_41A_QUESTIONS } from './batch41a.ts';
import { BATCH_41B_QUESTIONS } from './batch41b.ts';
import { BATCH_41C_QUESTIONS } from './batch41c.ts';
import { BATCH_41D_QUESTIONS } from './batch41d.ts';
import { BATCH_42A_QUESTIONS } from './batch42a.ts';
import { BATCH_42B_QUESTIONS } from './batch42b.ts';
import { BATCH_42C_QUESTIONS } from './batch42c.ts';
import { BATCH_42D_QUESTIONS } from './batch42d.ts';

export interface GeneralCardiologyBatchDescriptor {
  batchId: string;
  label: string;
  startId: string;
  endId: string;
  targetCount: number;
  authoredCount: number;
  completedAtIso: string;
  sourceFiles: string[];
  questionIds: string[];
}

const BATCH_01_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_01A,
  ...GENERAL_CARDIOLOGY_BATCH_01B,
  ...GENERAL_CARDIOLOGY_BATCH_01C,
  ...GENERAL_CARDIOLOGY_BATCH_01D,
];

const BATCH_02_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_02A,
  ...GENERAL_CARDIOLOGY_BATCH_02B,
  ...GENERAL_CARDIOLOGY_BATCH_02C,
  ...GENERAL_CARDIOLOGY_BATCH_02D,
];

const BATCH_03_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_03A,
  ...GENERAL_CARDIOLOGY_BATCH_03B,
  ...GENERAL_CARDIOLOGY_BATCH_03C,
  ...GENERAL_CARDIOLOGY_BATCH_03D,
];

const BATCH_04_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_04A,
  ...GENERAL_CARDIOLOGY_BATCH_04B,
  ...GENERAL_CARDIOLOGY_BATCH_04C,
  ...GENERAL_CARDIOLOGY_BATCH_04D,
];

const BATCH_05_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_05A,
  ...GENERAL_CARDIOLOGY_BATCH_05B,
  ...GENERAL_CARDIOLOGY_BATCH_05C,
  ...GENERAL_CARDIOLOGY_BATCH_05D,
];

const BATCH_06_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_06A,
  ...GENERAL_CARDIOLOGY_BATCH_06B,
  ...GENERAL_CARDIOLOGY_BATCH_06C,
  ...GENERAL_CARDIOLOGY_BATCH_06D,
];

const BATCH_07_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_07A,
  ...GENERAL_CARDIOLOGY_BATCH_07B,
  ...GENERAL_CARDIOLOGY_BATCH_07C,
  ...GENERAL_CARDIOLOGY_BATCH_07D,
];

const BATCH_08_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_08A,
  ...GENERAL_CARDIOLOGY_BATCH_08B,
  ...GENERAL_CARDIOLOGY_BATCH_08C,
  ...GENERAL_CARDIOLOGY_BATCH_08D,
];

const BATCH_09_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_09A,
  ...GENERAL_CARDIOLOGY_BATCH_09B,
  ...GENERAL_CARDIOLOGY_BATCH_09C,
  ...GENERAL_CARDIOLOGY_BATCH_09D,
];

const BATCH_10_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_10A,
  ...GENERAL_CARDIOLOGY_BATCH_10B,
  ...GENERAL_CARDIOLOGY_BATCH_10C,
  ...GENERAL_CARDIOLOGY_BATCH_10D,
];

const BATCH_11_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_11A,
  ...GENERAL_CARDIOLOGY_BATCH_11B,
  ...GENERAL_CARDIOLOGY_BATCH_11C,
  ...GENERAL_CARDIOLOGY_BATCH_11D,
];

const BATCH_12_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_12A,
  ...GENERAL_CARDIOLOGY_BATCH_12B,
  ...GENERAL_CARDIOLOGY_BATCH_12C,
  ...GENERAL_CARDIOLOGY_BATCH_12D,
];

const BATCH_13_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_13A,
  ...GENERAL_CARDIOLOGY_BATCH_13B,
  ...GENERAL_CARDIOLOGY_BATCH_13C,
  ...GENERAL_CARDIOLOGY_BATCH_13D,
];

const BATCH_14_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_14A,
  ...GENERAL_CARDIOLOGY_BATCH_14B,
  ...GENERAL_CARDIOLOGY_BATCH_14C,
  ...GENERAL_CARDIOLOGY_BATCH_14D,
];

const BATCH_15_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_15A,
  ...GENERAL_CARDIOLOGY_BATCH_15B,
  ...GENERAL_CARDIOLOGY_BATCH_15C,
  ...GENERAL_CARDIOLOGY_BATCH_15D,
];

const BATCH_16_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_16A,
  ...GENERAL_CARDIOLOGY_BATCH_16B,
  ...GENERAL_CARDIOLOGY_BATCH_16C,
  ...GENERAL_CARDIOLOGY_BATCH_16D,
];

const BATCH_17_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_17A,
  ...GENERAL_CARDIOLOGY_BATCH_17B,
  ...GENERAL_CARDIOLOGY_BATCH_17C,
  ...GENERAL_CARDIOLOGY_BATCH_17D,
];

const BATCH_18_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_18A,
  ...GENERAL_CARDIOLOGY_BATCH_18B,
  ...GENERAL_CARDIOLOGY_BATCH_18C,
  ...GENERAL_CARDIOLOGY_BATCH_18D,
];

const BATCH_19_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_19A,
  ...GENERAL_CARDIOLOGY_BATCH_19B,
  ...GENERAL_CARDIOLOGY_BATCH_19C,
  ...GENERAL_CARDIOLOGY_BATCH_19D,
];

const BATCH_20_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_20A,
  ...GENERAL_CARDIOLOGY_BATCH_20B,
  ...GENERAL_CARDIOLOGY_BATCH_20C,
  ...GENERAL_CARDIOLOGY_BATCH_20D,
];

const BATCH_21_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_21A,
  ...GENERAL_CARDIOLOGY_BATCH_21B,
  ...GENERAL_CARDIOLOGY_BATCH_21C,
  ...GENERAL_CARDIOLOGY_BATCH_21D,
];

const BATCH_22_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_22A,
  ...GENERAL_CARDIOLOGY_BATCH_22B,
  ...GENERAL_CARDIOLOGY_BATCH_22C,
  ...GENERAL_CARDIOLOGY_BATCH_22D,
];

const BATCH_23_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_23A,
  ...GENERAL_CARDIOLOGY_BATCH_23B,
  ...GENERAL_CARDIOLOGY_BATCH_23C,
  ...GENERAL_CARDIOLOGY_BATCH_23D,
];

const BATCH_24_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_24A,
  ...GENERAL_CARDIOLOGY_BATCH_24B,
  ...GENERAL_CARDIOLOGY_BATCH_24C,
  ...GENERAL_CARDIOLOGY_BATCH_24D,
];

const BATCH_25_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_25A,
  ...GENERAL_CARDIOLOGY_BATCH_25B,
  ...GENERAL_CARDIOLOGY_BATCH_25C,
  ...GENERAL_CARDIOLOGY_BATCH_25D,
];

const BATCH_26_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_26A,
  ...GENERAL_CARDIOLOGY_BATCH_26B,
  ...GENERAL_CARDIOLOGY_BATCH_26C,
  ...GENERAL_CARDIOLOGY_BATCH_26D,
];

const BATCH_27_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_27A,
  ...GENERAL_CARDIOLOGY_BATCH_27B,
  ...GENERAL_CARDIOLOGY_BATCH_27C,
  ...GENERAL_CARDIOLOGY_BATCH_27D,
];

const BATCH_28_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_28A,
  ...GENERAL_CARDIOLOGY_BATCH_28B,
  ...GENERAL_CARDIOLOGY_BATCH_28C,
  ...GENERAL_CARDIOLOGY_BATCH_28D,
];

const BATCH_29_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_29A,
  ...GENERAL_CARDIOLOGY_BATCH_29B,
  ...GENERAL_CARDIOLOGY_BATCH_29C,
  ...GENERAL_CARDIOLOGY_BATCH_29D,
];

const BATCH_30_QUESTIONS: CardiologyQuestion[] = [
  ...GENERAL_CARDIOLOGY_BATCH_30A,
  ...GENERAL_CARDIOLOGY_BATCH_30B,
  ...GENERAL_CARDIOLOGY_BATCH_30C,
  ...GENERAL_CARDIOLOGY_BATCH_30D,
];

const BATCH_31_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_31A_QUESTIONS,
  ...BATCH_31B_QUESTIONS,
  ...BATCH_31C_QUESTIONS,
  ...BATCH_31D_QUESTIONS,
];

const BATCH_32_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_32A_QUESTIONS,
  ...BATCH_32B_QUESTIONS,
  ...BATCH_32C_QUESTIONS,
  ...BATCH_32D_QUESTIONS,
];

const BATCH_33_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_33A_QUESTIONS,
  ...BATCH_33B_QUESTIONS,
  ...BATCH_33C_QUESTIONS,
  ...BATCH_33D_QUESTIONS,
];

const BATCH_34_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_34A_QUESTIONS,
  ...BATCH_34B_QUESTIONS,
  ...BATCH_34C_QUESTIONS,
  ...BATCH_34D_QUESTIONS,
];

const BATCH_35_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_35A_QUESTIONS,
  ...BATCH_35B_QUESTIONS,
  ...BATCH_35C_QUESTIONS,
  ...BATCH_35D_QUESTIONS,
];

const BATCH_36_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_36A_QUESTIONS,
  ...BATCH_36B_QUESTIONS,
  ...BATCH_36C_QUESTIONS,
  ...BATCH_36D_QUESTIONS,
];

const BATCH_37_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_37A_QUESTIONS,
  ...BATCH_37B_QUESTIONS,
  ...BATCH_37C_QUESTIONS,
  ...BATCH_37D_QUESTIONS,
];

const BATCH_38_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_38A_QUESTIONS,
  ...BATCH_38B_QUESTIONS,
  ...BATCH_38C_QUESTIONS,
  ...BATCH_38D_QUESTIONS,
];

const BATCH_39_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_39A_QUESTIONS,
  ...BATCH_39B_QUESTIONS,
  ...BATCH_39C_QUESTIONS,
  ...BATCH_39D_QUESTIONS,
];

const BATCH_40_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_40A_QUESTIONS,
  ...BATCH_40B_QUESTIONS,
  ...BATCH_40C_QUESTIONS,
  ...BATCH_40D_QUESTIONS,
];

const BATCH_41_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_41A_QUESTIONS,
  ...BATCH_41B_QUESTIONS,
  ...BATCH_41C_QUESTIONS,
  ...BATCH_41D_QUESTIONS,
];

const BATCH_42_QUESTIONS: CardiologyQuestion[] = [
  ...BATCH_42A_QUESTIONS,
  ...BATCH_42B_QUESTIONS,
  ...BATCH_42C_QUESTIONS,
  ...BATCH_42D_QUESTIONS,
];

export const GENERAL_CARDIOLOGY_QUESTION_BANK: CardiologyQuestion[] = [
  ...BATCH_01_QUESTIONS,
  ...BATCH_02_QUESTIONS,
  ...BATCH_03_QUESTIONS,
  ...BATCH_04_QUESTIONS,
  ...BATCH_05_QUESTIONS,
  ...BATCH_06_QUESTIONS,
  ...BATCH_07_QUESTIONS,
  ...BATCH_08_QUESTIONS,
  ...BATCH_09_QUESTIONS,
  ...BATCH_10_QUESTIONS,
  ...BATCH_11_QUESTIONS,
  ...BATCH_12_QUESTIONS,
  ...BATCH_13_QUESTIONS,
  ...BATCH_14_QUESTIONS,
  ...BATCH_15_QUESTIONS,
  ...BATCH_16_QUESTIONS,
  ...BATCH_17_QUESTIONS,
  ...BATCH_18_QUESTIONS,
  ...BATCH_19_QUESTIONS,
  ...BATCH_20_QUESTIONS,
  ...BATCH_21_QUESTIONS,
  ...BATCH_22_QUESTIONS,
  ...BATCH_23_QUESTIONS,
  ...BATCH_24_QUESTIONS,
  ...BATCH_25_QUESTIONS,
  ...BATCH_26_QUESTIONS,
  ...BATCH_27_QUESTIONS,
  ...BATCH_28_QUESTIONS,
  ...BATCH_29_QUESTIONS,
  ...BATCH_30_QUESTIONS,
  ...BATCH_31_QUESTIONS,
  ...BATCH_32_QUESTIONS,
  ...BATCH_33_QUESTIONS,
  ...BATCH_34_QUESTIONS,
  ...BATCH_35_QUESTIONS,
  ...BATCH_36_QUESTIONS,
  ...BATCH_37_QUESTIONS,
  ...BATCH_38_QUESTIONS,
  ...BATCH_39_QUESTIONS,
  ...BATCH_40_QUESTIONS,
  ...BATCH_41_QUESTIONS,
  ...BATCH_42_QUESTIONS,
];

export const GENERAL_CARDIOLOGY_BATCH_METADATA: GeneralCardiologyBatchDescriptor[] = [
  {
    batchId: 'phase-7a-batch-01',
    label: 'Phase 7A Batch 1 (GC-0001 to GC-0050)',
    startId: 'GC-0001',
    endId: 'GC-0050',
    targetCount: 50,
    authoredCount: BATCH_01_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch01a.ts',
      'server/data/generalCardiology/batch01b.ts',
      'server/data/generalCardiology/batch01c.ts',
      'server/data/generalCardiology/batch01d.ts',
    ],
    questionIds: BATCH_01_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-02',
    label: 'Phase 7A Batch 2 (GC-0051 to GC-0100)',
    startId: 'GC-0051',
    endId: 'GC-0100',
    targetCount: 50,
    authoredCount: BATCH_02_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch02a.ts',
      'server/data/generalCardiology/batch02b.ts',
      'server/data/generalCardiology/batch02c.ts',
      'server/data/generalCardiology/batch02d.ts',
    ],
    questionIds: BATCH_02_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-03',
    label: 'Phase 7A Batch 3 (GC-0101 to GC-0150)',
    startId: 'GC-0101',
    endId: 'GC-0150',
    targetCount: 50,
    authoredCount: BATCH_03_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch03a.ts',
      'server/data/generalCardiology/batch03b.ts',
      'server/data/generalCardiology/batch03c.ts',
      'server/data/generalCardiology/batch03d.ts',
    ],
    questionIds: BATCH_03_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-04',
    label: 'Phase 7A Batch 4 (GC-0151 to GC-0200)',
    startId: 'GC-0151',
    endId: 'GC-0200',
    targetCount: 50,
    authoredCount: BATCH_04_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch04a.ts',
      'server/data/generalCardiology/batch04b.ts',
      'server/data/generalCardiology/batch04c.ts',
      'server/data/generalCardiology/batch04d.ts',
    ],
    questionIds: BATCH_04_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-05',
    label: 'Phase 7A Batch 5 (GC-0201 to GC-0250)',
    startId: 'GC-0201',
    endId: 'GC-0250',
    targetCount: 50,
    authoredCount: BATCH_05_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch05a.ts',
      'server/data/generalCardiology/batch05b.ts',
      'server/data/generalCardiology/batch05c.ts',
      'server/data/generalCardiology/batch05d.ts',
    ],
    questionIds: BATCH_05_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-06',
    label: 'Phase 7A Batch 6 (GC-0251 to GC-0300)',
    startId: 'GC-0251',
    endId: 'GC-0300',
    targetCount: 50,
    authoredCount: BATCH_06_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch06a.ts',
      'server/data/generalCardiology/batch06b.ts',
      'server/data/generalCardiology/batch06c.ts',
      'server/data/generalCardiology/batch06d.ts',
    ],
    questionIds: BATCH_06_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-07',
    label: 'Phase 7A Batch 7 (GC-0301 to GC-0350)',
    startId: 'GC-0301',
    endId: 'GC-0350',
    targetCount: 50,
    authoredCount: BATCH_07_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch07a.ts',
      'server/data/generalCardiology/batch07b.ts',
      'server/data/generalCardiology/batch07c.ts',
      'server/data/generalCardiology/batch07d.ts',
    ],
    questionIds: BATCH_07_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-08',
    label: 'Phase 7A Batch 8 (GC-0351 to GC-0400)',
    startId: 'GC-0351',
    endId: 'GC-0400',
    targetCount: 50,
    authoredCount: BATCH_08_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch08a.ts',
      'server/data/generalCardiology/batch08b.ts',
      'server/data/generalCardiology/batch08c.ts',
      'server/data/generalCardiology/batch08d.ts',
    ],
    questionIds: BATCH_08_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-09',
    label: 'Phase 7A Batch 9 (GC-0401 to GC-0450)',
    startId: 'GC-0401',
    endId: 'GC-0450',
    targetCount: 50,
    authoredCount: BATCH_09_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch09a.ts',
      'server/data/generalCardiology/batch09b.ts',
      'server/data/generalCardiology/batch09c.ts',
      'server/data/generalCardiology/batch09d.ts',
    ],
    questionIds: BATCH_09_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-10',
    label: 'Phase 7A Batch 10 (GC-0451 to GC-0500)',
    startId: 'GC-0451',
    endId: 'GC-0500',
    targetCount: 50,
    authoredCount: BATCH_10_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch10a.ts',
      'server/data/generalCardiology/batch10b.ts',
      'server/data/generalCardiology/batch10c.ts',
      'server/data/generalCardiology/batch10d.ts',
    ],
    questionIds: BATCH_10_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-11',
    label: 'Phase 7A Batch 11 (GC-0501 to GC-0550)',
    startId: 'GC-0501',
    endId: 'GC-0550',
    targetCount: 50,
    authoredCount: BATCH_11_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch11a.ts',
      'server/data/generalCardiology/batch11b.ts',
      'server/data/generalCardiology/batch11c.ts',
      'server/data/generalCardiology/batch11d.ts',
    ],
    questionIds: BATCH_11_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-12',
    label: 'Phase 7A Batch 12 (GC-0551 to GC-0600)',
    startId: 'GC-0551',
    endId: 'GC-0600',
    targetCount: 50,
    authoredCount: BATCH_12_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch12a.ts',
      'server/data/generalCardiology/batch12b.ts',
      'server/data/generalCardiology/batch12c.ts',
      'server/data/generalCardiology/batch12d.ts',
    ],
    questionIds: BATCH_12_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-13',
    label: 'Phase 7A Batch 13 (GC-0601 to GC-0650)',
    startId: 'GC-0601',
    endId: 'GC-0650',
    targetCount: 50,
    authoredCount: BATCH_13_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch13a.ts',
      'server/data/generalCardiology/batch13b.ts',
      'server/data/generalCardiology/batch13c.ts',
      'server/data/generalCardiology/batch13d.ts',
    ],
    questionIds: BATCH_13_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-14',
    label: 'Phase 7A Batch 14 (GC-0651 to GC-0700)',
    startId: 'GC-0651',
    endId: 'GC-0700',
    targetCount: 50,
    authoredCount: BATCH_14_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch14a.ts',
      'server/data/generalCardiology/batch14b.ts',
      'server/data/generalCardiology/batch14c.ts',
      'server/data/generalCardiology/batch14d.ts',
    ],
    questionIds: BATCH_14_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-15',
    label: 'Phase 7A Batch 15 (GC-0701 to GC-0750)',
    startId: 'GC-0701',
    endId: 'GC-0750',
    targetCount: 50,
    authoredCount: BATCH_15_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch15a.ts',
      'server/data/generalCardiology/batch15b.ts',
      'server/data/generalCardiology/batch15c.ts',
      'server/data/generalCardiology/batch15d.ts',
    ],
    questionIds: BATCH_15_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-16',
    label: 'Phase 7A Batch 16 (GC-0751 to GC-0800)',
    startId: 'GC-0751',
    endId: 'GC-0800',
    targetCount: 50,
    authoredCount: BATCH_16_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch16a.ts',
      'server/data/generalCardiology/batch16b.ts',
      'server/data/generalCardiology/batch16c.ts',
      'server/data/generalCardiology/batch16d.ts',
    ],
    questionIds: BATCH_16_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-17',
    label: 'Phase 7A Batch 17 (GC-0801 to GC-0850)',
    startId: 'GC-0801',
    endId: 'GC-0850',
    targetCount: 50,
    authoredCount: BATCH_17_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch17a.ts',
      'server/data/generalCardiology/batch17b.ts',
      'server/data/generalCardiology/batch17c.ts',
      'server/data/generalCardiology/batch17d.ts',
    ],
    questionIds: BATCH_17_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-18',
    label: 'Phase 7A Batch 18 (GC-0851 to GC-0900)',
    startId: 'GC-0851',
    endId: 'GC-0900',
    targetCount: 50,
    authoredCount: BATCH_18_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch18a.ts',
      'server/data/generalCardiology/batch18b.ts',
      'server/data/generalCardiology/batch18c.ts',
      'server/data/generalCardiology/batch18d.ts',
    ],
    questionIds: BATCH_18_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-19',
    label: 'Phase 7A Batch 19 (GC-0901 to GC-0950)',
    startId: 'GC-0901',
    endId: 'GC-0950',
    targetCount: 50,
    authoredCount: BATCH_19_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch19a.ts',
      'server/data/generalCardiology/batch19b.ts',
      'server/data/generalCardiology/batch19c.ts',
      'server/data/generalCardiology/batch19d.ts',
    ],
    questionIds: BATCH_19_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-20',
    label: 'Phase 7A Batch 20 (GC-0951 to GC-1000)',
    startId: 'GC-0951',
    endId: 'GC-1000',
    targetCount: 50,
    authoredCount: BATCH_20_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch20a.ts',
      'server/data/generalCardiology/batch20b.ts',
      'server/data/generalCardiology/batch20c.ts',
      'server/data/generalCardiology/batch20d.ts',
    ],
    questionIds: BATCH_20_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-21',
    label: 'Phase 7A Batch 21 (GC-1001 to GC-1050)',
    startId: 'GC-1001',
    endId: 'GC-1050',
    targetCount: 50,
    authoredCount: BATCH_21_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch21a.ts',
      'server/data/generalCardiology/batch21b.ts',
      'server/data/generalCardiology/batch21c.ts',
      'server/data/generalCardiology/batch21d.ts',
    ],
    questionIds: BATCH_21_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-22',
    label: 'Phase 7A Batch 22 (GC-1051 to GC-1100)',
    startId: 'GC-1051',
    endId: 'GC-1100',
    targetCount: 50,
    authoredCount: BATCH_22_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch22a.ts',
      'server/data/generalCardiology/batch22b.ts',
      'server/data/generalCardiology/batch22c.ts',
      'server/data/generalCardiology/batch22d.ts',
    ],
    questionIds: BATCH_22_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-23',
    label: 'Phase 7A Batch 23 (GC-1101 to GC-1150)',
    startId: 'GC-1101',
    endId: 'GC-1150',
    targetCount: 50,
    authoredCount: BATCH_23_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch23a.ts',
      'server/data/generalCardiology/batch23b.ts',
      'server/data/generalCardiology/batch23c.ts',
      'server/data/generalCardiology/batch23d.ts',
    ],
    questionIds: BATCH_23_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-24',
    label: 'Phase 7A Batch 24 (GC-1151 to GC-1200)',
    startId: 'GC-1151',
    endId: 'GC-1200',
    targetCount: 50,
    authoredCount: BATCH_24_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch24a.ts',
      'server/data/generalCardiology/batch24b.ts',
      'server/data/generalCardiology/batch24c.ts',
      'server/data/generalCardiology/batch24d.ts',
    ],
    questionIds: BATCH_24_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-25',
    label: 'Phase 7A Batch 25 (GC-1201 to GC-1250)',
    startId: 'GC-1201',
    endId: 'GC-1250',
    targetCount: 50,
    authoredCount: BATCH_25_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch25a.ts',
      'server/data/generalCardiology/batch25b.ts',
      'server/data/generalCardiology/batch25c.ts',
      'server/data/generalCardiology/batch25d.ts',
    ],
    questionIds: BATCH_25_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-26',
    label: 'Phase 7A Batch 26 (GC-1251 to GC-1300)',
    startId: 'GC-1251',
    endId: 'GC-1300',
    targetCount: 50,
    authoredCount: BATCH_26_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch26a.ts',
      'server/data/generalCardiology/batch26b.ts',
      'server/data/generalCardiology/batch26c.ts',
      'server/data/generalCardiology/batch26d.ts',
    ],
    questionIds: BATCH_26_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-27',
    label: 'Phase 7A Batch 27 (GC-1301 to GC-1350)',
    startId: 'GC-1301',
    endId: 'GC-1350',
    targetCount: 50,
    authoredCount: BATCH_27_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch27a.ts',
      'server/data/generalCardiology/batch27b.ts',
      'server/data/generalCardiology/batch27c.ts',
      'server/data/generalCardiology/batch27d.ts',
    ],
    questionIds: BATCH_27_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-28',
    label: 'Phase 7A Batch 28 (GC-1351 to GC-1400)',
    startId: 'GC-1351',
    endId: 'GC-1400',
    targetCount: 50,
    authoredCount: BATCH_28_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch28a.ts',
      'server/data/generalCardiology/batch28b.ts',
      'server/data/generalCardiology/batch28c.ts',
      'server/data/generalCardiology/batch28d.ts',
    ],
    questionIds: BATCH_28_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-29',
    label: 'Phase 7A Batch 29 (GC-1401 to GC-1450)',
    startId: 'GC-1401',
    endId: 'GC-1450',
    targetCount: 50,
    authoredCount: BATCH_29_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch29a.ts',
      'server/data/generalCardiology/batch29b.ts',
      'server/data/generalCardiology/batch29c.ts',
      'server/data/generalCardiology/batch29d.ts',
    ],
    questionIds: BATCH_29_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-30',
    label: 'Phase 7A Batch 30 (GC-1451 to GC-1500)',
    startId: 'GC-1451',
    endId: 'GC-1500',
    targetCount: 50,
    authoredCount: BATCH_30_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch30a.ts',
      'server/data/generalCardiology/batch30b.ts',
      'server/data/generalCardiology/batch30c.ts',
      'server/data/generalCardiology/batch30d.ts',
    ],
    questionIds: BATCH_30_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-31',
    label: 'Phase 7A Batch 31 (GC-1501 to GC-1550)',
    startId: 'GC-1501',
    endId: 'GC-1550',
    targetCount: 50,
    authoredCount: BATCH_31_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch31a.ts',
      'server/data/generalCardiology/batch31b.ts',
      'server/data/generalCardiology/batch31c.ts',
      'server/data/generalCardiology/batch31d.ts',
    ],
    questionIds: BATCH_31_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-32',
    label: 'Phase 7A Batch 32 (GC-1551 to GC-1600)',
    startId: 'GC-1551',
    endId: 'GC-1600',
    targetCount: 50,
    authoredCount: BATCH_32_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch32a.ts',
      'server/data/generalCardiology/batch32b.ts',
      'server/data/generalCardiology/batch32c.ts',
      'server/data/generalCardiology/batch32d.ts',
    ],
    questionIds: BATCH_32_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-33',
    label: 'Phase 7A Batch 33 (GC-1601 to GC-1650)',
    startId: 'GC-1601',
    endId: 'GC-1650',
    targetCount: 50,
    authoredCount: BATCH_33_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch33a.ts',
      'server/data/generalCardiology/batch33b.ts',
      'server/data/generalCardiology/batch33c.ts',
      'server/data/generalCardiology/batch33d.ts',
    ],
    questionIds: BATCH_33_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-34',
    label: 'Phase 7A Batch 34 (GC-1651 to GC-1700)',
    startId: 'GC-1651',
    endId: 'GC-1700',
    targetCount: 50,
    authoredCount: BATCH_34_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch34a.ts',
      'server/data/generalCardiology/batch34b.ts',
      'server/data/generalCardiology/batch34c.ts',
      'server/data/generalCardiology/batch34d.ts',
    ],
    questionIds: BATCH_34_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-35',
    label: 'Phase 7A Batch 35 (GC-1701 to GC-1750)',
    startId: 'GC-1701',
    endId: 'GC-1750',
    targetCount: 50,
    authoredCount: BATCH_35_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch35a.ts',
      'server/data/generalCardiology/batch35b.ts',
      'server/data/generalCardiology/batch35c.ts',
      'server/data/generalCardiology/batch35d.ts',
    ],
    questionIds: BATCH_35_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-36',
    label: 'Phase 7A Batch 36 (GC-1751 to GC-1800)',
    startId: 'GC-1751',
    endId: 'GC-1800',
    targetCount: 50,
    authoredCount: BATCH_36_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch36a.ts',
      'server/data/generalCardiology/batch36b.ts',
      'server/data/generalCardiology/batch36c.ts',
      'server/data/generalCardiology/batch36d.ts',
    ],
    questionIds: BATCH_36_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-37',
    label: 'Phase 7A Batch 37 (GC-1801 to GC-1850)',
    startId: 'GC-1801',
    endId: 'GC-1850',
    targetCount: 50,
    authoredCount: BATCH_37_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch37a.ts',
      'server/data/generalCardiology/batch37b.ts',
      'server/data/generalCardiology/batch37c.ts',
      'server/data/generalCardiology/batch37d.ts',
    ],
    questionIds: BATCH_37_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-38',
    label: 'Phase 7A Batch 38 (GC-1851 to GC-1900)',
    startId: 'GC-1851',
    endId: 'GC-1900',
    targetCount: 50,
    authoredCount: BATCH_38_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch38a.ts',
      'server/data/generalCardiology/batch38b.ts',
      'server/data/generalCardiology/batch38c.ts',
      'server/data/generalCardiology/batch38d.ts',
    ],
    questionIds: BATCH_38_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-39',
    label: 'Phase 7A Batch 39 (GC-1901 to GC-1950)',
    startId: 'GC-1901',
    endId: 'GC-1950',
    targetCount: 50,
    authoredCount: BATCH_39_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch39a.ts',
      'server/data/generalCardiology/batch39b.ts',
      'server/data/generalCardiology/batch39c.ts',
      'server/data/generalCardiology/batch39d.ts',
    ],
    questionIds: BATCH_39_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-40',
    label: 'Phase 7A Batch 40 (GC-1951 to GC-2000)',
    startId: 'GC-1951',
    endId: 'GC-2000',
    targetCount: 50,
    authoredCount: BATCH_40_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch40a.ts',
      'server/data/generalCardiology/batch40b.ts',
      'server/data/generalCardiology/batch40c.ts',
      'server/data/generalCardiology/batch40d.ts',
    ],
    questionIds: BATCH_40_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-41',
    label: 'Phase 7A Batch 41 (GC-2001 to GC-2050)',
    startId: 'GC-2001',
    endId: 'GC-2050',
    targetCount: 50,
    authoredCount: BATCH_41_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch41a.ts',
      'server/data/generalCardiology/batch41b.ts',
      'server/data/generalCardiology/batch41c.ts',
      'server/data/generalCardiology/batch41d.ts',
    ],
    questionIds: BATCH_41_QUESTIONS.map((q) => q.id),
  },
  {
    batchId: 'phase-7a-batch-42',
    label: 'Phase 7A Batch 42 (GC-2051 to GC-2100)',
    startId: 'GC-2051',
    endId: 'GC-2100',
    targetCount: 50,
    authoredCount: BATCH_42_QUESTIONS.length,
    completedAtIso: '2026-12-05T12:00:00.000Z',
    sourceFiles: [
      'server/data/generalCardiology/batch42a.ts',
      'server/data/generalCardiology/batch42b.ts',
      'server/data/generalCardiology/batch42c.ts',
      'server/data/generalCardiology/batch42d.ts',
    ],
    questionIds: BATCH_42_QUESTIONS.map((q) => q.id),
  },
];
