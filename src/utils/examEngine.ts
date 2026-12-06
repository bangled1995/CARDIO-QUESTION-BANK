import { CURRICULUM_DOMAINS } from '../data/curriculumBlueprint';
import {
  isQuestionExamEligible,
  type ExamSession,
  type Question,
  type QuestionAttempt,
  type QuestionDifficulty,
} from '../types/nephrology';
import { mapQuestionsToCurriculum } from './curriculumEngine';

export type ExamPreset = 'mock10' | 'mock20' | 'mock30' | 'mock50' | 'paper1' | 'paper2';

export type ExamDeliveryMode = 'timed' | 'practice';

export type StandardQuestionCount = 10 | 25 | 50 | 100;

export type QuestionPoolHistoryFilter = 'all' | 'unattempted' | 'incorrect';

export type ExamDifficultyFilter = 'ALL' | QuestionDifficulty;

export const STANDARD_QUESTION_COUNTS: StandardQuestionCount[] = [10, 25, 50, 100];

export const EXAM_PRESET_ORDER: ExamPreset[] = [
  'mock10',
  'mock20',
  'mock30',
  'mock50',
  'paper1',
  'paper2',
];

export const EXAM_DIFFICULTIES: QuestionDifficulty[] = [
  'Basic',
  'Intermediate',
  'Advanced',
  'Expert / Consultant',
];

export const CONFIGURABLE_DIFFICULTY_OPTIONS: {
  value: ExamDifficultyFilter;
  label: string;
}[] = [
  { value: 'ALL', label: 'Mixed (All Verified Levels)' },
  { value: 'Intermediate', label: 'Intermediate' },
  { value: 'Advanced', label: 'Advanced' },
  { value: 'Expert / Consultant', label: 'Expert / Consultant' },
];

export interface ExamPresetConfig {
  id: ExamPreset;
  title: string;
  shortLabel: string;
  targetCount: number;
  requiredPoolCount: number;
  minutes: number;
  category: 'Short Session' | 'Full ESENeph Paper';
  description: string;
}

export const EXAM_PRESET_CONFIG: Record<ExamPreset, ExamPresetConfig> = {
  mock10: {
    id: 'mock10',
    title: '10-Question Short Mock',
    shortLabel: '10 Questions · 18 min',
    targetCount: 10,
    requiredPoolCount: 10,
    minutes: 18,
    category: 'Short Session',
    description: 'Rapid ESENeph-paced timed block (10 questions · 18 minutes · 1.8 min/Q).',
  },
  mock20: {
    id: 'mock20',
    title: '20-Question Timed Mock',
    shortLabel: '20 Questions · 36 min',
    targetCount: 20,
    requiredPoolCount: 20,
    minutes: 36,
    category: 'Short Session',
    description: 'Focused specialty drill under exam timing (20 questions · 36 minutes).',
  },
  mock30: {
    id: 'mock30',
    title: '30-Question Timed Mock',
    shortLabel: '30 Questions · 54 min',
    targetCount: 30,
    requiredPoolCount: 30,
    minutes: 54,
    category: 'Short Session',
    description: 'Extended clinical block across verified domains (30 questions · 54 minutes).',
  },
  mock50: {
    id: 'mock50',
    title: '50-Question Half-Paper Mock',
    shortLabel: '50 Questions · 90 min',
    targetCount: 50,
    requiredPoolCount: 50,
    minutes: 90,
    category: 'Short Session',
    description: 'Half-paper endurance assessment (50 questions · 90 minutes).',
  },
  paper1: {
    id: 'paper1',
    title: 'ESENeph Paper 1 (Full Paper)',
    shortLabel: 'Paper 1 · 100 Qs · 180 min',
    targetCount: 100,
    requiredPoolCount: 100,
    minutes: 180,
    category: 'Full ESENeph Paper',
    description: 'Full Paper 1 simulation (100 distinct verified questions · 180 minutes).',
  },
  paper2: {
    id: 'paper2',
    title: 'ESENeph Paper 2 (Full Paper)',
    shortLabel: 'Paper 2 · 100 Qs · 180 min',
    targetCount: 100,
    requiredPoolCount: 200,
    minutes: 180,
    category: 'Full ESENeph Paper',
    description: 'Separate Paper 2 simulation (100 non-overlapping verified questions · 180 minutes).',
  },
};

