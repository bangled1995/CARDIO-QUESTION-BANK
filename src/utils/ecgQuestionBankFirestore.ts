import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  assertCardiologyIsolation,
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
} from '../lib/cardiologyIsolation';
import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
  CardiologyQuestion,
} from '../types/cardiology';
import type {
  CardiologyEcgCaseRecord,
  CardiologyEcgLearnerQuestionDoc,
  CardiologyEcgQuestionRecord,
  DailyEcgChallengeRecord,
  EcgAdminCatalogRecord,
  EcgAnnotation,
  EcgExamSessionRecord,
  EcgMeasurementChallengeSpec,
  SanitizedPreSubmissionEcgQuestion,
} from '../types/ecg';
import { invalidateCardiologyQuestionCache } from './cardiologyFirestoreBank';
import {
  sanitizeEcgQuestionForPreSubmission,
  validateEcgQuestionForPublication,
  type LinkedEcgCasePublishContext,
} from './ecgQuestionGovernance';
import { clearWaveformCache } from './ecgWaveformLoader';

const ECG_QUESTION_SESSION_KEY = `${CARDIOLOGY_STORAGE_KEYS.sessionQbankItems}_ecg_p3c`;

const memoryEcgCaseCache = new Map<string, CardiologyEcgCaseRecord>();
const memoryEcgQuestionCache = new Map<string, CardiologyEcgQuestionRecord>();

/**
 * Immediately invalidate all in-memory, sessionStorage, and waveform caches whenever an ECG case
 * or ECG question is edited, unpublished, rejected, or withdrawn.
 */
export function invalidateEcgQuestionAndCaseCaches(id?: string): void {
  if (id) {
    memoryEcgCaseCache.delete(id);
    memoryEcgQuestionCache.delete(id);
  } else {
    memoryEcgCaseCache.clear();
    memoryEcgQuestionCache.clear();
  }
  invalidateCardiologyQuestionCache(id);
  clearWaveformCache();
  try {
    sessionStorage.removeItem(ECG_QUESTION_SESSION_KEY);
  } catch {
    // ignore restricted storage
  }
}

/**
 * Fetch ALL authoritative ECG case records from isolated Firestore `cardio_ecg_cases` (Admin only).
 * Local JSON catalog (`server/data/ecg-pilot-catalog.json`) NEVER overrides Firestore status.
 */
export async function fetchAllAdminEcgCasesFromFirestore(
  maxCases = 100
): Promise<CardiologyEcgCaseRecord[]> {
  assertCardiologyIsolation();
  const colRef = collection(db, CARDIOLOGY_COLLECTIONS.ecgCases);
  try {
    const snap = await getDocs(
      query(colRef, orderBy('updatedAt', 'desc'), limit(Math.min(150, Math.max(1, maxCases))))
    );
    const items = snap.docs.map((d) => {
      const rec = { ...(d.data() as CardiologyEcgCaseRecord), id: d.id };
      memoryEcgCaseCache.set(d.id, rec);
      return rec;
    });
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, CARDIOLOGY_COLLECTIONS.ecgCases);
  }
}

/**
 * Upsert an authentic Phase 3B pilot ECG case into authoritative Firestore `cardio_ecg_cases`
 * ONLY if it does not already exist (never overwrites an existing Firestore record's publication,
 * rejection, or withdrawal state!).
 */
