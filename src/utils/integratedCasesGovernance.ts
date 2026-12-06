/**
 * Cardiology Masterclass — Phase 5E: Integrated Multimodal Clinical Cases Governance,
 * Authenticity Safeguards, Publication Dependencies & Zero-Leakage Sanitizers
 */

import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
} from '../types/cardiology.ts';
import {
  INTEGRATED_TYPE_A_DISCLOSURE,
  INTEGRATED_TYPE_B_DISCLOSURE,
  INTEGRATED_TYPE_C_DISCLOSURE,
  type IntegratedCaseAuthenticityType,
  type IntegratedCaseQuestion,
  type IntegratedClinicalCase,
  type IntegratedLearnerCaseSummary,
  type IntegratedLearnerSafeQuestion,
  type IntegratedSpecialistChecklist,
  type PublicationDependencyCheck,
} from '../types/integratedClinicalCases.ts';

/* ============================================================================
 * WORKFLOW TRANSITION RULES (REUSED FROM PHASES 2–5D)
 * Draft -> Evidence Verification -> Specialist Review -> Approved -> Published
 * ========================================================================== */

export const ALLOWED_INTEGRATED_TRANSITIONS: Record<
  CardiologyContentWorkflowStatus,
  CardiologyContentWorkflowStatus[]
> = {
  Imported: ['Draft'],
  'Technical Validation': ['Draft'],
  Draft: ['Evidence Verification', 'Returned for Revision'],
  'Evidence Verification': ['Specialist Review', 'Returned for Revision', 'Draft'],
  'Specialist Review': ['Approved', 'Returned for Revision'],
  Approved: ['Published', 'Returned for Revision'],
  Published: ['Returned for Revision'],
  'Returned for Revision': ['Draft', 'Evidence Verification'],
  Rejected: ['Draft'],
  Withdrawn: ['Draft'],
};

export function isIntegratedTransitionAllowed(
  fromStatus: CardiologyContentWorkflowStatus,
  toStatus: CardiologyContentWorkflowStatus
): boolean {
  if (fromStatus === toStatus) return true;
  return (ALLOWED_INTEGRATED_TRANSITIONS[fromStatus] || []).includes(toStatus);
}

/* ============================================================================
 * DIAGNOSTIC SPOILER GUARD & AUTHENTICITY DISCLOSURE ENFORCEMENT
 * ========================================================================== */

const INTEGRATED_SPOILER_PATTERNS = [
  /stemi/i,
  /nstemi/i,
  /amyloid/i,
  /myocarditis/i,
  /constrict/i,
  /restrict/i,
  /tamponade/i,
  /hocm/i,
  /hypertrophic/i,
  /cardiogenic/i,
  /aortic[_-]?stenosis/i,
  /mitral[_-]?regurg/i,
  /pulmonary[_-]?hypertension/i,
  /ventricular[_-]?tachy/i,
];

export function hasDiagnosticSpoilerInIntegratedCode(code: string): boolean {
  return INTEGRATED_SPOILER_PATTERNS.some((re) => re.test(code));
}

export function getExpectedDisclosureForAuthenticityType(
  type: IntegratedCaseAuthenticityType
): string {
  switch (type) {
    case 'authentic_longitudinal':
      return INTEGRATED_TYPE_A_DISCLOSURE;
    case 'constructed_multimodality':
      return INTEGRATED_TYPE_B_DISCLOSURE;
    case 'fully_constructed':
      return INTEGRATED_TYPE_C_DISCLOSURE;
  }
}

export function validateSamePatientAndDisclosureSafeguards(c: IntegratedClinicalCase): {
  valid: boolean;
  violations: string[];
} {
  const violations: string[] = [];
  const expectedDisclosure = getExpectedDisclosureForAuthenticityType(c.authenticityType);
  if (c.scenarioDisclosure !== expectedDisclosure) {
    violations.push(
      `Case ${c.caseCode} disclosure text does not match verbatim mandatory disclosure for type "${c.authenticityType}".`
    );
  }

  if (c.authenticityType === 'authentic_longitudinal') {
    if (!c.samePatientLinkageConfirmed) {
      violations.push(
        `Type A authentic longitudinal case ${c.caseCode} requires verified same-patient linkage.`
      );
    }
    for (const ref of c.mediaReferences) {
      if (!ref.samePatientVerified || ref.illustrativeOnly) {
        violations.push(
          `Type A case ${c.caseCode} media ref ${ref.refId} lacks verified same-patient confirmation.`
        );
      }
    }
  } else if (c.authenticityType === 'constructed_multimodality') {
    if (c.samePatientLinkageConfirmed) {
      violations.push(
        `Type B constructed multimodality case ${c.caseCode} must NEVER claim verified same-patient linkage.`
      );
    }
    for (const ref of c.mediaReferences) {
      if (ref.samePatientVerified || !ref.illustrativeOnly) {
        violations.push(
          `Type B case ${c.caseCode} media ref ${ref.refId} must be marked illustrativeOnly=true and samePatientVerified=false.`
        );
      }
    }
  } else {
    // Type C fully constructed
    if (c.samePatientLinkageConfirmed) {
      violations.push(
        `Type C fully constructed case ${c.caseCode} must NEVER claim same-patient linkage.`
      );
    }
    const nonSchematicMedia = c.mediaReferences.filter(
      (r) => r.modality !== 'haemodynamics_schematic'
    );
    if (nonSchematicMedia.length > 0) {
      violations.push(
        `Type C fully constructed case ${c.caseCode} must not attach authentic patient media (${nonSchematicMedia.length} found); classify as Type B instead.`
      );
    }
  }

  return { valid: violations.length === 0, violations };
}

