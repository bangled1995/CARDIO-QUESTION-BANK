/**
 * Phase 7D: Shared Server-Side Builders & A–E Answer-Key Balancer
 * for Advanced Cardiovascular Imaging & Invasive Haemodynamics Expansion (+180 items):
 * - Coronary Angiography & PCI: +70 (30 -> 100)
 * - Cardiac MRI:                +45 (30 -> 75)
 * - Cardiac CT:                 +45 (30 -> 75)
 * - Invasive Haemodynamics:     +20 (30 -> 50)
 *
 * Strictly server-side only (never imported by src/ client bundles).
 * All items remain Draft (published: false, workflowStatus: 'Draft').
 */

import { CARDIOLOGY_GUIDELINE_BY_ID } from '../../../src/data/cardiologyGuidelinesRegistry.ts';
import type {
  CardiologyQuestionDifficulty as CardiologyDifficultyLevel,
  CardiologyGuidelineFramework,
  CardiologyTopic,
} from '../../../src/types/cardiology.ts';
import type { AngioQuestionDomain as AngioDomain, AngioPilotQuestionRecord } from '../../../src/types/angiography.ts';
import {
  CMR_MEDIA_FREE_REASONING_DISCLOSURE,
  type CmrCurriculumCategory,
  type CmrQuestionDomain as CmrDomain,
  type CmrPilotQuestionRecord,
} from '../../../src/types/cmr.ts';
import {
  CT_MEDIA_FREE_REASONING_DISCLOSURE,
  type CtCurriculumCategory,
  type CtQuestionDomain as CtDomain,
  type CtPilotQuestionRecord,
} from '../../../src/types/ct.ts';
import {
  createEmptyHaemodynamicChecklist,
  HAEMO_SIMULATED_CLINICAL_DISCLOSURE,
  type HaemodynamicCurriculumCategory,
  type HaemodynamicQuestionDomain as HaemodynamicDomain,
  type HaemodynamicPilotQuestion,
} from '../../../src/types/haemodynamics.ts';

const PHASE_7D_NOW = '2026-12-05T08:00:00.000Z';

export type FiveOptions = [string, string, string, string, string];
export type FiveOptionExplanations = Record<'0' | '1' | '2' | '3' | '4', string>;

/**
 * Deterministically rotates the 5 answer options and remaps `incorrectOptionExplanations`
 * so the correct answer lands at `targetIndex`, guaranteeing exact A–E balance across each bank.
 */
export function rotateOptionsToTarget(
  options: FiveOptions,
  currentCorrectIndex: number,
  explanations: FiveOptionExplanations,
  targetIndex: number
): {
  options: FiveOptions;
  correctIndex: 0 | 1 | 2 | 3 | 4;
  incorrectOptionExplanations: FiveOptionExplanations;
} {
  const safeTarget = (((targetIndex % 5) + 5) % 5) as 0 | 1 | 2 | 3 | 4;
  const shift = (safeTarget - currentCorrectIndex + 5) % 5;
  if (shift === 0) {
    return {
      options: [...options] as FiveOptions,
      correctIndex: safeTarget,
      incorrectOptionExplanations: { ...explanations },
    };
  }
  const newOptions: string[] = new Array(5);
  const newExp: Record<string, string> = {};
  for (let oldIdx = 0; oldIdx < 5; oldIdx++) {
    const newIdx = (oldIdx + shift) % 5;
    newOptions[newIdx] = options[oldIdx];
    newExp[String(newIdx)] = explanations[String(oldIdx) as keyof FiveOptionExplanations];
  }
  return {
    options: newOptions as FiveOptions,
    correctIndex: safeTarget,
    incorrectOptionExplanations: newExp as FiveOptionExplanations,
  };
}

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

/* ============================================================================
 * 1. CORONARY ANGIOGRAPHY & PCI BUILDER (+70 -> 100)
 * ========================================================================== */

export interface AngioSeed {
  num: number; // 1..70
  angioDomain: AngioDomain | 'guideline_pci_management';
  angioCurriculumCategory: string;
  subcategory: string;
  difficulty: CardiologyDifficultyLevel;
  questionType: string;
  guidelineFramework?: CardiologyGuidelineFramework;
  estimatedTimeSec?: number;
  diagnosticTitle: string;
  clinicalVignette: string;
  options: FiveOptions;
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: FiveOptionExplanations;
  pathophysiology: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineIds: string[];
  citationNote?: string;
  trialReferenceIds?: string[];
}

