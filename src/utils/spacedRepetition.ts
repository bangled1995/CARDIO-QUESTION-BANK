import {
  type ESENephTopic,
  type FlashcardGuidelineFlag,
  type FlashcardItem,
  type FlashcardRecallRating,
  type FlashcardReviewLog,
  type FlashcardSourceType,
  type FlashcardSrsState,
  type GuidelineItem,
  type Question,
  type QuestionAttempt,
  type SmartFlashcard,
} from '../types/nephrology';

export const STAGE1_VERIFIED_QUESTION_IDS = [
  'q_aki_01',
  'q_ckd_01',
  'q_glom_01',
  'q_ln_01',
  'q_aav_01',
] as const;

const DAY_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

/**
 * Formats a Date in the user's LOCAL calendar timezone as YYYY-MM-DD.
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getLocalYesterdayKey(now: Date = new Date()): string {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  return getLocalDateKey(d);
}

export function addLocalDaysDateKey(days: number, now: Date = new Date()): string {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
  return getLocalDateKey(d);
}

export function startOfLocalDayMs(now: Date = new Date()): number {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0).getTime();
}

export function endOfLocalDayMs(now: Date = new Date()): number {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999).getTime();
}

export function sanitizeCardId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned || `fc_${Date.now()}`;
}

export function createDefaultSrsState(nowMs: number = Date.now()): FlashcardSrsState {
  return {
    state: 'new',
    stability: 0,
    difficulty: 5.0,
    elapsedDays: 0,
    scheduledDays: 0,
    reps: 0,
    lapses: 0,
    dueAtMs: nowMs,
    lastReviewedAtMs: null,
  };
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

/**
 * Documented FSRS-4.5-inspired Spaced Repetition Scheduler.
 *
 * - Ratings: 'again' (1), 'hard' (2), 'good' (3), 'easy' (4)
 * - Difficulty D is clamped to [1.0, 10.0] and adjusts based on recall grade.
 * - Stability S (days at ~90% target retrievability) starts at:
 *     Again: 0.007d (~10 min in-session relearn)
 *     Hard: 1d
 *     Good: 3d
 *     Easy: 6d
 *   Subsequent reviews compute retrievability R = (1 + elapsed / (9 * S))^-1
 *   and scale stability nonlinearly with difficulty & grade.
 */
