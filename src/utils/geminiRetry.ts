export const GEMINI_CASE_MODEL = 'gemini-4-hydrogen';

export interface ParsedGeminiError {
  status: number;
  rawCode?: string;
  message: string;
  retryAfterMs?: number;
  retryable: boolean;
}

export interface RetryOptions {
  maxAttempts?: number;
  baseDelayMs?: number;
  maxDelayMs?: number;
  sleep?: (ms: number) => Promise<void>;
  random?: () => number;
  onRetry?: (info: {
    attempt: number;
    maxAttempts: number;
    delayMs: number;
    status: number;
    retryAfterMs?: number;
  }) => void;
}

export interface RetryResult<T> {
  result: T;
  attempts: number;
}

function defaultSleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseRetryDelayString(raw: string): number | undefined {
  const secMatch = raw.trim().match(/^(\d+(?:\.\d+)?)s$/i);
  if (secMatch) {
    return Math.max(0, Math.round(Number(secMatch[1]) * 1000));
  }
  const intVal = Number(raw.trim());
  if (!Number.isNaN(intVal) && Number.isFinite(intVal) && intVal >= 0) {
    return Math.round(intVal * 1000);
  }
  const dateMs = Date.parse(raw);
  if (!Number.isNaN(dateMs)) {
    return Math.max(0, dateMs - Date.now());
  }
  return undefined;
}

function readHeaderValue(headers: unknown, key: string): string | undefined {
  if (!headers) return undefined;
  if (typeof (headers as Headers).get === 'function') {
    const val = (headers as Headers).get(key);
    return val ?? undefined;
  }
  if (typeof headers === 'object') {
    const entries = Object.entries(headers as Record<string, unknown>);
    const found = entries.find(([k]) => k.toLowerCase() === key.toLowerCase());
    if (found && typeof found[1] === 'string') return found[1];
  }
  return undefined;
}

export function parseGeminiError(error: unknown): ParsedGeminiError {
  const errObj = (error && typeof error === 'object' ? error : {}) as {
    status?: number;
    statusCode?: number;
    code?: number | string;
    message?: string;
    headers?: unknown;
    details?: unknown[];
    response?: { status?: number; headers?: unknown };
  };

  let status =
    (typeof errObj.status === 'number' && errObj.status >= 400 ? errObj.status : undefined) ??
    (typeof errObj.statusCode === 'number' && errObj.statusCode >= 400
      ? errObj.statusCode
      : undefined) ??
    (typeof errObj.response?.status === 'number' && errObj.response.status >= 400
      ? errObj.response.status
      : undefined);

  let rawMessage =
    typeof errObj.message === 'string'
      ? errObj.message
      : typeof error === 'string'
        ? error
        : 'Unexpected Gemini API error.';

  let rawCode = typeof errObj.code === 'string' ? errObj.code : undefined;
  let retryAfterMs: number | undefined;

  // Check HTTP Retry-After header if attached
  const headerRetryAfter =
    readHeaderValue(errObj.headers, 'retry-after') ??
    readHeaderValue(errObj.response?.headers, 'retry-after');
  if (headerRetryAfter) {
    retryAfterMs = parseRetryDelayString(headerRetryAfter);
  }

  // @google/genai often embeds JSON error payload inside err.message
  const jsonStart = rawMessage.indexOf('{');
  if (jsonStart !== -1) {
    try {
      const parsed = JSON.parse(rawMessage.slice(jsonStart)) as {
        error?: {
          code?: number;
          status?: string;
          message?: string;
          details?: { retryDelay?: string }[];
        };
      };
      if (parsed.error) {
        if (!status && typeof parsed.error.code === 'number') {
          status = parsed.error.code;
        }
        if (parsed.error.status) rawCode = parsed.error.status;
        if (parsed.error.message) rawMessage = parsed.error.message;
        for (const detail of parsed.error.details || []) {
          if (detail?.retryDelay && retryAfterMs === undefined) {
            retryAfterMs = parseRetryDelayString(detail.retryDelay);
          }
        }
      }
    } catch {
      // Leave rawMessage intact if not valid JSON
    }
  }

  // Fallback status inference from text
  if (!status) {
    if (/\b503\b|UNAVAILABLE|high demand|overloaded/i.test(rawMessage)) {
      status = 503;
      rawCode = rawCode || 'UNAVAILABLE';
    } else if (/\b429\b|RESOURCE_EXHAUSTED|rate limit|quota/i.test(rawMessage)) {
      status = 429;
      rawCode = rawCode || 'RESOURCE_EXHAUSTED';
    } else if (/\b404\b|NOT_FOUND/i.test(rawMessage)) {
      status = 404;
      rawCode = rawCode || 'NOT_FOUND';
    } else if (/\b403\b|PERMISSION_DENIED/i.test(rawMessage)) {
      status = 403;
      rawCode = rawCode || 'PERMISSION_DENIED';
    } else if (/\b400\b|INVALID_ARGUMENT|API_KEY_INVALID/i.test(rawMessage)) {
      status = 400;
      rawCode = rawCode || 'INVALID_ARGUMENT';
    } else {
      status = 500;
    }
  }

  if (rawCode === 'RESOURCE_EXHAUSTED' && status !== 403 && status !== 400) {
    status = 429;
  } else if (rawCode === 'UNAVAILABLE' && status !== 403 && status !== 400) {
    status = 503;
  }

  const retryable = status === 429 || status === 503;

  return {
    status,
    rawCode,
    message: rawMessage,
    retryAfterMs,
    retryable,
  };
}