export async function ensureEcgCaseExistsInFirestore(
  catalogRecord: EcgAdminCatalogRecord,
  linkedQuestionIds: string[] = []
): Promise<CardiologyEcgCaseRecord> {
  assertCardiologyIsolation();
  const currentUser = auth.currentUser;
  if (!currentUser?.uid || !currentUser.email || !currentUser.emailVerified) {
    throw new Error('Verified specialist admin authentication is required to seed ECG cases.');
  }

  const ref = doc(db, CARDIOLOGY_COLLECTIONS.ecgCases, catalogRecord.caseId);
  try {
    const existing = await getDocFromServer(ref);
    if (existing.exists()) {
      const existingData = { ...(existing.data() as CardiologyEcgCaseRecord), id: existing.id };
      memoryEcgCaseCache.set(existing.id, existingData);
      return existingData;
    }

    const nowIso = new Date().toISOString();
    const payload = {
      id: catalogRecord.caseId,
      caseCode: catalogRecord.caseCode,
      opaqueAssetId: catalogRecord.opaqueAssetId,
      waveformAssetRef: catalogRecord.waveformAssetRef,
      linkedQuestionIds: linkedQuestionIds.slice(0, 20),
      storagePersistence: catalogRecord.storagePersistence || 'repository_immutable',
      title: `${catalogRecord.caseCode} — ${catalogRecord.pilotCategory}`,
      category: catalogRecord.category,
      rhythmCategory: catalogRecord.rhythmTag,
      difficulty: catalogRecord.difficulty,
      clinicalVignette: `Authentic de-identified 12-lead ECG recording (${catalogRecord.caseCode}) from ${catalogRecord.datasetName} v${catalogRecord.datasetVersion}. Awaiting specialist cardiology review.`,
      recordingSource: `${catalogRecord.datasetName} v${catalogRecord.datasetVersion}`,
      datasetName: catalogRecord.datasetName,
      datasetVersion: catalogRecord.datasetVersion,
      originalRecordId: catalogRecord.originalRecordId,
      sourceChecksumSha256: catalogRecord.sourceChecksumSha256,
      convertedChecksumSha256: catalogRecord.convertedChecksumSha256,
      samplingFrequencyHz: catalogRecord.samplingFrequencyHz,
      recordingDurationSec: catalogRecord.durationSec,
      leadConfiguration: catalogRecord.leadConfiguration,
      leadNames: catalogRecord.leadNames,
      voltageUnits: catalogRecord.voltageUnits,
      signalQuality: catalogRecord.qcReport.signalQuality,
      structuredFindings: {
        qcPassed: catalogRecord.qcReport.passed,
        diagnosticConfidenceSummary:
          catalogRecord.protectedClinicalLabels.diagnosticConfidenceSummary,
        heartAxisTag: catalogRecord.protectedClinicalLabels.sourceDemographics.heartAxis || 'Not reported',
      },
      diagnosticAnnotations: [],
      measurementAnnotations: [],
      provenance: {
        originalSource: catalogRecord.provenance.originalSource,
        licence: catalogRecord.provenance.licence,
        attribution: catalogRecord.provenance.attribution,
        deIdentificationStatus: catalogRecord.provenance.deIdentificationStatus,
        specialistValidationStatus: 'Pending Specialist Validation' as const,
      },
      workflowStatus: 'Technical Validation' as CardiologyContentWorkflowStatus,
      published: false,
      version: 1,
      approvalHistory: catalogRecord.approvalHistory.slice(-20),
      createdBy: currentUser.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(ref, payload);
    const verified = await getDocFromServer(ref);
    if (!verified.exists()) {
      throw new Error(`Server readback failed for ECG case ${catalogRecord.caseId}.`);
    }
    const created = { ...(verified.data() as CardiologyEcgCaseRecord), id: verified.id, createdAtIso: nowIso, updatedAtIso: nowIso };
    memoryEcgCaseCache.set(created.id, created);
    return created;
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `${CARDIOLOGY_COLLECTIONS.ecgCases}/${catalogRecord.caseId}`
    );
  }
}

/**
 * Transactional update for specialist annotations and workflow status on `cardio_ecg_cases/{caseId}`.
 * Always invalidates learner caches immediately on unpublish/withdraw/reject.
 */
export async function updateEcgCaseAnnotationsAndWorkflow(params: {
  caseId: string;
  diagnosticAnnotations?: EcgAnnotation[];
  workflowAction?:
    | 'save_annotations'
    | 'submit_specialist_review'
    | 'approve'
    | 'publish'
    | 'unpublish'
    | 'withdraw'
    | 'reject';
  reviewNotes?: string;
}): Promise<CardiologyEcgCaseRecord> {
  assertCardiologyIsolation();
  const currentUser = auth.currentUser;
  if (!currentUser?.uid || !currentUser.email || !currentUser.emailVerified) {
    throw new Error('Verified specialist authentication is required to modify ECG cases.');
  }

  const ref = doc(db, CARDIOLOGY_COLLECTIONS.ecgCases, params.caseId);
  const nowIso = new Date().toISOString();

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) {
        throw new Error(`ECG case ${params.caseId} does not exist in Firestore. Seed pilot ECG cases first.`);
      }
      const current = snap.data() as CardiologyEcgCaseRecord;
      const fromStatus = current.workflowStatus;
      let toStatus: CardiologyContentWorkflowStatus = fromStatus;
      let nextPublished = Boolean(current.published);
      let specialistValidationStatus = current.provenance.specialistValidationStatus;
      let historyAction: CardiologyApprovalHistoryEntry['action'] = 'edited';

      switch (params.workflowAction || 'save_annotations') {
        case 'save_annotations':
          historyAction = 'edited';
          break;
        case 'submit_specialist_review':
          toStatus = 'Specialist Review';
          nextPublished = false;
          historyAction = 'submitted_review';
          break;
        case 'approve':
          toStatus = 'Approved';
          nextPublished = false;
          specialistValidationStatus = 'Validated';
          historyAction = 'approved';
          break;
        case 'publish':
          if (fromStatus !== 'Approved' && fromStatus !== 'Published') {
            throw new Error(
              'ECG case must reach "Approved" stage with specialist validation before publishing.'
            );
          }
          toStatus = 'Published';
          nextPublished = true;
          specialistValidationStatus = 'Validated';
          historyAction = 'published';
          break;
        case 'unpublish':
          toStatus = 'Approved';
          nextPublished = false;
          historyAction = 'unpublished';
          break;
        case 'withdraw':
          toStatus = 'Withdrawn';
          nextPublished = false;
          historyAction = 'withdrawn';
          break;
        case 'reject':
          toStatus = 'Rejected';
          nextPublished = false;
          historyAction = 'rejected';
          break;
      }

      const nextHistory: CardiologyApprovalHistoryEntry[] = [
        ...(current.approvalHistory || []),
        {
          action: historyAction,
          fromStatus,
          toStatus,
          actorEmail: currentUser.email!,
          actorUid: currentUser.uid,
          timestampIso: nowIso,
          ...(params.reviewNotes ? { notes: params.reviewNotes } : {}),
        },
      ].slice(-30);

      tx.update(ref, {
        ...(params.diagnosticAnnotations
          ? { diagnosticAnnotations: params.diagnosticAnnotations.slice(0, 40) }
          : {}),
        workflowStatus: toStatus,
        published: nextPublished,
        provenance: {
          ...current.provenance,
          specialistValidationStatus,
        },
        reviewedBy: currentUser.email!,
        reviewNotes: (params.reviewNotes ?? current.reviewNotes ?? '').slice(0, 1200),
        version: (current.version || 1) + 1,
        approvalHistory: nextHistory,
        updatedAt: serverTimestamp(),
      });
    });

    const verified = await getDocFromServer(ref);
    if (!verified.exists()) {
      throw new Error(`Server readback failed for ECG case ${params.caseId}.`);
    }
    invalidateEcgQuestionAndCaseCaches(params.caseId);
    const updated = { ...(verified.data() as CardiologyEcgCaseRecord), id: verified.id };
    memoryEcgCaseCache.set(updated.id, updated);
    return updated;
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `${CARDIOLOGY_COLLECTIONS.ecgCases}/${params.caseId}`
    );
  }
}