export function scheduleFlashcardFSRS(
  current: FlashcardSrsState,
  rating: FlashcardRecallRating,
  nowMs: number = Date.now()
): { nextSrs: FlashcardSrsState; scheduledMs: number; scheduledDays: number } {
  const gradeScore = rating === 'again' ? 1 : rating === 'hard' ? 2 : rating === 'good' ? 3 : 4;
  const elapsedDays = current.lastReviewedAtMs
    ? Math.max(0, (nowMs - current.lastReviewedAtMs) / DAY_MS)
    : 0;

  // Update Difficulty (mean-reversion toward 5.0)
  const deltaD = -0.7 * (gradeScore - 3);
  const nextDifficulty = Number(
    clamp(0.9 * (current.difficulty + deltaD) + 0.1 * 5.0, 1.0, 10.0).toFixed(2)
  );

  // New / first-time card initialization
  if (current.state === 'new' && current.reps === 0) {
    if (rating === 'again') {
      const dueAtMs = nowMs + 10 * MINUTE_MS;
      return {
        scheduledMs: 10 * MINUTE_MS,
        scheduledDays: 0,
        nextSrs: {
          state: 'learning',
          stability: 0.4,
          difficulty: nextDifficulty,
          elapsedDays: 0,
          scheduledDays: 0,
          reps: 1,
          lapses: 0,
          dueAtMs,
          lastReviewedAtMs: nowMs,
        },
      };
    }
    const initialDays = rating === 'hard' ? 1 : rating === 'good' ? 3 : 6;
    const scheduledMs = initialDays * DAY_MS;
    const dueDate = new Date(nowMs + scheduledMs);
    const dueAtMs = new Date(
      dueDate.getFullYear(),
      dueDate.getMonth(),
      dueDate.getDate(),
      8,
      0,
      0,
      0
    ).getTime();
    return {
      scheduledMs,
      scheduledDays: initialDays,
      nextSrs: {
        state: rating === 'hard' ? 'learning' : 'review',
        stability: initialDays,
        difficulty: nextDifficulty,
        elapsedDays: 0,
        scheduledDays: initialDays,
        reps: 1,
        lapses: 0,
        dueAtMs,
        lastReviewedAtMs: nowMs,
      },
    };
  }

  // Subsequent reviews
  if (rating === 'again') {
    const decayedS = Math.max(0.5, Number((current.stability * 0.45).toFixed(2)));
    const dueAtMs = nowMs + 10 * MINUTE_MS;
    return {
      scheduledMs: 10 * MINUTE_MS,
      scheduledDays: 0,
      nextSrs: {
        state: 'relearning',
        stability: decayedS,
        difficulty: nextDifficulty,
        elapsedDays: Number(elapsedDays.toFixed(2)),
        scheduledDays: 0,
        reps: current.reps + 1,
        lapses: current.lapses + 1,
        dueAtMs,
        lastReviewedAtMs: nowMs,
      },
    };
  }

  const baseS = Math.max(0.5, current.stability || 1);
  const retrievability = Math.pow(1 + elapsedDays / (9 * baseS), -1);
  const difficultyFactor = (11 - nextDifficulty) * 0.14;
  const ratingBonus = rating === 'hard' ? 0.65 : rating === 'good' ? 1.0 : 1.45;

  const rawGrowth =
    1 +
    Math.exp(0.25) *
      difficultyFactor *
      Math.pow(baseS, -0.25) *
      (Math.exp((1 - retrievability) * 1.1) - 0.15) *
      ratingBonus;

  let nextStability = Number(clamp(baseS * Math.max(1.15, rawGrowth), 1, 365).toFixed(2));
  if (current.state === 'learning' || current.state === 'relearning') {
    nextStability = rating === 'hard' ? 1 : rating === 'good' ? Math.max(2, Math.round(baseS + 1)) : 4;
  } else if (rating === 'hard') {
    nextStability = Math.max(current.scheduledDays + 1, Math.round(baseS * 1.2));
  } else if (rating === 'good') {
    nextStability = Math.max(current.scheduledDays + 1, Math.round(nextStability));
  } else {
    nextStability = Math.max(current.scheduledDays + 2, Math.round(nextStability * 1.25));
  }

  const scheduledDays = Math.max(1, Math.min(365, Math.round(nextStability)));
  const scheduledMs = scheduledDays * DAY_MS;
  const targetDate = new Date(nowMs + scheduledMs);
  const dueAtMs = new Date(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate(),
    8,
    0,
    0,
    0
  ).getTime();

  return {
    scheduledMs,
    scheduledDays,
    nextSrs: {
      state: 'review',
      stability: nextStability,
      difficulty: nextDifficulty,
      elapsedDays: Number(elapsedDays.toFixed(2)),
      scheduledDays,
      reps: current.reps + 1,
      lapses: current.lapses,
      dueAtMs,
      lastReviewedAtMs: nowMs,
    },
  };
}

export function formatIntervalLabel(scheduledDays: number, rating?: FlashcardRecallRating): string {
  if (scheduledDays === 0 || rating === 'again') return '10 mins';
  if (scheduledDays === 1) return '1 day';
  if (scheduledDays < 30) return `${scheduledDays} days`;
  const months = Math.round((scheduledDays / 30) * 10) / 10;
  return `${months} mo`;
}

export function previewNextIntervals(
  srs: FlashcardSrsState,
  nowMs: number = Date.now()
): Record<FlashcardRecallRating, string> {
  const ratings: FlashcardRecallRating[] = ['again', 'hard', 'good', 'easy'];
  const out = {} as Record<FlashcardRecallRating, string>;
  for (const r of ratings) {
    const res = scheduleFlashcardFSRS(srs, r, nowMs);
    out[r] = formatIntervalLabel(res.scheduledDays, r);
  }
  return out;
}

export function isCardNew(card: SmartFlashcard): boolean {
  return card.srs.state === 'new' && card.srs.reps === 0;
}

export function isCardDueToday(card: SmartFlashcard, now: Date = new Date()): boolean {
  const endToday = endOfLocalDayMs(now);
  return card.srs.dueAtMs <= endToday;
}

