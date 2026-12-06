import {
  type ESENephTopic,
  type ExpansionBucketId,
  type LabValue,
  type QuestionType,
} from '../../src/types/nephrology';
import { type ClinicalEntityBlueprint, type ClinicalFacetSpec } from './sharedTypes';

export interface CompactFacetItem {
  kind: 'diagnostic' | 'mechanism' | 'guideline' | 'complication_trial';
  qType?: QuestionType;
  tag: string;
  objective: string;
  stem: string;
  labs: LabValue[];
  best: string;
  whyBest: string;
  wrongs: [
    [string, string],
    [string, string],
    [string, string],
    [string, string],
  ];
  reasoning: string;
  pearl: string;
  takeHome: string;
}

export interface CompactClinicalSyndrome {
  code: string;
  bucketId: ExpansionBucketId;
  topic: ESENephTopic;
  title: string;
  guidelineIds: string[];
  trialIds?: string[];
  pathophysiology: string;
  kdigo?: string;
  kdigoRec?: string;
  euroUs?: string;
  euroUsRec?: string;
  trials: string;
  generalPearl: string;
  items: CompactFacetItem[];
}

const DEFAULT_QTYPE: Record<CompactFacetItem['kind'], QuestionType> = {
  diagnostic: 'Investigation interpretation',
  mechanism: 'Pathology',
  guideline: 'Guideline application',
  complication_trial: 'Clinical trial interpretation',
};

export function compileSyndromesToEntities(
  syndromes: CompactClinicalSyndrome[]
): ClinicalEntityBlueprint[] {
  return syndromes.map((syn) => {
    const kdigoText = syn.kdigo || syn.kdigoRec || '';
    const euroUsText = syn.euroUs || syn.euroUsRec || '';
    const facets: ClinicalFacetSpec[] = syn.items.map((item) => ({
      facetKey: item.kind,
      questionType: item.qType || DEFAULT_QTYPE[item.kind],
      subtopicSuffix: item.tag,
      learningObjective: item.objective,
      stem: item.stem,
      labs: item.labs,
      correctOption: {
        text: item.best,
        whyCorrect: item.whyBest,
      },
      distractors: [
        { text: item.wrongs[0][0], whyWrong: item.wrongs[0][1] },
        { text: item.wrongs[1][0], whyWrong: item.wrongs[1][1] },
        { text: item.wrongs[2][0], whyWrong: item.wrongs[2][1] },
        { text: item.wrongs[3][0], whyWrong: item.wrongs[3][1] },
      ],
      correctRationale: `${item.whyBest} ${item.reasoning}`.trim(),
      pathophysiology: syn.pathophysiology,
      clinicalReasoning: item.reasoning,
      kdigoRecommendation: kdigoText,
      europeanAndAmericanGuidelines: euroUsText,
      supportingTrials: syn.trials,
      examPearls: [item.pearl, syn.generalPearl],
      takeHomeMessage: item.takeHome,
    }));

    return {
      entityCode: syn.code,
      bucketId: syn.bucketId,
      topic: syn.topic,
      baseSubtopic: syn.title,
      guidelineIds: syn.guidelineIds,
      trialIds: syn.trialIds || [],
      facets,
    };
  });
}

export function lab(
  parameter: string,
  value: string,
  referenceRange: string,
  flag: 'Normal' | 'High' | 'Low' | 'Critical'
): LabValue {
  return { parameter, value, referenceRange, flag };
}