/**
 * Save a Phase 3C ECG Question Draft or Template into isolated Firestore `cardio_questions`
 * strictly as unpublished `Draft` (`published: false`).
 * Never overwrites an already-existing Firestore document if `skipIfExists` is true.
 */
export async function saveEcgQuestionDraftToFirestore(
  draft: CardiologyEcgQuestionRecord,
  options?: { skipIfExists?: boolean }
): Promise<{ record: CardiologyEcgQuestionRecord; skipped: boolean }> {
  assertCardiologyIsolation();
  const currentUser = auth.currentUser;
  if (!currentUser?.uid || !currentUser.email || !currentUser.emailVerified) {
    throw new Error('Verified specialist admin authentication is required to save ECG question drafts.');
  }

  const ref = doc(db, CARDIOLOGY_COLLECTIONS.questions, draft.id);
  try {
    if (options?.skipIfExists) {
      const existing = await getDocFromServer(ref);
      if (existing.exists()) {
        const existingRec = { ...(existing.data() as CardiologyEcgQuestionRecord), id: existing.id };
        memoryEcgQuestionCache.set(existingRec.id, existingRec);
        return { record: existingRec, skipped: true };
      }
    }

    const nowIso = new Date().toISOString();
    const safePayload: Record<string, unknown> = {
      id: draft.id,
      modality: 'ecg',
      linkedEcgCaseId: draft.linkedEcgCaseId,
      opaqueWaveformAssetId: draft.opaqueWaveformAssetId,
      waveformAssetRef: draft.waveformAssetRef,
      ecgCaseCode: draft.ecgCaseCode,
      ecgDomain: draft.ecgDomain,
      ecgCategory: draft.ecgCategory,
      title: draft.title.slice(0, 240),
      clinicalVignette: draft.clinicalVignette.slice(0, 5000),
      simulatedScenarioDisclosed: Boolean(draft.simulatedScenarioDisclosed),
      patientDemographics: draft.patientDemographics.slice(0, 400),
      medicalHistory: draft.medicalHistory.slice(0, 1500),
      clinicalExamination: draft.clinicalExamination.slice(0, 1500),
      investigations: (draft.investigations || []).slice(0, 25),
      options: draft.options,
      correctIndex: draft.correctIndex,
      correctAnswerExplanation: draft.correctAnswerExplanation.slice(0, 4000),
      incorrectOptionExplanations: draft.incorrectOptionExplanations,
      pathophysiology: draft.pathophysiology.slice(0, 2500),
      clinicalManagementImplications: draft.clinicalManagementImplications.slice(0, 2500),
      examinationPearl: draft.examinationPearl.slice(0, 1000),
      commonExaminationTrap: draft.commonExaminationTrap.slice(0, 1000),
      category: draft.category,
      subcategory: draft.subcategory.slice(0, 160),
      difficulty: draft.difficulty,
      questionType: draft.questionType,
      guidelineFramework: draft.guidelineFramework,
      estimatedTimeSec: Math.min(300, Math.max(30, draft.estimatedTimeSec || 120)),
      guidelineReferences: (draft.guidelineReferences || []).slice(0, 15),
      trialReferenceIds: (draft.trialReferenceIds || []).slice(0, 15),
      mediaItems: [],
      structuredEcgInterpretation: draft.structuredEcgInterpretation,
      draftCompletenessStatus: draft.draftCompletenessStatus,
      specialistMeasurementValidated: Boolean(draft.specialistMeasurementValidated),
      dateOfEvidenceVerification: draft.dateOfEvidenceVerification || nowIso.slice(0, 10),
      workflowStatus: 'Draft',
      published: false,
      isAiGenerated: Boolean(draft.isAiGenerated),
      version: 1,
      approvalHistory: [
        {
          action: 'created',
          fromStatus: 'Draft',
          toStatus: 'Draft',
          actorEmail: currentUser.email,
          actorUid: currentUser.uid,
          timestampIso: nowIso,
          notes:
            draft.draftCompletenessStatus === 'incomplete_template'
              ? 'ECG measurement template seeded as unpublished Draft — requires specialist caliper measurement validation.'
              : 'ECG specialist question draft seeded as unpublished Draft.',
        },
      ],
      createdBy: currentUser.uid,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (draft.guidelineComparisonId) {
      safePayload.guidelineComparisonId = draft.guidelineComparisonId;
    }
    if (draft.measurementChallenge) {
      safePayload.measurementChallenge = draft.measurementChallenge;
    }

    await setDoc(ref, safePayload);
    const verified = await getDocFromServer(ref);
    if (!verified.exists()) {
      throw new Error(`Server readback verification failed for ECG question ${draft.id}.`);
    }
    invalidateEcgQuestionAndCaseCaches(draft.id);
    const saved = { ...(verified.data() as CardiologyEcgQuestionRecord), id: verified.id };
    memoryEcgQuestionCache.set(saved.id, saved);
    return { record: saved, skipped: false };
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `${CARDIOLOGY_COLLECTIONS.questions}/${draft.id}`
    );
  }
}

