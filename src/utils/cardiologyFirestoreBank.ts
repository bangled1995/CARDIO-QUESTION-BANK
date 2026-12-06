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
  startAfter,
  where,
  type DocumentSnapshot,
  type QueryConstraint,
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
  CardiologyFlashcardItem,
  CardiologyMockExamRecord,
  CardiologyPilotBatchCheckpoint,
  CardiologyQuestion,
  CardiologyQuestionAttempt,
  CardiologyQuestionIndexItem,
  CardiologyQuestionReport,
  CardiologyStudyPreferences,
  CardiologyTopic,
} from '../types/cardiology';
import { canPublishCardiologyQuestion, validateCardiologyQuestion } from './cardiologyQualityControl';

const CACHE_TTL_MS = 5 * 60 * 1000;

interface CachedEntry<T> {
  cachedAtMs: number;
  data: T;
}

const memoryQuestionCache = new Map<string, CachedEntry<CardiologyQuestion>>();

export function toQuestionIndexItem(q: CardiologyQuestion): CardiologyQuestionIndexItem {
  const unverifiedRefCount = (q.guidelineReferences || []).filter(
    (r) => r.verificationStatus !== 'verified'
  ).length;
  return {
    id: q.id,
    category: q.category,
    subcategory: q.subcategory,
    difficulty: q.difficulty,
    questionType: q.questionType,
    guidelineFramework: q.guidelineFramework,
    hasGuidelineComparison: Boolean(q.guidelineComparisonId),
    hasTrialReferences: (q.trialReferenceIds || []).length > 0,
    hasMedia: (q.mediaItems || []).length > 0,
    estimatedTimeSec: q.estimatedTimeSec || 90,
    workflowStatus: q.workflowStatus,
    published: q.published,
    isAiGenerated: q.isAiGenerated,
    version: q.version || 1,
    updatedAtIso: q.updatedAtIso,
    flaggedForAudit: q.flaggedForAudit,
    unverifiedReferenceCount: unverifiedRefCount,
  };
}

export function invalidateCardiologyQuestionCache(questionId?: string): void {
  if (questionId) {
    memoryQuestionCache.delete(questionId);
  } else {
    memoryQuestionCache.clear();
  }
  try {
    sessionStorage.removeItem(CARDIOLOGY_STORAGE_KEYS.sessionQbankIndex);
    sessionStorage.removeItem(CARDIOLOGY_STORAGE_KEYS.sessionQbankItems);
  } catch {
    // ignore storage errors in restricted environments
  }
}