/* ============================================================================
 * CHECKLIST & PUBLICATION ELIGIBILITY GATES (WITH DEPENDENCY ENFORCEMENT)
 * ========================================================================== */

export function evaluateIntegratedChecklist(
  checklist: IntegratedSpecialistChecklist | undefined
): { complete: boolean; missingKeys: string[] } {
  if (!checklist) return { complete: false, missingKeys: ['entire_checklist'] };
  const entries = Object.entries(checklist) as Array<[keyof IntegratedSpecialistChecklist, boolean]>;
  const missingKeys = entries.filter(([, v]) => v !== true).map(([k]) => k);
  return { complete: missingKeys.length === 0, missingKeys };
}

export function evaluateIntegratedCasePublicationEligibility(
  caseRecord: IntegratedClinicalCase,
  linkedQuestions: IntegratedCaseQuestion[],
  dependencyChecks: PublicationDependencyCheck[]
): { eligible: boolean; blockers: string[] } {
  const blockers: string[] = [];

  if (caseRecord.workflowStatus !== 'Approved' && caseRecord.workflowStatus !== 'Published') {
    blockers.push(
      `Case workflow status is "${caseRecord.workflowStatus}" (must reach "Approved" prior to publication).`
    );
  }
  if (!caseRecord.specialistReviewed) {
    blockers.push('Independent cardiology specialist review sign-off is required.');
  }
  const checklist = evaluateIntegratedChecklist(caseRecord.reviewChecklist);
  if (!checklist.complete) {
    blockers.push(
      `Specialist review checklist incomplete (${checklist.missingKeys.length} of 15 items unchecked).`
    );
  }

  const safeguard = validateSamePatientAndDisclosureSafeguards(caseRecord);
  if (!safeguard.valid) {
    blockers.push(...safeguard.violations);
  }

  if (caseRecord.stages.length < 4) {
    blockers.push('Integrated case must contain at least 4 sequential clinical stages.');
  }
  if (caseRecord.timeline.length < 3) {
    blockers.push('Integrated case must contain a chronologically verified clinical timeline.');
  }
  if (!caseRecord.guidelineReferenceIds.length) {
    blockers.push('At least one verified guideline reference is required.');
  }

  // Underlying media & modality publication dependency checks (Section 27)
  for (const dep of dependencyChecks) {
    if (!dep.assetExists) {
      blockers.push(
        `Missing source media asset "${dep.sourceAssetId}" (${dep.modality} / ${dep.sourceCaseId}).`
      );
    }
    if (dep.sourceCaseWithdrawn) {
      blockers.push(
        `Underlying source case "${dep.sourceCaseId}" (${dep.modality}) has been Withdrawn — dependent integrated case cannot be examination-eligible.`
      );
    }
    if (!dep.sourceCasePublished) {
      blockers.push(
        `Publication dependency blocked: underlying ${dep.modality} source case "${dep.sourceCaseId}" must be Published before this integrated case can be published.`
      );
    }
  }

  // Linked questions completeness check (Section 29)
  const incompleteQuestions = linkedQuestions.filter(
    (q) => q.draftCompletenessStatus !== 'complete_draft'
  );
  if (incompleteQuestions.length > 0) {
    blockers.push(
      `${incompleteQuestions.length} linked question(s) are incomplete templates and block examination eligibility.`
    );
  }

  const unapprovedQuestions = linkedQuestions.filter(
    (q) => q.workflowStatus !== 'Approved' && q.workflowStatus !== 'Published'
  );
  if (unapprovedQuestions.length > 0) {
    blockers.push(
      `${unapprovedQuestions.length} linked question(s) have not reached specialist Approved/Published status.`
    );
  }

  return { eligible: blockers.length === 0, blockers };
}

