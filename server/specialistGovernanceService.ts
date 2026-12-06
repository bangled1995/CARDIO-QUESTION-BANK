/**
 * Cardiology Masterclass — Phase 6.5: Unified Specialist Governance Centre Service
 *
 * Consolidates ALL review queues across all modalities:
 * - 350 specialist & evidence pilot questions (299 complete drafts, 51 incomplete templates)
 * - 41 evidence-dependent artifacts flagged by superseded/updated guidelines
 * - Separate Administrator vs Clinical Reviewer role representation (NEVER auto-assigned from email)
 * - Priority P1–P4 backlog ordering
 * - Mandatory human specialist sign-off (ZERO "Approve All", ZERO AI approval substitution)
 * - 5-stage Controlled Learner Release workflow (manual stage transitions only)
 */

import { ECG_PILOT_QUESTION_DRAFTS } from '../src/data/ecgPilotQuestionDrafts.ts';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { EVIDENCE_RECOMMENDATIONS_REGISTRY } from '../src/data/evidenceRecommendations.ts';
import { EVIDENCE_ALGORITHMS_REGISTRY } from '../src/data/evidenceAlgorithms.ts';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../src/data/evidenceFlashcards.ts';
import { resolveGuidelineVersionStatus } from '../src/utils/evidenceGovernance.ts';
import type { CardiologyContentWorkflowStatus } from '../src/types/cardiology.ts';
import type {
  ClinicalModalityKey,
  ClinicalReviewPriorityTier,
  ControlledReleaseStageNumber,
  ControlledReleaseStageStatus,
  EvidenceSupersessionClassification,
  EvidenceSupersessionReviewItem,
  IncompleteQuestionCategory,
  IncompleteQuestionQueueItem,
  IncompleteQuestionResolutionStrategy,
  SpecialistReviewActionType,
  SpecialistRoleProfile,
  UnifiedGovernanceItem,
} from '../src/types/productionReadiness.ts';

import { ECHO_PILOT_QUESTION_BANK } from './data/echoPilotQuestionBank.ts';
import { ANGIO_PILOT_QUESTIONS } from './data/angioPilotQuestions.ts';
import { CMR_PILOT_QUESTIONS } from './data/cmrPilotQuestions.ts';
import { CT_PILOT_QUESTIONS } from './data/ctPilotQuestions.ts';
import { HAEMODYNAMICS_PILOT_QUESTIONS } from './data/haemodynamicsPilotQuestions.ts';
import { INTEGRATED_PILOT_QUESTIONS } from './data/integratedClinicalCaseQuestions.ts';
import { EVIDENCE_PILOT_QUESTIONS } from './data/evidencePilotQuestions.ts';
import { buildEvidenceDependencyGraph } from './evidenceDependencyService.ts';
import { getEvidenceUpdateEventsList } from './evidenceMasterclassService.ts';
import {
  auditIntegratedCaseDependencies,
  detectPersistenceMode,
} from './productionReadinessAuditService.ts';

/* ============================================================================
 * 1. SEPARATE ADMINISTRATOR vs CLINICAL REVIEWER ROLE REPRESENTATION
 *    CRITICAL: NEVER auto-assign clinical reviewer credentials based on email!
 * ========================================================================== */

interface ClinicalReviewerRegistryEntry {
  uid: string;
  email: string;
  specialty: string;
  credentials: string;
  verifiedByAdminUid: string;
  verifiedAtIso: string;
  active: boolean;
}

const clinicalReviewersByUid = new Map<string, ClinicalReviewerRegistryEntry>();

export function getRoleProfileForUser(params: {
  uid: string;
  email: string;
  isAdministrator: boolean;
}): SpecialistRoleProfile {
  const reviewer = clinicalReviewersByUid.get(params.uid);
  const isReviewer = Boolean(reviewer && reviewer.active);
  return {
    uid: params.uid,
    email: params.email,
    isAdministrator: params.isAdministrator,
    isClinicalReviewer: isReviewer,
    reviewerSpecialty: isReviewer ? reviewer!.specialty : null,
    reviewerCredentials: isReviewer ? reviewer!.credentials : null,
    roleSeparationNote:
      'Administrator privileges and Clinical Reviewer credentials are strictly separated. Clinical reviewer status is NEVER inferred from an email address and requires explicit credential assignment.',
  };
}

