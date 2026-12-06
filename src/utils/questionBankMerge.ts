import {
  hasUnresolvedEvidenceFlag,
  isQuestionRejected,
  resolveExpansionBucketForTopic,
  type LightweightQuestionIndexItem,
  type Question,
  type QuestionVerificationStatus,
} from '../types/nephrology.ts';

export function isLearnerVisibleQuestionItem(item: {
  published?: boolean;
  isRejected?: boolean;
  isAiGenerated?: boolean;
  verificationStatus?: QuestionVerificationStatus;
}): boolean {
  if (item.isRejected) return false;
  if (item.published === false) return false;
  if (item.verificationStatus && item.verificationStatus !== 'Verified & Approved') {
    return false;
  }
  if (item.isAiGenerated === true && item.verificationStatus !== 'Verified & Approved') {
    return false;
  }
  return true;
}

export function defaultQuestionToIndexItem(q: Question): LightweightQuestionIndexItem {
  const iso = q.lastReviewedDate
    ? `${q.lastReviewedDate}T12:00:00.000Z`
    : '2026-11-15T08:00:00.000Z';
  const dupCheck = q.qualityReport?.checks?.find((c) => c.name === 'Duplicate Stem Detection');
  return {
    id: q.id,
    topic: q.topic,
    expansionBucket: resolveExpansionBucketForTopic(q.topic),
    subtopic: q.subtopic || q.topic,
    difficulty: q.difficulty,
    verificationStatus: q.verificationStatus || 'Needs Expert Review',
    published: q.published !== false,
    isAiGenerated: q.isAiGenerated === true,
    isRejected: isQuestionRejected(q),
    hasUnresolvedEvidence: hasUnresolvedEvidenceFlag(q),
    duplicateWarning: Boolean(dupCheck && dupCheck.status !== 'pass'),
    reviewedBy: q.reviewedBy,
    createdAtIso: q.generationMetadata?.generatedAtIso || iso,
    updatedAtIso: iso,
  };
}

export function mergeAndDeduplicateQuestions(params: {
  initialQuestions: readonly Question[];
  pathologyQuestions?: readonly Question[];
  serverBankQuestions: Record<string, Question>;
  customQuestions: Record<string, Question>;
  firestoreAuthoritative?: boolean;
  deletedQuestionIds?: ReadonlySet<string>;
}): Question[] {
  const merged = new Map<string, Question>();
  const deleted = params.deletedQuestionIds;

  if (!params.firestoreAuthoritative) {
    for (const q of params.initialQuestions) {
      if (q?.id && !deleted?.has(q.id)) merged.set(q.id, q);
    }
  }

  // Separate 15-question Renal Pathology bank remains preserved in its dedicated module
  // (still overridable if a pathology ID exists in Firestore customQuestions).
  if (params.pathologyQuestions) {
    for (const q of params.pathologyQuestions) {
      if (q?.id && !deleted?.has(q.id)) merged.set(q.id, q);
    }
  }

  if (!params.firestoreAuthoritative) {
    for (const [id, q] of Object.entries(params.serverBankQuestions)) {
      if (q?.id && !deleted?.has(id) && !deleted?.has(q.id)) {
        merged.set(id, q);
      }
    }
  }

  // Authoritative Cloud Firestore records always take strict precedence over all other copies
  for (const [id, q] of Object.entries(params.customQuestions)) {
    if (q?.id && !deleted?.has(id) && !deleted?.has(q.id)) {
      merged.set(id, q);
    }
  }

  return Array.from(merged.values());
}

export function mergeAndDeduplicateQuestionIndex(params: {
  summaryIndex?: readonly LightweightQuestionIndexItem[];
  initialQuestions: readonly Question[];
  pathologyQuestions?: readonly Question[];
  serverBankQuestions: Record<string, Question>;
  customQuestions: Record<string, Question>;
  toIndexItem?: (q: Question) => LightweightQuestionIndexItem;
  firestoreAuthoritative?: boolean;
  deletedQuestionIds?: ReadonlySet<string>;
}): LightweightQuestionIndexItem[] {
  const toIndexItem = params.toIndexItem || defaultQuestionToIndexItem;
  const map = new Map<string, LightweightQuestionIndexItem>();
  const deleted = params.deletedQuestionIds;

  for (const item of params.summaryIndex || []) {
    if (item?.id && !deleted?.has(item.id)) map.set(item.id, item);
  }

  if (!params.firestoreAuthoritative) {
    for (const q of params.initialQuestions) {
      if (q?.id && !deleted?.has(q.id) && !map.has(q.id)) {
        map.set(q.id, toIndexItem(q));
      }
    }
  }

  if (params.pathologyQuestions) {
    for (const q of params.pathologyQuestions) {
      if (q?.id && !deleted?.has(q.id) && !map.has(q.id)) {
        map.set(q.id, toIndexItem(q));
      }
    }
  }

  if (!params.firestoreAuthoritative) {
    for (const q of Object.values(params.serverBankQuestions)) {
      if (q?.id && !deleted?.has(q.id)) map.set(q.id, toIndexItem(q));
    }
  }

  // Authoritative Cloud Firestore records always take strict precedence so edited/unpublished/rejected states propagate immediately
  for (const q of Object.values(params.customQuestions)) {
    if (q?.id && !deleted?.has(q.id)) map.set(q.id, toIndexItem(q));
  }

  return Array.from(map.values());
}