export function evaluateIntegratedQuestionPublicationEligibility(
  q: IntegratedCaseQuestion,
  parentCase: IntegratedClinicalCase | null,
  dependencyChecks: PublicationDependencyCheck[]
): { eligible: boolean; blockers: string[] } {
  const blockers: string[] = [];

  if (q.draftCompletenessStatus !== 'complete_draft') {
    blockers.push('Incomplete question template cannot be approved or published.');
  }
  if (q.workflowStatus !== 'Approved' && q.workflowStatus !== 'Published') {
    blockers.push(
      `Question workflow status is "${q.workflowStatus}" (must reach "Approved" prior to publication).`
    );
  }
  if (!q.specialistReviewed) {
    blockers.push('Specialist review sign-off is required.');
  }
  const checklist = evaluateIntegratedChecklist(q.reviewChecklist);
  if (!checklist.complete) {
    blockers.push(
      `Question specialist checklist incomplete (${checklist.missingKeys.length} items unchecked).`
    );
  }
  if (!parentCase) {
    blockers.push(`Linked integrated clinical case "${q.linkedIntegratedCaseId}" not found.`);
  } else if (!parentCase.published || parentCase.workflowStatus !== 'Published') {
    blockers.push(
      `Dual-publication gate: parent integrated case "${parentCase.caseCode}" must be Approved and Published first.`
    );
  }
  if (q.options.length !== 5 || q.options.some((o) => !o || o.trim().length < 2)) {
    blockers.push('Question must provide 5 complete options.');
  }
  if (!q.correctAnswerExplanation || q.correctAnswerExplanation.trim().length < 25) {
    blockers.push('Correct answer explanation is incomplete.');
  }
  for (const k of ['0', '1', '2', '3', '4'] as const) {
    if (!q.incorrectOptionExplanations[k] || q.incorrectOptionExplanations[k].trim().length < 8) {
      blockers.push(`Option ${k} distractor explanation is missing.`);
    }
  }
  if (q.attributionRevealsDiagnosis && q.examinationSuitability !== 'teaching_only') {
    blockers.push(
      'Questions whose required licence attribution reveals the diagnosis must be classified as teaching_only.'
    );
  }
  for (const dep of dependencyChecks) {
    if (dep.sourceCaseWithdrawn) {
      blockers.push(
        `Underlying ${dep.modality} asset "${dep.sourceAssetId}" was withdrawn — question cannot remain examination-eligible.`
      );
    }
    if (!dep.sourceCasePublished) {
      blockers.push(
        `Underlying ${dep.modality} case "${dep.sourceCaseId}" is unpublished — cannot bypass underlying modality publication gate.`
      );
    }
  }

  return { eligible: blockers.length === 0, blockers };
}

/* ============================================================================
 * ZERO-LEAKAGE LEARNER SANITIZERS
 * ========================================================================== */

export function sanitizeIntegratedCaseSummaryForLearner(
  c: IntegratedClinicalCase
): IntegratedLearnerCaseSummary {
  const modalitiesIncluded = Array.from(new Set(c.mediaReferences.map((m) => m.modality)));
  return {
    id: c.id,
    caseCode: c.caseCode,
    version: c.version,
    authenticityType: c.authenticityType,
    scenarioDisclosure: c.scenarioDisclosure,
    samePatientLinkageConfirmed: c.samePatientLinkageConfirmed,
    learnerSafeTitle: c.learnerSafeTitle,
    curriculumCategory: c.curriculumCategory,
    cardiologyTopic: c.cardiologyTopic,
    isAcuteScenario: c.isAcuteScenario,
    isLongitudinalScenario: c.isLongitudinalScenario,
    hasModalityDiscordance: c.hasModalityDiscordance,
    difficulty: c.difficulty,
    learningObjectives: c.learningObjectives,
    totalStages: c.stages.length,
    linkedQuestionCount: c.linkedQuestionIds.length,
    modalitiesIncluded,
    recommendedCalculatorIds: c.recommendedCalculatorIds,
    published: c.published,
    examinationEligible: c.examinationEligible,
  };
}

export function sanitizeIntegratedQuestionForLearner(
  q: IntegratedCaseQuestion
): IntegratedLearnerSafeQuestion {
  return {
    id: q.id,
    modality: 'integrated_case',
    learnerSafeCode: q.learnerSafeCode,
    linkedIntegratedCaseId: q.linkedIntegratedCaseId,
    integratedCaseCode: q.integratedCaseCode,
    stageNumber: q.stageNumber,
    decisionPointOrder: q.decisionPointOrder,
    decisionPointType: q.decisionPointType,
    curriculumCategory: q.curriculumCategory,
    difficulty: q.difficulty,
    guidelineFramework: q.guidelineFramework,
    estimatedTimeSec: q.estimatedTimeSec,
    stem: q.stem,
    options: q.options,
    linkedMediaRefIds: q.linkedMediaRefIds,
    primaryModalityTested: q.primaryModalityTested,
    draftCompletenessStatus: q.draftCompletenessStatus,
  };
}

export function appendIntegratedApprovalEntry(
  history: CardiologyApprovalHistoryEntry[] | undefined,
  entry: CardiologyApprovalHistoryEntry
): CardiologyApprovalHistoryEntry[] {
  return [...(history || []), entry];
}
