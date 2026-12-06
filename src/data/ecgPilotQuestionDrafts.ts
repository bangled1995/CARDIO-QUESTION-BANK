import type { CardiologyQuestionDifficulty } from '../types/cardiology.ts';
import {
  ECG_PILOT_CATEGORIES,
  type CardiologyEcgQuestionRecord,
  type EcgPilotCategory,
  type EcgQuestionDomain,
} from '../types/ecg.ts';
import { ECG_PILOT_DRAFTS_PART1A } from './ecgPilotDraftsPart1A.ts';
import { ECG_PILOT_DRAFTS_PART1B } from './ecgPilotDraftsPart1B.ts';
import { ECG_PILOT_DRAFTS_PART2A } from './ecgPilotDraftsPart2A.ts';
import { ECG_PILOT_DRAFTS_PART2B } from './ecgPilotDraftsPart2B.ts';

/**
 * Phase 3C Initial Specialist-Level ECG Interpretation Question Bank (60 Original Items).
 * Linked strictly 3-per-recording to the 20 authentic PTB-XL v1.0.3 recordings imported in Phase 3B
 * via `linkedEcgCaseId` + `opaqueWaveformAssetId` with ZERO waveform duplication.
 *
 * CRITICAL GOVERNANCE STATUS:
 * - ALL 60 items are strictly `published: false` and `workflowStatus: 'Draft'`.
 * - 40 items (Domains A & C) are `complete_draft` awaiting specialist review & approval.
 * - 20 items (Domain B measurement-dependent) are honestly marked `incomplete_template` with
 *   `referenceValue: null` and `specialistMeasurementValidated: false` until a cardiology
 *   specialist validates the exact caliper measurements directly on each calibrated 12-lead trace.
 */
export const ECG_PILOT_QUESTION_DRAFTS: CardiologyEcgQuestionRecord[] = [
  ...ECG_PILOT_DRAFTS_PART1A,
  ...ECG_PILOT_DRAFTS_PART1B,
  ...ECG_PILOT_DRAFTS_PART2A,
  ...ECG_PILOT_DRAFTS_PART2B,
];

export const ECG_PILOT_QUESTION_BY_ID: Record<string, CardiologyEcgQuestionRecord> =
  Object.fromEntries(ECG_PILOT_QUESTION_DRAFTS.map((q) => [q.id, q]));

export function getEcgDraftsByCaseId(caseId: string): CardiologyEcgQuestionRecord[] {
  return ECG_PILOT_QUESTION_DRAFTS.filter((q) => q.linkedEcgCaseId === caseId);
}

export interface EcgPilotCatalogSummary {
  totalQuestions: number;
  uniqueRecordingsLinked: number;
  publishedCount: number;
  unpublishedCount: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  byDomain: Record<EcgQuestionDomain, number>;
  byCategory: Record<EcgPilotCategory, number>;
  byDifficulty: Record<CardiologyQuestionDifficulty, number>;
}

export function getEcgPilotCatalogSummary(): EcgPilotCatalogSummary {
  const uniqueAssets = new Set<string>();
  const byDomain: Record<EcgQuestionDomain, number> = {
    diagnosis: 0,
    measurement: 0,
    management: 0,
  };
  const byCategory = Object.fromEntries(
    ECG_PILOT_CATEGORIES.map((c) => [c, 0])
  ) as Record<EcgPilotCategory, number>;
  const byDifficulty: Record<CardiologyQuestionDifficulty, number> = {
    Foundation: 0,
    Advanced: 0,
    'Specialist / Board Examination': 0,
  };

  let publishedCount = 0;
  let completeDraftCount = 0;
  let incompleteTemplateCount = 0;

  for (const q of ECG_PILOT_QUESTION_DRAFTS) {
    uniqueAssets.add(q.opaqueWaveformAssetId);
    byDomain[q.ecgDomain] = (byDomain[q.ecgDomain] || 0) + 1;
    byCategory[q.ecgCategory] = (byCategory[q.ecgCategory] || 0) + 1;
    byDifficulty[q.difficulty] = (byDifficulty[q.difficulty] || 0) + 1;
    if (q.published && q.workflowStatus === 'Published') {
      publishedCount += 1;
    }
    if (q.draftCompletenessStatus === 'complete_draft') {
      completeDraftCount += 1;
    } else {
      incompleteTemplateCount += 1;
    }
  }

  return {
    totalQuestions: ECG_PILOT_QUESTION_DRAFTS.length,
    uniqueRecordingsLinked: uniqueAssets.size,
    publishedCount,
    unpublishedCount: ECG_PILOT_QUESTION_DRAFTS.length - publishedCount,
    completeDraftCount,
    incompleteTemplateCount,
    byDomain,
    byCategory,
    byDifficulty,
  };
}
