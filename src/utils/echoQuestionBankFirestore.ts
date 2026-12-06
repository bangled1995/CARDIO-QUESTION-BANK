import {
  collection,
  doc,
  getDocFromServer,
  getDocsFromServer,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  assertCardiologyIsolation,
  CARDIOLOGY_COLLECTIONS,
} from '../lib/cardiologyIsolation';
import { auth, db } from '../lib/firebase';
import type { CardiologyContentWorkflowStatus } from '../types/cardiology';
import type { EchoMediaAsset } from '../types/echo';
import type {
  CardiologyEchoQuestionRecord,
  EchoQuestionDomain,
  SanitizedPreSubmissionEchoQuestion,
} from '../types/echoQuestions';
import {
  sanitizeEchoQuestionForPreSubmission,
  validateEchoQuestion,
} from './echoQuestionGovernance';

export type EchoQuestionGovernanceAction =
  | 'edit'
  | 'submit_evidence'
  | 'submit_review'
  | 'verify_visual'
  | 'approve'
  | 'publish'
  | 'return_for_revision'
  | 'reject'
  | 'unpublish'
  | 'withdraw';

function requireVerifiedReviewer(): { uid: string; email: string } {
  const user = auth.currentUser;
  if (!user || !user.email || !user.emailVerified) {
    throw new Error('Verified Cardiology specialist administrator sign-in is required.');
  }
  return { uid: user.uid, email: user.email };
}

function stripUndefinedDeep<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((v) => stripUndefinedDeep(v)) as unknown as T;
  }
  if (input && typeof input === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return input;
}

/**
 * Converts a CardiologyEchoQuestionRecord into a compact Firestore document
 * stored in `cardio_questions` (modality: 'echo', admin-only in firestore.rules).
 */
function buildFirestoreEchoQuestionPayload(
  q: CardiologyEchoQuestionRecord,
  actorUid: string
): Record<string, unknown> {
  const nowIso = new Date().toISOString();
  return stripUndefinedDeep({
    id: q.id,
    title: q.title,
    clinicalVignette: q.clinicalVignette,
    patientDemographics: q.patientDemographics,
    medicalHistory: q.medicalHistory,
    clinicalExamination: q.clinicalExamination,
    investigations: q.investigations,
    options: q.options,
    correctIndex: q.correctIndex,
    correctAnswerExplanation: q.correctAnswerExplanation,
    incorrectOptionExplanations: q.incorrectOptionExplanations,
    pathophysiology: q.pathophysiology,
    clinicalManagementImplications: q.clinicalManagementImplications,
    examinationPearl: q.examinationPearl,
    commonExaminationTrap: q.commonExaminationTrap,
    category: q.category,
    subcategory: q.subcategory,
    difficulty: q.difficulty,
    questionType: q.questionType,
    guidelineFramework: q.guidelineFramework,
    estimatedTimeSec: q.estimatedTimeSec,
    guidelineReferences: q.guidelineReferences,
    guidelineComparisonId: q.guidelineComparisonId,
    trialReferenceIds: q.trialReferenceIds,
    mediaItems: [],
    dateOfEvidenceVerification: q.dateOfEvidenceVerification,
    workflowStatus: q.workflowStatus,
    published: q.published,
    isAiGenerated: q.isAiGenerated,
    version: q.version,
    reviewedBy: q.reviewedBy,
    reviewNotes: q.reviewNotes,
    flaggedForAudit: Boolean(q.flaggedForAudit),
    qualityReport: q.qualityReport,
    approvalHistory: q.approvalHistory,
    modality: 'echo',
    linkedEchoCaseId: q.linkedEchoCaseId ?? undefined,
    linkedEchoCaseCode: q.linkedEchoCaseCode ?? undefined,
    echoDomain: q.echoDomain,
    echoCurriculumCategory: q.echoCurriculumCategory,
    echoQuestionPayload: {
      learnerSafeCode: q.learnerSafeCode,
      linkedAssetIds: q.linkedAssetIds,
      imagingModality: q.imagingModality,
      imagingViews: q.imagingViews,
      mediaCalibrationStatus: q.mediaCalibrationStatus,
      mediaBasedQuestion: q.mediaBasedQuestion,
      requiresVisualFrameVerification: q.requiresVisualFrameVerification,
      visualVerificationNotes: q.visualVerificationNotes,
      specialistVisualVerified: q.specialistVisualVerified,
      isUncalibratedMeasurementQuestion: q.isUncalibratedMeasurementQuestion,
      recommendedFrameIndex: q.recommendedFrameIndex ?? null,
      recommendedTimestampSec: q.recommendedTimestampSec ?? null,
      scenarioDisclosure: q.scenarioDisclosure,
      optionExplanations: q.optionExplanations,
      diagnosticReasoningPathway: q.diagnosticReasoningPathway,
      guidelineComparisonNotes: q.guidelineComparisonNotes,
      limitationsOfSingleViewOrData: q.limitationsOfSingleViewOrData,
      structuredEchoInterpretationSummary: q.structuredEchoInterpretationSummary,
      postSubmissionAnnotations: q.postSubmissionAnnotations,
      calculationSpec: q.calculationSpec,
      provenance: q.provenance,
      specialistReviewStatus: q.specialistReviewStatus,
      examinationSuitability: q.examinationSuitability,
    },
    simulatedScenarioDisclosed: q.simulatedScenarioDisclosed,
    draftCompletenessStatus: q.draftCompletenessStatus,
    createdBy: q.createdBy && q.createdBy !== 'system_pilot_author' ? q.createdBy : actorUid,
    createdAtIso: q.createdAtIso || nowIso,
    updatedAtIso: nowIso,
  });
}

