import {
  type ESENephTopic,
  type ExpansionBucketId,
  type LabValue,
  type QuestionType,
} from '../../src/types/nephrology';
import { computeStemSimilarity } from '../../src/utils/questionQualityControl';
import { DISTRACTOR_POOLS_PART1, type CuratedDistractorEntry } from './distractorPoolsPart1';
import { DISTRACTOR_POOLS_PART2 } from './distractorPoolsPart2';
import { type ClinicalEntityBlueprint, type ClinicalFacetSpec } from './sharedTypes';

const ALL_POOLS: Record<string, CuratedDistractorEntry[]> = {
  ...DISTRACTOR_POOLS_PART1,
  ...DISTRACTOR_POOLS_PART2,
};

export type CompactLabTuple = [
  parameter: string,
  value: string,
  referenceRange: string,
  flag: 'Normal' | 'High' | 'Low' | 'Critical',
];

export interface OntologyFacetInput {
  axis: 'diag' | 'mech' | 'guide' | 'comp';
  subtopic: string;
  clinicalHook: string;
  labs: CompactLabTuple[];
  questionLead: string;
  correctChoice: string;
  whyCorrect: string;
  poolKey: string;
  takeHome: string;
}

export interface OntologyDiseaseUnit {
  code: string;
  bucketId: ExpansionBucketId;
  topic: ESENephTopic;
  syndromeTitle: string;
  guidelineIds: string[];
  trialIds?: string[];
  sexBias?: 'F' | 'M' | 'PAED' | 'ANY';
  pathophysiology: string;
  kdigoRec: string;
  euroUsRec: string;
  trialEvidence: string;
  facets: OntologyFacetInput[];
}

const AXIS_QTYPE: Record<OntologyFacetInput['axis'], QuestionType> = {
  diag: 'Investigation interpretation',
  mech: 'Pathology',
  guide: 'Guideline application',
  comp: 'Clinical trial interpretation',
};

const CLINICAL_SETTINGS = [
  'referred to the tertiary nephrology clinic',
  'reviewed on the acute renal admissions ward',
  'assessed in the multidisciplinary glomerulonephritis & renal medicine service',
  'evaluated during an urgent inpatient nephrology consultation',
  'seen in the ambulatory specialty renal assessment unit',
  'discussed at the regional clinicopathological nephrology conference',
  'reviewed in the hospital medical day-case unit',
  'transferred from a district hospital for specialist renal opinion',
  'evaluated in the outpatient metabolic and kidney clinic',
  'assessed by the on-call specialty registrar in nephrology',
  'presented at the European specialty renal grand round',
  'attending a scheduled subspecialty renal review',
];

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildDemographicLead(
  seedKey: string,
  sexBias: OntologyDiseaseUnit['sexBias'],
  clinicalHook: string
): string {
  const trimmedHook = clinicalHook.trim();
  // If clinicalHook already starts with an explicit patient age/article ("A 34-year-old...", "During...", "In the..."), preserve it directly!
  if (/^(a\s+\d+|an\s+\d+|during\s+|in\s+a\s+|in\s+the\s+|following\s+|six\s+|three\s+|two\s+|four\s+)/i.test(trimmedHook)) {
    return trimmedHook;
  }
  if (/^\d+-(?:year|month|week|day)-old\b/i.test(trimmedHook)) {
    const article = /^(8|11|18|8\d)\b/.test(trimmedHook) ? 'An' : 'A';
    return `${article} ${trimmedHook}`;
  }
  const h = hashSeed(seedKey);
  const setting = CLINICAL_SETTINGS[h % CLINICAL_SETTINGS.length];

  if (sexBias === 'PAED') {
    const paedAges = [4, 6, 8, 10, 12, 14, 15];
    const age = paedAges[h % paedAges.length];
    const noun = h % 2 === 0 ? 'boy' : 'girl';
    return `A ${age}-year-old ${noun} ${setting} ${clinicalHook.trim()}`;
  }
  if (sexBias === 'F') {
    const femAges = [24, 27, 29, 31, 33, 36, 38];
    const age = femAges[h % femAges.length];
    return `A ${age}-year-old woman ${setting} ${clinicalHook.trim()}`;
  }
  if (sexBias === 'M') {
    const maleAges = [28, 39, 47, 55, 63, 71];
    const age = maleAges[h % maleAges.length];
    return `A ${age}-year-old man ${setting} ${clinicalHook.trim()}`;
  }
  const adultAges = [26, 32, 41, 48, 54, 59, 66, 72, 77];
  const age = adultAges[h % adultAges.length];
  const noun = (h >>> 3) % 2 === 0 ? 'woman' : 'man';
  return `A ${age}-year-old ${noun} ${setting} ${clinicalHook.trim()}`;
}

const POOL_CHOSEN_HISTORY = new Map<string, Set<string>[]>();

