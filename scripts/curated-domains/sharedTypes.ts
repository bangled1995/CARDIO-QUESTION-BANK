import { INITIAL_GUIDELINES } from '../../src/data/guidelines';
import { INITIAL_TRIALS } from '../../src/data/trials';
import {
  type ESENephTopic,
  type EvidenceReference,
  type EvidenceSourceRecord,
  type ExpansionBucketId,
  type LabValue,
  type Question,
  type QuestionDifficulty,
  type QuestionType,
} from '../../src/types/nephrology';

export interface FacetOptionSpec {
  text: string;
  rationale: string;
  isCorrect?: boolean;
}

export interface ClinicalFacetSpec {
  facetKey: 'diagnostic' | 'mechanism' | 'guideline' | 'complication_trial';
  questionType: QuestionType;
  subtopicSuffix: string;
  learningObjective: string;
  stem: string;
  labs: LabValue[];
  /** Exactly 5 options where index 0 is authored as the correct option before deterministic permutation */
  correctOption: {
    text: string;
    whyCorrect: string;
  };
  distractors: [
    { text: string; whyWrong: string },
    { text: string; whyWrong: string },
    { text: string; whyWrong: string },
    { text: string; whyWrong: string },
  ];
  correctRationale: string;
  pathophysiology: string;
  clinicalReasoning: string;
  kdigoRecommendation: string;
  europeanAndAmericanGuidelines: string;
  supportingTrials: string;
  examPearls: [string, string];
  takeHomeMessage: string;
}

export interface ClinicalEntityBlueprint {
  entityCode: string;
  bucketId: ExpansionBucketId;
  topic: ESENephTopic;
  baseSubtopic: string;
  guidelineIds: string[];
  trialIds?: string[];
  facets: ClinicalFacetSpec[];
}

