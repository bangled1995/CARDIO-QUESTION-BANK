import { ECG_PILOT_QUESTION_DRAFTS } from '../../../src/data/ecgPilotQuestionDrafts.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';
import { ECG_EXPANSION_BATCH_01 } from './batch01.ts';
import { ECG_EXPANSION_BATCH_02 } from './batch02.ts';
import { ECG_EXPANSION_BATCH_03 } from './batch03.ts';
import { ECG_EXPANSION_BATCH_04 } from './batch04.ts';
import { ECG_EXPANSION_BATCH_05 } from './batch05.ts';
import { ECG_EXPANSION_BATCH_06 } from './batch06.ts';
import { ECG_EXPANSION_BATCH_07 } from './batch07.ts';
import { ECG_EXPANSION_BATCH_08 } from './batch08.ts';
import { ECG_EXPANSION_BATCH_09 } from './batch09.ts';
import { ECG_EXPANSION_BATCH_10 } from './batch10.ts';
import { ECG_EXPANSION_BATCH_11 } from './batch11.ts';
import { ECG_EXPANSION_BATCH_12 } from './batch12.ts';
import { ECG_EXPANSION_BATCH_13 } from './batch13.ts';
import { ECG_EXPANSION_BATCH_14 } from './batch14.ts';
import { ECG_EXPANSION_BATCH_15 } from './batch15.ts';
import { ECG_EXPANSION_BATCH_16 } from './batch16.ts';

const RAW_ECG_EXPANSION_QUESTIONS: CardiologyEcgQuestionRecord[] = [
  ...ECG_EXPANSION_BATCH_01,
  ...ECG_EXPANSION_BATCH_02,
  ...ECG_EXPANSION_BATCH_03,
  ...ECG_EXPANSION_BATCH_04,
  ...ECG_EXPANSION_BATCH_05,
  ...ECG_EXPANSION_BATCH_06,
  ...ECG_EXPANSION_BATCH_07,
  ...ECG_EXPANSION_BATCH_08,
  ...ECG_EXPANSION_BATCH_09,
  ...ECG_EXPANSION_BATCH_10,
  ...ECG_EXPANSION_BATCH_11,
  ...ECG_EXPANSION_BATCH_12,
  ...ECG_EXPANSION_BATCH_13,
  ...ECG_EXPANSION_BATCH_14,
  ...ECG_EXPANSION_BATCH_15,
  ...ECG_EXPANSION_BATCH_16,
];

/**
 * Deterministically rotates option order + incorrectOptionExplanations keys so that
 * across the 240 Phase 7B expansion questions, correct answer positions [0..4] (A–E)
 * are strictly balanced at exact [48, 48, 48, 48, 48] without altering clinical wording.
 */
function rotateQuestionOptions(
  question: CardiologyEcgQuestionRecord,
  targetCorrectIndex: 0 | 1 | 2 | 3 | 4,
): CardiologyEcgQuestionRecord {
  const current = question.correctIndex;
  if (current === targetCorrectIndex) return question;
  const shift = (targetCorrectIndex - current + 5) % 5;
  const newOptions: [string, string, string, string, string] = [
    question.options[(0 - shift + 5) % 5],
    question.options[(1 - shift + 5) % 5],
    question.options[(2 - shift + 5) % 5],
    question.options[(3 - shift + 5) % 5],
    question.options[(4 - shift + 5) % 5],
  ];
  const oldExp = question.incorrectOptionExplanations;
  const keys = ['0', '1', '2', '3', '4'] as const;
  const newExp: Record<'0' | '1' | '2' | '3' | '4', string> = {
    '0': oldExp[keys[(0 - shift + 5) % 5]],
    '1': oldExp[keys[(1 - shift + 5) % 5]],
    '2': oldExp[keys[(2 - shift + 5) % 5]],
    '3': oldExp[keys[(3 - shift + 5) % 5]],
    '4': oldExp[keys[(4 - shift + 5) % 5]],
  };
  return {
    ...question,
    options: newOptions,
    correctIndex: targetCorrectIndex,
    incorrectOptionExplanations: newExp,
  };
}