export interface PresetAvailability {
  preset: ExamPreset;
  available: boolean;
  eligibleCount: number;
  requiredCount: number;
  disabledReason: string | null;
}

/**
 * Validates both clinical governance approval AND structural answer-key integrity:
 * - Approved & published (excludes AI drafts, unverified drafts, and rejected items)
 * - Non-empty clinical stem
 * - Exactly 5 non-empty, distinct options (A–E)
 * - Valid integer correctIndex (0..4)
 * - Non-empty correctRationale explanation
 */
export function isQuestionStructurallyValidForExam(q: Question): boolean {
  if (!q || typeof q.id !== 'string' || !q.id.trim()) return false;
  if (!isQuestionExamEligible(q)) return false;
  if (typeof q.stem !== 'string' || q.stem.trim().length < 10) return false;
  if (!Array.isArray(q.options) || q.options.length !== 5) return false;

  const normalizedOpts = new Set<string>();
  for (const opt of q.options) {
    if (typeof opt !== 'string') return false;
    const stripped = opt.replace(/^[A-E][.)]\s*/i, '').trim().toLowerCase();
    if (!stripped) return false;
    normalizedOpts.add(stripped);
  }
  if (normalizedOpts.size !== 5) return false;

  if (
    typeof q.correctIndex !== 'number' ||
    !Number.isInteger(q.correctIndex) ||
    q.correctIndex < 0 ||
    q.correctIndex > 4
  ) {
    return false;
  }

  if (
    !q.explanation ||
    typeof q.explanation.correctRationale !== 'string' ||
    !q.explanation.correctRationale.trim()
  ) {
    return false;
  }

  return true;
}

export function filterEligibleExamQuestions(
  questions: Question[],
  topicScope: string,
  difficultyScope: string
): Question[] {
  return questions.filter((q) => {
    if (!isQuestionStructurallyValidForExam(q)) return false;
    if (topicScope !== 'ALL' && q.topic !== topicScope) return false;
    if (difficultyScope !== 'ALL' && q.difficulty !== difficultyScope) return false;
    return true;
  });
}

export interface AdvancedExamFilterParams {
  questions: Question[];
  selectedDomainIds: string[]; // empty array = ALL curriculum domains
  topicScope: string; // 'ALL' or specific ESENephTopic
  difficultyScope: ExamDifficultyFilter;
  historyFilter: QuestionPoolHistoryFilter;
  attempts: Record<string, QuestionAttempt>;
  examSessions?: ExamSession[];
  specificQuestionIds?: string[];
  allowMetadataStubs?: boolean;
}

export function getPreviouslyIncorrectQuestionIds(
  attempts: Record<string, QuestionAttempt>,
  examSessions: ExamSession[] = [],
  questionsById?: Map<string, Question>
): Set<string> {
  const incorrectSet = new Set<string>();
  for (const att of Object.values(attempts)) {
    if (att && att.attemptCount > 0 && (!att.isCorrect || att.incorrectCount > 0)) {
      incorrectSet.add(att.questionId);
    }
  }
  if (questionsById) {
    for (const sess of examSessions) {
      for (const qId of sess.questionIds || []) {
        const sel = sess.answers?.[qId];
        const q = questionsById.get(qId);
        if (q && sel !== undefined && sel >= 0 && sel <= 4 && sel !== q.correctIndex) {
          incorrectSet.add(qId);
        }
      }
    }
  }
  return incorrectSet;
}

