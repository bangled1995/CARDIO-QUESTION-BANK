/**
 * Cardiology Masterclass — Phase 6.5: Durable Authoritative Examination Session Service
 *
 * Extends the existing shared examination engine (`src/utils/cardiologyExamShared.ts`)
 * with transactional state transitions, optimistic revision concurrency control,
 * idempotent answer & final submission, server-authoritative deadlines, frozen content
 * versions/hashes, cross-user & future-stage isolation, withdrawn-question safety
 * exclusion, and pluggable persistence adapters (fail-closed in Starter Tier preview).
 */

import crypto from 'crypto';
import {
  computeRemainingSeconds,
  isDeadlineExpired,
  remapDisplayIndexToCanonical,
} from '../src/utils/cardiologyExamShared.ts';
import type {
  DurableExamFinalResult,
  DurableExamSessionClientView,
  DurableExamSessionRecord,
  DurableExamType,
  PersistenceMode,
} from '../src/types/productionReadiness.ts';
import { detectPersistenceMode } from './productionReadinessAuditService.ts';

export class DurableExamHttpError extends Error {
  statusCode: number;
  code: string;
  constructor(message: string, statusCode: number, code = 'EXAM_SESSION_ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export interface DurableSessionQuestionSeed {
  questionId: string;
  version: number;
  contentHash?: string;
  optionCount: number;
  correctCanonicalIndex: number;
  optionOrder?: number[];
}

export interface DurableSessionPersistenceAdapter {
  readonly adapterKind: 'ephemeral_preview_memory' | 'authoritative_durable_store';
  get(sessionId: string): Promise<DurableExamSessionRecord | null>;
  listByUser(userId: string): Promise<DurableExamSessionRecord[]>;
  saveTransactional(
    sessionId: string,
    expectedRevision: number | null,
    mutate: (current: DurableExamSessionRecord | null) => DurableExamSessionRecord
  ): Promise<DurableExamSessionRecord>;
  size(): number;
}

const MAX_PREVIEW_SESSIONS = 400;

/**
 * Bounded in-memory preview adapter for AI Studio Starter Tier.
 * Truthfully cannot survive container restart; scored learner exams remain blocked.
 */
export class InMemoryPreviewSessionAdapter implements DurableSessionPersistenceAdapter {
  readonly adapterKind = 'ephemeral_preview_memory' as const;
  private readonly store = new Map<string, DurableExamSessionRecord>();

  private prune(): void {
    if (this.store.size <= MAX_PREVIEW_SESSIONS) return;
    const sorted = Array.from(this.store.entries()).sort(
      (a, b) => a[1].updatedAtMs - b[1].updatedAtMs
    );
    const excess = this.store.size - MAX_PREVIEW_SESSIONS;
    for (let i = 0; i < excess; i += 1) {
      this.store.delete(sorted[i][0]);
    }
  }

  async get(sessionId: string): Promise<DurableExamSessionRecord | null> {
    const rec = this.store.get(sessionId);
    return rec ? structuredClone(rec) : null;
  }

  async listByUser(userId: string): Promise<DurableExamSessionRecord[]> {
    const out: DurableExamSessionRecord[] = [];
    for (const rec of this.store.values()) {
      if (rec.userId === userId) out.push(structuredClone(rec));
    }
    return out.sort((a, b) => b.serverStartTimeMs - a.serverStartTimeMs);
  }

  async saveTransactional(
    sessionId: string,
    expectedRevision: number | null,
    mutate: (current: DurableExamSessionRecord | null) => DurableExamSessionRecord
  ): Promise<DurableExamSessionRecord> {
    const existing = this.store.get(sessionId) ?? null;
    if (expectedRevision !== null) {
      if (!existing) {
        throw new DurableExamHttpError('Exam session not found.', 404, 'SESSION_NOT_FOUND');
      }
      if (existing.revision !== expectedRevision) {
        throw new DurableExamHttpError(
          `Conflicting concurrent session update detected (expected revision ${expectedRevision}, authoritative revision is ${existing.revision}). Reload latest session state.`,
          409,
          'REVISION_CONFLICT'
        );
      }
    }
    const next = mutate(existing ? structuredClone(existing) : null);
    this.store.set(sessionId, structuredClone(next));
    this.prune();
    return structuredClone(next);
  }

