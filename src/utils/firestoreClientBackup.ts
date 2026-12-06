import {
  Bytes,
  collection,
  documentId,
  DocumentReference,
  GeoPoint,
  getDocsFromServer,
  limit,
  orderBy,
  query,
  startAfter,
  Timestamp,
  type DocumentData,
  type Query,
  type QueryDocumentSnapshot,
  type QuerySnapshot,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { auth, BOOTSTRAPPED_ADMIN_EMAIL, db } from '../lib/firebase';

export const TOP_LEVEL_BACKUP_COLLECTIONS = [
  'questions',
  'admins',
  'guidelines',
  'trials',
  'clinicalCases',
  'uploadedDocuments',
  'questionImpactReviews',
  'evidenceSyncLogs',
  'adminNotifications',
  'users',
] as const;

export const USER_BACKUP_SUBCOLLECTIONS = [
  'attempts',
  'examSessions',
  'flashcardProgress',
  'flashcards',
  'flashcardReviews',
  'revisionPlans',
  'caseAttempts',
] as const;

export const BACKUP_LIMITATIONS_DISCLOSURE = [
  'Unknown subcollections outside the 10 documented top-level collections and 7 documented user subcollections are not discovered or exported by this Firebase Web SDK client export.',
  'Orphaned subcollections belonging to a UID without a parent /users/{uid} document cannot be discovered by listing /users.',
  'Firebase Storage binary files (such as uploaded PDFs stored outside Firestore metadata) are not included in this Firestore archive.',
  'Browser-local export only: archive files are generated in your browser memory and saved directly to your device, never uploaded to third-party services or written to the application server.',
  'Security notice: this backup may contain sensitive user profile, study, and examination records. Store the downloaded archive securely.',
] as const;

export const BACKUP_PAGE_SIZE = 100;

export interface SerializedFirestoreDoc {
  id: string;
  path: string;
  parentPath: string;
  data: Record<string, unknown>;
}

export interface BackupCollectionResult {
  collectionPath: string;
  scope: 'top-level' | 'user-subcollection';
  documentCount: number;
  pagesFetched: number;
  relativeFile: string;
  sha256: string;
  status: 'complete';
}

export interface BackupSkippedTarget {
  collectionPath: string;
  scope: 'top-level' | 'user-subcollection';
  reason: string;
}

export interface BackupErrorRecord {
  collectionPath: string;
  scope: 'top-level' | 'user-subcollection';
  code: string;
  message: string;
}

export interface BackupProgressSnapshot {
  phase: 'initializing' | 'top-level' | 'user-subcollections' | 'packaging' | 'complete' | 'incomplete' | 'cancelled';
  currentCollection: string | null;
  completedTargets: number;
  totalTargets: number;
  recordsExported: number;
  errors: BackupErrorRecord[];
  cancelled: boolean;
}

export interface BackupManifest {
  exportedAtIso: string;
  readOnly: true;
  source: 'firebase-web-client-sdk';
  projectId: string;
  firestoreDatabaseId: string;
  authenticatedAdmin: {
    email: string | null;
    uid: string;
    emailVerified: boolean;
  };
  backupComplete: boolean;
  cancelled: boolean;
  pageSize: number;
  summary: {
    totalTopLevelCollectionsRequired: number;
    topLevelCollectionsExported: number;
    discoveredUsersCount: number;
    totalTargetsExported: number;
    totalDocumentsExported: number;
    errorsCount: number;
    skippedCount: number;
  };
  recordCountsByCollection: Record<string, number>;
  recordCountsByTopLevelAndSubcollectionType: Record<string, number>;
  exported: BackupCollectionResult[];
  skippedOrNotExported: BackupSkippedTarget[];
  errors: BackupErrorRecord[];
  coverageDisclosures: string[];
}

export interface ClientFirestoreBackupOutput {
  manifest: BackupManifest;
  archiveBlob: Blob | null;
  archiveFilename: string;
  sha256SumsText: string;
}

export function isVerifiedPrimaryAdminUser(user: Pick<User, 'email' | 'emailVerified'> | null | undefined): boolean {
  if (!user || user.emailVerified !== true || !user.email) return false;
  return user.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();
}

export function serializeFirestoreValue(value: unknown): unknown {
  if (value === null || value === undefined) {
    return value ?? null;
  }
  if (value instanceof Timestamp) {
    return {
      __firestoreType: 'timestamp',
      seconds: value.seconds,
      nanoseconds: value.nanoseconds,
      iso: value.toDate().toISOString(),
    };
  }
  if (value instanceof DocumentReference) {
    return {
      __firestoreType: 'reference',
      path: value.path,
      id: value.id,
    };
  }
  if (value instanceof GeoPoint) {
    return {
      __firestoreType: 'geopoint',
      latitude: value.latitude,
      longitude: value.longitude,
    };
  }
  if (value instanceof Bytes) {
    return {
      __firestoreType: 'bytes',
      base64: value.toBase64(),
    };
  }
  if (value instanceof Date) {
    return {
      __firestoreType: 'date',
      iso: value.toISOString(),
    };
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      return {
        __firestoreType: 'number',
        value: String(value),
      };
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => serializeFirestoreValue(item));
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = serializeFirestoreValue(v);
      }
    }
    return out;
  }
  return value;
}

