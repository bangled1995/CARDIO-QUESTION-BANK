/**
 * Cardiology Masterclass — Phase 7G: Bounded In-Memory Client Media Cache
 *
 * Prevents unbounded blob/ObjectURL accumulation across ECG, Echocardiography,
 * Coronary Angiography, CMR, and Cardiac CT viewers (especially critical on iOS Safari).
 * Strictly in-memory (ephemeral per tab), never stores sensitive question keys or auth tokens.
 */

interface MediaCacheEntry {
  key: string;
  objectUrl: string;
  byteSize: number;
  lastUsedMs: number;
}

export class BoundedClientMediaCache {
  private readonly maxEntries: number;
  private readonly maxBytes: number;
  private entries = new Map<string, MediaCacheEntry>();
  private totalBytes = 0;

  constructor(options?: { maxEntries?: number; maxBytes?: number }) {
    this.maxEntries = Math.max(4, options?.maxEntries ?? 32);
    this.maxBytes = Math.max(1024 * 1024, options?.maxBytes ?? 24 * 1024 * 1024);
  }

  get(key: string): string | null {
    const found = this.entries.get(key);
    if (!found) return null;
    found.lastUsedMs = Date.now();
    // Refresh insertion order for LRU eviction
    this.entries.delete(key);
    this.entries.set(key, found);
    return found.objectUrl;
  }

  set(key: string, objectUrl: string, byteSize: number): void {
    const safeBytes = Math.max(0, Number(byteSize) || 0);
    if (this.entries.has(key)) {
      this.delete(key);
    }

    this.entries.set(key, {
      key,
      objectUrl,
      byteSize: safeBytes,
      lastUsedMs: Date.now(),
    });
    this.totalBytes += safeBytes;
    this.evictIfNeeded();
  }

  delete(key: string): void {
    const existing = this.entries.get(key);
    if (!existing) return;
    this.entries.delete(key);
    this.totalBytes = Math.max(0, this.totalBytes - existing.byteSize);
    if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      try {
        URL.revokeObjectURL(existing.objectUrl);
      } catch {
        // Ignore revoke failure in non-browser test environments
      }
    }
  }

  clear(): void {
    for (const key of Array.from(this.entries.keys())) {
      this.delete(key);
    }
  }

  getStats(): { entryCount: number; totalBytes: number; maxEntries: number; maxBytes: number } {
    return {
      entryCount: this.entries.size,
      totalBytes: this.totalBytes,
      maxEntries: this.maxEntries,
      maxBytes: this.maxBytes,
    };
  }

  private evictIfNeeded(): void {
    while (this.entries.size > this.maxEntries || this.totalBytes > this.maxBytes) {
      const oldestKey = this.entries.keys().next().value;
      if (!oldestKey) break;
      this.delete(oldestKey);
    }
  }
}

export const cardiologyClientMediaCache = new BoundedClientMediaCache({
  maxEntries: 32,
  maxBytes: 24 * 1024 * 1024,
});