export type EcgQuestionGovernanceAction =
  | 'edit'
  | 'validate_measurement'
  | 'move_evidence_verification'
  | 'move_specialist_review'
  | 'approve'
  | 'publish'
  | 'return_for_revision'
  | 'unpublish'
  | 'withdraw'
  | 'reject';

/**
 * Transactional Specialist Governance for Phase 3C ECG Questions in `cardio_questions`.
 * Enforces:
 * - Optimistic concurrency (`expectedVersion`)
 * - All 8 Section 17 publishing gate rules INCLUDING linked `cardio_ecg_cases` publication check
 * - Mandatory server readback & immediate cache invalidation
 */
export async function applyEcgQuestionGovernanceTransition(params: {
  questionId: string;
  action: EcgQuestionGovernanceAction;
  expectedVersion: number;
  reviewNotes?: string;
  editedFields?: Partial<
    Pick<
      CardiologyEcgQuestionRecord,
      | 'title'
      | 'clinicalVignette'
      | 'options'
      | 'correctIndex'
      | 'correctAnswerExplanation'
      | 'incorrectOptionExplanations'
      | 'pathophysiology'
      | 'clinicalManagementImplications'
      | 'examinationPearl'
      | 'commonExaminationTrap'
      | 'structuredEcgInterpretation'
      | 'draftCompletenessStatus'
      | 'specialistMeasurementValidated'
      | 'measurementChallenge'
    >
  >;
  validatedMeasurement?: {
    referenceValue: number;
    toleranceAbs: number;
  };
}): Promise<CardiologyEcgQuestionRecord> {
  assertCardiologyIsolation();
  const currentUser = auth.currentUser;
  if (!currentUser?.uid || !currentUser.email || !currentUser.emailVerified) {
    throw new Error('Verified specialist admin authentication is required.');
  }

  const qRef = doc(db, CARDIOLOGY_COLLECTIONS.questions, params.questionId);
  const nowIso = new Date().toISOString();

  try {
    await runTransaction(db, async (tx) => {
      const qSnap = await tx.get(qRef);
      if (!qSnap.exists()) {
        throw new Error(`ECG question ${params.questionId} does not exist in Firestore.`);
      }
      const current = { ...(qSnap.data() as CardiologyEcgQuestionRecord), id: qSnap.id };
      const currentVersion = current.version || 1;
      if (currentVersion !== params.expectedVersion) {
        throw new Error(
          `Concurrent edit detected (expected v${params.expectedVersion}, found v${currentVersion}). Reload first.`
        );
      }

      const merged: CardiologyEcgQuestionRecord = {
        ...current,
        ...(params.editedFields || {}),
      };

      if (params.action === 'validate_measurement' && params.validatedMeasurement && merged.measurementChallenge) {
        const nextChallenge: EcgMeasurementChallengeSpec = {
          ...merged.measurementChallenge,
          referenceValue: params.validatedMeasurement.referenceValue,
          toleranceAbs: params.validatedMeasurement.toleranceAbs,
          specialistReferenceValidated: true,
          validatedBy: currentUser.email!,
          validatedAtIso: nowIso,
        };
        merged.measurementChallenge = nextChallenge;
        merged.specialistMeasurementValidated = true;
        merged.draftCompletenessStatus = 'complete_draft';
      }

      let nextStatus: CardiologyContentWorkflowStatus = current.workflowStatus;
      let nextPublished = Boolean(current.published);
      let historyAction: CardiologyApprovalHistoryEntry['action'] = 'edited';

      switch (params.action) {
        case 'edit':
        case 'validate_measurement':
          historyAction = 'edited';
          break;
        case 'move_evidence_verification':
          nextStatus = 'Evidence Verification';
          nextPublished = false;
          historyAction = 'submitted_evidence';
          break;
        case 'move_specialist_review':
          nextStatus = 'Specialist Review';
          nextPublished = false;
          historyAction = 'submitted_review';
          break;
        case 'approve':
          nextStatus = 'Approved';
          nextPublished = false;
          historyAction = 'approved';
          break;
        case 'publish': {
          const caseRef = doc(db, CARDIOLOGY_COLLECTIONS.ecgCases, merged.linkedEcgCaseId);
          const caseSnap = await tx.get(caseRef);
          let linkedContext: LinkedEcgCasePublishContext | null = null;
          if (caseSnap.exists()) {
            const cData = caseSnap.data() as CardiologyEcgCaseRecord;
            linkedContext = {
              caseId: caseSnap.id,
              opaqueAssetId: cData.opaqueAssetId || '',
              workflowStatus: cData.workflowStatus,
              published: Boolean(cData.published),
              qcPassed: cData.signalQuality?.status !== 'failed',
              licenceVerified: Boolean(cData.provenance?.licence),
              deIdentificationStatus: cData.provenance?.deIdentificationStatus || 'Pending Verification',
              specialistValidationStatus:
                cData.provenance?.specialistValidationStatus || 'Pending Specialist Validation',
            };
          }
          const validation = validateEcgQuestionForPublication({
            question: merged,
            linkedCase: linkedContext,
          });
          if (!validation.passed) {
            throw new Error(`ECG question publication blocked: ${validation.blockingReasons.join(' ')}`);
          }
          nextStatus = 'Published';
          nextPublished = true;
          historyAction = 'published';
          break;
        }
        case 'return_for_revision':
          nextStatus = 'Returned for Revision';
          nextPublished = false;
          historyAction = 'returned_for_revision';
          break;
        case 'unpublish':
          nextStatus = 'Approved';
          nextPublished = false;
          historyAction = 'unpublished';
          break;
        case 'withdraw':
          nextStatus = 'Withdrawn';
          nextPublished = false;
          historyAction = 'withdrawn';
          break;
        case 'reject':
          nextStatus = 'Rejected';
          nextPublished = false;
          historyAction = 'rejected';
          break;
      }

      const nextHistory: CardiologyApprovalHistoryEntry[] = [
        ...(current.approvalHistory || []),
        {
          action: historyAction,
          fromStatus: current.workflowStatus,
          toStatus: nextStatus,
          actorEmail: currentUser.email!,
          actorUid: currentUser.uid,
          timestampIso: nowIso,
          ...(params.reviewNotes ? { notes: params.reviewNotes } : {}),
        },
      ].slice(-30);

      tx.update(qRef, {
        ...merged,
        workflowStatus: nextStatus,
        published: nextPublished,
        reviewedBy: currentUser.email!,
        reviewNotes: (params.reviewNotes ?? current.reviewNotes ?? '').slice(0, 1500),
        version: currentVersion + 1,
        approvalHistory: nextHistory,
        updatedAtIso: nowIso,
        updatedAt: serverTimestamp(),
      });

      // Phase 3D Examination Security: Atomically sync strictly answer-free learner projection
      // to `cardio_ecg_learner_questions/{questionId}` whenever publication/withdrawal status changes.
      // Contains ZERO correctIndex, explanations, diagnostic title, or answer-revealing annotations.
      const learnerRef = doc(db, CARDIOLOGY_COLLECTIONS.ecgLearnerQuestions, params.questionId);
      if (nextPublished && nextStatus === 'Published') {
        const sanitized = sanitizeEcgQuestionForPreSubmission(
          { ...merged, version: currentVersion + 1 },
          []
        );
        tx.set(learnerRef, {
          ...sanitized,
          category: merged.category,
          ecgCategory: merged.ecgCategory,
          guidelineFramework: merged.guidelineFramework,
          draftCompletenessStatus: merged.draftCompletenessStatus,
          specialistMeasurementValidated: Boolean(merged.specialistMeasurementValidated),
          workflowStatus: nextStatus,
          published: true,
          version: currentVersion + 1,
          updatedAtIso: nowIso,
          updatedAt: serverTimestamp(),
        });
      } else if (
        params.action === 'unpublish' ||
        params.action === 'withdraw' ||
        params.action === 'reject' ||
        params.action === 'return_for_revision'
      ) {
        tx.delete(learnerRef);
      }
    });

    const verified = await getDocFromServer(qRef);
    if (!verified.exists()) {
      throw new Error(`Server readback failed after updating ${params.questionId}.`);
    }
    invalidateEcgQuestionAndCaseCaches(params.questionId);
    const updated = { ...(verified.data() as CardiologyEcgQuestionRecord), id: verified.id };
    memoryEcgQuestionCache.set(updated.id, updated);
    return updated;
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `${CARDIOLOGY_COLLECTIONS.questions}/${params.questionId}`
    );
  }
}

