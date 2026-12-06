import type { EchoMediaCacheStats } from '../types/echo';

/**
 * Cardiology Masterclass — Phase 4A Bounded LRU Media Loader & Object-URL Cache
 *
 * Designed for free-tier sustainability and mobile memory hygiene:
 * - Lazy loads active clips on demand (never bulk-preloads the full library)
 * - Enforces strict entry count & byte budget bounds with LRU eviction
 * - Cancels in-flight fetches cleanly via AbortController on case switch/unmount
 * - Revokes created Blob Object URLs automatically on eviction, clear, or disposal
 */

interface CacheEntry {
  key: string;
  objectUrl: string;
  sizeBytes: number;
  mimeType: string;
  lastAccessedAt: number;
}

export interface EchoMediaLoadOptions {
  authToken?: string;
  signal?: AbortSignal;
}

export class EchoMediaLruCache {
  private readonly maxEntries: number;
  private readonly maxBytes: number;
  private readonly entries = new Map<string, CacheEntry>();
  private readonly activeControllers = new Map<string, AbortController>();
  private totalBytes = 0;
  private revokedCount = 0;
  private readonly revokeFn: (url: string) => void;
  private readonly createUrlFn: (blob: Blob) => string;

  constructor(options?: {
    maxEntries?: number;
    maxBytes?: number;
    createObjectURL?: (blob: Blob) => string;
    revokeObjectURL?: (url: string) => void;
  }) {
    this.maxEntries = Math.max(1, options?.maxEntries ?? 12);
    this.maxBytes = Math.max(1024, options?.maxBytes ?? 48 * 1024 * 1024);
    this.createUrlFn =
      options?.createObjectURL ??
      ((blob: Blob) => {
        if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
          return URL.createObjectURL(blob);
        }
        return `blob:echo-memory-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      });
    this.revokeFn =
      options?.revokeObjectURL ??
      ((url: string) => {
        if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
          URL.revokeObjectURL(url);
        }
      });
  }

  get(key: string): string | null {
    const existing = this.entries.get(key);
    if (!existing) return null;
    // Refresh LRU order
    this.entries.delete(key);
    existing.lastAccessedAt = Date.now();
    this.entries.set(key, existing);
    return existing.objectUrl;
  }

  putBlob(key: string, blob: Blob): string {
    const existing = this.entries.get(key);
    if (existing) {
      this.evictKey(key);
    }

    const sizeBytes = Math.max(0, blob.size || 0);
    const objectUrl = this.createUrlFn(blob);

    // Evict oldest entries while over budget
    while (
      this.entries.size >= this.maxEntries ||
      (this.totalBytes + sizeBytes > this.maxBytes && this.entries.size > 0)
    ) {
      const oldestKey = this.entries.keys().next().value;
      if (!oldestKey) break;
      this.evictKey(oldestKey);
    }

    this.entries.set(key, {
      key,
      objectUrl,
      sizeBytes,
      mimeType: blob.type || 'application/octet-stream',
      lastAccessedAt: Date.now(),
    });
    this.totalBytes += sizeBytes;
    return objectUrl;
  }

  async loadAssetUrl(
    key: string,
    sourceUrl: string,
    options?: EchoMediaLoadOptions
  ): Promise<string> {
    // Pass data URLs (e.g., deterministic SVG software test fixtures) straight through without blob overhead
    if (sourceUrl.startsWith('data:')) {
      return sourceUrl;
    }

    const cached = this.get(key);
    if (cached) return cached;

    // Abort any prior in-flight load for the same key
    this.abortLoad(key);
    const controller = new AbortController();
    this.activeControllers.set(key, controller);

    const onExternalAbort = () => controller.abort();
    options?.signal?.addEventListener('abort', onExternalAbort, { once: true });

    try {
      const headers: Record<string, string> = {};
      if (options?.authToken) {
        headers.Authorization = `Bearer ${options.authToken}`;
      }
      const res = await fetch(sourceUrl, {
        headers,
        signal: controller.signal,
      });

      if (res.status === 403 || res.status === 401) {
        throw new Error(
          'Access denied: this echocardiography media asset is unpublished or requires specialist authorisation.'
        );
      }
      if (res.status === 404) {
        throw new Error('Echocardiography media asset could not be found on the server.');
      }
      if (!res.ok) {
        throw new Error(`Unable to load echocardiography media (HTTP ${res.status}).`);
      }

      const blob = await res.blob();
      return this.putBlob(key, blob);
    } finally {
      options?.signal?.removeEventListener('abort', onExternalAbort);
      if (this.activeControllers.get(key) === controller) {
        this.activeControllers.delete(key);
      }
    }
  }

  abortLoad(key: string): void {
    const controller = this.activeControllers.get(key);
    if (controller) {
      controller.abort();
      this.activeControllers.delete(key);
    }
  }

  abortAllLoads(): void {
    for (const controller of this.activeControllers.values()) {
      controller.abort();
    }
    this.activeControllers.clear();
  }

  evictKey(key: string): boolean {
    const existing = this.entries.get(key);
    if (!existing) return false;
    this.entries.delete(key);
    this.totalBytes = Math.max(0, this.totalBytes - existing.sizeBytes);
    this.revokeFn(existing.objectUrl);
    this.revokedCount += 1;
    return true;
  }

  clear(): void {
    this.abortAllLoads();
    for (const entry of this.entries.values()) {
      this.revokeFn(entry.objectUrl);
      this.revokedCount += 1;
    }
    this.entries.clear();
    this.totalBytes = 0;
  }

  getStats(): EchoMediaCacheStats {
    return {
      entryCount: this.entries.size,
      maxEntries: this.maxEntries,
      estimatedBytes: this.totalBytes,
      maxBytes: this.maxBytes,
      revokedCount: this.revokedCount,
    };
  }
}

export const echoMediaCache = new EchoMediaLruCache({
  maxEntries: 12,
  maxBytes: 48 * 1024 * 1024,
});