export function getPreviouslyAttemptedQuestionIds(
  attempts: Record<string, QuestionAttempt>,
  examSessions: ExamSession[] = []
): Set<string> {
  const attemptedSet = new Set<string>();
  for (const att of Object.values(attempts)) {
    if (att && att.attemptCount > 0) {
      attemptedSet.add(att.questionId);
    }
  }
  for (const sess of examSessions) {
    for (const [qId, sel] of Object.entries(sess.answers || {})) {
      if (typeof sel === 'number' && sel >= 0 && sel <= 4) {
        attemptedSet.add(qId);
      }
    }
  }
  return attemptedSet;
}

export function filterAdvancedExamPool(params: AdvancedExamFilterParams): Question[] {
  const {
    questions,
    selectedDomainIds,
    topicScope,
    difficultyScope,
    historyFilter,
    attempts,
    examSessions = [],
    specificQuestionIds,
    allowMetadataStubs = false,
  } = params;

  const validQuestions = questions.filter((q) => {
    if (allowMetadataStubs) {
      if (!q || typeof q.id !== 'string' || !q.id.trim()) return false;
      if (!isQuestionExamEligible(q)) return false;
      if (typeof q.stem === 'string' && q.stem.trim().length > 0) {
        return isQuestionStructurallyValidForExam(q);
      }
      return true;
    }
    return isQuestionStructurallyValidForExam(q);
  });
  const qById = new Map(validQuestions.map((q) => [q.id, q]));
  const mappings = mapQuestionsToCurriculum(validQuestions, CURRICULUM_DOMAINS);
  const domainSet = new Set(selectedDomainIds);
  const specificSet =
    specificQuestionIds && specificQuestionIds.length > 0
      ? new Set(specificQuestionIds)
      : null;

  const attemptedIds =
    historyFilter === 'unattempted'
      ? getPreviouslyAttemptedQuestionIds(attempts, examSessions)
      : null;
  const incorrectIds =
    historyFilter === 'incorrect'
      ? getPreviouslyIncorrectQuestionIds(attempts, examSessions, qById)
      : null;

  const seenIds = new Set<string>();
  const filtered: Question[] = [];

  for (const q of validQuestions) {
    if (seenIds.has(q.id)) continue;

    if (specificSet && !specificSet.has(q.id)) continue;

    if (domainSet.size > 0) {
      const m = mappings[q.id];
      if (!m?.domainId || !domainSet.has(m.domainId)) continue;
    }

    if (topicScope !== 'ALL' && q.topic !== topicScope) continue;
    if (difficultyScope !== 'ALL' && q.difficulty !== difficultyScope) continue;

    if (historyFilter === 'unattempted' && attemptedIds?.has(q.id)) continue;
    if (historyFilter === 'incorrect' && !incorrectIds?.has(q.id)) continue;

    seenIds.add(q.id);
    filtered.push(q);
  }

  return filtered;
}

export function getRecommendedMinutesForCount(questionCount: number): number {
  if (questionCount <= 0) return 18;
  if (questionCount === 10) return 18;
  if (questionCount === 25) return 45;
  if (questionCount === 50) return 90;
  if (questionCount === 100) return 180;
  return Math.max(5, Math.min(300, Math.round(questionCount * 1.8)));
}

export function mapCountToFirestoreExamMode(
  questionCount: number,
  deliveryMode: ExamDeliveryMode
): ExamSession['mode'] {
  if (deliveryMode === 'practice') return 'custom';
  if (questionCount === 10) return 'mock10';
  if (questionCount === 20) return 'mock20';
  if (questionCount === 30) return 'mock30';
  if (questionCount === 40) return 'mock40';
  if (questionCount === 50) return 'mock50';
  return 'custom';
}

export interface CountOptionAvailability {
  count: StandardQuestionCount;
  supportedWithoutRepeat: boolean;
  eligibleCount: number;
  shortfall: number;
  explanation: string | null;
}