function serializeDocSnapshot(docSnap: QueryDocumentSnapshot): SerializedFirestoreDoc {
  return {
    id: docSnap.id,
    path: docSnap.ref.path,
    parentPath: docSnap.ref.parent.path,
    data: serializeFirestoreValue(docSnap.data()) as Record<string, unknown>,
  };
}

function sanitizePathSegment(segment: string): string {
  return segment.replace(/[^a-zA-Z0-9_-]/g, '_');
}

function extractFirestoreErrorCode(err: unknown): { code: string; message: string } {
  if (err && typeof err === 'object') {
    const rec = err as { code?: unknown; message?: unknown };
    const code = typeof rec.code === 'string' && rec.code ? rec.code : 'unknown';
    const message = typeof rec.message === 'string' && rec.message ? rec.message : String(err);
    return { code, message };
  }
  return { code: 'unknown', message: String(err) };
}

export function evaluateBackupCompleteness(params: {
  cancelled: boolean;
  discoveredUserIds: string[];
  usersCollectionSucceeded: boolean;
  exported: BackupCollectionResult[];
  skippedOrNotExported: BackupSkippedTarget[];
  errors: BackupErrorRecord[];
}): boolean {
  if (params.cancelled) return false;
  if (params.errors.length > 0) return false;
  if (params.skippedOrNotExported.length > 0) return false;
  if (!params.usersCollectionSucceeded) return false;

  const exportedSet = new Set(
    params.exported.filter((e) => e.status === 'complete').map((e) => e.collectionPath)
  );

  for (const col of TOP_LEVEL_BACKUP_COLLECTIONS) {
    if (!exportedSet.has(col)) return false;
  }

  for (const uid of params.discoveredUserIds) {
    for (const subcol of USER_BACKUP_SUBCOLLECTIONS) {
      if (!exportedSet.has(`users/${uid}/${subcol}`)) return false;
    }
  }

  return true;
}