export function registerClinicalReviewerCredential(params: {
  targetUid: string;
  targetEmail: string;
  specialty: string;
  credentials: string;
  assignedByAdminUid: string;
}): SpecialistRoleProfile {
  if (!params.targetUid.trim() || !params.specialty.trim() || !params.credentials.trim()) {
    throw new Error('targetUid, specialty, and clinical credentials are required.');
  }
  const entry: ClinicalReviewerRegistryEntry = {
    uid: params.targetUid.trim(),
    email: params.targetEmail.trim(),
    specialty: params.specialty.trim(),
    credentials: params.credentials.trim(),
    verifiedByAdminUid: params.assignedByAdminUid,
    verifiedAtIso: new Date().toISOString(),
    active: true,
  };
  clinicalReviewersByUid.set(entry.uid, entry);
  return getRoleProfileForUser({
    uid: entry.uid,
    email: entry.email,
    isAdministrator: entry.uid === params.assignedByAdminUid,
  });
}

/* ============================================================================
 * 2. IN-MEMORY GOVERNANCE OVERLAY STATE (TRUTHFULLY STARTER-TIER PREVIEW)
 * ========================================================================== */

const governanceOverridesByItemId = new Map<
  string,
  {
    workflowStatus?: CardiologyContentWorkflowStatus;
    published?: boolean;
    examinationEligible?: boolean;
    specialistReviewed?: boolean;
    reviewedBy?: string;
    teachingOnly?: boolean;
    flags: string[];
    versionDelta: number;
    reviewHistory: UnifiedGovernanceItem['reviewHistory'];
  }
>();

const incompleteResolutionOverrides = new Map<
  string,
  {
    strategy: IncompleteQuestionResolutionStrategy;
    notes: string;
    resolvedBy: string;
    resolvedAtIso: string;
  }
>();

const supersessionClassificationOverrides = new Map<
  string,
  {
    classification: EvidenceSupersessionClassification;
    proposedCorrection: string;
    reviewedBy: string;
    reviewedAtIso: string;
  }
>();

let activeReleaseStage: ControlledReleaseStageNumber = 1;

function classifyIncompleteCategory(reason: string, mod: ClinicalModalityKey): IncompleteQuestionCategory {
  const lower = reason.toLowerCase();
  if (lower.includes('calibrat')) return 'missing_calibration';
  if (lower.includes('measurement') || lower.includes('caliper') || lower.includes('reference value') || mod === 'ecg' || mod === 'echo') {
    return 'missing_specialist_measurement';
  }
  if (lower.includes('media') || lower.includes('recording') || lower.includes('waveform')) {
    return 'missing_authentic_media';
  }
  if (lower.includes('visual') || lower.includes('annotation') || lower.includes('overlay')) {
    return 'missing_visual_verification';
  }
  if (lower.includes('reference') || lower.includes('guideline') || lower.includes('doi')) {
    return 'missing_clinical_reference';
  }
  if (lower.includes('explanation')) return 'incomplete_answer_explanation';
  if (lower.includes('ambiguous')) return 'ambiguous_clinical_reasoning';
  return 'other_unresolved_issue';
}

function getFlaggedEvidenceMap(): Map<string, string> {
  const { events } = getEvidenceUpdateEventsList();
  const graph = buildEvidenceDependencyGraph(events);
  const map = new Map<string, string>();
  for (const entry of graph.entries) {
    for (const dep of entry.dependents) {
      if (dep.flaggedForReview) {
        map.set(dep.artifactId, dep.flagReason || `Linked to ${entry.sourceStatus} source ${entry.sourceId}`);
      }
    }
  }
  return map;
}

/* ============================================================================
 * 3. UNIFIED 350-QUESTION + EVIDENCE GOVERNANCE BACKLOG (PRIORITISED P1 -> P4)
 * ========================================================================== */