export function evaluateStandardCountOptions(
  eligiblePoolCount: number
): CountOptionAvailability[] {
  return STANDARD_QUESTION_COUNTS.map((count) => {
    const supported = eligiblePoolCount >= count;
    const shortfall = Math.max(0, count - eligiblePoolCount);
    return {
      count,
      supportedWithoutRepeat: supported,
      eligibleCount: eligiblePoolCount,
      shortfall,
      explanation: supported
        ? null
        : eligiblePoolCount === 0
        ? 'No eligible Verified & Approved questions match your current filters.'
        : `Requires ${count} approved questions (${eligiblePoolCount} currently eligible; ${shortfall} more needed). Use Maximum Available (${eligiblePoolCount}) or broaden filters.`,
    };
  });
}

export function selectConfiguredExamQuestions(
  eligiblePool: Question[],
  targetCount: number,
  options?: {
    allowRepeats?: boolean;
    rng?: () => number;
  }
): { questions: Question[]; containsRepeats: boolean } {
  const rng = options?.rng ?? Math.random;
  const allowRepeats = Boolean(options?.allowRepeats);
  const uniqueShuffled = shuffleWithoutDuplicates(eligiblePool, rng);

  if (uniqueShuffled.length === 0 || targetCount <= 0) {
    throw new Error('No eligible Verified & Approved questions are available for the selected filters.');
  }

  if (targetCount <= uniqueShuffled.length) {
    return {
      questions: uniqueShuffled.slice(0, targetCount),
      containsRepeats: false,
    };
  }

  if (!allowRepeats) {
    throw new Error(
      `Requested ${targetCount} questions, but only ${uniqueShuffled.length} eligible approved questions are available without repeats.`
    );
  }

  // Explicit repeat mode: cycle through shuffled blocks and clone with distinct instance keys only if needed
  // Note: To preserve Firestore questionId answer-map compatibility (answers[questionId]),
  // a question ID can only hold one answer entry in Record<string, number>.
  // Therefore even when repeat mode is requested, we cap unique question IDs unless distinct IDs exist,
  // or create suffixed repeat keys that map back cleanly. Let's inspect: Firestore `isValidId` allows alphanumeric/underscore/hyphen up to 128 chars!
  const repeated: Question[] = [...uniqueShuffled];
  let pass = 2;
  while (repeated.length < targetCount) {
    const nextBatch = shuffleWithoutDuplicates(eligiblePool, rng);
    for (const item of nextBatch) {
      if (repeated.length >= targetCount) break;
      repeated.push({
        ...item,
        id: `${item.id}__rep${pass}`,
      });
    }
    pass += 1;
  }

  return {
    questions: repeated,
    containsRepeats: true,
  };
}

export function stripRepeatQuestionId(rawId: string): string {
  return rawId.replace(/__rep\d+$/, '');
}

/**
 * Deep-clones and freezes question content + answer key at exam start so later
 * edits to question content or answer keys in Firestore cannot retroactively
 * alter an active or completed examination's score.
 */
export interface LockedQuestionSnapshot {
  question: Question;
  canonicalQuestionId: string;
  lockedCorrectIndex: 0 | 1 | 2 | 3 | 4;
  domainId: string | null;
  domainTitle: string;
  subtopicTitle: string;
  lockedAtMs: number;
}

export function freezeExamQuestions(
  selectedQuestions: Question[],
  lockedAtMs: number = Date.now()
): Record<string, LockedQuestionSnapshot> {
  const canonicalQuestions = selectedQuestions.map((q) => ({
    ...q,
    id: stripRepeatQuestionId(q.id),
  }));
  const mappings = mapQuestionsToCurriculum(canonicalQuestions, CURRICULUM_DOMAINS);
  const frozen: Record<string, LockedQuestionSnapshot> = {};

  for (const q of selectedQuestions) {
    const canonicalId = stripRepeatQuestionId(q.id);
    const mapping = mappings[canonicalId];
    const clonedQuestion: Question = JSON.parse(JSON.stringify(q)) as Question;
    frozen[q.id] = {
      question: clonedQuestion,
      canonicalQuestionId: canonicalId,
      lockedCorrectIndex: clonedQuestion.correctIndex,
      domainId: mapping?.domainId ?? null,
      domainTitle: mapping?.domainTitle ?? q.topic,
      subtopicTitle: q.subtopic || mapping?.subtopicTitle || q.topic,
      lockedAtMs,
    };
  }

  return frozen;
}