// Pure TypeScript SHA-256 fallback when WebCrypto SubtleCrypto is unavailable
function sha256PureTs(data: Uint8Array): string {
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));

  const bitLen = data.length * 8;
  const paddedLen = Math.ceil((data.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(data);
  padded[data.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(7, w[i - 15]) ^ rotr(18, w[i - 15]) ^ (w[i - 15] >>> 3);
      const s1 = rotr(17, w[i - 2]) ^ rotr(19, w[i - 2]) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return Array.from(H)
    .map((x) => x.toString(16).padStart(8, '0'))
    .join('');
}

export async function sha256Hex(data: Uint8Array): Promise<string> {
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.subtle) {
    const copy = new Uint8Array(data.byteLength);
    copy.set(data);
    const digest = await globalThis.crypto.subtle.digest('SHA-256', copy.buffer);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return sha256PureTs(data);
}

// Standard IEEE 802.3 CRC-32 for PKZIP
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let j = 0; j < 8; j += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export interface ZipEntryInput {
  path: string;
  bytes: Uint8Array;
}

/**
 * Builds a valid PKZIP 2.0 STORE (uncompressed) archive Blob compatible with
 * Windows File Explorer, macOS Finder, and standard unzip utilities.
 */
export function buildStoreZipArchive(entries: ZipEntryInput[], modifiedAt = new Date()): Blob {
  const encoder = new TextEncoder();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  const dosTime =
    ((modifiedAt.getHours() & 0x1f) << 11) |
    ((modifiedAt.getMinutes() & 0x3f) << 5) |
    ((modifiedAt.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((Math.max(1980, modifiedAt.getFullYear()) - 1980) & 0x7f) << 9) |
    (((modifiedAt.getMonth() + 1) & 0x0f) << 5) |
    (modifiedAt.getDate() & 0x1f);

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.path.replace(/^\/+/, ''));
    const fileCrc = crc32(entry.bytes);
    const size = entry.bytes.length;

    // Local File Header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true); // local file header signature
    lv.setUint16(4, 20, true); // version needed to extract (2.0)
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // compression method: 0 = STORE
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, fileCrc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true); // extra field length
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, entry.bytes);

    // Central Directory Header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true); // central file header signature
    cv.setUint16(4, 20, true); // version made by
    cv.setUint16(6, 20, true); // version needed to extract
    cv.setUint16(8, 0x0800, true); // UTF-8 filename flag
    cv.setUint16(10, 0, true); // compression method: 0 = STORE
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, fileCrc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true); // extra field length
    cv.setUint16(32, 0, true); // file comment length
    cv.setUint16(34, 0, true); // disk number start
    cv.setUint16(36, 0, true); // internal file attributes
    cv.setUint32(38, 0, true); // external file attributes
    cv.setUint32(42, offset, true); // relative offset of local header
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + size;
  }

  let centralDirSize = 0;
  for (const part of centralParts) {
    centralDirSize += part.length;
  }

  // End of Central Directory (22 bytes)
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true); // end of central dir signature
  ev.setUint16(4, 0, true); // number of this disk
  ev.setUint16(6, 0, true); // disk where central directory starts
  ev.setUint16(8, entries.length, true); // entries on this disk
  ev.setUint16(10, entries.length, true); // total entries
  ev.setUint32(12, centralDirSize, true); // size of central directory
  ev.setUint32(16, offset, true); // offset of start of central directory
  ev.setUint16(20, 0, true); // comment length

  const blobParts: BlobPart[] = [
    ...localParts.map((u) => {
      const copy = new Uint8Array(u.byteLength);
      copy.set(u);
      return copy.buffer;
    }),
    ...centralParts.map((u) => {
      const copy = new Uint8Array(u.byteLength);
      copy.set(u);
      return copy.buffer;
    }),
    eocd.buffer,
  ];
  return new Blob(blobParts, { type: 'application/zip' });
}

class BackupCancelledError extends Error {
  constructor() {
    super('Export cancelled by administrator.');
    this.name = 'BackupCancelledError';
  }
}

async function fetchPaginatedCollectionSequential(params: {
  pathSegments: string[];
  signal: AbortSignal;
  onPageFetched: (docsCountSoFar: number) => void;
}): Promise<{ documents: SerializedFirestoreDoc[]; pagesFetched: number }> {
  const docs: SerializedFirestoreDoc[] = [];
  let lastDoc: QueryDocumentSnapshot | null = null;
  let pagesFetched = 0;

  const colRef = collection(db, params.pathSegments[0], ...params.pathSegments.slice(1));

  while (true) {
    if (params.signal.aborted) {
      throw new BackupCancelledError();
    }

    const q: Query<DocumentData> = lastDoc
      ? query(colRef, orderBy(documentId()), startAfter(lastDoc), limit(BACKUP_PAGE_SIZE))
      : query(colRef, orderBy(documentId()), limit(BACKUP_PAGE_SIZE));

    const snap: QuerySnapshot<DocumentData> = await getDocsFromServer(q);

    if (params.signal.aborted) {
      throw new BackupCancelledError();
    }

    pagesFetched += 1;
    for (const docSnap of snap.docs) {
      docs.push(serializeDocSnapshot(docSnap));
    }

    params.onPageFetched(docs.length);

    if (snap.docs.length < BACKUP_PAGE_SIZE) {
      break;
    }
    lastDoc = snap.docs[snap.docs.length - 1];
  }

  return { documents: docs, pagesFetched };
}