export function computeRetryDelayMs(
  retryIndex: number,
  options: {
    baseDelayMs: number;
    maxDelayMs: number;
    retryAfterMs?: number;
    random: () => number;
  }
): number {
  const expBackoff = options.baseDelayMs * Math.pow(2, Math.max(0, retryIndex - 1));
  const jitter = Math.round(options.random() * Math.max(100, options.baseDelayMs * 0.5));
  const computed = expBackoff + jitter;
  const withRetryAfter =
    typeof options.retryAfterMs === 'number' && options.retryAfterMs > 0
      ? Math.max(computed, options.retryAfterMs)
      : computed;
  return Math.min(options.maxDelayMs, Math.max(0, Math.round(withRetryAfter)));
}

export async function callGeminiWithRetry<T>(
  operation: (attempt: number) => Promise<T>,
  options?: RetryOptions
): Promise<RetryResult<T>> {
  const maxAttempts = Math.min(3, Math.max(1, options?.maxAttempts ?? 3));
  const baseDelayMs = options?.baseDelayMs ?? 900;
  const maxDelayMs = options?.maxDelayMs ?? 12000;
  const sleepFn = options?.sleep ?? defaultSleep;
  const randomFn = options?.random ?? Math.random;

  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const result = await operation(attempt);
      return { result, attempts: attempt };
    } catch (err) {
      lastError = err;
      const parsed = parseGeminiError(err);

      if (!parsed.retryable || attempt >= maxAttempts) {
        throw err;
      }

      const delayMs = computeRetryDelayMs(attempt, {
        baseDelayMs,
        maxDelayMs,
        retryAfterMs: parsed.retryAfterMs,
        random: randomFn,
      });

      options?.onRetry?.({
        attempt,
        maxAttempts,
        delayMs,
        status: parsed.status,
        retryAfterMs: parsed.retryAfterMs,
      });

      await sleepFn(delayMs);
    }
  }

  throw lastError;
}