export function getPresetAvailability(
  eligiblePool: Question[],
  preset: ExamPreset
): PresetAvailability {
  const cfg = EXAM_PRESET_CONFIG[preset];
  const eligibleCount = eligiblePool.length;
  const requiredCount = cfg.requiredPoolCount;
  const available = eligibleCount >= requiredCount;

  if (available) {
    return {
      preset,
      available: true,
      eligibleCount,
      requiredCount,
      disabledReason: null,
    };
  }

  const disabledReason =
    preset === 'paper2'
      ? `Requires ${requiredCount} Verified & Approved published questions under current filters to provide a separate non-overlapping 100-question Paper 2 (${eligibleCount} currently eligible).`
      : `Requires ${requiredCount} Verified & Approved published questions under current filters (${eligibleCount} currently eligible).`;

  return {
    preset,
    available: false,
    eligibleCount,
    requiredCount,
    disabledReason,
  };
}

export function shuffleWithoutDuplicates<T extends { id: string }>(
  items: T[],
  rng: () => number = Math.random
): T[] {
  const deduped: T[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      deduped.push(item);
    }
  }
  for (let i = deduped.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deduped[i], deduped[j]] = [deduped[j], deduped[i]];
  }
  return deduped;
}

export function selectExamQuestions(
  eligiblePool: Question[],
  preset: ExamPreset,
  rng: () => number = Math.random
): Question[] {
  const availability = getPresetAvailability(eligiblePool, preset);
  if (!availability.available) {
    throw new Error(availability.disabledReason || `Insufficient eligible questions for ${preset}.`);
  }

  const cfg = EXAM_PRESET_CONFIG[preset];

  if (preset === 'paper1' || preset === 'paper2') {
    const sorted = [...eligiblePool].sort((a, b) => a.id.localeCompare(b.id));
    const slice = preset === 'paper1' ? sorted.slice(0, 100) : sorted.slice(100, 200);
    return shuffleWithoutDuplicates(slice, rng);
  }

  return shuffleWithoutDuplicates(eligiblePool, rng).slice(0, cfg.targetCount);
}

export interface DomainAccuracyStat {
  domainId: string;
  domainTitle: string;
  correct: number;
  answered: number;
  total: number;
  percentage: number;
}

export interface ExamGradeSummary {
  total: number;
  answered: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  percentage: number;
  durationSec: number;
  avgTimePerQuestionSec: number;
  topicStats: Record<string, { correct: number; total: number }>;
  difficultyStats: Record<string, { correct: number; total: number }>;
  domainStats: DomainAccuracyStat[];
  weakTopics: string[];
  weakDomains: DomainAccuracyStat[];
  incorrectIds: string[];
  unansweredIds: string[];
  flaggedIds: string[];
}

