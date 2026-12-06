import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../data/cardiologyTrialsRegistry.ts';
import {
  ECG_SIMULATED_SCENARIO_DISCLOSURE,
  type CardiologyEcgCaseRecord,
  type CardiologyEcgQuestionRecord,
  type EcgAdminCatalogRecord,
  type EcgAnnotation,
  type SanitizedPreSubmissionEcgQuestion,
} from '../types/ecg.ts';

export interface EcgQuestionValidationResult {
  passed: boolean;
  blockingReasons: string[];
  warnings: string[];
  verifiedReferenceCount: number;
  unverifiedReferenceCount: number;
}

const VERIFIED_GUIDELINE_IDS = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
const VERIFIED_TRIAL_IDS = new Set(CARDIOLOGY_TRIALS_REGISTRY.map((t) => t.id));

function normalizeTextTokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 4)
  );
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const token of a) {
    if (b.has(token)) intersection += 1;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Strictly sanitize an ECG question for learner display BEFORE answer submission (Phase 3C Sections 13 & 18).
 * Removes:
 * - correctIndex
 * - correctAnswerExplanation & incorrectOptionExplanations
 * - pathophysiology, clinicalManagementImplications, examinationPearl, commonExaminationTrap
 * - structuredEcgInterpretation
 * - administrative title, category/subcategory/ecgCategory spoilers
 * - originalRecordId, SCP diagnostic codes
 * - all annotations where revealsAnswer === true
 */
export function sanitizeEcgQuestionForPreSubmission(
  question: CardiologyEcgQuestionRecord,
  caseAnnotations: EcgAnnotation[] = []
): SanitizedPreSubmissionEcgQuestion {
  const nonSpoilerAnnotations = (caseAnnotations || []).filter((ann) => ann.revealsAnswer === false);

  return {
    id: question.id,
    linkedEcgCaseId: question.linkedEcgCaseId,
    opaqueWaveformAssetId: question.opaqueWaveformAssetId,
    waveformAssetRef: question.waveformAssetRef,
    ecgCaseCode: question.ecgCaseCode,
    ecgDomain: question.ecgDomain,
    clinicalVignette: question.clinicalVignette,
    simulatedScenarioDisclosure: ECG_SIMULATED_SCENARIO_DISCLOSURE,
    patientDemographics: question.patientDemographics,
    medicalHistory: question.medicalHistory,
    clinicalExamination: question.clinicalExamination,
    investigations: question.investigations,
    options: question.options,
    difficulty: question.difficulty,
    estimatedTimeSec: question.estimatedTimeSec,
    ...(question.measurementChallenge
      ? {
          measurementChallengePrompt: {
            parameter: question.measurementChallenge.parameter,
            unit: question.measurementChallenge.unit,
            targetLead: question.measurementChallenge.targetLead,
            instruction: question.measurementChallenge.instruction,
            specialistReferenceValidated: question.measurementChallenge.specialistReferenceValidated,
          },
        }
      : {}),
    nonSpoilerAnnotations,
    version: question.version || 1,
  };
}

/**
 * Detect duplicate or near-duplicate ECG questions within the catalog or before saving AI/manual drafts.
 */
export function detectDuplicateEcgQuestions(
  candidate: Pick<
    CardiologyEcgQuestionRecord,
    'id' | 'linkedEcgCaseId' | 'ecgDomain' | 'clinicalVignette' | 'options'
  >,
  existing: Pick<
    CardiologyEcgQuestionRecord,
    'id' | 'linkedEcgCaseId' | 'ecgDomain' | 'clinicalVignette' | 'options'
  >[]
): { duplicate: boolean; matchedQuestionId?: string; similarity: number; reason?: string } {
  const candStem = normalizeTextTokens(
    candidate.clinicalVignette.replace(ECG_SIMULATED_SCENARIO_DISCLOSURE, '')
  );
  const candOpts = normalizeTextTokens((candidate.options || []).join(' '));

  for (const item of existing) {
    if (item.id === candidate.id) continue;
    const itemStem = normalizeTextTokens(
      item.clinicalVignette.replace(ECG_SIMULATED_SCENARIO_DISCLOSURE, '')
    );
    const stemSim = jaccardSimilarity(candStem, itemStem);
    if (stemSim >= 0.78) {
      return {
        duplicate: true,
        matchedQuestionId: item.id,
        similarity: Math.round(stemSim * 100) / 100,
        reason: `Near-identical clinical vignette (${Math.round(stemSim * 100)}% token overlap) with ${item.id}.`,
      };
    }

    if (item.linkedEcgCaseId === candidate.linkedEcgCaseId && item.ecgDomain === candidate.ecgDomain) {
      const itemOpts = normalizeTextTokens((item.options || []).join(' '));
      const optSim = jaccardSimilarity(candOpts, itemOpts);
      if (optSim >= 0.65 || stemSim >= 0.55) {
        return {
          duplicate: true,
          matchedQuestionId: item.id,
          similarity: Math.round(Math.max(stemSim, optSim) * 100) / 100,
          reason: `Overlapping ${candidate.ecgDomain} question on the same recording ${candidate.linkedEcgCaseId} (${item.id}).`,
        };
      }
    }
  }

  return { duplicate: false, similarity: 0 };
}

export interface LinkedEcgCasePublishContext {
  caseId: string;
  opaqueAssetId: string;
  workflowStatus: string;
  published: boolean;
  qcPassed: boolean;
  licenceVerified: boolean;
  deIdentificationStatus: string;
  specialistValidationStatus: string;
}

/**
 * Validate an ECG question draft against all 8 Section 17 publishing gate rules.
 */
export function validateEcgQuestionForPublication(params: {
  question: CardiologyEcgQuestionRecord;
  linkedCase: LinkedEcgCasePublishContext | null;
  existingQuestions?: CardiologyEcgQuestionRecord[];
}): EcgQuestionValidationResult {
  const { question, linkedCase, existingQuestions = [] } = params;
  const blockingReasons: string[] = [];
  const warnings: string[] = [];

  // Rule 1 & 2: Linked ECG technically validated, approved/published, verified licence & provenance
  if (!linkedCase) {
    blockingReasons.push('Linked authentic ECG recording record is missing from Firestore.');
  } else {
    if (linkedCase.opaqueAssetId !== question.opaqueWaveformAssetId) {
      blockingReasons.push('Linked ECG case opaqueWaveformAssetId mismatch.');
    }
    if (!linkedCase.qcPassed) {
      blockingReasons.push('Linked ECG recording has not passed technical signal quality control.');
    }
    if (!linkedCase.licenceVerified || linkedCase.deIdentificationStatus !== 'Verified De-Identified') {
      blockingReasons.push('Linked ECG recording lacks verified licence or Verified De-Identified provenance.');
    }
    if (!linkedCase.published || linkedCase.workflowStatus !== 'Published') {
      blockingReasons.push(
        `Linked ECG case (${linkedCase.caseId}) must be specialist-approved and Published before publishing this question (current status: ${linkedCase.workflowStatus}).`
      );
    }
    if (linkedCase.specialistValidationStatus !== 'Validated') {
      blockingReasons.push('Linked ECG recording specialist diagnostic review is not yet Validated.');
    }
  }

  // Rule 3 & 4: Draft completeness & specialist measurement validation for measurement challenges
  if (question.draftCompletenessStatus !== 'complete_draft') {
    blockingReasons.push(
      'Question is marked incomplete_template (requires specialist waveform measurements and completion before publishing).'
    );
  }
  if (question.measurementChallenge) {
    if (
      !question.specialistMeasurementValidated ||
      !question.measurementChallenge.specialistReferenceValidated ||
      question.measurementChallenge.referenceValue === null
    ) {
      blockingReasons.push(
        'Measurement challenge questions require a specialist-validated numerical reference value on the authentic waveform before publishing.'
      );
    }
  }

  // Rule 5: Exactly 5 distinct options and 1 valid best answer
  if (!Array.isArray(question.options) || question.options.length !== 5) {
    blockingReasons.push('Question must have exactly 5 Best-of-Five options.');
  } else {
    const trimmed = question.options.map((o) => (o || '').trim().toLowerCase());
    if (trimmed.some((o) => o.length < 3)) {
      blockingReasons.push('All 5 answer options must contain meaningful clinical text.');
    }
    if (new Set(trimmed).size !== 5) {
      blockingReasons.push('Duplicate answer options detected; all 5 options must be distinct.');
    }
  }
  if (!Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex > 4) {
    blockingReasons.push('Question must specify exactly one valid correctIndex (0-4).');
  }

  // Rule 6: All 5 option explanations complete
  if (!question.correctAnswerExplanation || question.correctAnswerExplanation.trim().length < 40) {
    blockingReasons.push('Correct answer explanation is incomplete (minimum 40 characters).');
  }
  const expMap = question.incorrectOptionExplanations || ({} as Record<string, string>);
  for (let i = 0; i < 5; i += 1) {
    const key = String(i) as '0' | '1' | '2' | '3' | '4';
    if (!expMap[key] || expMap[key].trim().length < 20) {
      blockingReasons.push(`Option ${String.fromCharCode(65 + i)} explanation is missing or incomplete.`);
    }
  }

  // Rule 7: All guideline citations verified against curated verified registry
  let verifiedReferenceCount = 0;
  let unverifiedReferenceCount = 0;
  const refs = question.guidelineReferences || [];
  if (refs.length === 0) {
    blockingReasons.push('At least one verified ESC or ACC/AHA guideline reference is required.');
  }
  for (const ref of refs) {
    const inRegistry = Boolean(ref.id && VERIFIED_GUIDELINE_IDS.has(ref.id));
    if (ref.verificationStatus === 'verified' && inRegistry) {
      verifiedReferenceCount += 1;
    } else {
      unverifiedReferenceCount += 1;
      blockingReasons.push(
        `Guideline citation "${ref.title || ref.id || 'Unknown'}" is not verified in the Cardiology Guideline Registry.`
      );
    }
  }
  for (const trialId of question.trialReferenceIds || []) {
    if (!VERIFIED_TRIAL_IDS.has(trialId)) {
      blockingReasons.push(`Trial reference "${trialId}" is not present in the verified Landmark Trials Registry.`);
    }
  }

  // Rule 8: Simulated clinical scenario disclosure explicitly present verbatim
  const hasVerbatimDisclosure = question.clinicalVignette.includes(ECG_SIMULATED_SCENARIO_DISCLOSURE);
  if (!question.simulatedScenarioDisclosed || !hasVerbatimDisclosure) {
    blockingReasons.push(
      'Mandatory verbatim simulated clinical scenario disclosure must be present in the vignette and flagged simulatedScenarioDisclosed: true.'
    );
  }

  // Structured interpretation completeness warning for specialist review
  const interp = question.structuredEcgInterpretation;
  if (interp) {
    const pendingMeasurementFields = Object.entries(interp)
      .filter(([, val]) => typeof val === 'string' && val.includes('Requires specialist measurement'))
      .map(([k]) => k);
    if (pendingMeasurementFields.length > 0) {
      warnings.push(
        `Structured interpretation still contains "Requires specialist measurement" placeholders (${pendingMeasurementFields.join(', ')}) — verify directly on the calibrated 12-lead trace during specialist review.`
      );
    }
  }

  // Duplicate check
  if (existingQuestions.length > 0) {
    const dup = detectDuplicateEcgQuestions(question, existingQuestions);
    if (dup.duplicate) {
      blockingReasons.push(dup.reason || `Duplicate of question ${dup.matchedQuestionId}.`);
    }
  }

  return {
    passed: blockingReasons.length === 0,
    blockingReasons,
    warnings,
    verifiedReferenceCount,
    unverifiedReferenceCount,
  };
}

/**
 * Anti-repeat ECG Exam Question Selector (Phase 3C Section 7).
 * Prevents selecting two questions sharing the same `opaqueWaveformAssetId` in a single exam session by default.
 * Structured teaching mode may explicitly set `allowRepeatAssetInTeachingMode: true`.
 */
export function selectNonRepeatingEcgExamQuestions<
  T extends { id: string; opaqueWaveformAssetId: string; linkedEcgCaseId?: string },
>(
  pool: T[],
  requestedCount: number,
  options?: { allowRepeatAssetInTeachingMode?: boolean }
): {
  selected: T[];
  uniqueAssetCount: number;
  cappedByUniqueRecordings: boolean;
} {
  const allowRepeat = Boolean(options?.allowRepeatAssetInTeachingMode);
  const safeCount = Math.max(0, Math.floor(requestedCount));
  if (safeCount === 0 || pool.length === 0) {
    return { selected: [], uniqueAssetCount: 0, cappedByUniqueRecordings: false };
  }

  if (allowRepeat) {
    const selected = pool.slice(0, safeCount);
    const uniqueAssets = new Set(selected.map((q) => q.opaqueWaveformAssetId)).size;
    return { selected, uniqueAssetCount: uniqueAssets, cappedByUniqueRecordings: false };
  }

  const seenAssets = new Set<string>();
  const selected: T[] = [];
  for (const item of pool) {
    if (selected.length >= safeCount) break;
    if (seenAssets.has(item.opaqueWaveformAssetId)) continue;
    seenAssets.add(item.opaqueWaveformAssetId);
    selected.push(item);
  }

  return {
    selected,
    uniqueAssetCount: seenAssets.size,
    cappedByUniqueRecordings: selected.length < safeCount && pool.length >= safeCount,
  };
}

/**
 * Authoritative Firestore State Reconciliation (Phase 3C Section 4).
 * Ensures Firestore `cardio_ecg_cases` state ALWAYS overrides local seed catalog (`server/data/ecg-pilot-catalog.json`)
 * so withdrawn, rejected, or unpublished Firestore cases can NEVER be restored or overwritten by local JSON.
 */
export function mergeAuthoritativeFirestoreEcgState(
  localSeedCases: EcgAdminCatalogRecord[],
  firestoreCases: Partial<CardiologyEcgCaseRecord>[]
): EcgAdminCatalogRecord[] {
  const firestoreById = new Map<string, Partial<CardiologyEcgCaseRecord>>();
  for (const fc of firestoreCases) {
    if (fc.id) firestoreById.set(fc.id, fc);
  }

  return localSeedCases.map((seed) => {
    const fsDoc = firestoreById.get(seed.caseId);
    if (!fsDoc) {
      return {
        ...seed,
        storagePersistence: seed.storagePersistence || 'repository_immutable',
      };
    }

    const authoritativePublished = fsDoc.published === true && fsDoc.workflowStatus === 'Published';
    return {
      ...seed,
      storagePersistence: seed.storagePersistence || 'repository_immutable',
      workflowStatus: fsDoc.workflowStatus || seed.workflowStatus,
      published: authoritativePublished,
      reviewedBy: fsDoc.reviewedBy ?? seed.reviewedBy,
      reviewNotes: fsDoc.reviewNotes ?? seed.reviewNotes,
      version: typeof fsDoc.version === 'number' ? Math.max(seed.version, fsDoc.version) : seed.version,
      approvalHistory:
        Array.isArray(fsDoc.approvalHistory) && fsDoc.approvalHistory.length > 0
          ? fsDoc.approvalHistory
          : seed.approvalHistory,
      provenance: {
        ...seed.provenance,
        specialistValidationStatus:
          fsDoc.provenance?.specialistValidationStatus || seed.provenance.specialistValidationStatus,
      },
      updatedAtIso: fsDoc.updatedAtIso || seed.updatedAtIso,
    };
  });
}
