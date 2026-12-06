import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
} from '../types/cardiology.ts';
import {
  HAEMO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
  HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE,
  HAEMO_SIMULATED_CLINICAL_DISCLOSURE,
  type HaemodynamicClinicalCase,
  type HaemodynamicLearnerSafeCase,
  type HaemodynamicLearnerSafeQuestion,
  type HaemodynamicPilotQuestion,
  type HaemodynamicReviewChecklist,
} from '../types/haemodynamics.ts';

/* ============================================================================
 * WORKFLOW TRANSITIONS (NO DRAFT -> PUBLISHED SHORTCUT)
 * ========================================================================== */

export const ALLOWED_HAEMO_TRANSITIONS: Record<
  CardiologyContentWorkflowStatus,
  CardiologyContentWorkflowStatus[]
> = {
  Imported: ['Technical Validation', 'Draft', 'Rejected'],
  'Technical Validation': ['Draft', 'Returned for Revision', 'Rejected'],
  Draft: ['Evidence Verification', 'Returned for Revision', 'Rejected'],
  'Evidence Verification': ['Specialist Review', 'Returned for Revision', 'Rejected'],
  'Specialist Review': ['Approved', 'Returned for Revision', 'Rejected'],
  Approved: ['Published', 'Returned for Revision', 'Withdrawn'],
  Published: ['Withdrawn', 'Returned for Revision'],
  'Returned for Revision': ['Draft', 'Evidence Verification', 'Rejected'],
  Rejected: ['Draft'],
  Withdrawn: ['Draft'],
};

export function isHaemoTransitionAllowed(
  from: CardiologyContentWorkflowStatus,
  to: CardiologyContentWorkflowStatus
): boolean {
  return (ALLOWED_HAEMO_TRANSITIONS[from] || []).includes(to);
}

/* ============================================================================
 * SPOILER IDENTIFIER & FILENAME SANITISATION
 * ========================================================================== */

const DIAGNOSTIC_SPOILER_PATTERNS = [
  /tamponade/i,
  /constrict/i,
  /restrictive/i,
  /eisenmenger/i,
  /stenosis/i,
  /regurgitation/i,
  /hocm/i,
  /brockenbrough/i,
  /cardiogenic/i,
  /hypertension/i,
  /shunt/i,
  /dissection/i,
  /cannon/i,
  /overdamp/i,
  /underdamp/i,
  /hfpef/i,
];

export function hasDiagnosticSpoilerInIdentifier(identifier: string): boolean {
  return DIAGNOSTIC_SPOILER_PATTERNS.some((re) => re.test(identifier));
}

/* ============================================================================
 * CHECKLIST & PUBLICATION ELIGIBILITY GATES
 * ========================================================================== */

export function evaluateHaemoChecklistCompleteness(
  checklist?: HaemodynamicReviewChecklist
): { complete: boolean; missingKeys: string[] } {
  if (!checklist) {
    return { complete: false, missingKeys: ['Review checklist not initiated'] };
  }
  const missingKeys: string[] = [];
  for (const [k, v] of Object.entries(checklist)) {
    if (v !== true) missingKeys.push(k);
  }
  return { complete: missingKeys.length === 0, missingKeys };
}