export function computeExamGrade(
  examQuestions: Question[],
  answers: Record<string, number>,
  flagged: Record<string, boolean>,
  durationSec: number,
  lockedSnapshots?: Record<string, LockedQuestionSnapshot>
): ExamGradeSummary {
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;
  const topicStats: Record<string, { correct: number; total: number }> = {};
  const difficultyStats: Record<string, { correct: number; total: number }> = {};
  const domainAccumulator = new Map<
    string,
    { domainId: string; domainTitle: string; correct: number; answered: number; total: number }
  >();
  const incorrectIds: string[] = [];
  const unansweredIds: string[] = [];
  const flaggedIds: string[] = [];

  const canonicalForMapping = examQuestions.map((q) => ({
    ...q,
    id: stripRepeatQuestionId(q.id),
  }));
  const fallbackMappings = mapQuestionsToCurriculum(canonicalForMapping, CURRICULUM_DOMAINS);

  for (const q of examQuestions) {
    const snap = lockedSnapshots?.[q.id];
    const effectiveCorrectIndex = snap ? snap.lockedCorrectIndex : q.correctIndex;
    const sel = answers[q.id];
    const isAnswered = sel !== undefined && Number.isInteger(sel) && sel >= 0 && sel <= 4;
    const isCorrect = isAnswered && sel === effectiveCorrectIndex;

    if (!isAnswered) {
      unanswered += 1;
      unansweredIds.push(q.id);
    } else if (isCorrect) {
      correct += 1;
    } else {
      incorrect += 1;
      incorrectIds.push(q.id);
    }

    if (flagged[q.id]) {
      flaggedIds.push(q.id);
    }

    if (!topicStats[q.topic]) topicStats[q.topic] = { correct: 0, total: 0 };
    topicStats[q.topic].total += 1;
    if (isCorrect) topicStats[q.topic].correct += 1;

    if (!difficultyStats[q.difficulty]) difficultyStats[q.difficulty] = { correct: 0, total: 0 };
    difficultyStats[q.difficulty].total += 1;
    if (isCorrect) difficultyStats[q.difficulty].correct += 1;

    const canonicalId = stripRepeatQuestionId(q.id);
    const fbMap = fallbackMappings[canonicalId];
    const domId = snap?.domainId || fbMap?.domainId || `topic_${q.topic}`;
    const domTitle = snap?.domainTitle || fbMap?.domainTitle || q.topic;

    const domEntry = domainAccumulator.get(domId) || {
      domainId: domId,
      domainTitle: domTitle,
      correct: 0,
      answered: 0,
      total: 0,
    };
    domEntry.total += 1;
    if (isAnswered) domEntry.answered += 1;
    if (isCorrect) domEntry.correct += 1;
    domainAccumulator.set(domId, domEntry);
  }

  const total = examQuestions.length;
  const answered = correct + incorrect;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  const safeDurationSec = Math.max(1, Math.round(durationSec));
  const avgTimePerQuestionSec = total > 0 ? Math.max(1, Math.round(safeDurationSec / total)) : 0;

  const weakTopics = Object.entries(topicStats)
    .filter(([, s]) => s.total > 0 && (s.correct / s.total) * 100 < 70)
    .map(([topic]) => topic);

  const domainStats: DomainAccuracyStat[] = Array.from(domainAccumulator.values())
    .map((d) => ({
      ...d,
      percentage: d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0,
    }))
    .sort((a, b) => a.percentage - b.percentage || b.total - a.total);

  const weakDomains = domainStats.filter((d) => d.total > 0 && d.percentage < 70);

  return {
    total,
    answered,
    correct,
    incorrect,
    unanswered,
    percentage,
    durationSec: safeDurationSec,
    avgTimePerQuestionSec,
    topicStats,
    difficultyStats,
    domainStats,
    weakTopics,
    weakDomains,
    incorrectIds,
    unansweredIds,
    flaggedIds,
  };
}

export interface ActiveExamSnapshot {
  sessionToken: string;
  userId?: string;
  preset?: ExamPreset;
  deliveryMode?: ExamDeliveryMode;
  immediateExplanation?: boolean;
  sessionTitle?: string;
  selectedDomainIds?: string[];
  topicScope: string;
  difficultyScope: string;
  historyFilter?: QuestionPoolHistoryFilter;
  allowRepeats?: boolean;
  questionIds: string[];
  lockedQuestions?: Record<string, LockedQuestionSnapshot>;
  answers: Record<string, number>;
  flagged: Record<string, boolean>;
  checkedIds?: Record<string, boolean>;
  questionTimeSec?: Record<string, number>;
  currentIdx: number;
  startedAtMs: number;
  endTimeMs: number;
  totalExamSec: number;
  status?: 'in_progress' | 'completed';
}