export function isCardOverdue(card: SmartFlashcard, now: Date = new Date()): boolean {
  if (isCardNew(card)) return false;
  return card.srs.dueAtMs < startOfLocalDayMs(now);
}

export function isCardReviewedToday(card: SmartFlashcard, now: Date = new Date()): boolean {
  if (!card.srs.lastReviewedAtMs) return false;
  return getLocalDateKey(new Date(card.srs.lastReviewedAtMs)) === getLocalDateKey(now);
}

export function getUpcomingScheduleHistogram(
  cards: SmartFlashcard[],
  days: number = 7,
  now: Date = new Date()
): { dateKey: string; label: string; count: number }[] {
  const buckets: { dateKey: string; label: string; count: number }[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const key = getLocalDateKey(d);
    const label =
      i === 0
        ? 'Today'
        : i === 1
        ? 'Tomorrow'
        : d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    buckets.push({ dateKey: key, label, count: 0 });
  }
  const indexByKey = new Map(buckets.map((b, i) => [b.dateKey, i]));
  const todayKey = getLocalDateKey(now);

  for (const card of cards) {
    const dueKey = getLocalDateKey(new Date(card.srs.dueAtMs));
    if (dueKey <= todayKey) {
      buckets[0].count += 1;
    } else {
      const idx = indexByKey.get(dueKey);
      if (idx !== undefined) {
        buckets[idx].count += 1;
      }
    }
  }
  return buckets;
}

export function getWeeklyStudyActivity(
  reviewLogs: FlashcardReviewLog[],
  attempts: Record<string, QuestionAttempt>,
  now: Date = new Date()
): { dateKey: string; label: string; flashcardsReviewed: number; questionsAnswered: number }[] {
  const days: {
    dateKey: string;
    label: string;
    flashcardsReviewed: number;
    questionsAnswered: number;
  }[] = [];
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    days.push({
      dateKey: getLocalDateKey(d),
      label: d.toLocaleDateString(undefined, { weekday: 'short' }),
      flashcardsReviewed: 0,
      questionsAnswered: 0,
    });
  }
  const map = new Map(days.map((d) => [d.dateKey, d]));

  for (const log of reviewLogs) {
    const key = log.localDateKey || getLocalDateKey(new Date(log.reviewedAtMs));
    const bucket = map.get(key);
    if (bucket) bucket.flashcardsReviewed += 1;
  }

  for (const att of Object.values(attempts)) {
    if (att.attemptCount <= 0) continue;
    const key = getLocalDateKey(new Date(att.updatedAtMs));
    const bucket = map.get(key);
    if (bucket) bucket.questionsAnswered += 1;
  }

  return days;
}

function normalizeTextTokens(text: string): Set<string> {
  const stop = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'what', 'which', 'when', 'does', 'into', 'patient', 'most', 'likely']);
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !stop.has(w));
  return new Set(tokens);
}

export function computeObjectiveKey(
  sourceType: FlashcardSourceType,
  sourceId: string | undefined,
  front: string,
  topic: ESENephTopic
): string {
  if (sourceId && (sourceType === 'qbank' || sourceType === 'mock_exam' || sourceType === 'curated')) {
    return `${sourceType}:${sanitizeCardId(sourceId)}`;
  }
  const normalized = front
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 96);
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return `${topic.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 24)}_${hash.toString(36)}`;
}

export function findDuplicateFlashcard(
  candidate: Pick<SmartFlashcard, 'sourceType' | 'sourceId' | 'objectiveKey' | 'front' | 'topic'>,
  existing: SmartFlashcard[]
): SmartFlashcard | null {
  for (const card of existing) {
    if (candidate.sourceId && card.sourceId && candidate.sourceId === card.sourceId) {
      return card;
    }
    if (candidate.objectiveKey && card.objectiveKey === candidate.objectiveKey) {
      return card;
    }
    if (card.topic === candidate.topic) {
      const a = normalizeTextTokens(candidate.front);
      const b = normalizeTextTokens(card.front);
      if (a.size >= 4 && b.size >= 4) {
        let overlap = 0;
        for (const t of a) if (b.has(t)) overlap++;
        const jaccard = overlap / Math.max(1, a.size + b.size - overlap);
        if (jaccard >= 0.72) return card;
      }
    }
  }
  return null;
}