/**
 * Fetch Admin ECG Questions stored durably in Firestore `cardio_questions` where `modality == 'ecg'`.
 */
export async function fetchAllAdminEcgQuestionsFromFirestore(
  maxQuestions = 150
): Promise<CardiologyEcgQuestionRecord[]> {
  assertCardiologyIsolation();
  const colRef = collection(db, CARDIOLOGY_COLLECTIONS.questions);
  try {
    const snap = await getDocs(
      query(
        colRef,
        where('modality', '==', 'ecg'),
        limit(Math.min(200, Math.max(1, maxQuestions)))
      )
    );
    const items = snap.docs.map((d) => {
      const rec = { ...(d.data() as CardiologyEcgQuestionRecord), id: d.id };
      memoryEcgQuestionCache.set(d.id, rec);
      return rec;
    });
    return items.sort((a, b) => a.id.localeCompare(b.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, CARDIOLOGY_COLLECTIONS.questions);
  }
}

/**
 * Fetch strictly Published & Answer-Free Learner ECG Question Projections from Firestore.
 * Reads ONLY from `cardio_ecg_learner_questions` (which NEVER stores `correctIndex`,
 * explanations, or diagnostic titles) + dual-publication check against `cardio_ecg_cases`.
 * Non-spoiler annotations only (`revealsAnswer === false`) are attached pre-submission.
 */
export async function fetchPublishedLearnerEcgQuestions(): Promise<{
  learnerDocs: CardiologyEcgLearnerQuestionDoc[];
  sanitizedPreSubmit: SanitizedPreSubmissionEcgQuestion[];
  fullById: Record<string, CardiologyEcgQuestionRecord>;
  annotationsByCaseId: Record<string, EcgAnnotation[]>;
}> {
  assertCardiologyIsolation();
  const lCol = collection(db, CARDIOLOGY_COLLECTIONS.ecgLearnerQuestions);
  const cCol = collection(db, CARDIOLOGY_COLLECTIONS.ecgCases);

  try {
    const [lSnap, cSnap] = await Promise.all([
      getDocs(
        query(
          lCol,
          where('published', '==', true),
          where('workflowStatus', '==', 'Published'),
          limit(100)
        )
      ),
      getDocs(
        query(
          cCol,
          where('published', '==', true),
          where('workflowStatus', '==', 'Published'),
          limit(100)
        )
      ),
    ]);

    const publishedCasesById = new Map<string, CardiologyEcgCaseRecord>();
    const annotationsByCaseId: Record<string, EcgAnnotation[]> = {};

    for (const d of cSnap.docs) {
      const data = { ...(d.data() as CardiologyEcgCaseRecord), id: d.id };
      if (data.published === true && data.workflowStatus === 'Published') {
        publishedCasesById.set(d.id, data);
        annotationsByCaseId[d.id] = (data.diagnosticAnnotations || []).filter(
          (ann) => ann.revealsAnswer === false
        );
      }
    }

    const learnerDocs: CardiologyEcgLearnerQuestionDoc[] = [];
    const sanitizedPreSubmit: SanitizedPreSubmissionEcgQuestion[] = [];

    for (const d of lSnap.docs) {
      const q = { ...(d.data() as CardiologyEcgLearnerQuestionDoc), id: d.id };
      if (q.published !== true || q.workflowStatus !== 'Published') continue;
      if (!q.linkedEcgCaseId || !publishedCasesById.has(q.linkedEcgCaseId)) continue;

      const withNonSpoiler: CardiologyEcgLearnerQuestionDoc = {
        ...q,
        nonSpoilerAnnotations: annotationsByCaseId[q.linkedEcgCaseId] || [],
      };
      learnerDocs.push(withNonSpoiler);
      sanitizedPreSubmit.push(withNonSpoiler);
    }

    return {
      learnerDocs,
      sanitizedPreSubmit,
      // Answer keys are NEVER downloaded into learner memory pre-submission!
      fullById: {},
      annotationsByCaseId,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, CARDIOLOGY_COLLECTIONS.ecgLearnerQuestions);
  }
}

export async function fetchSingleEcgCaseFromFirestore(
  caseId: string
): Promise<CardiologyEcgCaseRecord | null> {
  assertCardiologyIsolation();
  const snap = await getDoc(doc(db, CARDIOLOGY_COLLECTIONS.ecgCases, caseId));
  if (!snap.exists()) return null;
  return { ...(snap.data() as CardiologyEcgCaseRecord), id: snap.id };
}

export function isEcgQuestionRecord(
  q: CardiologyQuestion | CardiologyEcgQuestionRecord
): q is CardiologyEcgQuestionRecord {
  return q.modality === 'ecg' && Boolean(q.linkedEcgCaseId);
}

// =========================================================================
// PHASE 3D: PERSISTED ECG EXAM SESSIONS & DAILY CHALLENGE (FIRESTORE + cm_*)
// =========================================================================

function readLocalJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalJson(key: string, val: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore quota / private mode
  }
}