export function formatGeminiUserError(
  error: unknown,
  context: 'discuss' | 'generate-case' | 'generate-questions' | 'tutor'
): {
  httpStatus: number;
  userMessage: string;
  retryable: boolean;
  retryAfterSec?: number;
  model: string;
  rawCode?: string;
  diagnostic?: string;
} {
  const rawErrMsg = error instanceof Error ? error.message : String(error);
  if (rawErrMsg.includes('server environment secrets') || rawErrMsg.includes('MISSING_API_KEY')) {
    return {
      httpStatus: 503,
      userMessage:
        context === 'generate-questions'
          ? 'AI Question Generation is unavailable because the server Gemini API key is not configured in server environment secrets.'
          : context === 'tutor'
            ? 'AI Personal Tutor is currently unavailable because the server Gemini configuration is missing. Your typed question has been preserved.'
            : 'AI Consultant Review is currently unavailable because the server Gemini configuration is missing. You can continue using all prebuilt clinical cases and Reveal Examiner Reasoning & Continue.',
      retryable: false,
      model: GEMINI_CASE_MODEL,
      rawCode: 'MISSING_API_KEY',
    };
  }

  const parsed = parseGeminiError(error);
  const diagnostic = `status=${parsed.status} code=${parsed.rawCode || 'none'} msg=${parsed.message.slice(0, 180)}`;
  const retryAfterSec =
    typeof parsed.retryAfterMs === 'number' && parsed.retryAfterMs > 0
      ? Math.max(1, Math.ceil(parsed.retryAfterMs / 1000))
      : undefined;

  if (parsed.status === 503) {
    return {
      httpStatus: 503,
      userMessage:
        context === 'discuss'
          ? 'The AI consultant model is temporarily experiencing high demand (HTTP 503) after 3 attempts. Your written clinical reasoning and current stage have been preserved—please click Retry AI Consultant Review in a moment, or select Reveal Examiner Reasoning & Continue.'
          : context === 'generate-questions'
            ? 'The AI question generator model is temporarily experiencing high demand (HTTP 503) after 3 attempts. Your selected domain, subtopic, and inputs have been preserved—please retry shortly.'
            : context === 'tutor'
              ? 'The AI Personal Tutor model is temporarily experiencing high demand (HTTP 503) after 3 retry attempts. Your typed question has been preserved—please click Retry shortly.'
              : 'The AI case generator is temporarily experiencing high demand (HTTP 503) after 3 attempts. All three prebuilt clinical cases remain available below, or you can retry case generation shortly.',
      retryable: true,
      retryAfterSec,
      model: GEMINI_CASE_MODEL,
      rawCode: parsed.rawCode || 'UNAVAILABLE',
      diagnostic,
    };
  }

  if (parsed.status === 429) {
    return {
      httpStatus: 429,
      userMessage:
        context === 'discuss'
          ? 'The AI consultant service is temporarily rate-limited (HTTP 429). Your written clinical reasoning is preserved—please wait briefly and click Retry AI Consultant Review, or use Reveal Examiner Reasoning & Continue.'
          : context === 'generate-questions'
            ? 'AI question generation is temporarily rate-limited (HTTP 429) after retry attempts. Please wait briefly before retrying; your configuration has been preserved.'
            : context === 'tutor'
              ? 'The AI Personal Tutor service is temporarily rate-limited (HTTP 429). Your typed question is preserved—please wait a few seconds and click Retry.'
              : 'AI case generation is temporarily rate-limited (HTTP 429). Please wait briefly before retrying, or continue with the prebuilt clinical cases.',
      retryable: true,
      retryAfterSec,
      model: GEMINI_CASE_MODEL,
      rawCode: parsed.rawCode || 'RESOURCE_EXHAUSTED',
      diagnostic,
    };
  }

  if (parsed.status === 404) {
    return {
      httpStatus: 404,
      userMessage: `Configured Gemini model "${GEMINI_CASE_MODEL}" returned Not Found (HTTP 404). Update the server model identifier to an active supported Gemini model.`,
      retryable: false,
      model: GEMINI_CASE_MODEL,
      rawCode: parsed.rawCode || 'NOT_FOUND',
      diagnostic,
    };
  }

  if (parsed.status === 403 || parsed.status === 400) {
    return {
      httpStatus: parsed.status,
      userMessage:
        context === 'generate-questions'
          ? 'AI Question Generation could not be completed due to a server API configuration or request error. Your inputs remain preserved.'
          : context === 'tutor'
            ? 'AI Personal Tutor could not complete this request due to a server API configuration or request error. Your typed question remains preserved.'
            : 'AI Consultant Review could not be completed due to a server API configuration or request error. You can continue using all prebuilt cases and Reveal Examiner Reasoning & Continue.',
      retryable: false,
      model: GEMINI_CASE_MODEL,
      rawCode: parsed.rawCode,
      diagnostic,
    };
  }

  return {
    httpStatus: 500,
    userMessage:
      context === 'discuss'
        ? 'Unable to complete AI Consultant Review right now. Your written response is preserved—retry shortly or use Reveal Examiner Reasoning & Continue.'
        : context === 'generate-questions'
          ? 'Unable to generate ESENeph question drafts right now. Your inputs have been preserved—please retry.'
          : context === 'tutor'
            ? 'Unable to reach the AI Personal Tutor right now. Your typed question has been preserved—please click Retry.'
            : 'Unable to generate a new clinical case right now. All prebuilt clinical cases remain available below.',
    retryable: false,
    model: GEMINI_CASE_MODEL,
    rawCode: parsed.rawCode,
    diagnostic,
  };
}