function hydrateFirestoreEchoQuestionDoc(
  data: Record<string, unknown>
): CardiologyEchoQuestionRecord | null {
  if (data.modality !== 'echo' || typeof data.id !== 'string') return null;
  const payload = (data.echoQuestionPayload || {}) as Record<string, unknown>;
  return {
    id: data.id,
    modality: 'echo',
    echoDomain: (data.echoDomain as EchoQuestionDomain) || 'guideline_clinical_reasoning',
    echoCurriculumCategory:
      (data.echoCurriculumCategory as CardiologyEchoQuestionRecord['echoCurriculumCategory']) ||
      'Valvular heart disease',
    title: String(data.title || ''),
    learnerSafeCode: String(payload.learnerSafeCode || data.id),
    linkedEchoCaseId: (data.linkedEchoCaseId as string) || null,
    linkedEchoCaseCode: (data.linkedEchoCaseCode as string) || null,
    linkedAssetIds: Array.isArray(payload.linkedAssetIds) ? (payload.linkedAssetIds as string[]) : [],
    imagingModality:
      (payload.imagingModality as CardiologyEchoQuestionRecord['imagingModality']) ||
      'Media-Free Numerical / Guideline',
    imagingViews: Array.isArray(payload.imagingViews)
      ? (payload.imagingViews as CardiologyEchoQuestionRecord['imagingViews'])
      : [],
    mediaCalibrationStatus:
      (payload.mediaCalibrationStatus as CardiologyEchoQuestionRecord['mediaCalibrationStatus']) ||
      'not_applicable',
    mediaBasedQuestion: Boolean(payload.mediaBasedQuestion),
    requiresVisualFrameVerification: Boolean(payload.requiresVisualFrameVerification),
    visualVerificationNotes: payload.visualVerificationNotes
      ? String(payload.visualVerificationNotes)
      : undefined,
    specialistVisualVerified: Boolean(payload.specialistVisualVerified),
    isUncalibratedMeasurementQuestion: Boolean(payload.isUncalibratedMeasurementQuestion),
    recommendedFrameIndex:
      typeof payload.recommendedFrameIndex === 'number' ? payload.recommendedFrameIndex : null,
    recommendedTimestampSec:
      typeof payload.recommendedTimestampSec === 'number' ? payload.recommendedTimestampSec : null,
    clinicalVignette: String(data.clinicalVignette || ''),
    scenarioDisclosure: String(payload.scenarioDisclosure || ''),
    simulatedScenarioDisclosed: Boolean(data.simulatedScenarioDisclosed),
    patientDemographics: String(data.patientDemographics || ''),
    medicalHistory: String(data.medicalHistory || ''),
    clinicalExamination: String(data.clinicalExamination || ''),
    investigations: Array.isArray(data.investigations)
      ? (data.investigations as CardiologyEchoQuestionRecord['investigations'])
      : [],
    options: (data.options as [string, string, string, string, string]) || ['', '', '', '', ''],
    correctIndex: (data.correctIndex as 0 | 1 | 2 | 3 | 4) ?? 0,
    correctAnswerExplanation: String(data.correctAnswerExplanation || ''),
    incorrectOptionExplanations:
      (data.incorrectOptionExplanations as Record<'0' | '1' | '2' | '3' | '4', string>) || {
        '0': '',
        '1': '',
        '2': '',
        '3': '',
        '4': '',
      },
    optionExplanations:
      (payload.optionExplanations as [string, string, string, string, string]) || [
        '',
        '',
        '',
        '',
        '',
      ],
    pathophysiology: String(data.pathophysiology || ''),
    diagnosticReasoningPathway: String(payload.diagnosticReasoningPathway || ''),
    clinicalManagementImplications: String(data.clinicalManagementImplications || ''),
    examinationPearl: String(data.examinationPearl || ''),
    commonExaminationTrap: String(data.commonExaminationTrap || ''),
    guidelineComparisonNotes: String(payload.guidelineComparisonNotes || ''),
    limitationsOfSingleViewOrData: String(payload.limitationsOfSingleViewOrData || ''),
    structuredEchoInterpretationSummary: payload.structuredEchoInterpretationSummary as
      | CardiologyEchoQuestionRecord['structuredEchoInterpretationSummary']
      | undefined,
    postSubmissionAnnotations: Array.isArray(payload.postSubmissionAnnotations)
      ? (payload.postSubmissionAnnotations as CardiologyEchoQuestionRecord['postSubmissionAnnotations'])
      : [],
    calculationSpec: payload.calculationSpec as CardiologyEchoQuestionRecord['calculationSpec'],
    category: data.category as CardiologyEchoQuestionRecord['category'],
    subcategory: String(data.subcategory || ''),
    difficulty: data.difficulty as CardiologyEchoQuestionRecord['difficulty'],
    questionType: data.questionType as CardiologyEchoQuestionRecord['questionType'],
    guidelineFramework: data.guidelineFramework as CardiologyEchoQuestionRecord['guidelineFramework'],
    estimatedTimeSec: Number(data.estimatedTimeSec || 90),
    guidelineReferences: Array.isArray(data.guidelineReferences)
      ? (data.guidelineReferences as CardiologyEchoQuestionRecord['guidelineReferences'])
      : [],
    guidelineComparisonId: data.guidelineComparisonId ? String(data.guidelineComparisonId) : undefined,
    trialReferenceIds: Array.isArray(data.trialReferenceIds)
      ? (data.trialReferenceIds as string[])
      : [],
    dateOfEvidenceVerification: String(data.dateOfEvidenceVerification || ''),
    provenance: (payload.provenance as CardiologyEchoQuestionRecord['provenance']) || {
      mediaOrigin: 'constructed_guideline_vignette',
      shareAlikeRequired: false,
      attributionRevealsDiagnosis: false,
      attributionHandlingNote: '',
      deIdentificationStatus: 'Not Applicable (Media-Free Constructed Scenario)',
    },
    draftCompletenessStatus:
      (data.draftCompletenessStatus as CardiologyEchoQuestionRecord['draftCompletenessStatus']) ||
      'complete_draft',
    specialistReviewStatus:
      (payload.specialistReviewStatus as CardiologyEchoQuestionRecord['specialistReviewStatus']) ||
      'specialist_review_required',
    examinationSuitability:
      (payload.examinationSuitability as CardiologyEchoQuestionRecord['examinationSuitability']) ||
      'eligible_after_specialist_approval',
    workflowStatus: (data.workflowStatus as CardiologyContentWorkflowStatus) || 'Draft',
    published: Boolean(data.published),
    isAiGenerated: Boolean(data.isAiGenerated),
    version: Number(data.version || 1),
    reviewedBy: data.reviewedBy ? String(data.reviewedBy) : undefined,
    reviewNotes: data.reviewNotes ? String(data.reviewNotes) : undefined,
    flaggedForAudit: Boolean(data.flaggedForAudit),
    approvalHistory: Array.isArray(data.approvalHistory)
      ? (data.approvalHistory as CardiologyEchoQuestionRecord['approvalHistory'])
      : [],
    qualityReport: data.qualityReport as CardiologyEchoQuestionRecord['qualityReport'],
    createdBy: String(data.createdBy || ''),
    createdAtIso: String(data.createdAtIso || ''),
    updatedAtIso: String(data.updatedAtIso || ''),
  };
}

