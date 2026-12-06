import { isLearnerVisibleQuestionItem } from './questionBankMerge.ts';
import type { QuestionVerificationStatus } from '../types/nephrology.ts';

export type QBankSourceMode = 'firestore' | 'legacy';

function readEnvQBankSourceMode(): string | undefined {
  try {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> })?.env;
    if (metaEnv && typeof metaEnv.VITE_QBANK_SOURCE_MODE === 'string') {
      return metaEnv.VITE_QBANK_SOURCE_MODE;
    }
  } catch {
    // ignore in non-ESM/Node environments
  }

  try {
    if (typeof process !== 'undefined' && process.env && typeof process.env.VITE_QBANK_SOURCE_MODE === 'string') {
      return process.env.VITE_QBANK_SOURCE_MODE;
    }
  } catch {
    // ignore in restricted browser runtimes
  }

  return undefined;
}

/**
 * Reversible Phase 2H cutover toggle.
 * Defaults to 'firestore' (Cloud Firestore /questions authoritative source).
 * Can be explicitly rolled back to 'legacy' only via VITE_QBANK_SOURCE_MODE=legacy.
 */
export function resolveQBankSourceMode(overrideMode?: string | null): QBankSourceMode {
  const raw = (overrideMode ?? readEnvQBankSourceMode() ?? '').trim().toLowerCase();
  return raw === 'legacy' ? 'legacy' : 'firestore';
}

export function isFirestoreAuthoritativeMode(mode?: QBankSourceMode): boolean {
  return (mode ?? resolveQBankSourceMode()) === 'firestore';
}

/**
 * Even under an explicit 'legacy' rollback, unpublished drafts, rejected items,
 * and unapproved AI items MUST remain invisible to learners.
 */
export function isSafeLearnerVisibilityUnderMode(
  _mode: QBankSourceMode,
  item: {
    published?: boolean;
    isRejected?: boolean;
    isAiGenerated?: boolean;
    verificationStatus?: QuestionVerificationStatus;
  }
): boolean {
  return isLearnerVisibleQuestionItem(item);
}
