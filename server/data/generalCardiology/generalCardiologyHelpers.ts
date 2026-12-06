/**
 * Protected Server-Side General Cardiology Question Bank Helpers (Phase 7A)
 *
 * Strictly server-only. Never import from src/ or expose in public/ or client bundles.
 * Every question built here:
 * - Resolves guideline citations directly from the verified CARDIOLOGY_GUIDELINES_REGISTRY
 *   (rejecting missing or superseded guideline IDs at authoring time).
 * - Resolves trial references strictly from CARDIOLOGY_TRIALS_REGISTRY.
 * - Computes a deterministic SHA-256 contentChecksum for version/integrity tracking.
 * - Enforces unpublished Draft governance (published: false, workflowStatus: 'Draft').
 * - Explicitly marks constructed educational vignettes (simulatedScenarioDisclosed: true).
 */

import crypto from 'node:crypto';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../../../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../../../src/data/cardiologyTrialsRegistry.ts';
import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
  CardiologyGuidelineFramework,
  CardiologyInvestigationValue,
  CardiologyModuleId,
  CardiologyQuestion,
  CardiologyQuestionDifficulty,
  CardiologyQuestionReference,
  CardiologyQuestionType,
  CardiologyTopic,
} from '../../../src/types/cardiology.ts';

const GUIDELINE_BY_ID = new Map(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => [g.id, g]));
const TRIAL_BY_ID = new Map(CARDIOLOGY_TRIALS_REGISTRY.map((t) => [t.id, t]));

export type GeneralInvestigationInput =
  | CardiologyInvestigationValue
  | { label: string; value: string; abnormal?: boolean };

export interface GeneralQuestionAuthorInput {
  id: string;
  batchId: string;
  title: string;
  category: CardiologyTopic;
  subcategory: string;
  learningObjective: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyQuestionType;
  guidelineFramework?: CardiologyGuidelineFramework;
  estimatedTimeSec?: number;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  clinicalVignette: string;
  investigations: GeneralInvestigationInput[];
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Partial<Record<'0' | '1' | '2' | '3' | '4', string>>;
  pathophysiology: string;
  clinicalReasoning: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineIds: Array<{
    id: string;
    recommendationClass?: string;
    levelOfEvidence?: string;
  }>;
  trialIds?: string[];
  guidelineComparisonId?: string;
  relatedModuleLinks?: Array<CardiologyModuleId | 'angio'>;
  version?: number;
  workflowStatus?: Exclude<CardiologyContentWorkflowStatus, 'Published' | 'Approved'>;
  dateOfEvidenceVerification?: string;
  reviewNotes?: string;
  flaggedForAudit?: boolean;
  additionalApprovalHistory?: Array<Omit<CardiologyApprovalHistoryEntry, 'actorEmail' | 'actorUid'>>;
}

export function resolveVerifiedGuidelineCitation(spec: {
  id: string;
  recommendationClass?: string;
  levelOfEvidence?: string;
}): CardiologyQuestionReference {
  const rec = GUIDELINE_BY_ID.get(spec.id);
  if (!rec) {
    throw new Error(`Unverified or missing guideline ID in Phase 7A authoring: "${spec.id}"`);
  }
  if (rec.superseded) {
    throw new Error(`Superseded guideline ID "${spec.id}" cannot be cited as current guidance.`);
  }
  if (rec.verificationStatus !== 'verified') {
    throw new Error(`Guideline ID "${spec.id}" is not verified in registry.`);
  }
  return {
    id: rec.id,
    title: rec.title,
    organization: rec.organization,
    year: String(rec.publicationYear),
    url: rec.officialUrl,
    doi: rec.doi,
    recommendationClass: spec.recommendationClass || rec.recommendationClass,
    levelOfEvidence: spec.levelOfEvidence || rec.levelOfEvidence,
    documentType: rec.documentType,
    verificationStatus: 'verified',
    verifiedDate: rec.dateLastVerified,
  };
}