/**
 * Persist an active or submitted ECG examination session to `cm_*` storage and,
 * when authenticated with verified email, durably to `cardio_users/{uid}/ecgExamSessions/{sessionId}`.
 * NEVER persists answer keys or explanations inside active session documents.
 */
export async function saveEcgExamSession(
  session: EcgExamSessionRecord,
  uid?: string | null
): Promise<void> {
  if (session.status === 'in_progress') {
    writeLocalJson(CARDIOLOGY_STORAGE_KEYS.guestEcgExamSession, session);
  } else {
    try {
      const currentActive = readLocalJson<EcgExamSessionRecord | null>(
        CARDIOLOGY_STORAGE_KEYS.guestEcgExamSession,
        null
      );
      if (currentActive?.sessionId === session.sessionId) {
        localStorage.removeItem(CARDIOLOGY_STORAGE_KEYS.guestEcgExamSession);
      }
    } catch {
      // ignore
    }
    const history = readLocalJson<EcgExamSessionRecord[]>(
      CARDIOLOGY_STORAGE_KEYS.guestEcgExamHistory,
      []
    );
    const filtered = history.filter((h) => h.sessionId !== session.sessionId);
    writeLocalJson(CARDIOLOGY_STORAGE_KEYS.guestEcgExamHistory, [session, ...filtered].slice(0, 30));
  }

  if (!uid || !auth.currentUser?.emailVerified) return;

  assertCardiologyIsolation();
  const ref = doc(db, CARDIOLOGY_COLLECTIONS.users, uid, 'ecgExamSessions', session.sessionId);
  try {
    const existing = await getDoc(ref);
    const payload: Record<string, unknown> = {
      sessionId: session.sessionId,
      userId: uid,
      modeId: session.modeId,
      title: session.title.slice(0, 180),
      deliveryMode: session.deliveryMode,
      timed: session.timed,
      totalDurationSec: Math.max(0, Math.min(28800, Math.round(session.totalDurationSec))),
      startedAtMs: session.startedAtMs,
      deadlineMs: session.deadlineMs ?? null,
      submittedAtMs: session.submittedAtMs ?? null,
      status: session.status,
      currentIndex: Math.max(0, Math.min(100, session.currentIndex)),
      questionIds: session.questionIds.slice(0, 100),
      questionVersions: session.questionVersions || {},
      optionOrders: session.optionOrders || {},
      selectedDisplayAnswers: session.selectedDisplayAnswers || {},
      measurementInputs: session.measurementInputs || {},
      confidenceByQuestion: session.confidenceByQuestion || {},
      revealedQuestionIds: (session.revealedQuestionIds || []).slice(0, 100),
      flaggedIds: (session.flaggedIds || []).slice(0, 100),
      withdrawnQuestionIds: (session.withdrawnQuestionIds || []).slice(0, 100),
      timeSpentByQuestionSec: session.timeSpentByQuestionSec || {},
      percentageScore: session.resultSummary?.percentageScore ?? null,
      correctCount: session.resultSummary?.correctCount ?? 0,
      scoredQuestions: session.resultSummary?.scoredQuestions ?? session.questionIds.length,
      createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
  } catch {
    // Keep cm_* local persistence intact if offline or profile doc not yet created
  }
}

export function loadLocalActiveEcgExamSession(): EcgExamSessionRecord | null {
  const session = readLocalJson<EcgExamSessionRecord | null>(
    CARDIOLOGY_STORAGE_KEYS.guestEcgExamSession,
    null
  );
  if (!session || session.status !== 'in_progress') return null;
  return session;
}

export function loadLocalEcgExamHistory(): EcgExamSessionRecord[] {
  return readLocalJson<EcgExamSessionRecord[]>(CARDIOLOGY_STORAGE_KEYS.guestEcgExamHistory, []);
}

export function clearLocalActiveEcgExamSession(): void {
  try {
    localStorage.removeItem(CARDIOLOGY_STORAGE_KEYS.guestEcgExamSession);
  } catch {
    // ignore
  }
}

export async function loadUserEcgExamSessionsFromFirestore(
  uid: string
): Promise<EcgExamSessionRecord[]> {
  assertCardiologyIsolation();
  const colRef = collection(db, CARDIOLOGY_COLLECTIONS.users, uid, 'ecgExamSessions');
  try {
    const snap = await getDocs(query(colRef, orderBy('updatedAt', 'desc'), limit(30)));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        sessionId: d.id,
        userId: uid,
        modeId: data.modeId,
        title: data.title,
        deliveryMode: data.deliveryMode || 'exam',
        timed: Boolean(data.timed),
        totalDurationSec: Number(data.totalDurationSec || 0),
        startedAtMs: Number(data.startedAtMs || Date.now()),
        deadlineMs: typeof data.deadlineMs === 'number' ? data.deadlineMs : null,
        submittedAtMs: typeof data.submittedAtMs === 'number' ? data.submittedAtMs : null,
        status: data.status || 'submitted',
        currentIndex: Number(data.currentIndex || 0),
        questionIds: Array.isArray(data.questionIds) ? data.questionIds : [],
        questionVersions: data.questionVersions || {},
        optionOrders: data.optionOrders || {},
        selectedDisplayAnswers: data.selectedDisplayAnswers || {},
        measurementInputs: data.measurementInputs || {},
        confidenceByQuestion: data.confidenceByQuestion || {},
        revealedQuestionIds: Array.isArray(data.revealedQuestionIds) ? data.revealedQuestionIds : [],
        flaggedIds: Array.isArray(data.flaggedIds) ? data.flaggedIds : [],
        withdrawnQuestionIds: Array.isArray(data.withdrawnQuestionIds) ? data.withdrawnQuestionIds : [],
        timeSpentByQuestionSec: data.timeSpentByQuestionSec || {},
        updatedAtMs:
          typeof data.updatedAt?.toMillis === 'function' ? data.updatedAt.toMillis() : Date.now(),
      };
    });
  } catch {
    return [];
  }
}