/**
 * Idempotent bounded-batch seeding of the Phase 4D Echo Question drafts into
 * `cardio_questions` (never overwrites existing specialist-edited documents;
 * verifies persisted count via server readback).
 */
export async function seedEchoPilotQuestionsToFirestore(
  drafts: CardiologyEchoQuestionRecord[],
  batchSize = 10
): Promise<{
  createdCount: number;
  skippedExistingCount: number;
  verifiedPersistedCount: number;
  errors: string[];
}> {
  assertCardiologyIsolation();
  const reviewer = requireVerifiedReviewer();

  const safeBatchSize = Math.max(1, Math.min(10, batchSize));
  let createdCount = 0;
  let skippedExistingCount = 0;
  const errors: string[] = [];

  for (let i = 0; i < drafts.length; i += safeBatchSize) {
    const chunk = drafts.slice(i, i + safeBatchSize);
    const batch = writeBatch(db);
    let writesInBatch = 0;

    for (const draft of chunk) {
      const ref = doc(db, CARDIOLOGY_COLLECTIONS.questions, draft.id);
      try {
        const existingSnap = await getDocFromServer(ref);
        if (existingSnap.exists()) {
          skippedExistingCount += 1;
          continue;
        }
        const safeDraft: CardiologyEchoQuestionRecord = {
          ...draft,
          published: false,
          workflowStatus: 'Draft',
          version: 1,
          createdBy: reviewer.uid,
        };
        const payload = buildFirestoreEchoQuestionPayload(safeDraft, reviewer.uid);
        batch.set(ref, {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        writesInBatch += 1;
      } catch (err) {
        errors.push(`${draft.id}: ${err instanceof Error ? err.message : 'read/prepare failed'}`);
      }
    }

    if (writesInBatch > 0) {
      await batch.commit();
      createdCount += writesInBatch;
    }
  }

  // Real Firestore server readback count
  const readbackSnap = await getDocsFromServer(
    query(
      collection(db, CARDIOLOGY_COLLECTIONS.questions),
      where('modality', '==', 'echo'),
      limit(250)
    )
  );

  return {
    createdCount,
    skippedExistingCount,
    verifiedPersistedCount: readbackSnap.size,
    errors,
  };
}

/**
 * Phase 4E Section 4: Enhanced Authenticated Seeding & Authoritative Server Readback
 * - Confirms verified administrator identity & dedicated Cardiology database.
 * - Inserts ONLY missing pilot question documents; preserves all existing specialist edits.
 * - Uses bounded batches with resumable progress callback & checkpoint metadata.
 * - Performs authoritative `getDocsFromServer` readback reconciling expected vs actual IDs.
 * - Explicitly confirms zero auto-published questions.
 */
export async function seedAndVerifyEchoPilotQuestionBank(params: {
  drafts: CardiologyEchoQuestionRecord[];
  batchSize?: number;
  startBatchIndex?: number;
  onProgress?: (update: {
    batchIndex: number;
    totalBatches: number;
    insertedCount: number;
    preservedCount: number;
  }) => void;
}): Promise<import('../types/echoExamination').EchoFirestoreSeedingVerificationReport> {
  assertCardiologyIsolation();
  const reviewer = requireVerifiedReviewer();
  const { CARDIOLOGY_FIRESTORE_DATABASE_ID } = await import('../lib/cardiologyIsolation');

  const safeBatchSize = Math.max(1, Math.min(10, params.batchSize ?? 10));
  const expectedIds = params.drafts.map((d) => d.id);
  const totalBatches = Math.max(1, Math.ceil(params.drafts.length / safeBatchSize));
  const startBatch = Math.max(0, Math.min(totalBatches - 1, params.startBatchIndex ?? 0));

  const insertedIds: string[] = [];
  const preservedIds: string[] = [];
  const failedIds: { id: string; error: string }[] = [];
  let lastCheckpointBatchIndex = startBatch;

  try {
    for (let batchIdx = startBatch; batchIdx < totalBatches; batchIdx++) {
      const chunk = params.drafts.slice(batchIdx * safeBatchSize, (batchIdx + 1) * safeBatchSize);
      const batch = writeBatch(db);
      const pendingInsertIds: string[] = [];

      for (const draft of chunk) {
        const ref = doc(db, CARDIOLOGY_COLLECTIONS.questions, draft.id);
        try {
          const existingSnap = await getDocFromServer(ref);
          if (existingSnap.exists()) {
            preservedIds.push(draft.id);
            continue;
          }
          const safeDraft: CardiologyEchoQuestionRecord = {
            ...draft,
            published: false,
            workflowStatus: 'Draft',
            version: 1,
            createdBy: reviewer.uid,
          };
          const payload = buildFirestoreEchoQuestionPayload(safeDraft, reviewer.uid);
          batch.set(ref, {
            ...payload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          pendingInsertIds.push(draft.id);
        } catch (err) {
          failedIds.push({
            id: draft.id,
            error: err instanceof Error ? err.message : 'Document check/prepare failed',
          });
        }
      }

      if (pendingInsertIds.length > 0) {
        try {
          await batch.commit();
          insertedIds.push(...pendingInsertIds);
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'Batch commit failed';
          for (const pid of pendingInsertIds) {
            failedIds.push({ id: pid, error: msg });
          }
        }
      }

      lastCheckpointBatchIndex = batchIdx;
      params.onProgress?.({
        batchIndex: batchIdx + 1,
        totalBatches,
        insertedCount: insertedIds.length,
        preservedCount: preservedIds.length,
      });
    }

    // Authoritative Firestore server readback reconciliation
    const readbackSnap = await getDocsFromServer(
      query(
        collection(db, CARDIOLOGY_COLLECTIONS.questions),
        where('modality', '==', 'echo'),
        limit(250)
      )
    );
    const persistedIds = new Set<string>();
    let verifiedPublishedCount = 0;
    for (const d of readbackSnap.docs) {
      const data = d.data() as Record<string, unknown>;
      persistedIds.add(d.id);
      if (data.published === true || data.workflowStatus === 'Published') {
        verifiedPublishedCount += 1;
      }
    }

    const missingIds = expectedIds.filter((id) => !persistedIds.has(id));
    const state: import('../types/echoExamination').EchoFirestoreSeedingState =
      missingIds.length === 0 && failedIds.length === 0
        ? 'firestore_readback_verified'
        : insertedIds.length > 0 || preservedIds.length > 0
        ? 'partial_seeding_requiring_retry'
        : 'seeding_failed';

    return {
      state,
      databaseId: CARDIOLOGY_FIRESTORE_DATABASE_ID,
      actorEmail: reviewer.email,
      expectedTotal: expectedIds.length,
      expectedIds,
      insertedIds,
      preservedIds,
      missingIds,
      failedIds,
      verifiedReadbackCount: readbackSnap.size,
      verifiedPublishedCount,
      autoPublishedConfirmedFalse: verifiedPublishedCount === 0,
      lastCheckpointBatchIndex,
      totalBatches,
      completedAtIso: new Date().toISOString(),
    };
  } catch (err) {
    return {
      state: 'seeding_failed',
      databaseId: CARDIOLOGY_FIRESTORE_DATABASE_ID,
      actorEmail: reviewer.email,
      expectedTotal: expectedIds.length,
      expectedIds,
      insertedIds,
      preservedIds,
      missingIds: expectedIds.filter(
        (id) => !insertedIds.includes(id) && !preservedIds.includes(id)
      ),
      failedIds: [
        ...failedIds,
        { id: '_batch', error: err instanceof Error ? err.message : 'Seeding failed' },
      ],
      verifiedReadbackCount: 0,
      verifiedPublishedCount: 0,
      autoPublishedConfirmedFalse: true,
      lastCheckpointBatchIndex,
      totalBatches,
      completedAtIso: new Date().toISOString(),
    };
  }
}

/**
 * Phase 4E Section 10: Mirrors learner-safe, strictly answer-free Echo examination session
 * metadata into `cardio_users/{uid}/echoExamSessions/{sessionId}`.
 * NEVER writes answer keys, canonical optionOrders, or learner-authored authoritative scores.
 */
export async function saveEchoExamSessionMirrorToFirestore(
  mirror: import('../types/echoExamination').FirestoreEchoExamSessionMirror,
  isCreate: boolean
): Promise<{ persisted: boolean; reason?: string }> {
  assertCardiologyIsolation();
  const user = auth.currentUser;
  if (!user || !user.emailVerified || user.uid !== mirror.userId) {
    return { persisted: false, reason: 'Verified signed-in owner required for Firestore mirror.' };
  }

  const ref = doc(
    db,
    CARDIOLOGY_COLLECTIONS.users,
    user.uid,
    'echoExamSessions',
    mirror.sessionId
  );

  const sanitizedPayload = stripUndefinedDeep({
    sessionId: mirror.sessionId,
    userId: mirror.userId,
    modeId: mirror.modeId,
    title: mirror.title.slice(0, 180),
    deliveryMode: mirror.deliveryMode,
    calculatorPolicy: mirror.calculatorPolicy,
    timed: mirror.timed,
    totalDurationSec: mirror.totalDurationSec,
    startedAtMs: mirror.startedAtMs,
    deadlineMs: mirror.deadlineMs,
    submittedAtMs: mirror.submittedAtMs,
    lastActivityAtMs: mirror.lastActivityAtMs,
    status: mirror.status,
    persistenceMode: mirror.persistenceMode,
    currentIndex: mirror.currentIndex,
    questionIds: mirror.questionIds,
    questionVersions: mirror.questionVersions,
    selectedDisplayAnswers: mirror.selectedDisplayAnswers,
    numericalInputs: mirror.numericalInputs,
    confidenceByQuestion: mirror.confidenceByQuestion,
    flaggedIds: mirror.flaggedIds,
    withdrawnQuestionIds: mirror.withdrawnQuestionIds,
    timeSpentByQuestionSec: mirror.timeSpentByQuestionSec,
    isAdminPreview: mirror.isAdminPreview,
  });

  if (isCreate) {
    await setDoc(ref, {
      ...sanitizedPayload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    const existing = await getDocFromServer(ref);
    if (!existing.exists()) {
      await setDoc(ref, {
        ...sanitizedPayload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(
        ref,
        {
          ...sanitizedPayload,
          createdAt: (existing.data() as Record<string, unknown>).createdAt,
          updatedAt: serverTimestamp(),
        },
        { merge: false }
      );
    }
  }
  return { persisted: true };
}

export async function loadEchoExamSessionsFromFirestore(): Promise<
  import('../types/echoExamination').FirestoreEchoExamSessionMirror[]
> {
  assertCardiologyIsolation();
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return [];
  const snap = await getDocsFromServer(
    query(
      collection(db, CARDIOLOGY_COLLECTIONS.users, user.uid, 'echoExamSessions'),
      limit(50)
    )
  );
  return snap.docs
    .map((d) => d.data() as import('../types/echoExamination').FirestoreEchoExamSessionMirror)
    .sort((a, b) => (b.startedAtMs || 0) - (a.startedAtMs || 0));
}

/**
 * Phase 4E Section 20: Immutable Daily Echo Challenge completion record under
 * `cardio_users/{uid}/dailyEchoChallenges/{dateKey}`.
 * Prevents duplicate completions on the same dateKey from inflating streaks.
 */
export async function saveDailyEchoChallengeToFirestore(
  record: import('../types/echoExamination').DailyEchoChallengeRecord
): Promise<{ persisted: boolean; alreadyCompletedToday?: boolean; reason?: string }> {
  if (record.isAdminPreview) {
    return {
      persisted: false,
      reason: 'Admin preview daily challenges are excluded from genuine learner streaks.',
    };
  }
  assertCardiologyIsolation();
  const user = auth.currentUser;
  if (!user || !user.emailVerified || user.uid !== record.userId) {
    return { persisted: false, reason: 'Verified learner sign-in required.' };
  }
  const ref = doc(
    db,
    CARDIOLOGY_COLLECTIONS.users,
    user.uid,
    'dailyEchoChallenges',
    record.dateKey
  );
  const existing = await getDocFromServer(ref);
  if (existing.exists()) {
    return { persisted: false, alreadyCompletedToday: true };
  }
  await setDoc(ref, {
    ...stripUndefinedDeep(record),
    createdAt: serverTimestamp(),
  });
  return { persisted: true };
}

export async function loadDailyEchoChallengesFromFirestore(): Promise<
  import('../types/echoExamination').DailyEchoChallengeRecord[]
> {
  assertCardiologyIsolation();
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return [];
  const snap = await getDocsFromServer(
    query(
      collection(db, CARDIOLOGY_COLLECTIONS.users, user.uid, 'dailyEchoChallenges'),
      limit(120)
    )
  );
  return snap.docs
    .map((d) => d.data() as import('../types/echoExamination').DailyEchoChallengeRecord)
    .sort((a, b) => b.dateKey.localeCompare(a.dateKey));
}

export async function fetchAdminEchoQuestionsFromFirestore(): Promise<
  CardiologyEchoQuestionRecord[]
> {
  assertCardiologyIsolation();
  const snap = await getDocsFromServer(
    query(
      collection(db, CARDIOLOGY_COLLECTIONS.questions),
      where('modality', '==', 'echo'),
      limit(250)
    )
  );
  const items: CardiologyEchoQuestionRecord[] = [];
  for (const d of snap.docs) {
    const hydrated = hydrateFirestoreEchoQuestionDoc(d.data() as Record<string, unknown>);
    if (hydrated) items.push(hydrated);
  }
  return items.sort((a, b) => a.id.localeCompare(b.id));
}

export async function fetchPublishedLearnerEchoQuestionsFromFirestore(): Promise<
  SanitizedPreSubmissionEchoQuestion[]
> {
  assertCardiologyIsolation();
  const snap = await getDocsFromServer(
    query(
      collection(db, CARDIOLOGY_COLLECTIONS.echoLearnerQuestions),
      where('published', '==', true),
      limit(250)
    )
  );
  return snap.docs.map((d) => d.data() as SanitizedPreSubmissionEchoQuestion);
}

/**
 * Saves or updates a single admin-authored Echo question draft (never auto-publishes).
 */
export async function saveSingleEchoQuestionDraftToFirestore(
  draft: CardiologyEchoQuestionRecord
): Promise<CardiologyEchoQuestionRecord> {
  assertCardiologyIsolation();
  const reviewer = requireVerifiedReviewer();
  const ref = doc(db, CARDIOLOGY_COLLECTIONS.questions, draft.id);
  const existing = await getDocFromServer(ref);
  const nextVersion = existing.exists()
    ? Number((existing.data() as Record<string, unknown>).version || 1) + 1
    : 1;

  const qc = validateEchoQuestion(draft);
  const safeRecord: CardiologyEchoQuestionRecord = {
    ...draft,
    published: false,
    workflowStatus: existing.exists() ? draft.workflowStatus : 'Draft',
    version: nextVersion,
    qualityReport: qc,
    createdBy: existing.exists()
      ? String((existing.data() as Record<string, unknown>).createdBy || reviewer.uid)
      : reviewer.uid,
    updatedAtIso: new Date().toISOString(),
  };

  const payload = buildFirestoreEchoQuestionPayload(safeRecord, reviewer.uid);
  if (existing.exists()) {
    await setDoc(
      ref,
      {
        ...payload,
        createdAt: (existing.data() as Record<string, unknown>).createdAt,
        updatedAt: serverTimestamp(),
      },
      { merge: false }
    );
  } else {
    await setDoc(ref, {
      ...payload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  const readback = await getDocFromServer(ref);
  if (!readback.exists()) {
    throw new Error('Firestore server readback failed after saving Echo question draft.');
  }
  return hydrateFirestoreEchoQuestionDoc(readback.data() as Record<string, unknown>) || safeRecord;
}

/**
 * Transactional Specialist Governance Transition for Echo Questions.
 * Enforces:
 * - Optimistic version locking
 * - Dual-publication check (linked cardio_echo_cases doc MUST be Published for video-linked questions)
 * - Specialist visual verification & complete_draft gates
 * - Atomic sync/delete of strictly answer-free `cardio_echo_learner_questions/{id}` projection
 */
export async function applyEchoQuestionGovernanceTransition(params: {
  questionId: string;
  action: EchoQuestionGovernanceAction;
  expectedVersion: number;
  reviewNotes?: string;
  linkedMediaAssets?: EchoMediaAsset[];
  editedFields?: Partial<
    Pick<
      CardiologyEchoQuestionRecord,
      | 'title'
      | 'clinicalVignette'
      | 'options'
      | 'correctIndex'
      | 'correctAnswerExplanation'
      | 'incorrectOptionExplanations'
      | 'optionExplanations'
      | 'pathophysiology'
      | 'clinicalManagementImplications'
      | 'examinationPearl'
      | 'commonExaminationTrap'
      | 'draftCompletenessStatus'
      | 'visualVerificationNotes'
      | 'recommendedFrameIndex'
      | 'recommendedTimestampSec'
    >
  >;
}): Promise<CardiologyEchoQuestionRecord> {
  assertCardiologyIsolation();
  const reviewer = requireVerifiedReviewer();

  const qRef = doc(db, CARDIOLOGY_COLLECTIONS.questions, params.questionId);
  const learnerRef = doc(db, CARDIOLOGY_COLLECTIONS.echoLearnerQuestions, params.questionId);

  const updated = await runTransaction(db, async (tx) => {
    const snap = await tx.get(qRef);
    if (!snap.exists()) {
      throw new Error(
        `Echo question "${params.questionId}" is not yet seeded into Firestore cardio_questions. Seed pilot drafts to Firestore first.`
      );
    }

    const raw = snap.data() as Record<string, unknown>;
    const current = hydrateFirestoreEchoQuestionDoc(raw);
    if (!current) {
      throw new Error(`Document "${params.questionId}" is not a valid Echo question record.`);
    }

    if (current.version !== params.expectedVersion) {
      throw new Error(
        `Optimistic concurrency conflict: expected v${params.expectedVersion}, found v${current.version}. Refresh and retry.`
      );
    }

    const next: CardiologyEchoQuestionRecord = {
      ...current,
      ...(params.editedFields || {}),
    };

    const nowIso = new Date().toISOString();
    let targetStatus: CardiologyContentWorkflowStatus = next.workflowStatus;
    let targetPublished = next.published;
    let historyAction: CardiologyEchoQuestionRecord['approvalHistory'][number]['action'] = 'edited';

    switch (params.action) {
      case 'edit':
        targetStatus = next.published ? 'Published' : next.workflowStatus;
        historyAction = 'edited';
        break;
      case 'submit_evidence':
        targetStatus = 'Evidence Verification';
        targetPublished = false;
        historyAction = 'submitted_evidence';
        break;
      case 'submit_review':
        targetStatus = 'Specialist Review';
        targetPublished = false;
        historyAction = 'submitted_review';
        break;
      case 'verify_visual':
        next.specialistVisualVerified = true;
        if (next.draftCompletenessStatus === 'incomplete_template') {
          next.draftCompletenessStatus = 'complete_draft';
        }
        next.specialistReviewStatus = 'specialist_review_required';
        if (next.examinationSuitability === 'blocked_visual_verification_required') {
          next.examinationSuitability = next.provenance.attributionRevealsDiagnosis
            ? 'teaching_only_attribution_reveals_diagnosis'
            : 'eligible_after_specialist_approval';
        }
        historyAction = 'edited';
        break;
      case 'approve':
        if (next.draftCompletenessStatus !== 'complete_draft') {
          throw new Error(
            'Incomplete template cannot be Approved. Complete specialist visual verification first.'
          );
        }
        if (next.requiresVisualFrameVerification && !next.specialistVisualVerified) {
          throw new Error(
            'Video-linked question requires specialist visual frame verification before Approval.'
          );
        }
        next.specialistReviewStatus = 'specialist_validated';
        targetStatus = 'Approved';
        targetPublished = false;
        historyAction = 'approved';
        break;
      case 'publish': {
        if (next.draftCompletenessStatus !== 'complete_draft') {
          throw new Error('Incomplete template cannot be Published.');
        }
        if (next.requiresVisualFrameVerification && !next.specialistVisualVerified) {
          throw new Error(
            'Video-linked question cannot be Published without specialist visual verification.'
          );
        }
        if (next.mediaBasedQuestion && next.linkedEchoCaseId) {
          const caseRef = doc(db, CARDIOLOGY_COLLECTIONS.echoCases, next.linkedEchoCaseId);
          const caseSnap = await tx.get(caseRef);
          const caseData = caseSnap.exists() ? (caseSnap.data() as Record<string, unknown>) : null;
          if (!caseData || caseData.published !== true || caseData.workflowStatus !== 'Published') {
            throw new Error(
              `Dual-publication block: linked clinical echo case (${next.linkedEchoCaseCode || next.linkedEchoCaseId}) must be specialist-published in cardio_echo_cases before this video-linked question can be published.`
            );
          }
        }
        next.specialistReviewStatus = 'specialist_validated';
        const publishedCasesSet = new Set<string>(
          next.mediaBasedQuestion && next.linkedEchoCaseId ? [next.linkedEchoCaseId] : []
        );
        const qcReport = validateEchoQuestion(next, { publishedEchoCaseIds: publishedCasesSet });
        if (!qcReport.passed) {
          throw new Error(
            `Cannot publish: QC gate failed (${qcReport.issues
              .filter((i) => i.severity === 'error')
              .map((i) => i.code)
              .join(', ')}).`
          );
        }
        next.qualityReport = qcReport;
        targetStatus = 'Published';
        targetPublished = true;
        historyAction = 'published';
        break;
      }
      case 'return_for_revision':
        targetStatus = 'Returned for Revision';
        targetPublished = false;
        historyAction = 'returned_for_revision';
        break;
      case 'reject':
        targetStatus = 'Rejected';
        targetPublished = false;
        historyAction = 'rejected';
        break;
      case 'unpublish':
        targetStatus = 'Approved';
        targetPublished = false;
        historyAction = 'unpublished';
        break;
      case 'withdraw':
        targetStatus = 'Withdrawn';
        targetPublished = false;
        historyAction = 'withdrawn';
        break;
    }

    const qcFinal = validateEchoQuestion(next, {
      publishedEchoCaseIds:
        targetPublished && next.linkedEchoCaseId ? new Set([next.linkedEchoCaseId]) : undefined,
    });

    const finalized: CardiologyEchoQuestionRecord = {
      ...next,
      workflowStatus: targetStatus,
      published: targetPublished,
      reviewedBy: reviewer.email,
      reviewNotes: params.reviewNotes ?? next.reviewNotes,
      version: current.version + 1,
      qualityReport: qcFinal,
      updatedAtIso: nowIso,
      approvalHistory: [
        ...(current.approvalHistory || []),
        {
          action: historyAction,
          fromStatus: current.workflowStatus,
          toStatus: targetStatus,
          actorEmail: reviewer.email,
          actorUid: reviewer.uid,
          timestampIso: nowIso,
          notes: params.reviewNotes,
        },
      ].slice(-30),
    };

    const payload = buildFirestoreEchoQuestionPayload(finalized, reviewer.uid);
    tx.set(
      qRef,
      {
        ...payload,
        createdAt: raw.createdAt,
        updatedAt: serverTimestamp(),
      },
      { merge: false }
    );

    if (targetPublished) {
      const sanitized = sanitizeEchoQuestionForPreSubmission(
        finalized,
        params.linkedMediaAssets || []
      );
      tx.set(learnerRef, {
        ...stripUndefinedDeep(sanitized),
        updatedAt: serverTimestamp(),
      });
    } else {
      tx.delete(learnerRef);
    }

    return finalized;
  });

  // Authoritative readback verification
  const readback = await getDocFromServer(qRef);
  if (!readback.exists()) {
    throw new Error('Server readback failed after governance transition.');
  }
  return hydrateFirestoreEchoQuestionDoc(readback.data() as Record<string, unknown>) || updated;
}

/**
 * Records a learner's Echo Question attempt in `cardio_users/{uid}/attempts/{questionId}`.
 * Explicitly excludes admin preview sessions from polluting learner analytics.
 */
export async function recordEchoLearnerAttemptToFirestore(params: {
  questionId: string;
  topic: string;
  subcategory?: string;
  difficulty: CardiologyEchoQuestionRecord['difficulty'];
  guidelineFramework: CardiologyEchoQuestionRecord['guidelineFramework'];
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: string;
  linkedEchoCaseId?: string | null;
  selectedIndex: number;
  isCorrect: boolean;
  timeSpentSec: number;
  confidenceLevel?: 'low' | 'medium' | 'high';
  bookmarked?: boolean;
  flagged?: boolean;
  questionVersion?: number;
  isAdminPreview: boolean;
}): Promise<{ persisted: boolean; reason?: string }> {
  if (params.isAdminPreview) {
    return {
      persisted: false,
      reason: 'Admin preview attempts are excluded from learner analytics.',
    };
  }
  assertCardiologyIsolation();
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    return { persisted: false, reason: 'Guest session (not signed in with verified account).' };
  }

  const attemptRef = doc(
    db,
    CARDIOLOGY_COLLECTIONS.users,
    user.uid,
    'attempts',
    params.questionId
  );

  await runTransaction(db, async (tx) => {
    const snap = await tx.get(attemptRef);
    const prev = snap.exists() ? (snap.data() as Record<string, unknown>) : null;
    const prevAttemptCount = Number(prev?.attemptCount || 0);
    const prevIncorrectCount = Number(prev?.incorrectCount || 0);

    const payload = stripUndefinedDeep({
      userId: user.uid,
      questionId: params.questionId,
      topic: params.topic,
      subcategory: params.subcategory,
      difficulty: params.difficulty,
      guidelineFramework: params.guidelineFramework,
      hasTrialReferences: false,
      modality: 'echo',
      echoDomain: params.echoDomain,
      echoCurriculumCategory: params.echoCurriculumCategory,
      linkedEchoCaseId: params.linkedEchoCaseId || undefined,
      confidenceLevel: params.confidenceLevel,
      selectedIndex: params.selectedIndex,
      isCorrect: params.isCorrect,
      attemptCount: prevAttemptCount + 1,
      incorrectCount: prevIncorrectCount + (params.isCorrect ? 0 : 1),
      timeSpentSec: Math.max(0, Math.min(86400, Math.round(params.timeSpentSec))),
      bookmarked: Boolean(params.bookmarked ?? prev?.bookmarked ?? false),
      flagged: Boolean(params.flagged ?? prev?.flagged ?? false),
      questionVersion: params.questionVersion ?? 1,
      createdAt: prev?.createdAt ?? serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    tx.set(attemptRef, payload, { merge: false });
  });

  return { persisted: true };
}