export interface CompletedExamLocalSnapshot {
  sessionId: string;
  userId: string;
  deliveryMode: ExamDeliveryMode;
  lockedQuestions: Record<string, LockedQuestionSnapshot>;
  questionTimeSec: Record<string, number>;
  startedAtMs: number;
  completedAtMs: number;
  immutableScore: number;
  immutableTotal: number;
  immutablePercentage: number;
}

export function getExamStorageKey(uid?: string | null): string {
  return `nm_active_exam_v2_${uid || 'guest'}`;
}

export function getCompletedExamSnapshotsKey(uid?: string | null): string {
  return `nm_completed_exam_locks_v1_${uid || 'guest'}`;
}

export function saveCompletedExamSnapshot(
  uid: string | null | undefined,
  snapshot: CompletedExamLocalSnapshot
): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getCompletedExamSnapshotsKey(uid);
    const raw = window.localStorage.getItem(key);
    const existing = raw
      ? (JSON.parse(raw) as Record<string, CompletedExamLocalSnapshot>)
      : {};
    // Retain most recent 40 completed exam snapshots to prevent localStorage bloat
    const entries = Object.entries({ ...existing, [snapshot.sessionId]: snapshot })
      .sort(([, a], [, b]) => b.completedAtMs - a.completedAtMs)
      .slice(0, 40);
    window.localStorage.setItem(key, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // ignore storage quota errors
  }
}

export function loadCompletedExamSnapshot(
  uid: string | null | undefined,
  sessionId: string
): CompletedExamLocalSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const key = getCompletedExamSnapshotsKey(uid);
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, CompletedExamLocalSnapshot>;
    return map?.[sessionId] ?? null;
  } catch {
    return null;
  }
}

export interface MockExamAnalyticsReport {
  totalExams: number;
  totalQuestionsGraded: number;
  averagePercentage: number;
  latestPercentage: number | null;
  earliestPercentage: number | null;
  improvementDeltaPct: number | null;
  avgTimePerQuestionSec: number;
  domainsCoveredCount: number;
  totalCurriculumDomains: number;
  scoresChronological: {
    id: string;
    title: string;
    dateLabel: string;
    percentage: number;
    score: number;
    totalQuestions: number;
    avgSecPerQ: number;
  }[];
  domainAccuracy: {
    domainId: string;
    domainTitle: string;
    correct: number;
    total: number;
    accuracy: number;
  }[];
  repeatedMistakeQuestions: {
    questionId: string;
    question: Question | null;
    missCount: number;
    topic: string;
  }[];
}