function summarizeClinicalStemForCard(q: Question): string {
  const cleanStem = q.stem.trim();
  const sentences = cleanStem.split(/(?<=[.?!])\s+/).filter(Boolean);
  const subtopicPrefix = q.subtopic ? `[${q.subtopic}] ` : '';
  if (sentences.length <= 2) {
    return `${subtopicPrefix}${cleanStem}`.slice(0, 600);
  }
  // Keep clinical anchor + final question sentence so the card stays concise and testable
  const first = sentences[0];
  const last = sentences[sentences.length - 1];
  const combined = `${subtopicPrefix}${first} ${last}`.trim();
  return combined.length <= 560 ? combined : `${subtopicPrefix}${last}`.slice(0, 560);
}

export function buildFlashcardFromQuestion(
  q: Question,
  sourceType: 'qbank' | 'mock_exam',
  userId: string,
  guidelines: GuidelineItem[] = [],
  nowMs: number = Date.now()
): SmartFlashcard {
  const bestAnswer = q.options[q.correctIndex]?.replace(/^[A-E]\.\s*/, '') || '';
  const takeHome = q.explanation.takeHomeMessage || q.explanation.correctRationale;
  const conciseAnswer = bestAnswer
    ? `${bestAnswer}. ${takeHome}`.trim().slice(0, 900)
    : takeHome.slice(0, 900);

  const detailedParts = [
    q.explanation.correctRationale,
    q.explanation.kdigoRecommendation ? `KDIGO: ${q.explanation.kdigoRecommendation}` : '',
    q.explanation.europeanAndAmericanGuidelines
      ? `European & US Guidance: ${q.explanation.europeanAndAmericanGuidelines}`
      : '',
    q.explanation.supportingTrials ? `Supporting Trials: ${q.explanation.supportingTrials}` : '',
  ].filter(Boolean);

  const primaryGuidelineAnchor =
    q.guidelineReferences?.[0] ||
    q.explanation.references?.[0]?.citation ||
    q.explanation.kdigoRecommendation?.slice(0, 120) ||
    `${q.topic} — Verified Evidence`;

  const matchedGuideline = matchGuidelineForAnchor(primaryGuidelineAnchor, q.topic, guidelines);
  const citations = [
    ...(q.guidelineReferences || []),
    ...(q.clinicalTrialReferences || []),
    ...(q.explanation.references || []).map((r) =>
      [r.citation, r.year, r.doiOrPmid].filter(Boolean).join(' · ')
    ),
  ]
    .filter(Boolean)
    .slice(0, 8);

  const front = summarizeClinicalStemForCard(q);
  const isVerifiedQ = q.verificationStatus === 'Verified & Approved';

  return {
    id: sanitizeCardId(`fc_q_${q.id}`),
    userId,
    topic: q.topic,
    subtopic: q.subtopic || q.topic,
    difficulty: q.difficulty,
    front,
    conciseAnswer,
    detailedExplanation: detailedParts.join('\n\n').slice(0, 3500),
    guidelineAnchor: primaryGuidelineAnchor.slice(0, 300),
    guidelineId: matchedGuideline?.id,
    evidenceVersion: matchedGuideline?.version || matchedGuideline?.publicationYear || q.lastReviewedDate,
    evidenceCitations: citations,
    sourceType,
    sourceId: q.id,
    sourceTitle: `${q.topic}${q.subtopic ? ` — ${q.subtopic}` : ''}`,
    objectiveKey: computeObjectiveKey(sourceType, q.id, front, q.topic),
    verificationStatus: isVerifiedQ ? 'Verified & Approved' : q.verificationStatus || 'Needs Expert Review',
    isAiGenerated: Boolean(q.isAiGenerated),
    reviewedBy: q.reviewedBy,
    bookmarked: false,
    personalNotes: '',
    srs: createDefaultSrsState(nowMs),
    guidelineFlag: null,
    createdAtMs: nowMs,
    updatedAtMs: nowMs,
  };
}

