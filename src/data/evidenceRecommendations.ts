/**
 * Cardiology Masterclass — Phase 6: Master High-Yield Recommendation Summaries Registry (200 Items)
 *
 * Combines Part 1 (#1–#100) and Part 2 (#101–#200) into a single authoritative catalog of
 * original paraphrased educational summaries linked strictly to verified guideline DOIs and study IDs.
 * Every record defaults to `published: false`, `workflowStatus: 'Draft'`, `clinicalContentVerified: false`
 * pending independent specialist review.
 */

import type { EvidenceRecommendationRecord } from '../types/evidenceMasterclass.ts';
import { EVIDENCE_RECOMMENDATIONS_PART_1 } from './evidenceRecommendationsPart1.ts';
import { EVIDENCE_RECOMMENDATIONS_PART_2 } from './evidenceRecommendationsPart2.ts';

export const EVIDENCE_RECOMMENDATIONS_REGISTRY: readonly EvidenceRecommendationRecord[] = [
  ...EVIDENCE_RECOMMENDATIONS_PART_1,
  ...EVIDENCE_RECOMMENDATIONS_PART_2,
];

export const EVIDENCE_RECOMMENDATION_BY_ID: ReadonlyMap<string, EvidenceRecommendationRecord> = new Map(
  EVIDENCE_RECOMMENDATIONS_REGISTRY.map((rec) => [rec.id, rec])
);