/**
 * Save a completed Daily ECG Challenge record to `cm_*` storage and Firestore `dailyEcgChallenges/{dateKey}`.
 */
export async function saveDailyEcgChallengeRecord(
  record: DailyEcgChallengeRecord,
  uid?: string | null
): Promise<void> {
  const existing = readLocalJson<DailyEcgChallengeRecord[]>(CARDIOLOGY_STORAGE_KEYS.guestDailyEcg, []);
  const filtered = existing.filter((r) => r.dateKey !== record.dateKey);
  writeLocalJson(CARDIOLOGY_STORAGE_KEYS.guestDailyEcg, [record, ...filtered].slice(0, 90));

  if (!uid || !auth.currentUser?.emailVerified || record.isAdminPreview) return;

  assertCardiologyIsolation();
  const ref = doc(db, CARDIOLOGY_COLLECTIONS.users, uid, 'dailyEcgChallenges', record.dateKey);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) return; // Immutable per dateKey
    await setDoc(ref, {
      dateKey: record.dateKey,
      userId: uid,
      questionId: record.questionId,
      linkedEcgCaseId: record.linkedEcgCaseId,
      ecgCaseCode: record.ecgCaseCode,
      selectedIndex: record.selectedIndex,
      isCorrect: record.isCorrect,
      timeSpentSec: Math.max(0, Math.min(86400, Math.round(record.timeSpentSec))),
      completedAtIso: record.completedAtIso,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Retain cm_* local persistence gracefully
  }
}