export function buildAngioExpansionQuestion(seed: AngioSeed): AngioPilotQuestionRecord {
  const targetIndex = (seed.num - 1) % 5; // Exact [14,14,14,14,14] across 1..70
  const balanced = rotateOptionsToTarget(
    seed.options,
    seed.correctIndex,
    seed.incorrectOptionExplanations,
    targetIndex
  );

  const guidelineReferences = seed.guidelineIds.map((gid) => {
    const rec = CARDIOLOGY_GUIDELINE_BY_ID[gid];
    return {
      guidelineId: gid,
      title: rec ? rec.title : gid,
      organization: rec ? rec.organization : 'ESC / ACC-AHA / EAPCI',
      year: rec ? String(rec.publicationYear) : '2024',
      citationNote:
        seed.citationNote ||
        'Referenced active clinical practice guideline for interventional cardiology decision-making.',
    };
  });

  return {
    id: `cardio_angio_exp_${pad3(seed.num)}`,
    modality: 'angio',
    learnerSafeCode: `ANGIO-EXP-${pad3(seed.num)}`,
    angioDomain:
      seed.angioDomain === 'guideline_pci_management'
        ? 'guideline_pci_revascularisation'
        : seed.angioDomain,
    angioCurriculumCategory: seed.angioCurriculumCategory,
    category: 'Coronary Artery Disease & Interventional Cardiology',
    subcategory: seed.subcategory,
    difficulty: seed.difficulty,
    questionType: seed.questionType,
    guidelineFramework: seed.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: seed.estimatedTimeSec || (seed.difficulty === 'Foundation' ? 85 : seed.difficulty === 'Advanced' ? 105 : 120),
    mediaBasedQuestion: false,
    linkedAngioCaseId: null,
    linkedAngioCaseCode: null,
    mediaCalibrationStatus: 'not_applicable',
    diagnosticTitle: seed.diagnosticTitle,
    clinicalVignette: seed.clinicalVignette,
    scenarioDisclosure:
      'Constructed educational interventional cardiology scenario for postgraduate board preparation; not an identifiable clinical record.',
    options: balanced.options,
    correctIndex: balanced.correctIndex,
    correctAnswerExplanation: seed.correctAnswerExplanation,
    incorrectOptionExplanations: balanced.incorrectOptionExplanations,
    pathophysiology: seed.pathophysiology,
    clinicalManagementImplications: seed.clinicalManagementImplications,
    examinationPearl: seed.examinationPearl,
    commonExaminationTrap: seed.commonExaminationTrap,
    guidelineReferences,
    trialReferenceIds: seed.trialReferenceIds || [],
    attributionRevealsDiagnosis: false,
    examinationSuitability: 'exam_eligible_pending_specialist_review',
    draftCompletenessStatus: 'complete_draft',
    requiresVisualFrameVerification: false,
    specialistVisualVerified: false,
    workflowStatus: 'Draft',
    published: false,
    version: 1,
    approvalHistory: [
      {
        timestampIso: PHASE_7D_NOW,
        actor: 'system_phase7d_authoring',
        fromStatus: 'Draft',
        toStatus: 'Draft',
        note: 'Phase 7D Coronary Angiography & PCI expansion draft created; strictly unpublished pending specialist review.',
      },
    ],
    createdBy: 'system_phase7d_authoring',
    createdAtIso: PHASE_7D_NOW,
    updatedAtIso: PHASE_7D_NOW,
  };
}

/* ============================================================================
 * 2. CARDIAC MRI BUILDER (+45 -> 75)
 * ========================================================================== */

export interface CmrSeed {
  num: number; // 1..45
  cmrDomain?: CmrDomain;
  cmrCurriculumCategory: CmrCurriculumCategory;
  subcategory: string;
  difficulty: CardiologyDifficultyLevel;
  questionType: string;
  guidelineFramework?: CardiologyGuidelineFramework;
  estimatedTimeSec?: number;
  diagnosticTitle: string;
  clinicalVignette: string;
  options: FiveOptions;
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: FiveOptionExplanations;
  clinicalReasoningPathway: string;
  clinicalPearl: string;
  examinationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds?: string[];
}