export function evaluateHaemodynamicCasePublicationEligibility(
  item: HaemodynamicClinicalCase
): { eligible: boolean; blockers: string[] } {
  const blockers: string[] = [];

  if (item.workflowStatus !== 'Approved' && item.workflowStatus !== 'Published') {
    blockers.push(`Workflow status is "${item.workflowStatus}" (must reach "Approved" before publication).`);
  }
  if (!item.specialistReviewed || item.provenance.specialistValidationStatus !== 'Validated') {
    blockers.push('Specialist clinical validation has not been completed.');
  }
  if (item.provenance.deIdentificationStatus !== 'Verified De-Identified') {
    blockers.push('De-identification status is not verified.');
  }
  if (!item.provenance.redistributionPermission || !item.provenance.exactLicence) {
    blockers.push('Verified open redistribution licence metadata is missing.');
  }
  if (!item.mediaAssets.length) {
    blockers.push('At least one verified clinical media asset is required.');
  }
  if (hasDiagnosticSpoilerInIdentifier(item.caseCode)) {
    blockers.push('Case code contains diagnostic spoiler terminology.');
  }
  for (const asset of item.mediaAssets) {
    if (hasDiagnosticSpoilerInIdentifier(asset.opaqueFilename)) {
      blockers.push(`Asset filename "${asset.opaqueFilename}" contains diagnostic spoiler terminology.`);
    }
  }
  if (item.storagePersistence === 'ephemeral_runtime_upload') {
    blockers.push('Ephemeral runtime uploads cannot be published as permanent clinical cases on Starter Tier preview storage.');
  }
  const checklistStatus = evaluateHaemoChecklistCompleteness(item.reviewChecklist);
  if (!checklistStatus.complete) {
    blockers.push(`Incomplete specialist review checklist (${checklistStatus.missingKeys.length} item(s) unchecked).`);
  }

  return { eligible: blockers.length === 0, blockers };
}

export function evaluateHaemodynamicQuestionPublicationEligibility(
  q: HaemodynamicPilotQuestion,
  linkedCase?: HaemodynamicClinicalCase | null
): { eligible: boolean; blockers: string[] } {
  const blockers: string[] = [];

  if (q.draftCompletenessStatus !== 'complete_draft') {
    blockers.push('Incomplete question template cannot be approved or published.');
  }
  if (q.workflowStatus !== 'Approved' && q.workflowStatus !== 'Published') {
    blockers.push(`Workflow status is "${q.workflowStatus}" (must reach "Approved" before publication).`);
  }
  if (q.requiresVisualFrameVerification && !q.specialistVisualVerified) {
    blockers.push('Visual waveform frame verification by a cardiology specialist is required.');
  }
  if (q.requiresQuantitativeCalibration && q.mediaCalibrationStatus !== 'verified_pressure_and_time_calibrated') {
    blockers.push('Quantitative waveform question requires verified pressure and time calibration.');
  }
  if (q.mediaBasedQuestion) {
    if (!q.linkedHaemodynamicsCaseId) {
      blockers.push('Media-based question is missing a linked clinical haemodynamic case ID.');
    } else if (!linkedCase) {
      blockers.push(`Linked clinical case "${q.linkedHaemodynamicsCaseId}" could not be found.`);
    } else if (!linkedCase.published) {
      blockers.push(
        `Dual-publication gate: linked clinical case "${linkedCase.caseCode}" must be Approved and Published before this question can be published.`
      );
    }
  }
  if (q.options.length !== 5 || q.options.some((o) => !o || o.trim().length < 2)) {
    blockers.push('Question must contain 5 complete options.');
  }
  if (!q.correctAnswerExplanation || q.correctAnswerExplanation.trim().length < 20) {
    blockers.push('Correct answer explanation is incomplete.');
  }
  for (const idx of ['0', '1', '2', '3', '4'] as const) {
    if (!q.incorrectOptionExplanations[idx] || q.incorrectOptionExplanations[idx].trim().length < 8) {
      blockers.push(`Explanation for option ${idx} is missing.`);
    }
  }
  if (!q.guidelineReferenceIds.length) {
    blockers.push('At least one verified guideline reference is required.');
  }
  const validDisclosures: string[] = [
    HAEMO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
    HAEMO_SIMULATED_CLINICAL_DISCLOSURE,
    HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE,
  ];
  if (!validDisclosures.includes(q.scenarioDisclosure)) {
    blockers.push('Mandatory educational scenario disclosure is missing or non-standard.');
  }
  if (q.attributionRevealsDiagnosis && q.examinationSuitability !== 'teaching_only') {
    blockers.push('Questions whose required licence attribution reveals the diagnosis must be classified as teaching_only.');
  }
  const checklistStatus = evaluateHaemoChecklistCompleteness(q.reviewChecklist);
  if (!checklistStatus.complete) {
    blockers.push(`Incomplete specialist review checklist (${checklistStatus.missingKeys.length} item(s) unchecked).`);
  }

  return { eligible: blockers.length === 0, blockers };
}