export function buildFlashcardFromGuidelinePoint(
  g: GuidelineItem,
  rec: { recommendation: string; grade: string; sectionRef?: string },
  topic: ESENephTopic,
  userId: string,
  nowMs: number = Date.now()
): SmartFlashcard {
  const front = `Per ${g.organization} ${g.publicationYear} (${g.domain}): What is recommended regarding "${rec.recommendation.slice(0, 120)}${rec.recommendation.length > 120 ? '…' : ''}"?`;
  const recHash = computeObjectiveKey('guideline', `${g.id}_${rec.recommendation.slice(0, 48)}`, front, topic);
  return {
    id: sanitizeCardId(`fc_gl_${g.id}_${recHash.slice(-8)}`),
    userId,
    topic,
    subtopic: `${g.domain} (${g.organization})`.slice(0, 140),
    difficulty: 'Advanced',
    front: front.slice(0, 600),
    conciseAnswer: `${rec.recommendation} (Grade ${rec.grade}${rec.sectionRef ? ` · ${rec.sectionRef}` : ''})`.slice(0, 900),
    detailedExplanation: `${g.latestUpdate}\n\nRecommendations:\n${rec.recommendation}\n\nChanges vs prior version: ${g.changesFromPrevious.slice(0, 3).join('; ') || 'Refer to full guideline summary.'}`.slice(0, 3500),
    guidelineAnchor: `${g.title} (${g.version || g.publicationYear})`.slice(0, 300),
    guidelineId: g.id,
    evidenceVersion: g.version || g.publicationYear,
    evidenceCitations: [g.doiOrPmid || g.sourceUrl].filter(Boolean),
    sourceType: 'guideline',
    sourceId: `${g.id}_${recHash.slice(-8)}`,
    sourceTitle: g.title.slice(0, 200),
    objectiveKey: recHash,
    verificationStatus:
      g.medicalVerificationStatus === 'Verified & Approved' ? 'Verified & Approved' : 'Needs Expert Review',
    isAiGenerated: false,
    reviewedBy: g.reviewedBy,
    bookmarked: false,
    personalNotes: '',
    srs: createDefaultSrsState(nowMs),
    guidelineFlag: null,
    createdAtMs: nowMs,
    updatedAtMs: nowMs,
  };
}

export function buildCuratedSmartFlashcard(
  fc: FlashcardItem,
  userId: string,
  guidelines: GuidelineItem[] = [],
  legacyMastery?: 'learning' | 'reviewing' | 'mastered',
  nowMs: number = Date.now()
): SmartFlashcard {
  const srs = createDefaultSrsState(nowMs);
  if (legacyMastery === 'mastered') {
    srs.state = 'review';
    srs.stability = 14;
    srs.scheduledDays = 14;
    srs.reps = 3;
    srs.lastReviewedAtMs = nowMs - DAY_MS;
    srs.dueAtMs = nowMs + 13 * DAY_MS;
  } else if (legacyMastery === 'reviewing') {
    srs.state = 'review';
    srs.stability = 3;
    srs.scheduledDays = 3;
    srs.reps = 1;
    srs.lastReviewedAtMs = nowMs - DAY_MS;
    srs.dueAtMs = nowMs + 2 * DAY_MS;
  } else if (legacyMastery === 'learning') {
    srs.state = 'learning';
    srs.stability = 0.5;
    srs.scheduledDays = 0;
    srs.reps = 1;
    srs.lapses = 1;
    srs.lastReviewedAtMs = nowMs - 2 * DAY_MS;
    srs.dueAtMs = nowMs;
  }

  const matched = matchGuidelineForAnchor(fc.guidelineAnchor, fc.topic, guidelines);

  return {
    id: sanitizeCardId(fc.id),
    userId,
    topic: fc.topic,
    subtopic: fc.topic,
    difficulty: 'Advanced',
    front: fc.front,
    conciseAnswer: fc.back,
    detailedExplanation: `${fc.back}\n\nGuideline Anchor: ${fc.guidelineAnchor}`,
    guidelineAnchor: fc.guidelineAnchor,
    guidelineId: matched?.id,
    evidenceVersion: matched?.version || matched?.publicationYear,
    evidenceCitations: matched?.doiOrPmid ? [matched.doiOrPmid] : [],
    sourceType: 'curated',
    sourceId: fc.id,
    sourceTitle: 'ESENeph Core Revision Deck',
    objectiveKey: computeObjectiveKey('curated', fc.id, fc.front, fc.topic),
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
    bookmarked: false,
    personalNotes: '',
    srs,
    guidelineFlag: null,
    createdAtMs: nowMs,
    updatedAtMs: nowMs,
  };
}