function readSessionIndexCache(scope: 'learner' | 'admin'): CardiologyQuestionIndexItem[] | null {
  try {
    const raw = sessionStorage.getItem(`${CARDIOLOGY_STORAGE_KEYS.sessionQbankIndex}_${scope}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedEntry<CardiologyQuestionIndexItem[]>;
    if (Date.now() - parsed.cachedAtMs > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeSessionIndexCache(
  scope: 'learner' | 'admin',
  items: CardiologyQuestionIndexItem[]
): void {
  try {
    sessionStorage.setItem(
      `${CARDIOLOGY_STORAGE_KEYS.sessionQbankIndex}_${scope}`,
      JSON.stringify({ cachedAtMs: Date.now(), data: items })
    );
  } catch {
    // ignore
  }
}

export interface PaginatedQuestionIndexResult {
  items: CardiologyQuestionIndexItem[];
  lastDoc: DocumentSnapshot | null;
  hasMore: boolean;
}

/**
 * Bounded paginated query for Cardiology questions.
 * Learners strictly receive `published == true && workflowStatus == 'Published'` only.
 */
export async function fetchPaginatedCardiologyQuestionIndex(options: {
  scope: 'learner' | 'admin';
  pageSize?: number;
  cursorDoc?: DocumentSnapshot | null;
  category?: CardiologyTopic | 'ALL';
  workflowStatus?: CardiologyContentWorkflowStatus | 'ALL';
  bypassCache?: boolean;
}): Promise<PaginatedQuestionIndexResult> {
  assertCardiologyIsolation();
  const pageSize = Math.min(100, Math.max(10, options.pageSize ?? 50));

  if (
    !options.cursorDoc &&
    !options.bypassCache &&
    (!options.category || options.category === 'ALL') &&
    (!options.workflowStatus || options.workflowStatus === 'ALL')
  ) {
    const cached = readSessionIndexCache(options.scope);
    if (cached) {
      return { items: cached.slice(0, pageSize), lastDoc: null, hasMore: cached.length > pageSize };
    }
  }

  const colRef = collection(db, CARDIOLOGY_COLLECTIONS.questions);
  const constraints: QueryConstraint[] = [];

  if (options.scope === 'learner') {
    constraints.push(where('published', '==', true));
    constraints.push(where('workflowStatus', '==', 'Published'));
  } else if (options.workflowStatus && options.workflowStatus !== 'ALL') {
    constraints.push(where('workflowStatus', '==', options.workflowStatus));
  }

  if (options.category && options.category !== 'ALL') {
    constraints.push(where('category', '==', options.category));
  }

  constraints.push(orderBy('updatedAt', 'desc'));
  if (options.cursorDoc) {
    constraints.push(startAfter(options.cursorDoc));
  }
  constraints.push(limit(pageSize + 1));

  try {
    const snap = await getDocs(query(colRef, ...constraints));
    const docs = snap.docs;
    const hasMore = docs.length > pageSize;
    const slice = hasMore ? docs.slice(0, pageSize) : docs;

    const items: CardiologyQuestionIndexItem[] = [];
    for (const d of slice) {
      const data = d.data() as CardiologyQuestion;
      // Defensive client-side enforcement: never expose unpublished/withdrawn items to learners
      if (
        options.scope === 'learner' &&
        (!data.published || data.workflowStatus !== 'Published')
      ) {
        continue;
      }
      memoryQuestionCache.set(d.id, { cachedAtMs: Date.now(), data: { ...data, id: d.id } });
      items.push(toQuestionIndexItem({ ...data, id: d.id }));
    }

    if (
      !options.cursorDoc &&
      (!options.category || options.category === 'ALL') &&
      (!options.workflowStatus || options.workflowStatus === 'ALL')
    ) {
      writeSessionIndexCache(options.scope, items);
    }

    return {
      items,
      lastDoc: slice.length > 0 ? slice[slice.length - 1] : null,
      hasMore,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, CARDIOLOGY_COLLECTIONS.questions);
  }
}

/**
 * On-demand full question hydration by permanent ID (with session/memory cache).
 */
export async function fetchCardiologyQuestionById(
  questionId: string,
  options?: { forceServer?: boolean; learnerOnly?: boolean }
): Promise<CardiologyQuestion | null> {
  assertCardiologyIsolation();
  if (!options?.forceServer) {
    const cached = memoryQuestionCache.get(questionId);
    if (cached && Date.now() - cached.cachedAtMs <= CACHE_TTL_MS) {
      if (
        options?.learnerOnly &&
        (!cached.data.published || cached.data.workflowStatus !== 'Published')
      ) {
        return null;
      }
      return cached.data;
    }
  }

  const ref = doc(db, CARDIOLOGY_COLLECTIONS.questions, questionId);
  try {
    const snap = options?.forceServer ? await getDocFromServer(ref) : await getDoc(ref);
    if (!snap.exists()) return null;
    const data = { ...(snap.data() as CardiologyQuestion), id: snap.id };
    if (options?.learnerOnly && (!data.published || data.workflowStatus !== 'Published')) {
      memoryQuestionCache.delete(questionId);
      return null;
    }
    memoryQuestionCache.set(questionId, { cachedAtMs: Date.now(), data });
    return data;
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.GET,
      `${CARDIOLOGY_COLLECTIONS.questions}/${questionId}`
    );
  }
}

/**
 * Hydrate a bounded list of question IDs on demand for a learner study/exam session.
 */
export async function hydrateCardiologyQuestionsByIds(
  ids: string[],
  learnerOnly = true
): Promise<CardiologyQuestion[]> {
  const uniqueIds = Array.from(new Set(ids)).slice(0, 100);
  const results = await Promise.all(
    uniqueIds.map((id) => fetchCardiologyQuestionById(id, { learnerOnly }))
  );
  return results.filter((q): q is CardiologyQuestion => Boolean(q));
}

/**
 * Save a newly authored or AI-generated Cardiology question strictly as an unpublished Draft
 * into the isolated `cardio_questions` collection with server readback verification.
 */
export async function saveCardiologyDraftToFirestore(
  draft: CardiologyQuestion
): Promise<CardiologyQuestion> {
  assertCardiologyIsolation();
  const currentUser = auth.currentUser;
  if (!currentUser?.uid || !currentUser.email || !currentUser.emailVerified) {
    throw new Error('Verified specialist admin authentication is required to save question drafts.');
  }

  const nowIso = new Date().toISOString();
  const qualityReport = validateCardiologyQuestion(draft);

  const safeDraft: CardiologyQuestion = {
    ...draft,
    workflowStatus: 'Draft',
    published: false,
    version: 1,
    qualityReport,
    createdBy: currentUser.uid,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
    approvalHistory: [
      {
        action: 'created',
        fromStatus: 'Draft',
        toStatus: 'Draft',
        actorEmail: currentUser.email,
        actorUid: currentUser.uid,
        timestampIso: nowIso,
        notes: draft.isAiGenerated
          ? 'AI-generated Cardiology draft saved for specialist verification.'
          : 'Manual specialist draft created.',
      },
    ],
  };

  const docRef = doc(db, CARDIOLOGY_COLLECTIONS.questions, safeDraft.id);
  try {
    await setDoc(docRef, {
      ...safeDraft,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    // Verify persistence via server readback
    const verifySnap = await getDocFromServer(docRef);
    if (!verifySnap.exists()) {
      throw new Error(`Server readback verification failed for draft ${safeDraft.id}.`);
    }
    invalidateCardiologyQuestionCache(safeDraft.id);
    return { ...(verifySnap.data() as CardiologyQuestion), id: verifySnap.id };
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `${CARDIOLOGY_COLLECTIONS.questions}/${safeDraft.id}`
    );
  }
}

export type GovernanceAction =
  | 'edit'
  | 'move_evidence_verification'
  | 'move_specialist_review'
  | 'approve'
  | 'publish'
  | 'return_for_revision'
  | 'reject'
  | 'flag'
  | 'unpublish'
  | 'withdraw';

/**
 * Transactional Specialist Governance Transition with:
 * - Optimistic concurrency check (`expectedVersion`)
 * - Authenticated reviewer attribution
 * - Publishing quality & verified-citation gate
 * - Full immutable approvalHistory retention
 * - Mandatory server readback verification (`getDocFromServer`)
 * - Immediate cache invalidation
 */
export async function applyCardiologyGovernanceTransition(params: {
  questionId: string;
  action: GovernanceAction;
  expectedVersion: number;
  reviewNotes?: string;
  editedFields?: Partial<
    Pick<
      CardiologyQuestion,
      | 'title'
      | 'clinicalVignette'
      | 'patientDemographics'
      | 'medicalHistory'
      | 'clinicalExamination'
      | 'investigations'
      | 'options'
      | 'correctIndex'
      | 'correctAnswerExplanation'
      | 'incorrectOptionExplanations'
      | 'pathophysiology'
      | 'clinicalManagementImplications'
      | 'examinationPearl'
      | 'commonExaminationTrap'
      | 'category'
      | 'subcategory'
      | 'difficulty'
      | 'questionType'
      | 'guidelineFramework'
      | 'guidelineReferences'
      | 'guidelineComparisonId'
      | 'trialReferenceIds'
    >
  >;
}): Promise<CardiologyQuestion> {
  assertCardiologyIsolation();
  const currentUser = auth.currentUser;
  if (!currentUser?.uid || !currentUser.email || !currentUser.emailVerified) {
    throw new Error('Verified specialist authentication is required for governance actions.');
  }

  const docRef = doc(db, CARDIOLOGY_COLLECTIONS.questions, params.questionId);
  const nowIso = new Date().toISOString();

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(docRef);
      if (!snap.exists()) {
        throw new Error(`Question ${params.questionId} does not exist.`);
      }
      const current = { ...(snap.data() as CardiologyQuestion), id: snap.id };
      const currentVersion = current.version || 1;
      if (currentVersion !== params.expectedVersion) {
        throw new Error(
          `Concurrent edit detected for ${params.questionId} (expected v${params.expectedVersion}, found v${currentVersion}). Reload before applying changes.`
        );
      }

      const merged: CardiologyQuestion = {
        ...current,
        ...(params.editedFields || {}),
      };

      let nextStatus: CardiologyContentWorkflowStatus = current.workflowStatus;
      let nextPublished = current.published;
      let historyAction: CardiologyApprovalHistoryEntry['action'] = 'edited';
      let flaggedForAudit = current.flaggedForAudit ?? false;

      switch (params.action) {
        case 'edit':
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
          const quality = validateCardiologyQuestion(merged);
          const gate = canPublishCardiologyQuestion(merged, quality);
          if (!gate.allowed) {
            throw new Error(`Publication blocked: ${gate.reasons.join(' ')}`);
          }
          nextStatus = 'Published';
          nextPublished = true;
          flaggedForAudit = false;
          historyAction = 'published';
          break;
        }
        case 'return_for_revision':
          nextStatus = 'Returned for Revision';
          nextPublished = false;
          historyAction = 'returned_for_revision';
          break;
        case 'reject':
          nextStatus = 'Rejected';
          nextPublished = false;
          historyAction = 'rejected';
          break;
        case 'flag':
          flaggedForAudit = true;
          historyAction = 'flagged';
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
      }

      const qualityReport = validateCardiologyQuestion(merged);
      const historyEntry: CardiologyApprovalHistoryEntry = {
        action: historyAction,
        fromStatus: current.workflowStatus,
        toStatus: nextStatus,
        actorEmail: currentUser.email!,
        actorUid: currentUser.uid,
        timestampIso: nowIso,
        ...(params.reviewNotes ? { notes: params.reviewNotes } : {}),
      };

      const nextHistory = [...(current.approvalHistory || []), historyEntry].slice(-30);

      tx.update(docRef, {
        ...merged,
        workflowStatus: nextStatus,
        published: nextPublished,
        flaggedForAudit,
        reviewedBy: currentUser.email!,
        reviewNotes: params.reviewNotes ?? current.reviewNotes ?? '',
        qualityReport,
        version: currentVersion + 1,
        approvalHistory: nextHistory,
        updatedAtIso: nowIso,
        updatedAt: serverTimestamp(),
      });
    });

    // Mandatory server readback verification
    const verifiedSnap = await getDocFromServer(docRef);
    if (!verifiedSnap.exists()) {
      throw new Error(`Server readback failed after updating ${params.questionId}.`);
    }
    invalidateCardiologyQuestionCache();
    return { ...(verifiedSnap.data() as CardiologyQuestion), id: verifiedSnap.id };
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `${CARDIOLOGY_COLLECTIONS.questions}/${params.questionId}`
    );
  }
}

/**
 * Persist signed-in learner profile + preferences into isolated `cardio_users/{uid}`.
 */
export async function upsertCardiologyUserProfile(params: {
  uid: string;
  displayName: string;
  email?: string;
  photoUrl?: string;
  institution?: string;
  trainingLevel?: string;
  studyPlannerJson?: string;
  prefs: CardiologyStudyPreferences;
  studyStreak: number;
  lastActiveDate: string;
  totalAttempted: number;
  totalCorrect: number;
}): Promise<void> {
  assertCardiologyIsolation();
  const userRef = doc(db, CARDIOLOGY_COLLECTIONS.users, params.uid);
  try {
    const existing = await getDoc(userRef);
    const existingData = existing.exists() ? existing.data() : {};
    const optionalFields: Record<string, string> = {};
    const resolvedEmail = params.email ?? existingData.email;
    const resolvedPhoto = params.photoUrl ?? existingData.photoUrl;
    const resolvedInstitution = params.institution ?? existingData.institution;
    const resolvedTraining = params.trainingLevel ?? existingData.trainingLevel;
    const resolvedPlanner = params.studyPlannerJson ?? existingData.studyPlannerJson;

    if (typeof resolvedEmail === 'string' && resolvedEmail.length <= 256) {
      optionalFields.email = resolvedEmail;
    }
    if (typeof resolvedPhoto === 'string' && resolvedPhoto.length <= 512) {
      optionalFields.photoUrl = resolvedPhoto;
    }
    if (typeof resolvedInstitution === 'string' && resolvedInstitution.length <= 160) {
      optionalFields.institution = resolvedInstitution;
    }
    if (typeof resolvedTraining === 'string' && resolvedTraining.length <= 100) {
      optionalFields.trainingLevel = resolvedTraining;
    }
    if (typeof resolvedPlanner === 'string' && resolvedPlanner.length <= 2048) {
      optionalFields.studyPlannerJson = resolvedPlanner;
    }
    optionalFields.lastLoginAt = new Date().toISOString();

    if (existing.exists()) {
      await setDoc(
        userRef,
        {
          uid: params.uid,
          displayName: params.displayName || 'Cardiology Learner',
          ...optionalFields,
          targetExamName: params.prefs.targetExamName,
          targetExamDate: params.prefs.targetExamDate,
          dailyQuestionTarget: params.prefs.dailyQuestionTarget,
          dailyVisualCaseTarget: params.prefs.dailyVisualCaseTarget,
          preferredGuidelineLens: params.prefs.preferredGuidelineLens,
          studyStreak: params.studyStreak,
          lastActiveDate: params.lastActiveDate,
          totalAttempted: params.totalAttempted,
          totalCorrect: params.totalCorrect,
          createdAt: existing.data().createdAt,
          updatedAt: serverTimestamp(),
        },
        { merge: false }
      );
    } else {
      await setDoc(userRef, {
        uid: params.uid,
        displayName: params.displayName || 'Cardiology Learner',
        ...optionalFields,
        targetExamName: params.prefs.targetExamName,
        targetExamDate: params.prefs.targetExamDate,
        dailyQuestionTarget: params.prefs.dailyQuestionTarget,
        dailyVisualCaseTarget: params.prefs.dailyVisualCaseTarget,
        preferredGuidelineLens: params.prefs.preferredGuidelineLens,
        studyStreak: params.studyStreak,
        lastActiveDate: params.lastActiveDate,
        totalAttempted: params.totalAttempted,
        totalCorrect: params.totalCorrect,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `${CARDIOLOGY_COLLECTIONS.users}/${params.uid}`
    );
  }
}

export async function saveCardiologyAttemptToFirestore(
  uid: string,
  attempt: CardiologyQuestionAttempt
): Promise<void> {
  assertCardiologyIsolation();
  const attemptRef = doc(db, CARDIOLOGY_COLLECTIONS.users, uid, 'attempts', attempt.questionId);
  try {
    const existing = await getDoc(attemptRef);
    const payload: Record<string, unknown> = {
      userId: uid,
      questionId: attempt.questionId,
      topic: attempt.topic,
      subcategory: attempt.subcategory || '',
      difficulty: attempt.difficulty || 'Advanced',
      guidelineFramework: attempt.guidelineFramework || 'International / General',
      hasTrialReferences: Boolean(attempt.hasTrialReferences),
      modality: attempt.modality,
      selectedIndex: attempt.selectedIndex,
      isCorrect: attempt.isCorrect,
      attemptCount: attempt.attemptCount,
      incorrectCount: attempt.incorrectCount,
      timeSpentSec: Math.min(86400, Math.max(0, Math.round(attempt.timeSpentSec))),
      bookmarked: attempt.bookmarked,
      flagged: attempt.flagged,
      personalNote: (attempt.personalNote || '').slice(0, 2000),
      questionVersion: attempt.questionVersion || 1,
      createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (attempt.ecgDomain) payload.ecgDomain = attempt.ecgDomain;
    if (attempt.ecgCategory) payload.ecgCategory = attempt.ecgCategory.slice(0, 120);
    if (attempt.linkedEcgCaseId) payload.linkedEcgCaseId = attempt.linkedEcgCaseId;
    if (typeof attempt.measurementErrorDelta === 'number' && Number.isFinite(attempt.measurementErrorDelta)) {
      payload.measurementErrorDelta = Math.max(-10000, Math.min(10000, attempt.measurementErrorDelta));
    }
    if (attempt.confidenceLevel) {
      payload.confidenceLevel = attempt.confidenceLevel;
    }
    await setDoc(attemptRef, payload);
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `${CARDIOLOGY_COLLECTIONS.users}/${uid}/attempts/${attempt.questionId}`
    );
  }
}

export async function loadCardiologyUserAttempts(
  uid: string
): Promise<Record<string, CardiologyQuestionAttempt>> {
  assertCardiologyIsolation();
  const colRef = collection(db, CARDIOLOGY_COLLECTIONS.users, uid, 'attempts');
  try {
    const snap = await getDocs(query(colRef, limit(500)));
    const result: Record<string, CardiologyQuestionAttempt> = {};
    for (const d of snap.docs) {
      const data = d.data();
      result[d.id] = {
        questionId: d.id,
        topic: data.topic as CardiologyTopic,
        subcategory: data.subcategory || undefined,
        difficulty: data.difficulty || undefined,
        guidelineFramework: data.guidelineFramework || undefined,
        hasTrialReferences: Boolean(data.hasTrialReferences),
        modality: data.modality || 'qbank',
        ...(data.ecgDomain ? { ecgDomain: data.ecgDomain } : {}),
        ...(data.ecgCategory ? { ecgCategory: data.ecgCategory } : {}),
        ...(data.linkedEcgCaseId ? { linkedEcgCaseId: data.linkedEcgCaseId } : {}),
        ...(typeof data.measurementErrorDelta === 'number'
          ? { measurementErrorDelta: data.measurementErrorDelta }
          : {}),
        ...(data.confidenceLevel ? { confidenceLevel: data.confidenceLevel } : {}),
        selectedIndex: typeof data.selectedIndex === 'number' ? data.selectedIndex : -1,
        isCorrect: Boolean(data.isCorrect),
        attemptCount: Number(data.attemptCount || 0),
        incorrectCount: Number(data.incorrectCount || 0),
        timeSpentSec: Number(data.timeSpentSec || 0),
        bookmarked: Boolean(data.bookmarked),
        flagged: Boolean(data.flagged),
        personalNote: data.personalNote || '',
        questionVersion: Number(data.questionVersion || 1),
        updatedAtMs:
          typeof data.updatedAt?.toMillis === 'function' ? data.updatedAt.toMillis() : Date.now(),
      };
    }
    return result;
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.LIST,
      `${CARDIOLOGY_COLLECTIONS.users}/${uid}/attempts`
    );
  }
}

export async function saveCardiologyExamSessionToFirestore(
  uid: string,
  record: CardiologyMockExamRecord,
  weakTopics: string[],
  answers: Record<string, number>
): Promise<void> {
  assertCardiologyIsolation();
  const sessionRef = doc(db, CARDIOLOGY_COLLECTIONS.users, uid, 'examSessions', record.id);
  try {
    await setDoc(sessionRef, {
      userId: uid,
      title: record.title,
      mode: record.mode,
      score: record.score,
      totalQuestions: record.totalQuestions,
      percentage: record.percentage,
      durationSec: record.durationSec,
      weakTopics: weakTopics.slice(0, 20),
      answers,
      topicStats: record.topicStats || {},
      questionVersions: record.questionVersions || {},
      status: 'completed',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `${CARDIOLOGY_COLLECTIONS.users}/${uid}/examSessions/${record.id}`
    );
  }
}

export async function loadCardiologyUserExamSessions(
  uid: string
): Promise<CardiologyMockExamRecord[]> {
  assertCardiologyIsolation();
  const colRef = collection(db, CARDIOLOGY_COLLECTIONS.users, uid, 'examSessions');
  try {
    const snap = await getDocs(query(colRef, orderBy('createdAt', 'desc'), limit(50)));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: data.title,
        mode: data.mode,
        score: Number(data.score || 0),
        totalQuestions: Number(data.totalQuestions || 0),
        percentage: Number(data.percentage || 0),
        durationSec: Number(data.durationSec || 0),
        questionVersions: data.questionVersions || {},
        topicStats: data.topicStats || {},
        createdAtMs:
          typeof data.createdAt?.toMillis === 'function' ? data.createdAt.toMillis() : Date.now(),
      };
    });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.LIST,
      `${CARDIOLOGY_COLLECTIONS.users}/${uid}/examSessions`
    );
  }
}

export async function saveCardiologyFlashcardToFirestore(
  uid: string,
  card: CardiologyFlashcardItem
): Promise<void> {
  assertCardiologyIsolation();
  const ref = doc(db, CARDIOLOGY_COLLECTIONS.users, uid, 'flashcards', card.id);
  try {
    await setDoc(ref, {
      id: card.id,
      userId: uid,
      topic: card.topic,
      subtopic: card.subtopic || '',
      front: card.front.slice(0, 1200),
      answer: card.answer.slice(0, 2400),
      guidelineAnchor: (card.guidelineAnchor || '').slice(0, 400),
      bookmarked: false,
      personalNotes: '',
      srs: { intervalDays: 1, easeFactor: 2.5, repetitions: 0, dueAtMs: Date.now() },
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `${CARDIOLOGY_COLLECTIONS.users}/${uid}/flashcards/${card.id}`
    );
  }
}

export async function submitCardiologyQuestionReport(
  report: Omit<CardiologyQuestionReport, 'status'>
): Promise<void> {
  assertCardiologyIsolation();
  const ref = doc(db, CARDIOLOGY_COLLECTIONS.questionReports, report.id);
  try {
    await setDoc(ref, {
      ...report,
      status: 'open',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `${CARDIOLOGY_COLLECTIONS.questionReports}/${report.id}`
    );
  }
}

export async function savePilotBatchCheckpointToFirestore(
  checkpoint: CardiologyPilotBatchCheckpoint
): Promise<void> {
  assertCardiologyIsolation();
  const currentUser = auth.currentUser;
  if (!currentUser?.uid) return;
  const ref = doc(db, CARDIOLOGY_COLLECTIONS.expansionCheckpoints, checkpoint.id);
  try {
    const existing = await getDoc(ref);
    await setDoc(ref, {
      id: checkpoint.id,
      status: checkpoint.status,
      summary: `Pilot batch ${checkpoint.generatedCount}/${checkpoint.targetTotal} generated (${checkpoint.verifiedRefCount} verified refs, ${checkpoint.unverifiedRefCount} unverified).`,
      metadata: {
        targetTotal: checkpoint.targetTotal,
        generatedCount: checkpoint.generatedCount,
        verifiedRefCount: checkpoint.verifiedRefCount,
        unverifiedRefCount: checkpoint.unverifiedRefCount,
        completedByCategory: checkpoint.completedByCategory,
        failedCount: checkpoint.failedBatches.length,
        lastError: checkpoint.lastError || '',
        updatedAtIso: checkpoint.updatedAtIso,
      },
      createdBy: existing.exists() ? existing.data().createdBy : currentUser.uid,
      createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `${CARDIOLOGY_COLLECTIONS.expansionCheckpoints}/${checkpoint.id}`
    );
  }
}
