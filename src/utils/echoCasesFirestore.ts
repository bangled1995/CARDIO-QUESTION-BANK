import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  assertCardiologyIsolation,
  CARDIOLOGY_COLLECTIONS,
} from '../lib/cardiologyIsolation';
import type {
  CardiologyEchoCaseRecord,
  CardiologyEchoLearnerCaseDoc,
} from '../types/echo';
import {
  sanitizeEchoCaseForPreSubmission,
  validateEchoCaseForPublication,
} from './echoGovernance';

/**
 * Cardiology Masterclass — Phase 4A/4B Echo Case Isolated Firestore Helpers
 *
 * Security separation:
 * - `cardio_echo_cases`: Admin-only protected store (contains diagnostic titles,
 *   specialist interpretations, reference measurements, dataset reference measurements,
 *   segmentation contours, diagnostic annotations, originalRecordId).
 * - `cardio_echo_learner_cases`: Strictly answer-free learner projection synced atomically
 *   ONLY when a case is specialist-validated and Published, and deleted on Unpublish/Withdraw/Return/Reject.
 */

function clipStr(value: string | undefined, maxLen: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  return value.length <= maxLen ? value : value.slice(0, maxLen);
}

function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .map((item) => stripUndefinedDeep(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    // Preserve Firestore FieldValue sentinels (e.g., serverTimestamp()) and Timestamps
    if (
      typeof (value as { toMillis?: unknown }).toMillis === 'function' ||
      typeof (value as { _methodName?: unknown })._methodName === 'string'
    ) {
      return value;
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return value;
}

function prepareEchoRecordForFirestore(
  record: CardiologyEchoCaseRecord
): Record<string, unknown> {
  const allowed: Record<string, unknown> = {
    id: record.id,
    caseCode: clipStr(record.caseCode, 64) || record.id,
    diagnosticTitle: clipStr(record.diagnosticTitle, 240) || 'Echo Case',
    learnerSafeTitle: clipStr(record.learnerSafeTitle, 240) || 'Echocardiography Case',
    category: clipStr(record.category, 120) || 'General Cardiology',
    difficulty: record.difficulty,
    modalities: record.modalities.slice(0, 12),
    viewsIncluded: record.viewsIncluded.slice(0, 24),
    clinicalVignette: clipStr(record.clinicalVignette, 4000) || '',
    mediaAssets: record.mediaAssets.slice(0, 16),
    storagePersistence: record.storagePersistence,
    annotations: record.annotations.slice(0, 40),
    linkedQuestionIds: record.linkedQuestionIds.slice(0, 20),
    guidelineReferenceIds: record.guidelineReferenceIds.slice(0, 15),
    provenance: {
      ...record.provenance,
      originalSource: clipStr(record.provenance.originalSource, 400) || 'Verified Source',
      datasetName: clipStr(record.provenance.datasetName, 200) || 'Verified Dataset',
      licence: clipStr(record.provenance.licence, 200) || 'Verified Licence',
      attributionText: clipStr(record.provenance.attributionText, 800) || 'Verified Attribution',
    },
    specialistChecklist: record.specialistChecklist,
    suitableForExamination: Boolean(record.suitableForExamination),
    workflowStatus: record.workflowStatus,
    published: Boolean(record.published),
    version: record.version,
    approvalHistory: record.approvalHistory.slice(0, 35),
    createdBy: record.createdBy,
    createdAtIso: clipStr(record.createdAtIso, 40) || new Date().toISOString(),
    updatedAtIso: clipStr(record.updatedAtIso, 40) || new Date().toISOString(),
  };

  if (record.originalRecordId) {
    allowed.originalRecordId = clipStr(record.originalRecordId, 300);
  }
  if (record.correctInterpretation) {
    allowed.correctInterpretation = record.correctInterpretation;
  }
  if (record.differentialDiagnoses) {
    allowed.differentialDiagnoses = record.differentialDiagnoses.slice(0, 12);
  }
  if (record.referenceMeasurements) {
    allowed.referenceMeasurements = record.referenceMeasurements.slice(0, 30);
  }
  if (record.datasetReferenceMeasurements) {
    allowed.datasetReferenceMeasurements = record.datasetReferenceMeasurements;
  }
  if (record.segmentationContours) {
    allowed.segmentationContours = record.segmentationContours.slice(0, 40);
  }
  if (record.technicalQcReport) {
    allowed.technicalQcReport = record.technicalQcReport;
  }
  if (record.referenceCycleMarkers) {
    allowed.referenceCycleMarkers = record.referenceCycleMarkers.slice(0, 20);
  }
  if (record.escGuidance) {
    allowed.escGuidance = clipStr(record.escGuidance, 1200);
  }
  if (record.accAhaGuidance) {
    allowed.accAhaGuidance = clipStr(record.accAhaGuidance, 1200);
  }
  if (record.reviewedBy) {
    allowed.reviewedBy = clipStr(record.reviewedBy, 150);
  }
  if (record.reviewNotes) {
    allowed.reviewNotes = clipStr(record.reviewNotes, 1200);
  }

  return stripUndefinedDeep(allowed);
}

function prepareLearnerDocForFirestore(
  record: CardiologyEchoCaseRecord
): Record<string, unknown> {
  const learnerDoc = sanitizeEchoCaseForPreSubmission(record);
  return stripUndefinedDeep({
    ...learnerDoc,
    learnerSafeTitle: clipStr(learnerDoc.learnerSafeTitle, 240) || 'Echocardiography Case',
    clinicalVignette: clipStr(learnerDoc.clinicalVignette, 4000) || '',
    attributionText: clipStr(learnerDoc.attributionText, 800) || 'Verified Attribution',
    licence: clipStr(learnerDoc.licence, 200) || 'Verified Licence',
    datasetName: clipStr(learnerDoc.datasetName, 200),
    updatedAt: serverTimestamp(),
  });
}

export async function fetchPublishedLearnerEchoCasesFromFirestore(): Promise<
  CardiologyEchoLearnerCaseDoc[]
> {
  const path = CARDIOLOGY_COLLECTIONS.echoLearnerCases;
  try {
    const q = query(
      collection(db, path),
      where('published', '==', true),
      where('workflowStatus', '==', 'Published')
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CardiologyEchoLearnerCaseDoc);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
    return [];
  }
}

export async function fetchAdminEchoCasesFromFirestore(): Promise<CardiologyEchoCaseRecord[]> {
  const path = CARDIOLOGY_COLLECTIONS.echoCases;
  try {
    const snap = await getDocs(collection(db, path));
    return snap.docs.map((d) => d.data() as CardiologyEchoCaseRecord);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
    return [];
  }
}

export async function saveAdminEchoCaseToFirestore(
  record: CardiologyEchoCaseRecord,
  isNew: boolean
): Promise<void> {
  assertCardiologyIsolation();
  if (record.isSoftwareTestFixture) {
    throw new Error('Software test fixtures cannot be persisted to clinical Firestore collections.');
  }

  const adminPath = `${CARDIOLOGY_COLLECTIONS.echoCases}/${record.id}`;

  if (record.published || record.workflowStatus === 'Published') {
    const validation = validateEchoCaseForPublication(record);
    if (!validation.canPublish) {
      throw new Error(`Publication blocked: ${validation.blockers.join(' ')}`);
    }
  }

  try {
    const adminRef = doc(db, CARDIOLOGY_COLLECTIONS.echoCases, record.id);
    const learnerRef = doc(db, CARDIOLOGY_COLLECTIONS.echoLearnerCases, record.id);
    const existingSnap = await getDoc(adminRef);
    const actorUid = auth.currentUser?.uid || record.createdBy;
    const basePayload = prepareEchoRecordForFirestore(record);

    if (!existingSnap.exists()) {
      const initialWorkflowStatus =
        record.workflowStatus === 'Withdrawn' ||
        record.workflowStatus === 'Rejected' ||
        record.workflowStatus === 'Technical Validation'
          ? record.workflowStatus
          : 'Imported';

      // Initial create MUST always be unpublished (published: false, version: 1) per firestore.rules
      const createPayload = {
        ...basePayload,
        createdBy: actorUid,
        version: 1,
        published: false,
        workflowStatus: initialWorkflowStatus,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(adminRef, createPayload);

      // If the specialist is simultaneously advancing/publishing a previously un-synced repository case,
      // perform the audited version-2 transition atomically with the learner projection.
      if (
        record.published ||
        record.workflowStatus !== initialWorkflowStatus
      ) {
        const createdSnap = await getDoc(adminRef);
        const createdData = createdSnap.data();
        const batch = writeBatch(db);
        batch.set(
          adminRef,
          {
            ...basePayload,
            createdBy: actorUid,
            createdAt: createdData?.createdAt ?? serverTimestamp(),
            version: 2,
            updatedAt: serverTimestamp(),
          },
          { merge: false }
        );
        if (record.published && record.workflowStatus === 'Published') {
          batch.set(learnerRef, prepareLearnerDocForFirestore({ ...record, version: 2 }));
        } else {
          batch.delete(learnerRef);
        }
        await batch.commit();
      }
    } else {
      const existingData = existingSnap.data();
      const nextVersion = Number(existingData.version || 1) + 1;
      const batch = writeBatch(db);
      batch.set(
        adminRef,
        {
          ...basePayload,
          createdBy: existingData.createdBy || actorUid,
          createdAt: existingData.createdAt,
          version: nextVersion,
          updatedAt: serverTimestamp(),
        },
        { merge: false }
      );

      if (record.published && record.workflowStatus === 'Published') {
        batch.set(
          learnerRef,
          prepareLearnerDocForFirestore({ ...record, version: nextVersion })
        );
      } else {
        batch.delete(learnerRef);
      }

      await batch.commit();
    }

    // Readback verification to ensure write persisted cleanly
    const verifySnap = await getDoc(adminRef);
    if (!verifySnap.exists()) {
      throw new Error('Echo case readback verification failed after commit.');
    }
  } catch (err) {
    handleFirestoreError(err, isNew ? OperationType.CREATE : OperationType.UPDATE, adminPath);
    throw err;
  }
}

export async function deleteAdminEchoCaseFromFirestore(caseId: string): Promise<void> {
  assertCardiologyIsolation();
  const adminPath = `${CARDIOLOGY_COLLECTIONS.echoCases}/${caseId}`;
  try {
    await deleteDoc(doc(db, CARDIOLOGY_COLLECTIONS.echoLearnerCases, caseId));
    await deleteDoc(doc(db, CARDIOLOGY_COLLECTIONS.echoCases, caseId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, adminPath);
    throw err;
  }
}

export async function syncPublishedEchoCaseProjection(
  record: CardiologyEchoCaseRecord
): Promise<void> {
  assertCardiologyIsolation();
  const learnerRef = doc(db, CARDIOLOGY_COLLECTIONS.echoLearnerCases, record.id);
  const path = `${CARDIOLOGY_COLLECTIONS.echoLearnerCases}/${record.id}`;
  try {
    if (record.published && record.workflowStatus === 'Published') {
      await setDoc(learnerRef, prepareLearnerDocForFirestore(record));
    } else {
      await deleteDoc(learnerRef);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
    throw err;
  }
}
