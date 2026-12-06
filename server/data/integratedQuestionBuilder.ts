/**
 * Server-only builder for Phase 5E Integrated Multimodal Clinical Case Best-of-Five Questions.
 * Enforces Draft-only governance, balanced option explanations, and explicit distinction between
 * complete_draft and incomplete_template records.
 */

import {
  createEmptyIntegratedChecklist,
  type IntegratedCaseQuestion,
  type IntegratedCurriculumCategory,
  type IntegratedDecisionPointType,
  type IntegratedMediaModality,
} from '../../src/types/integratedClinicalCases.ts';
import type {
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
  CardiologyTopic,
} from '../../src/types/cardiology.ts';
import { PHASE5E_CREATED_AT } from './integratedCaseBuilders.ts';

export interface IntegratedQuestionSeedInput {
  index: number; // 1..60
  caseIndex: number; // 1..15
  stageNumber: number;
  decisionPointOrder: 1 | 2 | 3 | 4;
  decisionPointType: IntegratedDecisionPointType;
  curriculumCategory: IntegratedCurriculumCategory;
  cardiologyTopic: CardiologyTopic;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework?: CardiologyGuidelineFramework;
  estimatedTimeSec?: number;
  stem: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectNotes: [string, string, string, string, string];
  pathophysiologicalReasoning: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferenceIds: string[];
  guidelineComparisonIds?: string[];
  studyReferenceIds: string[];
  linkedMediaRefIds?: string[];
  primaryModalityTested: IntegratedMediaModality | 'clinical_synthesis';
  draftCompletenessStatus?: 'complete_draft' | 'incomplete_template';
  incompleteReason?: string;
}

export function buildIntegratedQuestion(input: IntegratedQuestionSeedInput): IntegratedCaseQuestion {
  const paddedQ = String(input.index).padStart(3, '0');
  const paddedCase = String(input.caseIndex).padStart(3, '0');
  const status = input.draftCompletenessStatus ?? 'complete_draft';

  return {
    id: `ic_pilot_q_${paddedQ}`,
    modality: 'integrated_case',
    learnerSafeCode: `IC-Q-${paddedQ}`,
    linkedIntegratedCaseId: `cardio_ic_case_${paddedCase}`,
    integratedCaseCode: `IC-CASE-${paddedCase}`,
    stageNumber: input.stageNumber,
    decisionPointOrder: input.decisionPointOrder,
    decisionPointType: input.decisionPointType,
    curriculumCategory: input.curriculumCategory,
    cardiologyTopic: input.cardiologyTopic,
    difficulty: input.difficulty,
    guidelineFramework: input.guidelineFramework ?? 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: input.estimatedTimeSec ?? 120,
    stem: input.stem,
    options: input.options,
    correctIndex: input.correctIndex,
    diagnosticTitle: input.diagnosticTitle,
    correctAnswerExplanation: input.correctAnswerExplanation,
    incorrectOptionExplanations: {
      '0': input.incorrectNotes[0],
      '1': input.incorrectNotes[1],
      '2': input.incorrectNotes[2],
      '3': input.incorrectNotes[3],
      '4': input.incorrectNotes[4],
    },
    pathophysiologicalReasoning: input.pathophysiologicalReasoning,
    clinicalManagementImplications: input.clinicalManagementImplications,
    examinationPearl: input.examinationPearl,
    commonExaminationTrap: input.commonExaminationTrap,
    guidelineReferenceIds: input.guidelineReferenceIds,
    guidelineComparisonIds: input.guidelineComparisonIds ?? [],
    studyReferenceIds: input.studyReferenceIds,
    linkedMediaRefIds: input.linkedMediaRefIds ?? [],
    primaryModalityTested: input.primaryModalityTested,
    attributionRevealsDiagnosis: false,
    examinationSuitability:
      status === 'complete_draft' ? 'exam_eligible_after_specialist_approval' : 'teaching_only',
    draftCompletenessStatus: status,
    incompleteReason: input.incompleteReason,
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
        actorEmail: 'system:phase5e-pilot',
        actorUid: 'system:phase5e-pilot',
        timestampIso: PHASE5E_CREATED_AT,
        notes:
          status === 'incomplete_template'
            ? `Authored as incomplete_template in Phase 5E pilot (${input.incompleteReason ?? 'awaiting completion'}).`
            : 'Authored in Phase 5E pilot; held unpublished pending specialist validation.',
      },
    ],
    createdBy: 'system:phase5e-pilot',
    createdAtIso: PHASE5E_CREATED_AT,
    updatedAtIso: PHASE5E_CREATED_AT,
  };
}