function balanceAnswerIndices(questions: CardiologyEcgQuestionRecord[]): CardiologyEcgQuestionRecord[] {
  const targetPerSlot = Math.floor(questions.length / 5);
  const counts = [0, 0, 0, 0, 0];
  for (const q of questions) {
    counts[q.correctIndex] += 1;
  }
  const result = [...questions];
  for (let i = 0; i < result.length; i += 1) {
    const cur = result[i].correctIndex;
    if (counts[cur] > targetPerSlot) {
      const underIdx = counts.findIndex((c) => c < targetPerSlot);
      if (underIdx !== -1) {
        result[i] = rotateQuestionOptions(result[i], underIdx as 0 | 1 | 2 | 3 | 4);
        counts[cur] -= 1;
        counts[underIdx] += 1;
      }
    }
  }
  return result;
}

export const ECG_EXPANSION_QUESTIONS: CardiologyEcgQuestionRecord[] = balanceAnswerIndices(
  RAW_ECG_EXPANSION_QUESTIONS,
);

/**
 * Full server-side ECG Masterclass Question Bank (300 questions total):
 * - 60 untouched baseline pilot drafts (ECG_PILOT_QUESTION_DRAFTS)
 * - 240 Phase 7B server-side complete drafts (ECG_EXPANSION_QUESTIONS)
 * Strictly unpublished server-side drafts awaiting independent specialist review.
 */
export const ECG_MASTERCLASS_FULL_BANK: CardiologyEcgQuestionRecord[] = [
  ...ECG_PILOT_QUESTION_DRAFTS,
  ...ECG_EXPANSION_QUESTIONS,
];

export const ECG_MASTERCLASS_BY_ID: ReadonlyMap<string, CardiologyEcgQuestionRecord> = new Map(
  ECG_MASTERCLASS_FULL_BANK.map((q) => [q.id, q]),
);

export function getEcgMasterclassSummary() {
  const difficultyDistribution: Record<string, number> = { Foundation: 0, Advanced: 0, Specialist: 0 };
  const expansionDifficultyDistribution: Record<string, number> = { Foundation: 0, Advanced: 0, Specialist: 0 };
  const answerDistribution: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  const expansionAnswerDistribution: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  const byCaseId: Record<string, number> = {};
  const byCategory: Record<string, number> = {};
  let completeDraftCount = 0;
  let incompleteTemplateCount = 0;
  let publishedCount = 0;

  for (const q of ECG_MASTERCLASS_FULL_BANK) {
    const diffKey = q.difficulty === 'Foundation' ? 'Foundation' : q.difficulty === 'Advanced' ? 'Advanced' : 'Specialist';
    difficultyDistribution[diffKey] = (difficultyDistribution[diffKey] ?? 0) + 1;
    answerDistribution[q.correctIndex] += 1;
    byCaseId[q.linkedEcgCaseId] = (byCaseId[q.linkedEcgCaseId] ?? 0) + 1;
    byCategory[q.ecgCategory] = (byCategory[q.ecgCategory] ?? 0) + 1;
    if (q.draftCompletenessStatus === 'complete_draft') completeDraftCount += 1;
    else incompleteTemplateCount += 1;
    if (q.published) publishedCount += 1;
  }

  for (const q of ECG_EXPANSION_QUESTIONS) {
    const diffKey = q.difficulty === 'Foundation' ? 'Foundation' : q.difficulty === 'Advanced' ? 'Advanced' : 'Specialist';
    expansionDifficultyDistribution[diffKey] = (expansionDifficultyDistribution[diffKey] ?? 0) + 1;
    expansionAnswerDistribution[q.correctIndex] += 1;
  }

  return {
    totalQuestions: ECG_MASTERCLASS_FULL_BANK.length,
    pilotBaselineCount: ECG_PILOT_QUESTION_DRAFTS.length,
    expansionCount: ECG_EXPANSION_QUESTIONS.length,
    completeDraftCount,
    incompleteTemplateCount,
    publishedCount,
    unpublishedCount: ECG_MASTERCLASS_FULL_BANK.length - publishedCount,
    linkedCaseCount: Object.keys(byCaseId).length,
    byCaseId,
    byCategory,
    difficultyDistribution,
    expansionDifficultyDistribution,
    answerDistribution,
    expansionAnswerDistribution,
  };
}