  size(): number {
    return this.store.size;
  }
}

export function computeQuestionContentHash(input: {
  questionId: string;
  version: number;
  correctCanonicalIndex: number;
  optionCount: number;
}): string {
  return crypto
    .createHash('sha256')
    .update(`${input.questionId}|v${input.version}|opts:${input.optionCount}|k:${input.correctCanonicalIndex}`)
    .digest('hex')
    .slice(0, 24);
}

function buildDeterministicOrShuffledOptionOrder(optionCount: number): number[] {
  const arr = Array.from({ length: optionCount }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = crypto.randomInt(0, i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Strictly answer-free client projection.
 * NEVER leaks `protectedAnswerKeyByQuestionId` or `optionOrderByQuestionId`.
 */
export function projectDurableSessionForClient(
  rec: DurableExamSessionRecord,
  nowMs = Date.now()
): DurableExamSessionClientView {
  const remaining = computeRemainingSeconds(rec.authoritativeDeadlineMs, nowMs) ?? 0;
  return {
    sessionId: rec.sessionId,
    userId: rec.userId,
    examType: rec.examType,
    isAdminPreview: rec.isAdminPreview,
    persistenceModeAtCreation: rec.persistenceModeAtCreation,
    questionOrder: [...rec.questionOrder],
    caseIds: [...rec.caseIds],
    frozenContentVersions: { ...rec.frozenContentVersions },
    contentHashes: { ...rec.contentHashes },
    submittedAnswers: { ...rec.submittedAnswers },
    flaggedQuestionIds: [...rec.flaggedQuestionIds],
    withdrawnQuestionIds: [...rec.withdrawnQuestionIds],
    authorisedClinicalCaseStage: rec.authorisedClinicalCaseStage,
    maxClinicalCaseStage: rec.maxClinicalCaseStage,
    serverStartTimeMs: rec.serverStartTimeMs,
    authoritativeDeadlineMs: rec.authoritativeDeadlineMs,
    remainingSeconds: Math.max(0, remaining),
    submissionStatus: rec.submissionStatus,
    gradingStatus: rec.gradingStatus,
    revision: rec.revision,
    finalResult: rec.finalResult ? structuredClone(rec.finalResult) : null,
    auditHistory: [...rec.auditHistory],
    updatedAtMs: rec.updatedAtMs,
  };
}

function computeFinalGrade(
  rec: DurableExamSessionRecord,
  withdrawnSet: Set<string>,
  nowMs: number,
  passThresholdPct = 70
): DurableExamFinalResult {
  const itemResults: DurableExamFinalResult['itemResults'] = [];
  let scoredQuestions = 0;
  let excludedWithdrawnCount = 0;
  let correctCount = 0;

  for (const qId of rec.questionOrder) {
    const frozenVersion = rec.frozenContentVersions[qId] ?? 1;
    const correctCanonical = rec.protectedAnswerKeyByQuestionId[qId];
    const permutation = rec.optionOrderByQuestionId[qId] || [0, 1, 2, 3, 4];
    const selectedDisplay =
      typeof rec.submittedAnswers[qId] === 'number' ? rec.submittedAnswers[qId] : null;
    const selectedCanonical =
      selectedDisplay !== null ? remapDisplayIndexToCanonical(selectedDisplay, permutation) : null;

    if (withdrawnSet.has(qId)) {
      excludedWithdrawnCount += 1;
      itemResults.push({
        questionId: qId,
        selectedDisplayIndex: selectedDisplay,
        selectedCanonicalIndex: selectedCanonical,
        correctCanonicalIndex: correctCanonical,
        isCorrect: false,
        excludedForSafety: true,
        exclusionReason:
          'Question withdrawn for clinical safety during active session; excluded from scoring denominator per transparent safety policy.',
        frozenVersion,
      });
      continue;
    }

    scoredQuestions += 1;
    const isCorrect = selectedCanonical !== null && selectedCanonical === correctCanonical;
    if (isCorrect) correctCount += 1;

    itemResults.push({
      questionId: qId,
      selectedDisplayIndex: selectedDisplay,
      selectedCanonicalIndex: selectedCanonical,
      correctCanonicalIndex: correctCanonical,
      isCorrect,
      excludedForSafety: false,
      frozenVersion,
    });
  }

  const scorePercent =
    scoredQuestions > 0 ? Number(((correctCount / scoredQuestions) * 100).toFixed(1)) : 0;

  return {
    totalQuestions: rec.questionOrder.length,
    scoredQuestions,
    excludedWithdrawnCount,
    correctCount,
    scorePercent,
    passed: scoredQuestions > 0 && scorePercent >= passThresholdPct,
    passThresholdPct,
    gradedAtIso: new Date(nowMs).toISOString(),
    itemResults,
  };
}

export class DurableExamSessionManager {
  private adapter: DurableSessionPersistenceAdapter;
  private persistenceModeResolver: () => PersistenceMode;

  constructor(
    adapter: DurableSessionPersistenceAdapter = new InMemoryPreviewSessionAdapter(),
    persistenceModeResolver: () => PersistenceMode = detectPersistenceMode
  ) {
    this.adapter = adapter;
    this.persistenceModeResolver = persistenceModeResolver;
  }

  getActiveSessionCount(): number {
    return this.adapter.size();
  }

  getMaxSessionCapacity(): number {
    return MAX_PREVIEW_SESSIONS;
  }

  async createSession(params: {
    userId: string;
    isAdminCaller: boolean;
    isAdminPreview?: boolean;
    examType: DurableExamType;
    questions: DurableSessionQuestionSeed[];
    caseIds?: string[];
    durationSeconds: number;
    maxClinicalCaseStage?: number;
    nowMs?: number;
  }): Promise<DurableExamSessionClientView> {
    const mode = this.persistenceModeResolver();
    const isPreview = Boolean(params.isAdminPreview && params.isAdminCaller);

    // Fail-closed gate: scored learner exams strictly require production_backend_verified
    if (!isPreview && mode !== 'production_backend_verified') {
      throw new DurableExamHttpError(
        `Scored learner examinations are disabled in "${mode}" mode. Verified authoritative backend persistence (production_backend_verified) is required before enabling scored learner exams.`,
        503,
        'SCORED_EXAMS_DISABLED_IN_PREVIEW'
      );
    }

    if (!params.questions || params.questions.length === 0) {
      throw new DurableExamHttpError(
        'Cannot create examination session with zero eligible questions.',
        400,
        'EMPTY_QUESTION_SET'
      );
    }

    const nowMs = params.nowMs ?? Date.now();
    const durationSec = Math.max(60, Math.min(params.durationSeconds, 14_400));
    const sessionId = `cm_exam_${crypto.randomBytes(10).toString('hex')}`;

    const questionIds: string[] = [];
    const frozenContentVersions: Record<string, number> = {};
    const contentHashes: Record<string, string> = {};
    const optionOrderByQuestionId: Record<string, number[]> = {};
    const protectedAnswerKeyByQuestionId: Record<string, number> = {};

    for (const q of params.questions) {
      questionIds.push(q.questionId);
      frozenContentVersions[q.questionId] = q.version;
      contentHashes[q.questionId] = q.contentHash || computeQuestionContentHash(q);
      optionOrderByQuestionId[q.questionId] =
        q.optionOrder && q.optionOrder.length === q.optionCount
          ? [...q.optionOrder]
          : buildDeterministicOrShuffledOptionOrder(q.optionCount);
      protectedAnswerKeyByQuestionId[q.questionId] = q.correctCanonicalIndex;
    }

    const record: DurableExamSessionRecord = {
      sessionId,
      userId: params.userId,
      examType: params.examType,
      isAdminPreview: isPreview,
      persistenceModeAtCreation: mode,
      questionIds,
      caseIds: [...(params.caseIds || [])],
      frozenContentVersions,
      contentHashes,
      questionOrder: [...questionIds],
      optionOrderByQuestionId,
      protectedAnswerKeyByQuestionId,
      submittedAnswers: {},
      idempotencyKeysProcessed: [],
      flaggedQuestionIds: [],
      withdrawnQuestionIds: [],
      authorisedClinicalCaseStage: 1,
      maxClinicalCaseStage: Math.max(1, params.maxClinicalCaseStage ?? 1),
      serverStartTimeMs: nowMs,
      authoritativeDeadlineMs: nowMs + durationSec * 1000,
      submissionStatus: 'in_progress',
      gradingStatus: 'pending',
      revision: 1,
      finalResult: null,
      auditHistory: [
        {
          timestampIso: new Date(nowMs).toISOString(),
          event: 'session_created',
          actorUid: params.userId,
          detail: `Created ${params.examType} session (${questionIds.length} frozen questions, mode=${mode}, preview=${isPreview}).`,
        },
      ],
      updatedAtMs: nowMs,
    };

    const saved = await this.adapter.saveTransactional(sessionId, null, () => record);
    return projectDurableSessionForClient(saved, nowMs);
  }

  async recoverSession(params: {
    sessionId: string;
    callerUid: string;
    isAdminCaller?: boolean;
    nowMs?: number;
  }): Promise<DurableExamSessionClientView> {
    const nowMs = params.nowMs ?? Date.now();
    const existing = await this.adapter.get(params.sessionId);
    if (!existing) {
      throw new DurableExamHttpError('Examination session not found.', 404, 'SESSION_NOT_FOUND');
    }
    if (existing.userId !== params.callerUid && !params.isAdminCaller) {
      throw new DurableExamHttpError(
        'Forbidden: cross-user examination session access is denied.',
        403,
        'CROSS_USER_ACCESS_DENIED'
      );
    }

    // Auto-expire if server clock passed authoritative deadline while still in_progress
    if (
      existing.submissionStatus === 'in_progress' &&
      isDeadlineExpired(existing.authoritativeDeadlineMs, nowMs)
    ) {
      const expired = await this.adapter.saveTransactional(
        params.sessionId,
        existing.revision,
        (cur) => {
          if (!cur) throw new DurableExamHttpError('Session vanished', 404);
          const withdrawnSet = new Set(cur.withdrawnQuestionIds);
          cur.submissionStatus = 'expired';
          cur.gradingStatus = 'graded';
          cur.finalResult = computeFinalGrade(cur, withdrawnSet, nowMs);
          cur.revision += 1;
          cur.updatedAtMs = nowMs;
          cur.auditHistory.push({
            timestampIso: new Date(nowMs).toISOString(),
            event: 'deadline_expired',
            actorUid: params.callerUid,
            detail: 'Server-authoritative deadline expired prior to recovery; auto-graded saved responses.',
          });
          return cur;
        }
      );
      return projectDurableSessionForClient(expired, nowMs);
    }

    const updated = await this.adapter.saveTransactional(
      params.sessionId,
      existing.revision,
      (cur) => {
        if (!cur) throw new DurableExamHttpError('Session vanished', 404);
        cur.auditHistory.push({
          timestampIso: new Date(nowMs).toISOString(),
          event: 'session_recovered',
          actorUid: params.callerUid,
          detail: 'Session state recovered authoritatively (refresh/reconnect/device resume).',
        });
        cur.revision += 1;
        cur.updatedAtMs = nowMs;
        return cur;
      }
    );

    return projectDurableSessionForClient(updated, nowMs);
  }

  async saveAnswer(params: {
    sessionId: string;
    callerUid: string;
    questionId: string;
    selectedDisplayIndex: number;
    expectedRevision?: number;
    idempotencyKey?: string;
    nowMs?: number;
  }): Promise<DurableExamSessionClientView> {
    const nowMs = params.nowMs ?? Date.now();
    const existing = await this.adapter.get(params.sessionId);
    if (!existing) {
      throw new DurableExamHttpError('Examination session not found.', 404, 'SESSION_NOT_FOUND');
    }
    if (existing.userId !== params.callerUid) {
      throw new DurableExamHttpError('Forbidden: session ownership mismatch.', 403, 'CROSS_USER_ACCESS_DENIED');
    }

    // Idempotency replay check
    if (
      params.idempotencyKey &&
      existing.idempotencyKeysProcessed.includes(params.idempotencyKey)
    ) {
      return projectDurableSessionForClient(existing, nowMs);
    }

    if (existing.submissionStatus !== 'in_progress') {
      throw new DurableExamHttpError(
        `Session is already ${existing.submissionStatus}; answers are locked.`,
        409,
        'SESSION_LOCKED'
      );
    }

    if (isDeadlineExpired(existing.authoritativeDeadlineMs, nowMs)) {
      await this.submitSession({
        sessionId: params.sessionId,
        callerUid: params.callerUid,
        nowMs,
        forceExpired: true,
      });
      throw new DurableExamHttpError(
        'Authoritative examination deadline has expired; session has been locked and graded.',
        409,
        'DEADLINE_EXPIRED'
      );
    }

    if (!existing.questionOrder.includes(params.questionId)) {
      throw new DurableExamHttpError('Question is not part of this session.', 400, 'INVALID_QUESTION');
    }

    const optOrder = existing.optionOrderByQuestionId[params.questionId] || [];
    if (
      !Number.isInteger(params.selectedDisplayIndex) ||
      params.selectedDisplayIndex < 0 ||
      params.selectedDisplayIndex >= optOrder.length
    ) {
      throw new DurableExamHttpError('Selected option index out of range.', 400, 'INVALID_OPTION');
    }

    const expectedRev = params.expectedRevision ?? existing.revision;
    const saved = await this.adapter.saveTransactional(params.sessionId, expectedRev, (cur) => {
      if (!cur) throw new DurableExamHttpError('Session not found.', 404);
      cur.submittedAnswers[params.questionId] = params.selectedDisplayIndex;
      if (params.idempotencyKey) {
        cur.idempotencyKeysProcessed = [...cur.idempotencyKeysProcessed.slice(-200), params.idempotencyKey];
      }
      cur.revision += 1;
      cur.updatedAtMs = nowMs;
      cur.auditHistory.push({
        timestampIso: new Date(nowMs).toISOString(),
        event: 'answer_saved',
        actorUid: params.callerUid,
        detail: `Saved display option ${params.selectedDisplayIndex} for ${params.questionId}.`,
      });
      return cur;
    });

    return projectDurableSessionForClient(saved, nowMs);
  }

  async toggleFlag(params: {
    sessionId: string;
    callerUid: string;
    questionId: string;
    flagged: boolean;
    expectedRevision?: number;
    nowMs?: number;
  }): Promise<DurableExamSessionClientView> {
    const nowMs = params.nowMs ?? Date.now();
    const existing = await this.adapter.get(params.sessionId);
    if (!existing) throw new DurableExamHttpError('Session not found.', 404, 'SESSION_NOT_FOUND');
    if (existing.userId !== params.callerUid) {
      throw new DurableExamHttpError('Forbidden: session ownership mismatch.', 403, 'CROSS_USER_ACCESS_DENIED');
    }
    if (existing.submissionStatus !== 'in_progress') {
      throw new DurableExamHttpError('Session is locked.', 409, 'SESSION_LOCKED');
    }

    const saved = await this.adapter.saveTransactional(
      params.sessionId,
      params.expectedRevision ?? existing.revision,
      (cur) => {
        if (!cur) throw new DurableExamHttpError('Session not found.', 404);
        const set = new Set(cur.flaggedQuestionIds);
        if (params.flagged) set.add(params.questionId);
        else set.delete(params.questionId);
        cur.flaggedQuestionIds = Array.from(set);
        cur.revision += 1;
        cur.updatedAtMs = nowMs;
        cur.auditHistory.push({
          timestampIso: new Date(nowMs).toISOString(),
          event: 'question_flagged',
          actorUid: params.callerUid,
          detail: `${params.flagged ? 'Flagged' : 'Unflagged'} ${params.questionId}.`,
        });
        return cur;
      }
    );
    return projectDurableSessionForClient(saved, nowMs);
  }

  async advanceAuthorisedCaseStage(params: {
    sessionId: string;
    callerUid: string;
    requestedStage: number;
    expectedRevision?: number;
    nowMs?: number;
  }): Promise<DurableExamSessionClientView> {
    const nowMs = params.nowMs ?? Date.now();
    const existing = await this.adapter.get(params.sessionId);
    if (!existing) throw new DurableExamHttpError('Session not found.', 404, 'SESSION_NOT_FOUND');
    if (existing.userId !== params.callerUid) {
      throw new DurableExamHttpError('Forbidden: session ownership mismatch.', 403, 'CROSS_USER_ACCESS_DENIED');
    }
    if (existing.submissionStatus !== 'in_progress') {
      throw new DurableExamHttpError('Session is locked.', 409, 'SESSION_LOCKED');
    }
    if (
      !Number.isInteger(params.requestedStage) ||
      params.requestedStage > existing.authorisedClinicalCaseStage + 1 ||
      params.requestedStage > existing.maxClinicalCaseStage
    ) {
      throw new DurableExamHttpError(
        `Future clinical case stage ${params.requestedStage} is locked (current authorised stage: ${existing.authorisedClinicalCaseStage}).`,
        403,
        'FUTURE_STAGE_LOCKED'
      );
    }
    if (params.requestedStage <= existing.authorisedClinicalCaseStage) {
      return projectDurableSessionForClient(existing, nowMs);
    }

    const saved = await this.adapter.saveTransactional(
      params.sessionId,
      params.expectedRevision ?? existing.revision,
      (cur) => {
        if (!cur) throw new DurableExamHttpError('Session not found.', 404);
        cur.authorisedClinicalCaseStage = params.requestedStage;
        cur.revision += 1;
        cur.updatedAtMs = nowMs;
        cur.auditHistory.push({
          timestampIso: new Date(nowMs).toISOString(),
          event: 'stage_advanced',
          actorUid: params.callerUid,
          detail: `Authorised clinical case stage advanced to Stage ${params.requestedStage}.`,
        });
        return cur;
      }
    );
    return projectDurableSessionForClient(saved, nowMs);
  }

  async markQuestionWithdrawnDuringExam(params: {
    sessionId: string;
    questionId: string;
    actorUid: string;
    nowMs?: number;
  }): Promise<DurableExamSessionClientView> {
    const nowMs = params.nowMs ?? Date.now();
    const existing = await this.adapter.get(params.sessionId);
    if (!existing) throw new DurableExamHttpError('Session not found.', 404, 'SESSION_NOT_FOUND');

    const saved = await this.adapter.saveTransactional(params.sessionId, existing.revision, (cur) => {
      if (!cur) throw new DurableExamHttpError('Session not found.', 404);
      if (!cur.withdrawnQuestionIds.includes(params.questionId)) {
        cur.withdrawnQuestionIds.push(params.questionId);
      }
      cur.revision += 1;
      cur.updatedAtMs = nowMs;
      cur.auditHistory.push({
        timestampIso: new Date(nowMs).toISOString(),
        event: 'withdrawn_item_excluded',
        actorUid: params.actorUid,
        detail: `Question ${params.questionId} withdrawn for clinical safety; will be excluded from scoring denominator.`,
      });
      return cur;
    });
    return projectDurableSessionForClient(saved, nowMs);
  }

  /**
   * Idempotent final submission and server-authoritative grading.
   * Duplicate submissions return the frozen existing finalResult without double-grading.
   */
  async submitSession(params: {
    sessionId: string;
    callerUid: string;
    withdrawnQuestionIdsFromRegistry?: string[];
    forceExpired?: boolean;
    nowMs?: number;
  }): Promise<{ session: DurableExamSessionClientView; duplicateSubmissionPrevented: boolean }> {
    const nowMs = params.nowMs ?? Date.now();
    const existing = await this.adapter.get(params.sessionId);
    if (!existing) throw new DurableExamHttpError('Session not found.', 404, 'SESSION_NOT_FOUND');
    if (existing.userId !== params.callerUid) {
      throw new DurableExamHttpError('Forbidden: session ownership mismatch.', 403, 'CROSS_USER_ACCESS_DENIED');
    }

    // Idempotent duplicate submission guard
    if (existing.submissionStatus === 'submitted' || existing.submissionStatus === 'expired') {
      const logged = await this.adapter.saveTransactional(
        params.sessionId,
        existing.revision,
        (cur) => {
          if (!cur) throw new DurableExamHttpError('Session not found.', 404);
          cur.auditHistory.push({
            timestampIso: new Date(nowMs).toISOString(),
            event: 'duplicate_submit_prevented',
            actorUid: params.callerUid,
            detail: 'Duplicate submission prevented; returning frozen graded result.',
          });
          cur.revision += 1;
          cur.updatedAtMs = nowMs;
          return cur;
        }
      );
      return {
        session: projectDurableSessionForClient(logged, nowMs),
        duplicateSubmissionPrevented: true,
      };
    }

    const withdrawnSet = new Set([
      ...existing.withdrawnQuestionIds,
      ...(params.withdrawnQuestionIdsFromRegistry || []),
    ]);
    const expired = Boolean(
      params.forceExpired || isDeadlineExpired(existing.authoritativeDeadlineMs, nowMs)
    );

    const saved = await this.adapter.saveTransactional(params.sessionId, existing.revision, (cur) => {
      if (!cur) throw new DurableExamHttpError('Session not found.', 404);
      cur.withdrawnQuestionIds = Array.from(withdrawnSet);
      cur.submissionStatus = expired ? 'expired' : 'submitted';
      cur.gradingStatus = 'graded';
      cur.finalResult = computeFinalGrade(cur, withdrawnSet, nowMs);
      cur.revision += 1;
      cur.updatedAtMs = nowMs;
      cur.auditHistory.push({
        timestampIso: new Date(nowMs).toISOString(),
        event: expired ? 'deadline_expired' : 'session_submitted_and_graded',
        actorUid: params.callerUid,
        detail: `Graded ${cur.finalResult.scoredQuestions}/${cur.finalResult.totalQuestions} items (${cur.finalResult.excludedWithdrawnCount} withdrawn excluded); score=${cur.finalResult.scorePercent}%.`,
      });
      return cur;
    });

    return {
      session: projectDurableSessionForClient(saved, nowMs),
      duplicateSubmissionPrevented: false,
    };
  }

  async listUserSessions(userId: string): Promise<DurableExamSessionClientView[]> {
    const list = await this.adapter.listByUser(userId);
    const nowMs = Date.now();
    return list.map((s) => projectDurableSessionForClient(s, nowMs));
  }
}

export const defaultDurableExamManager = new DurableExamSessionManager();