export function buildCmrExpansionQuestion(seed: CmrSeed): CmrPilotQuestionRecord {
  const targetIndex = (seed.num - 1) % 5; // Exact [9,9,9,9,9] across 1..45
  const balanced = rotateOptionsToTarget(
    seed.options,
    seed.correctIndex,
    seed.incorrectOptionExplanations,
    targetIndex
  );

  return {
    id: `cardio_cmr_exp_${pad3(seed.num)}`,
    modality: 'cmr',
    learnerSafeCode: `CMR-EXP-${pad3(seed.num)}`,
    cmrDomain: seed.cmrDomain || 'guideline_clinical_reasoning',
    cmrCurriculumCategory: seed.cmrCurriculumCategory,
    category: 'Cardiac MRI',
    subcategory: seed.subcategory,
    difficulty: seed.difficulty,
    questionType: seed.questionType,
    guidelineFramework: seed.guidelineFramework || 'International / General',
    estimatedTimeSec: seed.estimatedTimeSec || (seed.difficulty === 'Foundation' ? 85 : seed.difficulty === 'Advanced' ? 105 : 120),
    mediaBasedQuestion: false,
    linkedCmrCaseId: null,
    linkedCmrCaseCode: null,
    mediaCalibrationStatus: 'not_applicable',
    requiresQuantitativeCalibration: false,
    attributionRevealsDiagnosis: false,
    examinationSuitability: 'exam_eligible_after_specialist_approval',
    requiresVisualFrameVerification: false,
    specialistVisualVerified: false,
    draftCompletenessStatus: 'complete_draft',
    scenarioDisclosure: CMR_MEDIA_FREE_REASONING_DISCLOSURE,
    diagnosticTitle: seed.diagnosticTitle,
    clinicalVignette: seed.clinicalVignette,
    options: balanced.options,
    correctIndex: balanced.correctIndex,
    correctAnswerExplanation: seed.correctAnswerExplanation,
    incorrectOptionExplanations: balanced.incorrectOptionExplanations,
    clinicalReasoningPathway: seed.clinicalReasoningPathway,
    clinicalPearl: seed.clinicalPearl,
    examinationTrap: seed.examinationTrap,
    guidelineReferenceIds: seed.guidelineReferenceIds,
    studyReferenceIds: seed.studyReferenceIds || [],
    workflowStatus: 'Draft',
    published: false,
    version: 1,
    createdBy: 'system_phase7d_authoring',
    createdAtIso: PHASE_7D_NOW,
    updatedAtIso: PHASE_7D_NOW,
  };
}

/* ============================================================================
 * 3. CARDIAC CT BUILDER (+45 -> 75)
 * ========================================================================== */

export interface CtSeed {
  num: number; // 1..45
  ctDomain?: CtDomain;
  ctCurriculumCategory: CtCurriculumCategory;
  subcategory: string;
  difficulty: CardiologyDifficultyLevel;
  questionType: string;
  guidelineFramework?: CardiologyGuidelineFramework;
  estimatedTimeSec?: number;
  diagnosticTitle: string;
  clinicalVignette: string;
  options: FiveOptions;
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: FiveOptionExplanations;
  clinicalReasoningPathway: string;
  clinicalPearl: string;
  examinationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds?: string[];
}

export function buildCtExpansionQuestion(seed: CtSeed): CtPilotQuestionRecord {
  const targetIndex = (seed.num - 1) % 5; // Exact [9,9,9,9,9] across 1..45
  const balanced = rotateOptionsToTarget(
    seed.options,
    seed.correctIndex,
    seed.incorrectOptionExplanations,
    targetIndex
  );

  return {
    id: `ct_exp_${pad3(seed.num)}`,
    modality: 'ct',
    learnerSafeCode: `CT-EXP-${pad3(seed.num)}`,
    ctDomain: seed.ctDomain || 'guideline_ct_clinical_reasoning',
    ctCurriculumCategory: seed.ctCurriculumCategory,
    category: 'Advanced cardiac imaging',
    subcategory: seed.subcategory,
    difficulty: seed.difficulty,
    questionType: seed.questionType,
    guidelineFramework: seed.guidelineFramework || 'International / General',
    estimatedTimeSec: seed.estimatedTimeSec || (seed.difficulty === 'Foundation' ? 85 : seed.difficulty === 'Advanced' ? 105 : 120),
    mediaBasedQuestion: false,
    linkedCtCaseId: null,
    linkedCtCaseCode: null,
    mediaCalibrationStatus: 'not_applicable',
    requiresQuantitativeCalibration: false,
    attributionRevealsDiagnosis: false,
    examinationSuitability: 'exam_eligible_after_specialist_approval',
    requiresVisualFrameVerification: false,
    specialistVisualVerified: false,
    draftCompletenessStatus: 'complete_draft',
    scenarioDisclosure: CT_MEDIA_FREE_REASONING_DISCLOSURE,
    diagnosticTitle: seed.diagnosticTitle,
    clinicalVignette: seed.clinicalVignette,
    options: balanced.options,
    correctIndex: balanced.correctIndex,
    correctAnswerExplanation: seed.correctAnswerExplanation,
    incorrectOptionExplanations: balanced.incorrectOptionExplanations,
    clinicalReasoningPathway: seed.clinicalReasoningPathway,
    clinicalPearl: seed.clinicalPearl,
    examinationTrap: seed.examinationTrap,
    guidelineReferenceIds: seed.guidelineReferenceIds,
    studyReferenceIds: seed.studyReferenceIds || [],
    workflowStatus: 'Draft',
    published: false,
    version: 1,
    createdBy: 'system_phase7d_authoring',
    createdAtIso: PHASE_7D_NOW,
    updatedAtIso: PHASE_7D_NOW,
  };
}