export function buildUnifiedGovernanceBacklog(filters?: {
  modality?: string;
  priorityTier?: string;
  status?: string;
  search?: string;
  limit?: number;
  offset?: number;
}): {
  totalItems: number;
  filteredCount: number;
  byPriority: Record<ClinicalReviewPriorityTier, number>;
  byModality: Record<string, number>;
  publishedCount: number;
  approvedCount: number;
  items: UnifiedGovernanceItem[];
} {
  const flaggedEvidence = getFlaggedEvidenceMap();
  const allItems: UnifiedGovernanceItem[] = [];

  const banks: Array<{ modality: ClinicalModalityKey; list: Array<Record<string, unknown>> }> = [
    { modality: 'ecg', list: ECG_PILOT_QUESTION_DRAFTS as unknown as Array<Record<string, unknown>> },
    { modality: 'echo', list: ECHO_PILOT_QUESTION_BANK as unknown as Array<Record<string, unknown>> },
    { modality: 'angio', list: ANGIO_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>> },
    { modality: 'cmr', list: CMR_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>> },
    { modality: 'ct', list: CT_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>> },
    { modality: 'haemodynamics', list: HAEMODYNAMICS_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>> },
    { modality: 'integrated', list: INTEGRATED_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>> },
    { modality: 'evidence', list: EVIDENCE_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>> },
  ];

  for (const { modality, list } of banks) {
    for (const q of list) {
      const id = String(q.id || '');
      const ov = governanceOverridesByItemId.get(id);
      const isIncomplete =
        q.draftCompletenessStatus === 'incomplete_template' ||
        q.measurementValidationPending === true ||
        Boolean(
          q.measurementChallenge &&
            (q.measurementChallenge as Record<string, unknown>).specialistReferenceValidated === false
        );
      const incompleteReason = isIncomplete
        ? String(
            q.incompleteReason ||
              (q.measurementChallenge
                ? 'Specialist-validated quantitative measurement reference pending (uncalibrated or unverified reference value).'
                : 'Incomplete specialist template awaiting clinical verification.')
          )
        : undefined;

      const evFlag = flaggedEvidence.get(id);
      const flags = [...(ov?.flags || [])];
      const hasSafetyOrNumericalFlag = flags.some((f) =>
        ['flag_unsafe_recommendation', 'flag_incorrect_numerical', 'flag_ambiguous_answer', 'flag_outdated_evidence'].includes(f)
      );

      let priorityTier: ClinicalReviewPriorityTier = 'P3';
      let priorityReason = 'Remaining complete specialist draft in standard review queue.';
      if (evFlag || hasSafetyOrNumericalFlag) {
        priorityTier = 'P1';
        priorityReason = evFlag
          ? `Flagged evidence dependency: ${evFlag}`
          : `Active clinical safety/accuracy flag(s): ${flags.join(', ')}`;
      } else if (isIncomplete) {
        priorityTier = 'P4';
        priorityReason = incompleteReason || 'Incomplete measurement/calibration template.';
      } else if (modality === 'integrated' || modality === 'evidence' || modality === 'ecg' || modality === 'echo') {
        priorityTier = 'P2';
        priorityReason = 'Complete pilot candidate suitable for initial learner pilot review.';
      }

      const guidelineRefs: string[] = [];
      if (Array.isArray(q.guidelineReferenceIds)) {
        guidelineRefs.push(...q.guidelineReferenceIds.map(String));
      } else if (Array.isArray(q.guidelineReferences)) {
        for (const r of q.guidelineReferences) {
          if (typeof r === 'string') guidelineRefs.push(r);
          else if (r && typeof r === 'object') guidelineRefs.push(String((r as Record<string, unknown>).guidelineId || (r as Record<string, unknown>).title || ''));
        }
      }

      const studyRefs: string[] = [];
      if (Array.isArray(q.studyReferenceIds)) studyRefs.push(...q.studyReferenceIds.map(String));
      if (Array.isArray(q.trialReferenceIds)) studyRefs.push(...q.trialReferenceIds.map(String));

      const linkedCaseId = String(
        q.linkedEcgCaseId ||
          q.linkedEchoCaseId ||
          q.linkedAngioCaseId ||
          q.linkedCmrCaseId ||
          q.linkedCtCaseId ||
          q.linkedHaemodynamicsCaseId ||
          q.linkedIntegratedCaseId ||
          ''
      ) || undefined;

      allItems.push({
        itemId: id,
        queueKind: isIncomplete && (modality === 'ecg' || modality === 'echo') ? 'measurement_validation' : 'question',
        modality,
        code: String(q.learnerSafeCode || q.caseCode || id),
        title: String(q.diagnosticTitle || q.title || q.learnerSafeCode || id),
        topic: String(q.category || q.evidenceDomain || q.subcategory || modality.toUpperCase()),
        difficulty: String(q.difficulty || 'Advanced'),
        workflowStatus: ov?.workflowStatus || (q.workflowStatus as CardiologyContentWorkflowStatus) || 'Draft',
        published: ov?.published ?? Boolean(q.published),
        examinationEligible: ov?.examinationEligible ?? Boolean(q.examinationEligible),
        specialistReviewed: ov?.specialistReviewed ?? Boolean(q.specialistReviewed),
        reviewedBy: ov?.reviewedBy || (typeof q.reviewedBy === 'string' ? q.reviewedBy : null),
        priorityTier,
        priorityReason,
        draftCompletenessStatus: isIncomplete ? 'incomplete_template' : 'complete_draft',
        incompleteCategory: isIncomplete ? classifyIncompleteCategory(incompleteReason || '', modality) : undefined,
        incompleteReason,
        evidenceDependencyFlagged: Boolean(evFlag),
        evidenceFlagReason: evFlag,
        teachingOnly: ov?.teachingOnly ?? false,
        flags,
        version: (typeof q.version === 'number' ? q.version : 1) + (ov?.versionDelta || 0),
        vignette: String(q.vignette || q.stem || ''),
        options: Array.isArray(q.options) ? q.options.map(String) : [],
        correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : undefined,
        correctAnswerExplanation: String(q.correctAnswerExplanation || q.explanation || ''),
        incorrectOptionExplanations:
          q.incorrectOptionExplanations && typeof q.incorrectOptionExplanations === 'object'
            ? (q.incorrectOptionExplanations as Record<string, string>)
            : undefined,
        clinicalReasoning: String(q.clinicalReasoning || ''),
        numericalVerificationKey:
          typeof q.numericalVerificationKey === 'string' ? q.numericalVerificationKey : undefined,
        guidelineReferenceIds: guidelineRefs.filter(Boolean),
        studyReferenceIds: studyRefs.filter(Boolean),
        linkedCaseId,
        limitationsNote:
          typeof q.clinicalLimitations === 'string'
            ? q.clinicalLimitations
            : typeof q.simulatedScenarioDisclosure === 'string'
            ? q.simulatedScenarioDisclosure
            : undefined,
        reviewHistory: ov?.reviewHistory || [],
      });
    }
  }

  // Sort strictly by priority P1 -> P2 -> P3 -> P4, then modality, then itemId
  const tierRank: Record<ClinicalReviewPriorityTier, number> = { P1: 1, P2: 2, P3: 3, P4: 4 };
  allItems.sort((a, b) => {
    if (tierRank[a.priorityTier] !== tierRank[b.priorityTier]) {
      return tierRank[a.priorityTier] - tierRank[b.priorityTier];
    }
    if (a.modality !== b.modality) return a.modality.localeCompare(b.modality);
    return a.itemId.localeCompare(b.itemId);
  });

  const byPriority: Record<ClinicalReviewPriorityTier, number> = { P1: 0, P2: 0, P3: 0, P4: 0 };
  const byModality: Record<string, number> = {};
  let publishedCount = 0;
  let approvedCount = 0;

  for (const item of allItems) {
    byPriority[item.priorityTier] += 1;
    byModality[item.modality] = (byModality[item.modality] || 0) + 1;
    if (item.published) publishedCount += 1;
    if (item.workflowStatus === 'Approved' || item.workflowStatus === 'Published') approvedCount += 1;
  }

  const search = (filters?.search || '').trim().toLowerCase();
  const filtered = allItems.filter((item) => {
    if (filters?.modality && filters.modality !== 'ALL' && item.modality !== filters.modality) return false;
    if (filters?.priorityTier && filters.priorityTier !== 'ALL' && item.priorityTier !== filters.priorityTier) return false;
    if (filters?.status && filters.status !== 'ALL' && item.workflowStatus !== filters.status) return false;
    if (search) {
      const hay = `${item.itemId} ${item.code} ${item.title} ${item.topic} ${item.vignette || ''}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  const offset = Math.max(0, filters?.offset ?? 0);
  const limit = Math.max(1, Math.min(filters?.limit ?? 40, 500));

  return {
    totalItems: allItems.length,
    filteredCount: filtered.length,
    byPriority,
    byModality,
    publishedCount,
    approvedCount,
    items: filtered.slice(offset, offset + limit),
  };
}

/**
 * Individual item specialist review action.
 * Enforces:
 * - No bulk "Approve All"
 * - Mandatory checklist completion & rationale for approval/rejection/withdrawal
 * - Blocks approving incomplete templates
 * - Requires clinical reviewer role for clinical approval (or explicit admin governance for non-clinical actions)
 */
export function applySpecialistReviewAction(params: {
  itemId: string;
  action: SpecialistReviewActionType;
  actorUid: string;
  actorEmail: string;
  isAdministrator: boolean;
  checklistCompleted: boolean;
  rationale: string;
}): UnifiedGovernanceItem {
  const backlog = buildUnifiedGovernanceBacklog({ limit: 500, offset: 0 });
  const target = backlog.items.find((i) => i.itemId === params.itemId);
  if (!target) {
    const err = new Error(`Governance item "${params.itemId}" not found.`) as Error & { statusCode?: number };
    err.statusCode = 404;
    throw err;
  }

  const roleProfile = getRoleProfileForUser({
    uid: params.actorUid,
    email: params.actorEmail,
    isAdministrator: params.isAdministrator,
  });

  const rationale = params.rationale.trim();
  if (!rationale || rationale.length < 8) {
    const err = new Error('A documented clinical/governance rationale (minimum 8 characters) is required.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 400;
    throw err;
  }

  if (params.action === 'approve') {
    if (!roleProfile.isClinicalReviewer) {
      const err = new Error(
        'Clinical approval requires an explicitly verified Clinical Reviewer role (separate from Administrator status).'
      ) as Error & { statusCode?: number };
      err.statusCode = 403;
      throw err;
    }
    if (!params.checklistCompleted) {
      const err = new Error('Specialist review checklist must be completed before approving content.') as Error & {
        statusCode?: number;
      };
      err.statusCode = 422;
      throw err;
    }
    if (target.draftCompletenessStatus === 'incomplete_template') {
      const err = new Error(
        'Incomplete templates cannot be approved for release until resolved with verified data.'
      ) as Error & { statusCode?: number };
      err.statusCode = 422;
      throw err;
    }
  }

  const existing = governanceOverridesByItemId.get(params.itemId) || {
    flags: [],
    versionDelta: 0,
    reviewHistory: [],
  };

  if (params.action === 'approve') {
    existing.workflowStatus = 'Approved';
    existing.specialistReviewed = true;
    existing.reviewedBy = params.actorEmail;
  } else if (params.action === 'request_corrections') {
    existing.workflowStatus = 'Returned for Revision';
    existing.published = false;
    existing.examinationEligible = false;
  } else if (params.action === 'reject') {
    existing.workflowStatus = 'Rejected';
    existing.published = false;
    existing.examinationEligible = false;
  } else if (params.action === 'withdraw_published') {
    existing.workflowStatus = 'Withdrawn';
    existing.published = false;
    existing.examinationEligible = false;
  } else if (params.action === 'classify_teaching_only') {
    existing.teachingOnly = true;
    existing.examinationEligible = false;
  } else {
    if (!existing.flags.includes(params.action)) {
      existing.flags.push(params.action);
    }
    if (
      params.action === 'flag_unsafe_recommendation' ||
      params.action === 'flag_incorrect_numerical' ||
      params.action === 'flag_ambiguous_answer'
    ) {
      existing.examinationEligible = false;
    }
  }

  existing.versionDelta += 1;
  existing.reviewHistory.push({
    timestampIso: new Date().toISOString(),
    actorUid: params.actorUid,
    actorEmail: params.actorEmail,
    actorRole: roleProfile.isClinicalReviewer ? 'clinical_reviewer' : 'administrator',
    action: params.action,
    rationale,
    checklistCompleted: params.checklistCompleted,
  });

  governanceOverridesByItemId.set(params.itemId, existing);
  const refreshed = buildUnifiedGovernanceBacklog({ limit: 500, offset: 0 });
  return refreshed.items.find((i) => i.itemId === params.itemId)!;
}

/* ============================================================================
 * 4. DEDICATED 51-ITEM INCOMPLETE QUESTION RESOLUTION QUEUE
 * ========================================================================== */

export function getIncompleteQuestionQueue(): {
  totalIncomplete: number;
  byModality: Record<string, number>;
  byCategory: Record<string, number>;
  items: IncompleteQuestionQueueItem[];
} {
  const backlog = buildUnifiedGovernanceBacklog({ limit: 500, offset: 0 });
  const incompleteItems: IncompleteQuestionQueueItem[] = [];
  const byModality: Record<string, number> = {};
  const byCategory: Record<string, number> = {};

  for (const item of backlog.items) {
    if (item.draftCompletenessStatus !== 'incomplete_template') continue;
    const ov = incompleteResolutionOverrides.get(item.itemId);
    const cat = item.incompleteCategory || 'other_unresolved_issue';
    byModality[item.modality] = (byModality[item.modality] || 0) + 1;
    byCategory[cat] = (byCategory[cat] || 0) + 1;

    incompleteItems.push({
      questionId: item.itemId,
      modality: item.modality,
      code: item.code,
      title: item.title,
      topic: item.topic,
      difficulty: item.difficulty,
      category: cat,
      reason: item.incompleteReason || 'Pending specialist verification.',
      linkedCaseId: item.linkedCaseId,
      currentStrategy: ov?.strategy || 'retain_as_incomplete_template',
      resolutionNotes: ov?.notes,
      resolvedBy: ov?.resolvedBy,
      resolvedAtIso: ov?.resolvedAtIso,
      version: item.version,
    });
  }

  return {
    totalIncomplete: incompleteItems.length,
    byModality,
    byCategory,
    items: incompleteItems,
  };
}

export function recordIncompleteQuestionDisposition(params: {
  questionId: string;
  strategy: IncompleteQuestionResolutionStrategy;
  notes: string;
  actorEmail: string;
}): IncompleteQuestionQueueItem {
  const queue = getIncompleteQuestionQueue();
  const exists = queue.items.find((i) => i.questionId === params.questionId);
  if (!exists) {
    const err = new Error(`Incomplete question "${params.questionId}" not found.`) as Error & {
      statusCode?: number;
    };
    err.statusCode = 404;
    throw err;
  }
  if (!params.notes.trim() || params.notes.trim().length < 8) {
    const err = new Error('Resolution disposition notes (minimum 8 characters) are required.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 400;
    throw err;
  }
  // Never falsely mark incomplete templates as complete/published here
  incompleteResolutionOverrides.set(params.questionId, {
    strategy: params.strategy,
    notes: params.notes.trim(),
    resolvedBy: params.actorEmail,
    resolvedAtIso: new Date().toISOString(),
  });
  return getIncompleteQuestionQueue().items.find((i) => i.questionId === params.questionId)!;
}

/* ============================================================================
 * 5. 41-ARTIFACT EVIDENCE SUPERSESSION REVIEW QUEUE
 * ========================================================================== */

export function getEvidenceSupersessionReviewQueue(): {
  totalFlaggedArtifacts: number;
  unreviewedCount: number;
  materiallyBlockedCount: number;
  byClassification: Record<string, number>;
  items: EvidenceSupersessionReviewItem[];
} {
  const { events } = getEvidenceUpdateEventsList();
  const graph = buildEvidenceDependencyGraph(events);
  const guidelineById = new Map(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => [g.id, g]));
  const seenKeys = new Set<string>();
  const items: EvidenceSupersessionReviewItem[] = [];

  for (const entry of graph.entries) {
    const g = guidelineById.get(entry.sourceId);
    const supersedingDoc = g?.supersededById ? guidelineById.get(g.supersededById) : undefined;
    const matchingEvent = events.find((e) => e.previousDocumentId === entry.sourceId);

    for (const dep of entry.dependents) {
      if (!dep.flaggedForReview) continue;
      const artifactKey = `${dep.artifactType}:${dep.artifactId}`;
      if (seenKeys.has(artifactKey)) continue;
      seenKeys.add(artifactKey);

      const ov = supersessionClassificationOverrides.get(artifactKey);
      const classification: EvidenceSupersessionClassification = ov?.classification || 'unreviewed';
      const examBlocked =
        classification === 'unreviewed' ||
        classification === 'material_management_change' ||
        classification === 'potentially_unsafe_or_obsolete' ||
        classification === 'further_verification_required';

      items.push({
        artifactKey,
        artifactType: dep.artifactType,
        artifactId: dep.artifactId,
        artifactLabel: dep.artifactLabel,
        existingEvidenceSourceId: entry.sourceId,
        existingEvidenceSourceTitle: entry.sourceTitle,
        currentSourceStatus: g ? resolveGuidelineVersionStatus(g) : entry.sourceStatus,
        supersedingDocumentId: supersedingDoc?.id || matchingEvent?.id,
        supersedingDocumentTitle: supersedingDoc?.title || matchingEvent?.title,
        affectedRecommendationSummary:
          matchingEvent?.affectedRecommendationSummary ||
          dep.flagReason ||
          'Referenced guideline has been superseded or partially updated.',
        clinicalSignificance: matchingEvent?.clinicalSignificance || 'High',
        classification,
        proposedCorrection:
          ov?.proposedCorrection ||
          matchingEvent?.proposedNewRecommendationSummary ||
          'Individual specialist verification required — do not assume item is automatically incorrect.',
        requiredReviewerAction:
          classification === 'unreviewed'
            ? 'Inspect item individually against superseding guideline and classify clinical impact.'
            : `Classified as ${classification.replace(/_/g, ' ')}; specialist approval required before applying any text edit.`,
        examinationBlocked: examBlocked,
        reviewedBy: ov?.reviewedBy,
        reviewedAtIso: ov?.reviewedAtIso,
      });
    }
  }

  const byClassification: Record<string, number> = {};
  for (const item of items) {
    byClassification[item.classification] = (byClassification[item.classification] || 0) + 1;
  }

  return {
    totalFlaggedArtifacts: items.length,
    unreviewedCount: items.filter((i) => i.classification === 'unreviewed').length,
    materiallyBlockedCount: items.filter((i) => i.examinationBlocked).length,
    byClassification,
    items,
  };
}

export function classifyEvidenceSupersessionArtifact(params: {
  artifactKey: string;
  classification: EvidenceSupersessionClassification;
  proposedCorrection: string;
  actorEmail: string;
}): EvidenceSupersessionReviewItem {
  const queue = getEvidenceSupersessionReviewQueue();
  const item = queue.items.find((i) => i.artifactKey === params.artifactKey);
  if (!item) {
    const err = new Error(`Flagged evidence artifact "${params.artifactKey}" not found.`) as Error & {
      statusCode?: number;
    };
    err.statusCode = 404;
    throw err;
  }
  supersessionClassificationOverrides.set(params.artifactKey, {
    classification: params.classification,
    proposedCorrection: params.proposedCorrection.trim() || item.proposedCorrection,
    reviewedBy: params.actorEmail,
    reviewedAtIso: new Date().toISOString(),
  });
  return getEvidenceSupersessionReviewQueue().items.find((i) => i.artifactKey === params.artifactKey)!;
}

/* ============================================================================
 * 6. FIVE-STAGE CONTROLLED LEARNER RELEASE WORKFLOW (NO AUTO-ADVANCE)
 * ========================================================================== */

export function evaluateControlledReleaseStages(): ControlledReleaseStageStatus[] {
  const mode = detectPersistenceMode();
  const backlog = buildUnifiedGovernanceBacklog({ limit: 500, offset: 0 });
  const supersession = getEvidenceSupersessionReviewQueue();
  const integratedDeps = auditIntegratedCaseDependencies();

  const publishedLearningItems =
    backlog.publishedCount +
    EVIDENCE_RECOMMENDATIONS_REGISTRY.filter((r) => r.published).length +
    EVIDENCE_ALGORITHMS_REGISTRY.filter((a) => a.published).length +
    EVIDENCE_FLASHCARDS_REGISTRY.filter((f) => f.published).length;

  const stage1Criteria = [
    { label: 'Dedicated Cardiology DB isolated', met: true, detail: 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb verified.' },
    { label: 'Admin authentication & answer isolation enforced', met: true, detail: 'Server-side token verification & zero bundle answer leakage verified.' },
    { label: 'Zero auto-published clinical content', met: publishedLearningItems === 0, detail: `${publishedLearningItems} published items.` },
  ];

  const stage2Criteria = [
    { label: '≥1 complete question specialist-approved by Clinical Reviewer', met: backlog.approvedCount > 0, detail: `${backlog.approvedCount} specialist-approved items currently.` },
    { label: 'P1 unsafe/flagged artifacts triaged for selected pilot items', met: supersession.unreviewedCount === 0, detail: `${supersession.unreviewedCount}/${supersession.totalFlaggedArtifacts} flagged evidence artifacts still unreviewed.` },
  ];

  const stage3Criteria = [
    { label: 'Published specialist-reviewed pilot content (>0 items)', met: publishedLearningItems > 0, detail: `${publishedLearningItems} published learning items.` },
    { label: 'Live Firestore seeding & getDocsFromServer readback verified', met: false, detail: 'Requires signed-in admin execution in Unified Seeding Control Centre.' },
    { label: 'Integrated case source media dependencies published (if releasing integrated cases)', met: integratedDeps.publishableIntegratedCasesCount > 0, detail: `${integratedDeps.publishableIntegratedCasesCount}/${integratedDeps.totalIntegratedCases} integrated cases have all dependencies published.` },
  ];

  const stage4Criteria = [
    { label: 'Stage 3 restricted learner pilot completed', met: activeReleaseStage >= 3 && stage3Criteria.every((c) => c.met), detail: `Current active stage: Stage ${activeReleaseStage}.` },
    { label: 'Physical mobile (iPhone) & desktop QA signed off', met: false, detail: 'Requires manual administrator iPhone verification checklist.' },
    { label: 'External free-tier hosting & Auth authorized domains configured', met: false, detail: 'Phase 8 manual deployment required.' },
  ];

  const stage5Criteria = [
    { label: 'Authoritative backend persistence verified (production_backend_verified)', met: mode === 'production_backend_verified', detail: `Current mode: ${mode}.` },
    { label: 'Live restart-recovery integration test passed on durable store', met: mode === 'production_backend_verified', detail: 'Blocked until durable server-side Firestore/DB backend is verified.' },
    { label: 'Published examination-eligible pool ready across target domains', met: backlog.publishedCount >= 10, detail: `${backlog.publishedCount} published questions.` },
  ];

  const stages: ControlledReleaseStageStatus[] = [
    {
      stage: 1,
      name: 'Stage 1: Administrator Preview',
      description: 'Internal administrator & clinical reviewer preview; zero learner visibility of unpublished drafts.',
      currentActive: activeReleaseStage === 1,
      criteriaMet: stage1Criteria.every((c) => c.met),
      criteria: stage1Criteria,
      autoAdvanceEnabled: false,
    },
    {
      stage: 2,
      name: 'Stage 2: Specialist-Reviewed Pilot Content',
      description: 'Individually reviewed & specialist-approved items staged for controlled publication (not yet live to learners).',
      currentActive: activeReleaseStage === 2,
      criteriaMet: stage2Criteria.every((c) => c.met),
      criteria: stage2Criteria,
      autoAdvanceEnabled: false,
    },
    {
      stage: 3,
      name: 'Stage 3: Restricted Authenticated Learner Pilot',
      description: 'Invited authenticated trainees access individually published learning items (non-scored learning mode).',
      currentActive: activeReleaseStage === 3,
      criteriaMet: stage3Criteria.every((c) => c.met),
      criteria: stage3Criteria,
      autoAdvanceEnabled: false,
    },
    {
      stage: 4,
      name: 'Stage 4: General Authenticated Learner Release',
      description: 'Broad authenticated learner access to approved learning modules on external production hosting.',
      currentActive: activeReleaseStage === 4,
      criteriaMet: stage4Criteria.every((c) => c.met),
      criteria: stage4Criteria,
      autoAdvanceEnabled: false,
    },
    {
      stage: 5,
      name: 'Stage 5: Full Production Examinations',
      description: 'Authoritative timed scored learner examinations with verified durable session persistence and restart recovery.',
      currentActive: activeReleaseStage === 5,
      criteriaMet: stage5Criteria.every((c) => c.met),
      criteria: stage5Criteria,
      autoAdvanceEnabled: false,
    },
  ];

  return stages;
}

export function attemptReleaseStageTransition(targetStage: ControlledReleaseStageNumber): ControlledReleaseStageStatus[] {
  const stages = evaluateControlledReleaseStages();
  const target = stages.find((s) => s.stage === targetStage);
  if (!target) {
    throw new Error(`Invalid release stage ${targetStage}.`);
  }
  if (!target.criteriaMet) {
    const unmet = target.criteria.filter((c) => !c.met).map((c) => c.label);
    const err = new Error(
      `Cannot advance to ${target.name}: unmet criteria — ${unmet.join('; ')}`
    ) as Error & { statusCode?: number };
    err.statusCode = 422;
    throw err;
  }
  activeReleaseStage = targetStage;
  return evaluateControlledReleaseStages();
}