export function matchGuidelineForAnchor(
  anchor: string,
  topic: string,
  guidelines: GuidelineItem[]
): GuidelineItem | undefined {
  const lowerAnchor = anchor.toLowerCase();
  const lowerTopic = topic.toLowerCase();
  let best: { g: GuidelineItem; score: number } | null = null;
  for (const g of guidelines) {
    let score = 0;
    if (lowerAnchor.includes(g.id.toLowerCase())) score += 10;
    if (lowerAnchor.includes(g.organization.toLowerCase()) && lowerAnchor.includes(g.publicationYear)) {
      score += 6;
    }
    const domainWords = g.domain.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
    for (const w of domainWords) {
      if (lowerAnchor.includes(w) || lowerTopic.includes(w)) score += 2;
    }
    if (g.title.toLowerCase().split(/\s+/).some((w) => w.length >= 4 && lowerAnchor.includes(w))) {
      score += 2;
    }
    if (score >= 3 && (!best || score > best.score)) {
      best = { g, score };
    }
  }
  return best?.g;
}

/**
 * Evaluates whether a linked guideline has been superseded, withdrawn, or has a newer version
 * compared to the card's recorded guideline anchor/version.
 */
export function evaluateFlashcardGuidelineStatus(
  card: SmartFlashcard,
  guidelines: GuidelineItem[]
): FlashcardGuidelineFlag | null {
  const byId = card.guidelineId ? guidelines.find((g) => g.id === card.guidelineId) : undefined;
  const linked = byId || matchGuidelineForAnchor(card.guidelineAnchor, card.topic, guidelines);
  if (!linked) return null;

  // Case 1: Linked guideline itself is Superseded or Withdrawn
  if (linked.status === 'Superseded' || linked.status === 'Withdrawn') {
    const replacement =
      (linked.supersededById && guidelines.find((g) => g.id === linked.supersededById)) ||
      guidelines.find(
        (g) =>
          g.id !== linked.id &&
          g.status === 'Final Published' &&
          g.domain.toLowerCase() === linked.domain.toLowerCase() &&
          Number(g.publicationYear) >= Number(linked.publicationYear)
      );

    return {
      outdated: true,
      reason: `Linked guideline "${linked.title}" is marked ${linked.status}. Verify updated guidance before trusting prior answer.`,
      previousEvidenceLabel: `${linked.title} (${linked.version || linked.publicationYear})`,
      updatedGuidelineId: replacement?.id,
      updatedGuidelineTitle: replacement ? `${replacement.title} (${replacement.version || replacement.publicationYear})` : undefined,
      updatedEvidenceSummary: replacement?.latestUpdate || linked.latestUpdate,
      updatedGuidelineYear: replacement?.publicationYear || linked.publicationYear,
      flaggedAtMs: Date.now(),
    };
  }

  // Case 2: Card's recorded version/year lags behind a newer published guideline in same domain
  const cardYearMatch = card.guidelineAnchor.match(/(20\d{2})/);
  const cardYear = cardYearMatch ? Number(cardYearMatch[1]) : 0;
  const linkedYear = Number(linked.publicationYear) || 0;

  if (
    linked.status === 'Final Published' &&
    ((card.evidenceVersion && linked.version && card.evidenceVersion !== linked.version) ||
      (cardYear > 0 && linkedYear > cardYear))
  ) {
    return {
      outdated: true,
      reason: `Newer ${linked.organization} ${linked.publicationYear} guidance (${linked.version || linked.publicationYear}) detected for ${linked.domain}.`,
      previousEvidenceLabel: card.evidenceVersion
        ? `${card.guidelineAnchor} (${card.evidenceVersion})`
        : card.guidelineAnchor,
      updatedGuidelineId: linked.id,
      updatedGuidelineTitle: `${linked.title} (${linked.version || linked.publicationYear})`,
      updatedEvidenceSummary: linked.latestUpdate,
      updatedGuidelineYear: linked.publicationYear,
      flaggedAtMs: Date.now(),
    };
  }

  return null;
}