/* ============================================================================
 * PRE-SUBMISSION LEARNER SANITIZERS (ZERO ANSWER / SPOILER LEAKAGE)
 * ========================================================================== */

export function sanitizeHaemodynamicCaseForLearner(
  c: HaemodynamicClinicalCase
): HaemodynamicLearnerSafeCase {
  return {
    id: c.id,
    caseCode: c.caseCode,
    learnerSafeTitle: c.learnerSafeTitle,
    category: c.category,
    difficulty: c.difficulty,
    clinicalContext: c.clinicalContext,
    scenarioDisclosure: c.scenarioDisclosure,
    mediaAssets: c.mediaAssets.map((a) => ({
      assetId: a.assetId,
      mediaKind: a.mediaKind,
      mimeType: a.mimeType,
      viewLabel: a.viewLabel,
      pressureChannels: [...a.pressureChannels],
      pressureUnits: a.pressureUnits,
      timeCalibration: a.timeCalibration,
      samplingFrequencyHz: a.samplingFrequencyHz,
      respiratoryReferenceAvailable: a.respiratoryReferenceAvailable,
      ecgReferenceAvailable: a.ecgReferenceAvailable,
      simultaneousAcquisition: a.simultaneousAcquisition,
      calibrationStatus: a.calibrationStatus,
      pressureCalibrationVerified: a.pressureCalibrationVerified,
      timeCalibrationVerified: a.timeCalibrationVerified,
      calibrationNotes: a.calibrationNotes,
    })),
    quantitativeMeasurementReady: c.quantitativeMeasurementReady,
    simultaneousMultichannel: c.simultaneousMultichannel,
    ecgLinked: c.ecgLinked,
    respiratoryLinked: c.respiratoryLinked,
    attributionNotice: `${c.provenance.authorAttribution} (${c.provenance.exactLicence})`,
    attributionRevealsDiagnosis: c.provenance.attributionRevealsDiagnosis,
    licence: c.provenance.exactLicence,
    licenceUrl: c.provenance.licenceUrl,
    safeAnnotations: c.annotations.filter((ann) => !ann.revealsDiagnosis),
    published: c.published,
    examinationSuitability: c.examinationSuitability,
  };
}

export function sanitizeHaemodynamicQuestionForLearner(
  q: HaemodynamicPilotQuestion
): HaemodynamicLearnerSafeQuestion {
  return {
    id: q.id,
    modality: 'haemodynamics',
    learnerSafeCode: q.learnerSafeCode,
    haemodynamicsDomain: q.haemodynamicsDomain,
    haemodynamicsCurriculumCategory: q.haemodynamicsCurriculumCategory,
    category: q.category,
    subcategory: q.subcategory,
    difficulty: q.difficulty,
    questionType: q.questionType,
    guidelineFramework: q.guidelineFramework,
    estimatedTimeSec: q.estimatedTimeSec,
    mediaBasedQuestion: q.mediaBasedQuestion,
    linkedHaemodynamicsCaseId: q.linkedHaemodynamicsCaseId,
    linkedHaemodynamicsCaseCode: q.linkedHaemodynamicsCaseCode,
    schematicScenarioId: q.schematicScenarioId ?? null,
    scenarioDisclosure: q.scenarioDisclosure,
    clinicalVignette: q.clinicalVignette,
    options: [...q.options] as [string, string, string, string, string],
    examinationSuitability: q.examinationSuitability,
    published: q.published,
    version: q.version,
  };
}

export function appendHaemoApprovalEntry(
  history: CardiologyApprovalHistoryEntry[] | undefined,
  entry: CardiologyApprovalHistoryEntry
): CardiologyApprovalHistoryEntry[] {
  return [...(history || []), entry];
}