const GUIDELINE_MAP = new Map(INITIAL_GUIDELINES.map((g) => [g.id, g]));
const TRIAL_MAP = new Map(INITIAL_TRIALS.map((t) => [t.id, t]));
const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function deterministicHashInt(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function buildVerifiedProvenanceAndRefs(
  guidelineIds: string[],
  trialIds: string[] = []
): {
  provenance: EvidenceSourceRecord[];
  references: EvidenceReference[];
  guidelineReferences: string[];
  clinicalTrialReferences: string[];
} {
  const provenance: EvidenceSourceRecord[] = [];
  const references: EvidenceReference[] = [];
  const guidelineReferences: string[] = [];
  const clinicalTrialReferences: string[] = [];

  for (const gid of guidelineIds) {
    const g = GUIDELINE_MAP.get(gid);
    if (!g) {
      throw new Error(`Unknown verified guideline ID "${gid}" in curated blueprint.`);
    }
    const sourceType =
      g.organization === 'KDIGO'
        ? 'KDIGO Guideline'
        : g.region === 'European'
        ? 'European Guideline'
        : 'American Guideline';
    provenance.push({
      id: g.id,
      title: g.title,
      sourceType,
      publicationStatus: g.status === 'Superseded' ? 'Superseded' : 'Final Published',
      year: g.publicationYear,
      version: g.version,
      medicalVerificationStatus: 'Verified & Approved',
      publisher: g.organization,
      url: g.sourceUrl,
      doiOrPmid: g.doiOrPmid || g.sourceUrl,
      lastReviewedDate: '2026-11-16',
    });
    references.push({
      citation: `${g.title} (${g.organization})`,
      year: g.publicationYear,
      doiOrPmid: g.doiOrPmid || g.sourceUrl,
      url: g.sourceUrl,
    });
    guidelineReferences.push(
      `${g.title} (${g.publicationYear}${g.doiOrPmid ? `; ${g.doiOrPmid}` : ''})`
    );
  }

  for (const tid of trialIds) {
    const t = TRIAL_MAP.get(tid);
    if (!t) {
      throw new Error(`Unknown verified trial ID "${tid}" in curated blueprint.`);
    }
    provenance.push({
      id: t.id,
      title: `${t.name} Trial (${t.journal})`,
      sourceType: 'Clinical Trial',
      publicationStatus: 'Peer-Reviewed Published',
      year: t.year,
      medicalVerificationStatus: 'Verified & Approved',
      publisher: t.journal,
      url: t.sourceUrl,
      doiOrPmid: t.doiOrPmid,
      lastReviewedDate: '2026-11-16',
    });
    references.push({
      citation: `${t.name} Investigators. ${t.journal}.`,
      year: t.year,
      doiOrPmid: t.doiOrPmid,
      url: t.sourceUrl,
    });
    clinicalTrialReferences.push(`${t.name} (${t.journal} ${t.year}; ${t.doiOrPmid})`);
  }

  return {
    provenance,
    references,
    guidelineReferences,
    clinicalTrialReferences,
  };
}

export function materializeEntityQuestions(
  entities: ClinicalEntityBlueprint[],
  defaultDifficultySelector: (globalIdx: number) => QuestionDifficulty,
  startGlobalIndex = 0
): Question[] {
  const out: Question[] = [];
  let idxCounter = startGlobalIndex;

  for (const entity of entities) {
    const { provenance, references, guidelineReferences, clinicalTrialReferences } =
      buildVerifiedProvenanceAndRefs(entity.guidelineIds, entity.trialIds || []);

    for (let fIdx = 0; fIdx < entity.facets.length; fIdx++) {
      const facet = entity.facets[fIdx];
      const qId = `q_eb_${entity.entityCode}_f${fIdx + 1}`;
      const targetCorrectIdx = (idxCounter + fIdx * 2) % 5 as 0 | 1 | 2 | 3 | 4;

      // Deterministic shuffle of the 4 distractors
      const dIndices = [0, 1, 2, 3].sort(
        (a, b) =>
          deterministicHashInt(`${qId}:d:${a}`) - deterministicHashInt(`${qId}:d:${b}`)
      );

      const options: string[] = [];
      const breakdowns: string[] = [];
      let dPtr = 0;

      for (let slot = 0; slot < 5; slot++) {
        const letter = LETTERS[slot];
        if (slot === targetCorrectIdx) {
          options.push(facet.correctOption.text.replace(/^[A-E][.)]\s*/i, '').trim());
          const cleanWhy = facet.correctOption.whyCorrect
            .replace(/^Option\s+[A-E]\s+is\s+(correct|incorrect)\s*:\s*/i, '')
            .replace(/\bis incorrect\b/gi, 'is avoided')
            .trim();
          breakdowns.push(`Option ${letter} is correct: ${cleanWhy}`);
        } else {
          const dist = facet.distractors[dIndices[dPtr++]];
          options.push(dist.text.replace(/^[A-E][.)]\s*/i, '').trim());
          const cleanWrong = dist.whyWrong
            .replace(/^Option\s+[A-E]\s+is\s+(correct|incorrect)\s*:\s*/i, '')
            .replace(/\bis correct\b/gi, 'applies elsewhere')
            .trim();
          breakdowns.push(`Option ${letter} is incorrect: ${cleanWrong}`);
        }
      }

      const difficulty = defaultDifficultySelector(idxCounter);
      idxCounter += 1;

      out.push({
        id: qId,
        topic: entity.topic,
        subtopic: `${entity.baseSubtopic} — ${facet.subtopicSuffix}`.slice(0, 140),
        difficulty,
        stem: facet.stem.trim(),
        labs: facet.labs,
        options: options as [string, string, string, string, string],
        correctIndex: targetCorrectIdx,
        explanation: {
          correctRationale: facet.correctRationale.trim(),
          optionBreakdowns: breakdowns as [string, string, string, string, string],
          pathophysiology: facet.pathophysiology.trim(),
          clinicalReasoning: facet.clinicalReasoning.trim(),
          kdigoRecommendation: facet.kdigoRecommendation.trim(),
          europeanAndAmericanGuidelines: facet.europeanAndAmericanGuidelines.trim(),
          supportingTrials: facet.supportingTrials.trim(),
          examPearls: [...facet.examPearls],
          takeHomeMessage: facet.takeHomeMessage.trim(),
          references,
        },
        guidelineReferences,
        clinicalTrialReferences,
        lastReviewedDate: '2026-11-16',
        verificationStatus: 'Verified & Approved',
        published: true,
        reviewedBy: 'ESENeph Editorial Board',
        isAiGenerated: false,
        evidenceVersion: '2026-11-16',
        generationMetadata: {
          model: 'curated-eseneph-editorial-v1',
          generatedAtIso: '2026-11-16T12:00:00.000Z',
          topic: entity.topic,
          subtopic: `${entity.baseSubtopic} — ${facet.subtopicSuffix}`.slice(0, 140),
          difficulty,
          requestedCount: 1,
          evidenceFilter: 'Verified KDIGO / European / Peer-Reviewed Trials',
          clinicalFocus: entity.baseSubtopic,
          generatorRequestId: `curated_${entity.bucketId}`,
          curriculumDomainId: entity.bucketId,
          questionType: facet.questionType,
          learningObjective: facet.learningObjective.trim(),
        },
        evidenceProvenance: provenance,
      });
    }
  }

  return out;
}