function selectFourDistinctDistractors(
  unit: OntologyDiseaseUnit,
  facet: OntologyFacetInput,
  seedKey: string
): [
  { text: string; whyWrong: string },
  { text: string; whyWrong: string },
  { text: string; whyWrong: string },
  { text: string; whyWrong: string },
] {
  const primaryPool = ALL_POOLS[facet.poolKey] || [];
  if (primaryPool.length < 6) {
    throw new Error(`Distractor pool "${facet.poolKey}" is missing or too small.`);
  }

  const guardText = `${unit.syndromeTitle} ${facet.subtopic} ${facet.correctChoice}`;

  // Filter out any distractor that collides semantically with the correct answer or current syndrome
  const safeCandidates = primaryPool.filter((entry) => {
    const simCorrect = computeStemSimilarity(entry.choice, facet.correctChoice);
    const simSyndrome = computeStemSimilarity(entry.choice, guardText);
    return simCorrect < 0.28 && simSyndrome < 0.28;
  });

  const workingPool = safeCandidates.length >= 4 ? safeCandidates : primaryPool.filter(
    (entry) => entry.choice.toLowerCase() !== facet.correctChoice.toLowerCase()
  );

  const priorSets = POOL_CHOSEN_HISTORY.get(facet.poolKey) || [];
  let bestChosen: CuratedDistractorEntry[] | null = null;
  let bestMaxOverlap = Infinity;

  // Try deterministic salted rankings to minimise distractor overlap across peer questions
  for (let salt = 0; salt < 48; salt++) {
    const saltKey = salt === 0 ? seedKey : `${seedKey}::s${salt}`;
    const ranked = [...workingPool].sort(
      (a, b) => hashSeed(`${saltKey}::${a.choice}`) - hashSeed(`${saltKey}::${b.choice}`)
    );
    const candidate = ranked.slice(0, 4);
    if (candidate.length < 4) break;

    let maxOverlap = 0;
    for (const prev of priorSets) {
      let shared = 0;
      for (const c of candidate) {
        if (prev.has(c.choice)) shared++;
      }
      if (shared > maxOverlap) maxOverlap = shared;
      if (maxOverlap >= bestMaxOverlap) break;
    }

    if (maxOverlap < bestMaxOverlap) {
      bestMaxOverlap = maxOverlap;
      bestChosen = candidate;
      if (maxOverlap <= 1) break;
    }
  }

  const chosen = bestChosen || [];
  if (chosen.length < 4) {
    throw new Error(`Could not select 4 distinct distractors for ${seedKey}`);
  }

  priorSets.push(new Set(chosen.map((c) => c.choice)));
  POOL_CHOSEN_HISTORY.set(facet.poolKey, priorSets);

  return [
    { text: chosen[0].choice, whyWrong: chosen[0].medicalContextWhyWrong },
    { text: chosen[1].choice, whyWrong: chosen[1].medicalContextWhyWrong },
    { text: chosen[2].choice, whyWrong: chosen[2].medicalContextWhyWrong },
    { text: chosen[3].choice, whyWrong: chosen[3].medicalContextWhyWrong },
  ];
}

export function compileOntologyUnits(units: OntologyDiseaseUnit[]): ClinicalEntityBlueprint[] {
  return units.map((unit) => {
    const facets: ClinicalFacetSpec[] = unit.facets.map((f, idx) => {
      const seedKey = `${unit.code}_${f.axis}_${idx}`;
      const opening = buildDemographicLead(seedKey, unit.sexBias, f.clinicalHook);
      const fullStem = `${opening} ${f.questionLead.trim()}`.replace(/\s+/g, ' ').trim();
      const mappedLabs: LabValue[] = f.labs.map(([parameter, value, referenceRange, flag]) => ({
        parameter,
        value,
        referenceRange,
        flag,
      }));
      const distractors = selectFourDistinctDistractors(unit, f, seedKey);

      return {
        facetKey:
          f.axis === 'diag'
            ? 'diagnostic'
            : f.axis === 'mech'
            ? 'mechanism'
            : f.axis === 'guide'
            ? 'guideline'
            : 'complication_trial',
        questionType: AXIS_QTYPE[f.axis],
        subtopicSuffix: f.subtopic,
        learningObjective: `Evaluate ${unit.syndromeTitle.toLowerCase()} (${f.subtopic.toLowerCase()}): ${f.takeHome}`,
        stem: fullStem,
        labs: mappedLabs,
        correctOption: {
          text: f.correctChoice,
          whyCorrect: f.whyCorrect,
        },
        distractors,
        correctRationale: f.whyCorrect,
        pathophysiology: unit.pathophysiology,
        clinicalReasoning: `${f.whyCorrect} Key distinction: ${f.takeHome}`,
        kdigoRecommendation: unit.kdigoRec,
        europeanAndAmericanGuidelines: unit.euroUsRec,
        supportingTrials: unit.trialEvidence,
        examPearls: [
          f.takeHome,
          `${unit.syndromeTitle}: integrate clinical phenotype, SI laboratory parameters, and current KDIGO/European society guidance.`,
        ],
        takeHomeMessage: f.takeHome,
      };
    });

    return {
      entityCode: unit.code,
      bucketId: unit.bucketId,
      topic: unit.topic,
      baseSubtopic: unit.syndromeTitle,
      guidelineIds: unit.guidelineIds,
      trialIds: unit.trialIds || [],
      facets,
    };
  });
}

export function f4(
  axis: OntologyFacetInput['axis'],
  subtopic: string,
  clinicalHook: string,
  labs: CompactLabTuple[],
  questionLead: string,
  correctChoice: string,
  whyCorrect: string,
  poolKey: string,
  takeHome: string
): OntologyFacetInput {
  return {
    axis,
    subtopic,
    clinicalHook,
    labs,
    questionLead,
    correctChoice,
    whyCorrect,
    poolKey,
    takeHome,
  };
}