export async function loadDailyEcgChallengeHistory(
  uid?: string | null
): Promise<DailyEcgChallengeRecord[]> {
  const local = readLocalJson<DailyEcgChallengeRecord[]>(CARDIOLOGY_STORAGE_KEYS.guestDailyEcg, []);
  if (!uid || !auth.currentUser?.emailVerified) return local;

  assertCardiologyIsolation();
  try {
    const colRef = collection(db, CARDIOLOGY_COLLECTIONS.users, uid, 'dailyEcgChallenges');
    const snap = await getDocs(query(colRef, orderBy('createdAt', 'desc'), limit(90)));
    const merged = new Map<string, DailyEcgChallengeRecord>();
    for (const r of local) merged.set(r.dateKey, r);
    for (const d of snap.docs) {
      const data = d.data();
      merged.set(d.id, {
        dateKey: d.id,
        questionId: data.questionId,
        linkedEcgCaseId: data.linkedEcgCaseId,
        ecgCaseCode: data.ecgCaseCode,
        selectedIndex: Number(data.selectedIndex ?? 0),
        isCorrect: Boolean(data.isCorrect),
        timeSpentSec: Number(data.timeSpentSec || 0),
        completedAtIso: data.completedAtIso || new Date().toISOString(),
      });
    }
    return Array.from(merged.values()).sort((a, b) => b.dateKey.localeCompare(a.dateKey));
  } catch {
    return local;
  }
}