/* ============================================================================
 * 4. INVASIVE HAEMODYNAMICS BUILDER (+20 -> 50)
 * ========================================================================== */

export interface HaemoSeed {
  num: number; // 1..20
  haemodynamicsDomain?: HaemodynamicDomain;
  haemodynamicsCurriculumCategory: HaemodynamicCurriculumCategory;
  category: string;
  subcategory: string;
  difficulty: CardiologyDifficultyLevel;
  questionType: string;
  guidelineFramework?: CardiologyGuidelineFramework;
  estimatedTimeSec?: number;
  diagnosticTitle: string;
  clinicalVignette: string;
  options: FiveOptions;
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: FiveOptionExplanations;
  pathophysiology: string;
  clinicalReasoningPathway: string;
  managementImplications: string;
  clinicalPearl: string;
  examinationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds?: string[];
}

export function buildHaemoExpansionQuestion(seed: HaemoSeed): HaemodynamicPilotQuestion {
  const targetIndex = (seed.num - 1) % 5; // Exact [4,4,4,4,4] across 1..20
  const balanced = rotateOptionsToTarget(
    seed.options,
    seed.correctIndex,
    seed.incorrectOptionExplanations,
    targetIndex
  );

  return {
    id: `haemo_exp_${pad3(seed.num)}`,
    modality: 'haemodynamics',
    learnerSafeCode: `HAEMO-EXP-${pad3(seed.num)}`,
    haemodynamicsDomain: seed.haemodynamicsDomain || 'guideline_clinical_reasoning',
    haemodynamicsCurriculumCategory: seed.haemodynamicsCurriculumCategory,
    category: seed.category as CardiologyTopic,
    subcategory: seed.subcategory,
    difficulty: seed.difficulty,
    questionType: seed.questionType,
    guidelineFramework: seed.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: seed.estimatedTimeSec || (seed.difficulty === 'Foundation' ? 85 : seed.difficulty === 'Advanced' ? 105 : 120),
    mediaBasedQuestion: false,
    linkedHaemodynamicsCaseId: null,
    linkedHaemodynamicsCaseCode: null,
    schematicScenarioId: null,
    mediaCalibrationStatus: 'not_applicable',
    requiresQuantitativeCalibration: false,
    attributionRevealsDiagnosis: false,
    examinationSuitability: 'exam_eligible_after_specialist_approval',
    requiresVisualFrameVerification: false,
    specialistVisualVerified: false,
    draftCompletenessStatus: 'complete_draft',
    scenarioDisclosure: HAEMO_SIMULATED_CLINICAL_DISCLOSURE,
    diagnosticTitle: seed.diagnosticTitle,
    clinicalVignette: seed.clinicalVignette,
    options: balanced.options,
    correctIndex: balanced.correctIndex,
    correctAnswerExplanation: seed.correctAnswerExplanation,
    incorrectOptionExplanations: balanced.incorrectOptionExplanations,
    pathophysiology: seed.pathophysiology,
    clinicalReasoningPathway: seed.clinicalReasoningPathway,
    managementImplications: seed.managementImplications,
    clinicalPearl: seed.clinicalPearl,
    examinationTrap: seed.examinationTrap,
    guidelineReferenceIds: seed.guidelineReferenceIds,
    studyReferenceIds: seed.studyReferenceIds || [],
    workflowStatus: 'Draft',
    published: false,
    reviewChecklist: createEmptyHaemodynamicChecklist(),
    version: 1,
    createdBy: 'system_phase7d_authoring',
    createdAtIso: PHASE_7D_NOW,
    updatedAtIso: PHASE_7D_NOW,
  };
}
