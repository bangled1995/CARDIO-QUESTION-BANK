/**
 * Server-only helper for Phase 7E Integrated Multimodal Clinical Cases Expansion (+40 -> 100).
 * Preserves all 60 Phase 5E pilot questions untouched while authoring 40 original postgraduate
 * multimodal clinical decision-point questions completing all 11 blueprint categories.
 */

import {
  createEmptyIntegratedChecklist,
  type IntegratedCaseQuestion,
  type IntegratedCurriculumCategory,
  type IntegratedDecisionPointType,
  type IntegratedMediaModality,
} from '../../../src/types/integratedClinicalCases.ts';
import type {
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
  CardiologyTopic,
} from '../../../src/types/cardiology.ts';

export const PHASE7E_CREATED_AT = '2026-12-05T00:00:00.000Z';

export interface IntegratedExpansionSeed {
  seqIndex: number; // 1..40 -> learnerSafeCode IC-Q-061..IC-Q-100
  caseIndex: number; // 1..15 linked integrated clinical case
  stageNumber: number;
  decisionPointOrder: 1 | 2 | 3 | 4;
  decisionPointType: IntegratedDecisionPointType | 'long_term_management_or_follow_up';
  curriculumCategory: IntegratedCurriculumCategory;
  cardiologyTopic: CardiologyTopic | string;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework?: CardiologyGuidelineFramework;
  estimatedTimeSec?: number;
  stem: string;
  /** Correct option is always supplied at index 0; deterministically rotated to (seqIndex - 1) % 5 */
  correctOption: string;
  distractors: [string, string, string, string];
  correctNote: string;
  distractorNotes: [string, string, string, string];
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  pathophysiologicalReasoning: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferenceIds: string[];
  guidelineComparisonIds?: string[];
  studyReferenceIds: string[];
  primaryModalityTested: IntegratedMediaModality | 'clinical_synthesis';
}

const INTEGRATED_TOPIC_ALIAS: Record<string, CardiologyTopic> = {
  'Pulmonary hypertension and right heart disease': 'Pulmonary hypertension',
  'Acute heart failure and cardiogenic shock': 'Cardiac emergencies and critical care',
  'Arrhythmias and electrophysiology': 'Arrhythmias',
  'Preventive cardiology and lipids': 'Preventive cardiology and dyslipidaemia',
  'Preventive cardiology and cardiometabolic risk': 'Preventive cardiology and dyslipidaemia',
  'Hypertension and preventive cardiology': 'Hypertension',
  'Heart failure and cardiorenal medicine': 'Heart failure',
  'Heart failure and cardiomyopathies': 'Heart failure',
  'Cardio-oncology and preventive cardiology': 'Cardio-oncology',
  'Pericardial and aortic emergencies': 'Pericardial diseases and myocarditis',
};

function normalizeIntegratedTopic(topic: string): CardiologyTopic {
  return (INTEGRATED_TOPIC_ALIAS[topic] ?? topic) as CardiologyTopic;
}

function normalizeDecisionPointType(
  dt: IntegratedDecisionPointType | 'long_term_management_or_follow_up',
): IntegratedDecisionPointType {
  return dt === 'long_term_management_or_follow_up' ? 'management_intervention_or_followup' : dt;
}

export function buildIntegratedExpansionQuestion(
  input: IntegratedExpansionSeed
): IntegratedCaseQuestion {
  const paddedSeq = String(input.seqIndex).padStart(3, '0');
  const globalIndex = 60 + input.seqIndex; // 61..100
  const paddedGlobal = String(globalIndex).padStart(3, '0');
  const paddedCase = String(input.caseIndex).padStart(3, '0');

  const targetCorrectIndex = ((input.seqIndex - 1) % 5) as 0 | 1 | 2 | 3 | 4;
  const rawOptions: string[] = [input.correctOption, ...input.distractors];
  const rawNotes: string[] = [input.correctNote, ...input.distractorNotes];

  const rotatedOptions: string[] = ['', '', '', '', ''];
  const rotatedNotes: string[] = ['', '', '', '', ''];
  for (let i = 0; i < 5; i++) {
    const dest = (i + targetCorrectIndex) % 5;
    rotatedOptions[dest] = rawOptions[i];
    rotatedNotes[dest] = rawNotes[i];
  }

  return {
    id: `ic_exp_${paddedSeq}`,
    modality: 'integrated_case',
    learnerSafeCode: `IC-Q-${paddedGlobal}`,
    linkedIntegratedCaseId: `cardio_ic_case_${paddedCase}`,
    integratedCaseCode: `IC-CASE-${paddedCase}`,
    stageNumber: input.stageNumber,
    decisionPointOrder: input.decisionPointOrder,
    decisionPointType: normalizeDecisionPointType(input.decisionPointType),
    curriculumCategory: input.curriculumCategory,
    cardiologyTopic: normalizeIntegratedTopic(input.cardiologyTopic),
    difficulty: input.difficulty,
    guidelineFramework: input.guidelineFramework ?? 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: input.estimatedTimeSec ?? 120,
    stem: input.stem,
    options: rotatedOptions as [string, string, string, string, string],
    correctIndex: targetCorrectIndex,
    diagnosticTitle: input.diagnosticTitle,
    correctAnswerExplanation: input.correctAnswerExplanation,
    incorrectOptionExplanations: {
      '0': rotatedNotes[0],
      '1': rotatedNotes[1],
      '2': rotatedNotes[2],
      '3': rotatedNotes[3],
      '4': rotatedNotes[4],
    },
    pathophysiologicalReasoning: input.pathophysiologicalReasoning,
    clinicalManagementImplications: input.clinicalManagementImplications,
    examinationPearl: input.examinationPearl,
    commonExaminationTrap: input.commonExaminationTrap,
    guidelineReferenceIds: input.guidelineReferenceIds,
    guidelineComparisonIds: input.guidelineComparisonIds ?? [],
    studyReferenceIds: input.studyReferenceIds,
    linkedMediaRefIds: [],
    primaryModalityTested: input.primaryModalityTested,
    attributionRevealsDiagnosis: false,
    examinationSuitability: 'exam_eligible_after_specialist_approval',
    draftCompletenessStatus: 'complete_draft',
    workflowStatus: 'Draft',
    published: false,
    specialistReviewed: false,
    reviewChecklist: createEmptyIntegratedChecklist(),
    version: 1,
    approvalHistory: [
      {
        action: 'created',
        fromStatus: 'Imported',
        toStatus: 'Draft',
        actorEmail: 'system:phase7e-expansion',
        actorUid: 'system:phase7e-expansion',
        timestampIso: PHASE7E_CREATED_AT,
        notes:
          'Authored as Phase 7E complete postgraduate multimodal draft (constructed educational composite scenario); held unpublished pending specialist validation.',
      },
    ],
    createdBy: 'system:phase7e-expansion',
    createdAtIso: PHASE7E_CREATED_AT,
    updatedAtIso: PHASE7E_CREATED_AT,
  };
}