export function computeMockExamAnalytics(
  examSessions: ExamSession[],
  questions: Question[],
  uid?: string | null
): MockExamAnalyticsReport {
  const totalCurriculumDomains = CURRICULUM_DOMAINS.length;
  if (examSessions.length === 0) {
    return {
      totalExams: 0,
      totalQuestionsGraded: 0,
      averagePercentage: 0,
      latestPercentage: null,
      earliestPercentage: null,
      improvementDeltaPct: null,
      avgTimePerQuestionSec: 0,
      domainsCoveredCount: 0,
      totalCurriculumDomains,
      scoresChronological: [],
      domainAccuracy: [],
      repeatedMistakeQuestions: [],
    };
  }

  const sortedChron = [...examSessions].sort((a, b) => a.createdAtMs - b.createdAtMs);
  const qMap = new Map(questions.map((q) => [q.id, q]));
  const mappings = mapQuestionsToCurriculum(questions, CURRICULUM_DOMAINS);

  let sumPct = 0;
  let totalQ = 0;
  let totalSec = 0;

  const domAgg = new Map<
    string,
    { domainId: string; domainTitle: string; correct: number; total: number }
  >();
  const missCountByQ = new Map<string, { count: number; topic: string }>();

  const scoresChronological = sortedChron.map((sess) => {
    sumPct += sess.percentage;
    totalQ += sess.totalQuestions;
    totalSec += Math.max(0, sess.durationSec);

    const localSnap = loadCompletedExamSnapshot(uid, sess.id);

    for (const rawQId of sess.questionIds || []) {
      const canonicalId = stripRepeatQuestionId(rawQId);
      const locked = localSnap?.lockedQuestions?.[rawQId];
      const liveQ = qMap.get(canonicalId);
      const targetQ = locked?.question ?? liveQ ?? null;
      if (!targetQ) continue;

      const correctIdx = locked ? locked.lockedCorrectIndex : targetQ.correctIndex;
      const sel = sess.answers?.[rawQId];
      const isAnswered = sel !== undefined && sel >= 0 && sel <= 4;
      const isCorrect = isAnswered && sel === correctIdx;

      if (!isCorrect) {
        const prev = missCountByQ.get(canonicalId) || { count: 0, topic: targetQ.topic };
        prev.count += 1;
        missCountByQ.set(canonicalId, prev);
      }

      const mapInfo = mappings[canonicalId];
      const domId = locked?.domainId || mapInfo?.domainId;
      const domTitle = locked?.domainTitle || mapInfo?.domainTitle;
      if (domId && domTitle) {
        const cur = domAgg.get(domId) || {
          domainId: domId,
          domainTitle: domTitle,
          correct: 0,
          total: 0,
        };
        cur.total += 1;
        if (isCorrect) cur.correct += 1;
        domAgg.set(domId, cur);
      }
    }

    return {
      id: sess.id,
      title: sess.title,
      dateLabel: new Date(sess.createdAtMs).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      }),
      percentage: Math.round(sess.percentage),
      score: sess.score,
      totalQuestions: sess.totalQuestions,
      avgSecPerQ:
        sess.totalQuestions > 0
          ? Math.max(1, Math.round(sess.durationSec / sess.totalQuestions))
          : 0,
    };
  });

  const earliestPercentage = scoresChronological[0]?.percentage ?? null;
  const latestPercentage =
    scoresChronological[scoresChronological.length - 1]?.percentage ?? null;
  const improvementDeltaPct =
    scoresChronological.length >= 2 &&
    earliestPercentage !== null &&
    latestPercentage !== null
      ? latestPercentage - earliestPercentage
      : null;

  const domainAccuracy = Array.from(domAgg.values())
    .map((d) => ({
      ...d,
      accuracy: d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);

  const repeatedMistakeQuestions = Array.from(missCountByQ.entries())
    .filter(([, v]) => v.count >= 2)
    .sort((a, b) => b[1].count - a[1].count)
    .map(([questionId, v]) => ({
      questionId,
      question: qMap.get(questionId) ?? null,
      missCount: v.count,
      topic: v.topic,
    }));

  return {
    totalExams: examSessions.length,
    totalQuestionsGraded: totalQ,
    averagePercentage: Math.round(sumPct / examSessions.length),
    latestPercentage,
    earliestPercentage,
    improvementDeltaPct,
    avgTimePerQuestionSec: totalQ > 0 ? Math.max(1, Math.round(totalSec / totalQ)) : 0,
    domainsCoveredCount: domAgg.size,
    totalCurriculumDomains,
    scoresChronological,
    domainAccuracy,
    repeatedMistakeQuestions,
  };
}

export function getRemainingSeconds(endTimeMs: number, nowMs: number = Date.now()): number {
  return Math.max(0, Math.ceil((endTimeMs - nowMs) / 1000));
}

export function getElapsedSeconds(startedAtMs: number, nowMs: number = Date.now()): number {
  if (startedAtMs <= 0) return 0;
  return Math.max(0, Math.floor((nowMs - startedAtMs) / 1000));
}

export function isFiveMinuteWarning(remainingSec: number): boolean {
  return remainingSec > 0 && remainingSec <= 300;
}

export function formatHMS(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