export function buildGeneralCardiologyQuestion(
  input: GeneralQuestionAuthorInput
): CardiologyQuestion {
  const guidelineReferences = input.guidelineIds.map(resolveVerifiedGuidelineCitation);
  const trialReferenceIds = (input.trialIds || []).map((tid) => {
    const rec = TRIAL_BY_ID.get(tid);
    if (!rec || rec.verificationStatus !== 'verified') {
      throw new Error(`Unverified or missing trial ID in Phase 7A authoring: "${tid}"`);
    }
    return rec.id;
  });

  // Ensure all 5 keys exist on incorrectOptionExplanations (correct index stores concise anchor)
  const fullExplanations: Record<'0' | '1' | '2' | '3' | '4', string> = {
    '0': input.incorrectOptionExplanations['0'] || (input.correctIndex === 0 ? input.correctAnswerExplanation : ''),
    '1': input.incorrectOptionExplanations['1'] || (input.correctIndex === 1 ? input.correctAnswerExplanation : ''),
    '2': input.incorrectOptionExplanations['2'] || (input.correctIndex === 2 ? input.correctAnswerExplanation : ''),
    '3': input.incorrectOptionExplanations['3'] || (input.correctIndex === 3 ? input.correctAnswerExplanation : ''),
    '4': input.incorrectOptionExplanations['4'] || (input.correctIndex === 4 ? input.correctAnswerExplanation : ''),
  };

  const canonicalHashPayload = JSON.stringify({
    id: input.id,
    category: input.category,
    subcategory: input.subcategory,
    difficulty: input.difficulty,
    clinicalVignette: input.clinicalVignette,
    options: input.options,
    correctIndex: input.correctIndex,
    guidelineIds: input.guidelineIds.map((g) => g.id),
    trialIds: trialReferenceIds,
  });
  const contentChecksum = crypto.createHash('sha256').update(canonicalHashPayload).digest('hex');

  const authoredIso = '2026-12-03T12:00:00.000Z';

  const normalizedInvestigations: CardiologyInvestigationValue[] = input.investigations.map(
    (inv) =>
      'parameter' in inv
        ? inv
        : {
            parameter: inv.label,
            siValue: inv.value,
            flag: inv.abnormal ? 'High' : 'Normal',
          }
  );

  const approvalHistory: CardiologyApprovalHistoryEntry[] = [
    {
      action: 'created',
      fromStatus: 'Draft',
      toStatus: 'Draft',
      actorEmail: 'bangled1995@gmail.com',
      actorUid: 'authoring-pipeline-phase7a',
      timestampIso: authoredIso,
      notes: `Original constructed postgraduate cardiology vignette authored in ${input.batchId}. Unpublished draft pending human specialist review.`,
    },
    ...(input.additionalApprovalHistory || []).map((entry) => ({
      ...entry,
      actorEmail: 'system-draft-audit',
      actorUid: 'cardiology-draft-revision-pipeline',
    })),
  ];

  const latestTimestampIso =
    approvalHistory[approvalHistory.length - 1]?.timestampIso || authoredIso;

  return {
    id: input.id,
    title: input.title,
    clinicalVignette: input.clinicalVignette,
    patientDemographics: input.patientDemographics,
    medicalHistory: input.medicalHistory,
    clinicalExamination: input.clinicalExamination,
    investigations: normalizedInvestigations,
    options: input.options,
    correctIndex: input.correctIndex,
    correctAnswerExplanation: input.correctAnswerExplanation,
    incorrectOptionExplanations: fullExplanations,
    pathophysiology: input.pathophysiology,
    clinicalReasoning: input.clinicalReasoning,
    clinicalManagementImplications: input.clinicalManagementImplications,
    examinationPearl: input.examinationPearl,
    commonExaminationTrap: input.commonExaminationTrap,
    category: input.category,
    subcategory: input.subcategory,
    learningObjective: input.learningObjective,
    difficulty: input.difficulty,
    questionType: input.questionType,
    guidelineFramework: input.guidelineFramework ?? 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: input.estimatedTimeSec ?? 90,
    guidelineReferences,
    guidelineComparisonId: input.guidelineComparisonId,
    trialReferenceIds,
    mediaItems: [],
    dateOfEvidenceVerification: input.dateOfEvidenceVerification ?? '2026-12-03',
    workflowStatus: input.workflowStatus ?? 'Draft',
    published: false,
    reviewNotes: input.reviewNotes,
    flaggedForAudit: input.flaggedForAudit,
    isAiGenerated: false,
    version: input.version ?? 1,
    approvalHistory,
    modality: 'qbank',
    simulatedScenarioDisclosed: true,
    draftCompletenessStatus: 'complete_draft',
    contentChecksum,
    authoringBatchId: input.batchId,
    relatedModuleLinks: (input.relatedModuleLinks || []).map((m) => (m === 'angio' ? 'angiography' : m)),
    createdBy: 'Cardiology Masterclass Phase 7A Authoring Studio',
    createdAtIso: authoredIso,
    updatedAtIso: latestTimestampIso,
  };
}