export async function runClientFirestoreBackup(params: {
  signal: AbortSignal;
  onProgress: (progress: BackupProgressSnapshot) => void;
}): Promise<ClientFirestoreBackupOutput> {
  const currentUser = auth.currentUser;
  if (!isVerifiedPrimaryAdminUser(currentUser) || !currentUser) {
    throw new Error(
      `Verified primary administrator (${BOOTSTRAPPED_ADMIN_EMAIL}) sign-in is required to export Firestore data.`
    );
  }

  const encoder = new TextEncoder();
  const exportedAt = new Date();
  const exported: BackupCollectionResult[] = [];
  const skippedOrNotExported: BackupSkippedTarget[] = [];
  const errors: BackupErrorRecord[] = [];
  const zipEntries: ZipEntryInput[] = [];
  const checksumLines: string[] = [];

  const discoveredUserIds: string[] = [];
  let usersCollectionSucceeded = false;
  let recordsExported = 0;
  let completedTargets = 0;
  let totalTargets = TOP_LEVEL_BACKUP_COLLECTIONS.length;
  let cancelled = false;

  const emitProgress = (
    phase: BackupProgressSnapshot['phase'],
    currentCollection: string | null
  ) => {
    params.onProgress({
      phase,
      currentCollection,
      completedTargets,
      totalTargets,
      recordsExported,
      errors: [...errors],
      cancelled,
    });
  };

  emitProgress('initializing', null);

  // 1. Sequentially export all 10 top-level collections
  for (let idx = 0; idx < TOP_LEVEL_BACKUP_COLLECTIONS.length; idx += 1) {
    const col = TOP_LEVEL_BACKUP_COLLECTIONS[idx];
    if (params.signal.aborted) {
      cancelled = true;
      for (const remainingCol of TOP_LEVEL_BACKUP_COLLECTIONS.slice(idx)) {
        skippedOrNotExported.push({
          collectionPath: remainingCol,
          scope: 'top-level',
          reason: 'Export cancelled by administrator before this collection was scanned.',
        });
      }
      break;
    }

    emitProgress('top-level', col);

    try {
      const result = await fetchPaginatedCollectionSequential({
        pathSegments: [col],
        signal: params.signal,
        onPageFetched: (inCollectionCount) => {
          params.onProgress({
            phase: 'top-level',
            currentCollection: `${col} (${inCollectionCount} docs read)`,
            completedTargets,
            totalTargets,
            recordsExported: recordsExported + inCollectionCount,
            errors: [...errors],
            cancelled: false,
          });
        },
      });

      recordsExported += result.documents.length;
      completedTargets += 1;

      if (col === 'users') {
        usersCollectionSucceeded = true;
        for (const u of result.documents) {
          if (u.id) discoveredUserIds.push(u.id);
        }
        totalTargets =
          TOP_LEVEL_BACKUP_COLLECTIONS.length +
          discoveredUserIds.length * USER_BACKUP_SUBCOLLECTIONS.length;
      }

      const relativeFile = `collections/${col}.json`;
      const jsonText = JSON.stringify(
        {
          exportedAtIso: new Date().toISOString(),
          projectId: firebaseConfig.projectId,
          firestoreDatabaseId: firebaseConfig.firestoreDatabaseId,
          collectionPath: col,
          documentCount: result.documents.length,
          pagesFetched: result.pagesFetched,
          documents: result.documents,
        },
        null,
        2
      );
      const bytes = encoder.encode(jsonText);
      const sha256 = await sha256Hex(bytes);

      zipEntries.push({ path: relativeFile, bytes });
      checksumLines.push(`${sha256}  ${relativeFile}`);
      exported.push({
        collectionPath: col,
        scope: 'top-level',
        documentCount: result.documents.length,
        pagesFetched: result.pagesFetched,
        relativeFile,
        sha256,
        status: 'complete',
      });
    } catch (err) {
      if (err instanceof BackupCancelledError || params.signal.aborted) {
        cancelled = true;
        for (const remainingCol of TOP_LEVEL_BACKUP_COLLECTIONS.slice(idx)) {
          skippedOrNotExported.push({
            collectionPath: remainingCol,
            scope: 'top-level',
            reason: 'Export cancelled by administrator.',
          });
        }
        break;
      }
      const { code, message } = extractFirestoreErrorCode(err);
      errors.push({
        collectionPath: col,
        scope: 'top-level',
        code,
        message,
      });
      completedTargets += 1;
    }
  }

  // 2. Sequentially export all 7 subcollections for each discovered user
  if (cancelled) {
    skippedOrNotExported.push({
      collectionPath: 'users/{userId}/*',
      scope: 'user-subcollection',
      reason: 'Export cancelled by administrator before user subcollections completed.',
    });
  } else if (!usersCollectionSucceeded) {
    skippedOrNotExported.push({
      collectionPath: 'users/{userId}/*',
      scope: 'user-subcollection',
      reason: 'Parent "users" collection failed to export; user IDs could not be enumerated.',
    });
  } else {
    outerUserLoop: for (let uIdx = 0; uIdx < discoveredUserIds.length; uIdx += 1) {
      const uid = discoveredUserIds[uIdx];
      const safeUid = sanitizePathSegment(uid);

      for (let sIdx = 0; sIdx < USER_BACKUP_SUBCOLLECTIONS.length; sIdx += 1) {
        const subcol = USER_BACKUP_SUBCOLLECTIONS[sIdx];
        const targetPath = `users/${uid}/${subcol}`;

        if (params.signal.aborted) {
          cancelled = true;
          for (const remSub of USER_BACKUP_SUBCOLLECTIONS.slice(sIdx)) {
            skippedOrNotExported.push({
              collectionPath: `users/${uid}/${remSub}`,
              scope: 'user-subcollection',
              reason: 'Export cancelled by administrator.',
            });
          }
          for (const remUid of discoveredUserIds.slice(uIdx + 1)) {
            for (const remSub of USER_BACKUP_SUBCOLLECTIONS) {
              skippedOrNotExported.push({
                collectionPath: `users/${remUid}/${remSub}`,
                scope: 'user-subcollection',
                reason: 'Export cancelled by administrator.',
              });
            }
          }
          break outerUserLoop;
        }

        emitProgress('user-subcollections', targetPath);

        try {
          const result = await fetchPaginatedCollectionSequential({
            pathSegments: ['users', uid, subcol],
            signal: params.signal,
            onPageFetched: (inCollectionCount) => {
              params.onProgress({
                phase: 'user-subcollections',
                currentCollection: `${targetPath} (${inCollectionCount} docs read)`,
                completedTargets,
                totalTargets,
                recordsExported: recordsExported + inCollectionCount,
                errors: [...errors],
                cancelled: false,
              });
            },
          });

          recordsExported += result.documents.length;
          completedTargets += 1;

          const relativeFile = `users/${safeUid}/${subcol}.json`;
          const jsonText = JSON.stringify(
            {
              exportedAtIso: new Date().toISOString(),
              projectId: firebaseConfig.projectId,
              firestoreDatabaseId: firebaseConfig.firestoreDatabaseId,
              userId: uid,
              parentPath: `users/${uid}`,
              collectionPath: targetPath,
              documentCount: result.documents.length,
              pagesFetched: result.pagesFetched,
              documents: result.documents,
            },
            null,
            2
          );
          const bytes = encoder.encode(jsonText);
          const sha256 = await sha256Hex(bytes);

          zipEntries.push({ path: relativeFile, bytes });
          checksumLines.push(`${sha256}  ${relativeFile}`);
          exported.push({
            collectionPath: targetPath,
            scope: 'user-subcollection',
            documentCount: result.documents.length,
            pagesFetched: result.pagesFetched,
            relativeFile,
            sha256,
            status: 'complete',
          });
        } catch (err) {
          if (err instanceof BackupCancelledError || params.signal.aborted) {
            cancelled = true;
            for (const remSub of USER_BACKUP_SUBCOLLECTIONS.slice(sIdx)) {
              skippedOrNotExported.push({
                collectionPath: `users/${uid}/${remSub}`,
                scope: 'user-subcollection',
                reason: 'Export cancelled by administrator.',
              });
            }
            for (const remUid of discoveredUserIds.slice(uIdx + 1)) {
              for (const remSub of USER_BACKUP_SUBCOLLECTIONS) {
                skippedOrNotExported.push({
                  collectionPath: `users/${remUid}/${remSub}`,
                  scope: 'user-subcollection',
                  reason: 'Export cancelled by administrator.',
                });
              }
            }
            break outerUserLoop;
          }
          const { code, message } = extractFirestoreErrorCode(err);
          errors.push({
            collectionPath: targetPath,
            scope: 'user-subcollection',
            code,
            message,
          });
          completedTargets += 1;
        }
      }
    }
  }

  const backupComplete = evaluateBackupCompleteness({
    cancelled,
    discoveredUserIds,
    usersCollectionSucceeded,
    exported,
    skippedOrNotExported,
    errors,
  });

  const recordCountsByCollection: Record<string, number> = {};
  const recordCountsByTopLevelAndSubcollectionType: Record<string, number> = {};

  for (const col of TOP_LEVEL_BACKUP_COLLECTIONS) {
    recordCountsByTopLevelAndSubcollectionType[col] = 0;
  }
  for (const subcol of USER_BACKUP_SUBCOLLECTIONS) {
    recordCountsByTopLevelAndSubcollectionType[`users/*/${subcol}`] = 0;
  }

  for (const item of exported) {
    recordCountsByCollection[item.collectionPath] = item.documentCount;
    if (item.scope === 'top-level') {
      recordCountsByTopLevelAndSubcollectionType[item.collectionPath] = item.documentCount;
    } else {
      const subName = item.collectionPath.split('/').pop() || '';
      const bucket = `users/*/${subName}`;
      recordCountsByTopLevelAndSubcollectionType[bucket] =
        (recordCountsByTopLevelAndSubcollectionType[bucket] || 0) + item.documentCount;
    }
  }

  const manifest: BackupManifest = {
    exportedAtIso: exportedAt.toISOString(),
    readOnly: true,
    source: 'firebase-web-client-sdk',
    projectId: firebaseConfig.projectId,
    firestoreDatabaseId: firebaseConfig.firestoreDatabaseId,
    authenticatedAdmin: {
      email: currentUser.email,
      uid: currentUser.uid,
      emailVerified: currentUser.emailVerified,
    },
    backupComplete,
    cancelled,
    pageSize: BACKUP_PAGE_SIZE,
    summary: {
      totalTopLevelCollectionsRequired: TOP_LEVEL_BACKUP_COLLECTIONS.length,
      topLevelCollectionsExported: exported.filter((e) => e.scope === 'top-level').length,
      discoveredUsersCount: discoveredUserIds.length,
      totalTargetsExported: exported.length,
      totalDocumentsExported: recordsExported,
      errorsCount: errors.length,
      skippedCount: skippedOrNotExported.length,
    },
    recordCountsByCollection,
    recordCountsByTopLevelAndSubcollectionType,
    exported,
    skippedOrNotExported,
    errors,
    coverageDisclosures: [...BACKUP_LIMITATIONS_DISCLOSURE],
  };

  const stamp = exportedAt.toISOString().replace(/[:.]/g, '-');
  const archiveFilename = backupComplete
    ? `nephrology-masterclass-firestore-backup-${stamp}.zip`
    : `nephrology-masterclass-firestore-backup-INCOMPLETE-${stamp}.zip`;

  if (cancelled) {
    emitProgress('cancelled', null);
    return {
      manifest,
      archiveBlob: null,
      archiveFilename,
      sha256SumsText: '',
    };
  }

  emitProgress('packaging', 'export-manifest.json');

  const manifestBytes = encoder.encode(JSON.stringify(manifest, null, 2));
  const manifestSha = await sha256Hex(manifestBytes);
  zipEntries.push({ path: 'export-manifest.json', bytes: manifestBytes });
  checksumLines.push(`${manifestSha}  export-manifest.json`);

  const sha256SumsText = checksumLines.join('\n') + '\n';
  const shaFileBytes = encoder.encode(sha256SumsText);
  zipEntries.push({ path: 'SHA256SUMS.txt', bytes: shaFileBytes });

  const archiveBlob = buildStoreZipArchive(zipEntries, exportedAt);
  emitProgress(backupComplete ? 'complete' : 'incomplete', null);

  return {
    manifest,
    archiveBlob,
    archiveFilename,
    sha256SumsText,
  };
}
