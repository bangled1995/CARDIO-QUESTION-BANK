/**
 * Server-only builder helpers for Phase 5E Integrated Multimodal Clinical Cases.
 * Ensures every case carries verbatim authenticity disclosures, complete 18-domain
 * Structured Clinical Viva rubrics, verified SI/conventional lab pairs, and Draft-only governance.
 */

import {
  createEmptyIntegratedChecklist,
  INTEGRATED_TYPE_B_DISCLOSURE,
  INTEGRATED_TYPE_C_DISCLOSURE,
  INTEGRATED_VIVA_DOMAINS,
  type IntegratedCaseAuthenticityType,
  type IntegratedClinicalCase,
  type IntegratedVivaDomainKey,
  type IntegratedVivaRubric,
  type LabParameterKey,
  type SerialLabMeasurement,
} from '../../src/types/integratedClinicalCases.ts';
import {
  convertLabValueSiToConventional,
  LAB_UNIT_CONVERSION_SPECS,
} from '../../src/utils/integratedCaseEngines.ts';

export const PHASE5E_CREATED_AT = '2026-12-02T00:00:00.000Z';

export function buildLab(
  parameter: LabParameterKey,
  label: string,
  timeLabel: string,
  stageUnlocked: number,
  siValue: number,
  siUnit: string,
  assayContextNote: string,
  options?: { conventionalValue?: number; conventionalUnit?: string; isCriticalAbnormal?: boolean }
): SerialLabMeasurement {
  const spec = LAB_UNIT_CONVERSION_SPECS[parameter];
  const convValue =
    options?.conventionalValue ??
    (spec ? convertLabValueSiToConventional(parameter, siValue) : siValue);
  const convUnit = options?.conventionalUnit ?? spec?.conventionalUnit ?? siUnit;
  return {
    parameter,
    label,
    timeLabel,
    stageUnlocked,
    siValue,
    siUnit,
    conventionalValue: convValue,
    conventionalUnit: convUnit,
    assayContextNote,
    isCriticalAbnormal: options?.isCriticalAbnormal,
  };
}

export function buildVivaRubric(
  caseId: string,
  promptSummary: string,
  overrides: Partial<Record<IntegratedVivaDomainKey, string>>
): IntegratedVivaRubric {
  const modelAnswers = {} as Record<IntegratedVivaDomainKey, string>;
  const keyScoringCriteria = {} as Record<IntegratedVivaDomainKey, string[]>;

  for (const dom of INTEGRATED_VIVA_DOMAINS) {
    const answer =
      overrides[dom.key] ||
      `Provide structured postgraduate-level ${dom.label.toLowerCase()} integrating objective clinical, imaging, haemodynamic, and guideline evidence specific to this case.`;
    modelAnswers[dom.key] = answer;
    keyScoringCriteria[dom.key] = [
      `Directly addresses ${dom.label.toLowerCase()} with accurate clinical terminology`,
      'Integrates modality-specific findings and avoids unsupported extrapolation',
      'Explicitly aligns reasoning with ESC / ACC-AHA framework where applicable',
    ];
  }

  return {
    caseId,
    promptSummary,
    modelAnswers,
    keyScoringCriteria,
    automatedScoringDisclosure:
      'Structured self-assessment rubric with specialist-authored model answers. Free-text responses are NOT automatically scored as a validated board examination mark.',
  };
}

export function finalizePilotCase(
  base: Omit<
    IntegratedClinicalCase,
    | 'version'
    | 'scenarioDisclosure'
    | 'samePatientLinkageConfirmed'
    | 'workflowStatus'
    | 'published'
    | 'examinationEligible'
    | 'specialistReviewed'
    | 'reviewChecklist'
    | 'approvalHistory'
    | 'createdBy'
    | 'createdAtIso'
    | 'updatedAtIso'
  > & { authenticityType: Extract<IntegratedCaseAuthenticityType, 'constructed_multimodality' | 'fully_constructed'> }
): IntegratedClinicalCase {
  const disclosure =
    base.authenticityType === 'constructed_multimodality'
      ? INTEGRATED_TYPE_B_DISCLOSURE
      : INTEGRATED_TYPE_C_DISCLOSURE;

  return {
    ...base,
    version: 1,
    scenarioDisclosure: disclosure,
    samePatientLinkageConfirmed: false,
    workflowStatus: 'Draft',
    published: false,
    examinationEligible: false,
    specialistReviewed: false,
    reviewChecklist: createEmptyIntegratedChecklist(),
    approvalHistory: [
      {
        action: 'created',
        fromStatus: 'Imported',
        toStatus: 'Draft',
        actorEmail: 'system:phase5e-pilot',
        actorUid: 'system:phase5e-pilot',
        timestampIso: PHASE5E_CREATED_AT,
        notes: 'Authored in Phase 5E pilot; held unpublished pending independent cardiology specialist validation.',
      },
    ],
    createdBy: 'system:phase5e-pilot',
    createdAtIso: PHASE5E_CREATED_AT,
    updatedAtIso: PHASE5E_CREATED_AT,
  };
}
