/**
 * Cross-Modality Shared Examination Infrastructure (Cardiology Masterclass Phase 4E Section 29)
 *
 * Reusable deterministic primitives shared across ECG and Echocardiography
 * examination engines, timers, option permutations, streaks, and analytics
 * sample-size safeguards. Modality-specific clinical viewers and scoring logic
 * remain strictly isolated in their respective modules.
 */

export const MIN_MEANINGFUL_ANALYTICS_SAMPLE_SIZE = 5 as const;

export interface SharedAnalyticsMetricSlice {
  attempted: number;
  correct: number;
  /** Strictly null when attempted === 0 so unattempted categories are NEVER displayed as 0%. */
  accuracyPct: number | null;
  /** True whenever attempted < MIN_MEANINGFUL_ANALYTICS_SAMPLE_SIZE (n < 5). */
  insufficientData: boolean;
}

export function buildSharedMetricSlice(
  attempted: number,
  correct: number,
  minSampleSize: number = MIN_MEANINGFUL_ANALYTICS_SAMPLE_SIZE
): SharedAnalyticsMetricSlice {
  const safeAttempted = Math.max(0, Math.floor(attempted));
  const safeCorrect = Math.max(0, Math.min(safeAttempted, Math.floor(correct)));
  return {
    attempted: safeAttempted,
    correct: safeCorrect,
    accuracyPct: safeAttempted > 0 ? Math.round((safeCorrect / safeAttempted) * 100) : null,
    insufficientData: safeAttempted < minSampleSize,
  };
}

/** Deterministic FNV-1a 32-bit string hash for reproducible seeded shuffles and daily selection. */
export function hashSeedString(input: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/** Deterministic Mulberry32 PRNG seeded with a 32-bit integer. */
export function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pure deterministic Fisher-Yates shuffle without mutating input. */
export function seededShuffle<T>(items: readonly T[], seedInput: string | number): T[] {
  const copy = [...items];
  const seed = typeof seedInput === 'number' ? seedInput : hashSeedString(seedInput);
  const rng = createSeededRng(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Generates a deterministic 5-option permutation array `optionOrder` where
 * `displayedOption[displayIdx] = canonicalOptions[optionOrder[displayIdx]]`.
 */
export function generateDeterministicOptionOrder(
  seedKey: string,
  randomize: boolean
): [number, number, number, number, number] {
  const base: [number, number, number, number, number] = [0, 1, 2, 3, 4];
  if (!randomize) return base;
  return seededShuffle(base, seedKey) as [number, number, number, number, number];
}

/** Maps a learner-selected displayed index (0..4) back to the canonical option index (0..4). */
export function remapDisplayIndexToCanonical(
  selectedDisplayIndex: number,
  optionOrder: readonly number[]
): number {
  if (
    !Number.isInteger(selectedDisplayIndex) ||
    selectedDisplayIndex < 0 ||
    selectedDisplayIndex >= optionOrder.length
  ) {
    return -1;
  }
  return optionOrder[selectedDisplayIndex];
}

/** Maps a canonical option index (0..4) to the displayed index (0..4) shown in the session. */
export function remapCanonicalIndexToDisplay(
  canonicalIndex: number,
  optionOrder: readonly number[]
): number {
  return optionOrder.indexOf(canonicalIndex);
}

/** Computes remaining seconds from an authoritative server deadline timestamp. */
export function computeRemainingSeconds(
  deadlineMs: number | null | undefined,
  nowMs: number = Date.now()
): number | null {
  if (typeof deadlineMs !== 'number' || !Number.isFinite(deadlineMs)) return null;
  return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000));
}

export function isDeadlineExpired(
  deadlineMs: number | null | undefined,
  nowMs: number = Date.now()
): boolean {
  if (typeof deadlineMs !== 'number' || !Number.isFinite(deadlineMs)) return false;
  return nowMs >= deadlineMs;
}

export function formatExamTimerMmSs(remainingSeconds: number | null): string {
  if (remainingSeconds === null) return 'Untimed';
  const clamped = Math.max(0, Math.floor(remainingSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/** Returns deterministic UTC calendar date key `YYYY-MM-DD`. */
export function toUtcDateKey(ms: number = Date.now()): string {
  const dt = new Date(ms);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function shiftUtcDateKey(dateKey: string, deltaDays: number): string {
  const dt = new Date(`${dateKey}T00:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return toUtcDateKey(dt.getTime());
}

/** Computes the next 00:00 UTC reset instant formatted in the caller's local timezone. */
export function getNextUtcResetLocalLabel(nowMs: number = Date.now()): {
  utcDateKey: string;
  nextResetUtcIso: string;
  nextResetLocalDisplay: string;
  timeZoneName: string;
} {
  const utcDateKey = toUtcDateKey(nowMs);
  const nextKey = shiftUtcDateKey(utcDateKey, 1);
  const nextReset = new Date(`${nextKey}T00:00:00.000Z`);
  let timeZoneName = 'UTC';
  let nextResetLocalDisplay = `${nextKey} 00:00 UTC`;
  try {
    timeZoneName = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    nextResetLocalDisplay = nextReset.toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    });
  } catch {
    // fallback to UTC label
  }
  return {
    utcDateKey,
    nextResetUtcIso: nextReset.toISOString(),
    nextResetLocalDisplay,
    timeZoneName,
  };
}

/**
 * Deterministic streak calculation from unique `YYYY-MM-DD` UTC date keys.
 * Duplicate completions on the same dateKey NEVER inflate current or longest streaks.
 */
export function computeStreaksFromUniqueDateKeys(
  dateKeys: readonly string[],
  nowMs: number = Date.now()
): {
  activeDays: number;
  currentStreakDays: number;
  longestStreakDays: number;
  lastDateKey: string | null;
} {
  const uniqueSet = new Set(dateKeys.filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k)));
  if (uniqueSet.size === 0) {
    return { activeDays: 0, currentStreakDays: 0, longestStreakDays: 0, lastDateKey: null };
  }

  const sorted = Array.from(uniqueSet).sort();
  const todayKey = toUtcDateKey(nowMs);
  const yesterdayKey = shiftUtcDateKey(todayKey, -1);

  let currentStreakDays = 0;
  let cursor = uniqueSet.has(todayKey) ? todayKey : yesterdayKey;
  while (uniqueSet.has(cursor)) {
    currentStreakDays += 1;
    cursor = shiftUtcDateKey(cursor, -1);
  }

  let longestStreakDays = 1;
  let run = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (shiftUtcDateKey(sorted[i - 1], 1) === sorted[i]) {
      run += 1;
      if (run > longestStreakDays) longestStreakDays = run;
    } else {
      run = 1;
    }
  }

  return {
    activeDays: uniqueSet.size,
    currentStreakDays,
    longestStreakDays,
    lastDateKey: sorted[sorted.length - 1],
  };
}
