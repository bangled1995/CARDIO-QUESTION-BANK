import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
  assertCardiologyIsolation,
} from '../lib/cardiologyIsolation';
import {
  DEFAULT_ECG_VIEWER_PREFERENCES,
  type CardiologyEcgCaseRecord,
  type EcgLearnerCaseSummary,
  type EcgViewerPreferences,
  type EcgWaveformAssetV1,
  type EcgWaveformPayload,
} from '../types/ecg';

const MAX_WAVEFORM_CACHE_ENTRIES = 8;
const waveformCache = new Map<string, EcgWaveformPayload>();

/**
 * Bounded LRU cache for lazy-loaded external ECG waveform JSON assets.
 * Keeps browser memory strictly bounded on mobile & free-tier hosting.
 */
export function getCachedWaveform(assetRef: string): EcgWaveformPayload | null {
  const existing = waveformCache.get(assetRef);
  if (!existing) return null;
  waveformCache.delete(assetRef);
  waveformCache.set(assetRef, existing);
  return existing;
}

export function setCachedWaveform(assetRef: string, payload: EcgWaveformPayload): void {
  if (waveformCache.has(assetRef)) {
    waveformCache.delete(assetRef);
  } else if (waveformCache.size >= MAX_WAVEFORM_CACHE_ENTRIES) {
    const oldestKey = waveformCache.keys().next().value;
    if (oldestKey) waveformCache.delete(oldestKey);
  }
  waveformCache.set(assetRef, payload);
}

export function clearWaveformCache(): void {
  waveformCache.clear();
}

/**
 * Lazy-load an external or access-controlled opaque ECG waveform JSON asset.
 * Supports optional Firebase Bearer token for authorized specialist preview of unpublished pilot recordings.
 * Never makes any Gemini API calls.
 */
export async function loadExternalEcgWaveform(
  waveformAssetRef: string | undefined,
  signal?: AbortSignal,
  options?: { authToken?: string }
): Promise<EcgWaveformPayload | null> {
  if (!waveformAssetRef || !waveformAssetRef.trim()) return null;

  const trimmed = waveformAssetRef.trim();
  const cacheKey = options?.authToken ? `${trimmed}::auth` : trimmed;
  const cached = getCachedWaveform(cacheKey);
  if (cached) return cached;

  if (!trimmed.startsWith('https://') && !trimmed.startsWith('/')) {
    throw new Error('ECG waveform asset reference must use an HTTPS URL or local asset path.');
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };
  if (options?.authToken) {
    headers.Authorization = `Bearer ${options.authToken}`;
  }

  const response = await fetch(trimmed, { signal, headers });
  if (!response.ok) {
    if (response.status === 403) {
      throw new Error(
        'This clinical ECG recording is unpublished and awaiting specialist approval (HTTP 403).'
      );
    }
    throw new Error(`Unable to load ECG waveform asset (HTTP ${response.status}).`);
  }

  const parsed = (await response.json()) as Partial<
    Omit<EcgWaveformPayload, 'voltageUnits'> & Omit<EcgWaveformAssetV1, 'voltageUnits'>
  > & { voltageUnits?: string };
  if (
    !parsed ||
    typeof parsed.samplingFrequencyHz !== 'number' ||
    parsed.samplingFrequencyHz <= 0 ||
    !parsed.leads ||
    typeof parsed.leads !== 'object'
  ) {
    throw new Error('Loaded ECG waveform asset is missing valid sampling frequency or lead arrays.');
  }

  const normalized: EcgWaveformPayload = {
    id: parsed.assetId || parsed.id || trimmed,
    recordingCode: parsed.recordingCode || 'ECG-REC',
    samplingFrequencyHz: parsed.samplingFrequencyHz,
    durationSec: parsed.durationSec || 10,
    voltageUnits: parsed.voltageUnits === 'uV' ? 'uV' : 'mV',
    simultaneousAcquisition: parsed.simultaneousAcquisition !== false,
    leadNames: Array.isArray(parsed.leadNames) ? parsed.leadNames : [],
    originalLeadLabels: parsed.originalLeadLabels,
    leads: parsed.leads,
    schemaVersion: parsed.schemaVersion,
    datasetId: parsed.datasetId,
    signalQuality: parsed.signalQuality,
    isSimulatedTestFixture: Boolean(parsed.isSimulatedTestFixture),
    fixtureNotice: parsed.fixtureNotice,
  };

  setCachedWaveform(cacheKey, normalized);
  return normalized;
}

/**
 * Fetch published, specialist-validated learner-safe ECG cases from the server API.
 * Strictly returns ONLY published cases for learners (returns empty array while pilot cases await approval).
 */
export async function fetchPublishedLearnerEcgLibrary(options?: {
  authToken?: string;
  includeUnpublishedAdminPreview?: boolean;
}): Promise<{
  cases: EcgLearnerCaseSummary[];
  publishedCount: number;
  unpublishedPilotCount: number;
}> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (options?.authToken) {
    headers.Authorization = `Bearer ${options.authToken}`;
  }
  const queryStr = options?.includeUnpublishedAdminPreview ? '?includeUnpublished=true' : '';
  const response = await fetch(`/api/cardiology/ecg-cases${queryStr}`, { headers });
  if (!response.ok) {
    throw new Error(`Unable to fetch ECG Case Library (HTTP ${response.status}).`);
  }
  return (await response.json()) as {
    cases: EcgLearnerCaseSummary[];
    publishedCount: number;
    unpublishedPilotCount: number;
  };
}

/**
 * Fetch published, specialist-validated authentic ECG cases from isolated `cardio_ecg_cases`.
 * Bounded query (free-tier compatible) — never fetches unverified drafts for learners.
 */
export async function fetchPublishedCardiologyEcgCases(
  maxCases = 40
): Promise<CardiologyEcgCaseRecord[]> {
  assertCardiologyIsolation();
  const colRef = collection(db, CARDIOLOGY_COLLECTIONS.ecgCases);
  const q = query(
    colRef,
    where('published', '==', true),
    where('workflowStatus', '==', 'Published'),
    orderBy('updatedAt', 'desc'),
    limit(Math.min(60, Math.max(1, maxCases)))
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    ...(d.data() as CardiologyEcgCaseRecord),
    id: d.id,
  }));
}

/**
 * Local viewer preference persistence strictly inside Cardiology `cm_*` browser storage namespace.
 */
export function loadEcgViewerPreferences(): EcgViewerPreferences {
  try {
    const raw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.ecgViewerSettings);
    if (!raw) return DEFAULT_ECG_VIEWER_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<EcgViewerPreferences>;
    return {
      ...DEFAULT_ECG_VIEWER_PREFERENCES,
      ...parsed,
    };
  } catch {
    return DEFAULT_ECG_VIEWER_PREFERENCES;
  }
}

export function saveEcgViewerPreferences(prefs: EcgViewerPreferences): void {
  try {
    window.localStorage.setItem(
      CARDIOLOGY_STORAGE_KEYS.ecgViewerSettings,
      JSON.stringify(prefs)
    );
  } catch {
    // ignore storage quota errors gracefully
  }
}
