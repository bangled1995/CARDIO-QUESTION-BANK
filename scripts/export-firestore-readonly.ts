import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId: string;
}

interface FirestoreDocument {
  name?: string;
  fields?: Record<string, unknown>;
  createTime?: string;
  updateTime?: string;
  [key: string]: unknown;
}

interface FirestoreListResponse {
  documents?: FirestoreDocument[];
  nextPageToken?: string;
}

interface TokenClaimsSummary {
  email?: string;
  emailVerified?: boolean;
  uid?: string;
  expiresAtIso?: string;
  isExpired: boolean;
}

interface ExportedTargetRecord {
  path: string;
  scope: 'top-level' | 'user-subcollection';
  documentCount: number;
  pagesFetched: number;
  relativeFile: string;
  sha256: string;
}

interface SkippedTargetRecord {
  path: string;
  scope: 'top-level' | 'user-subcollection';
  reason: string;
}

interface PermissionErrorRecord {
  path: string;
  scope: 'top-level' | 'user-subcollection';
  httpStatus: number;
  message: string;
}

interface RequestFailureRecord {
  path: string;
  scope: 'top-level' | 'user-subcollection';
  httpStatus?: number;
  message: string;
}

interface CheckpointState {
  version: 1;
  createdAtIso: string;
  updatedAtIso: string;
  projectId: string;
  firestoreDatabaseId: string;
  completed: Record<string, ExportedTargetRecord>;
  inProgressPage?: {
    targetPath: string;
    nextPageToken: string;
    pagesFetched: number;
    documents: FirestoreDocument[];
  };
}

export const BOOTSTRAPPED_ADMIN_EMAIL = 'bangled1995@gmail.com';

export const DEFAULT_TOP_LEVEL_COLLECTIONS = [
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

export const DEFAULT_USER_SUBCOLLECTIONS = [
  'attempts',
  'examSessions',
  'flashcardProgress',
  'flashcards',
  'flashcardReviews',
  'revisionPlans',
  'caseAttempts',
] as const;

const KNOWN_LIMITATIONS = [
  'GET-only Firestore REST mode cannot call POST :listCollectionIds; only documented schema collections/subcollections are queried.',
  'User subcollections under a UID that has no parent /users/{uid} document cannot be discovered by listing /users.',
  'Any non-schema collections outside firestore.rules are blocked by default-deny rules (allow read, write: if false).',
];

function parseCsvNames(raw: string): string[] {
  return Array.from(
    new Set(
      raw
        .split(',')
        .map((c) => c.trim())
        .filter((c) => /^[a-zA-Z0-9_-]+$/.test(c))
    )
  );
}

function parseCliArgs(argv: string[]): {
  confirmed: boolean;
  collections: string[];
  customCollections: boolean;
  userSubcollections: string[];
  customUserSubcollections: boolean;
  skipUserSubcollections: boolean;
  tokenFile?: string;
  resumeDir?: string;
} {
  let confirmed = false;
  let tokenFile: string | undefined;
  let resumeDir: string | undefined;
  let collections: string[] = [...DEFAULT_TOP_LEVEL_COLLECTIONS];
  let customCollections = false;
  let userSubcollections: string[] = [...DEFAULT_USER_SUBCOLLECTIONS];
  let customUserSubcollections = false;
  let skipUserSubcollections = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--confirm-readonly-export') {
      confirmed = true;
    } else if (arg === '--collections' && argv[i + 1]) {
      collections = parseCsvNames(argv[i + 1]);
      customCollections = true;
      i += 1;
    } else if (arg === '--user-subcollections' && argv[i + 1]) {
      userSubcollections = parseCsvNames(argv[i + 1]);
      customUserSubcollections = true;
      i += 1;
    } else if (arg === '--skip-user-subcollections') {
      skipUserSubcollections = true;
    } else if (arg === '--token-file' && argv[i + 1]) {
      tokenFile = argv[i + 1];
      i += 1;
    } else if (arg === '--resume-dir' && argv[i + 1]) {
      resumeDir = argv[i + 1];
      i += 1;
    }
  }

  return {
    confirmed,
    collections,
    customCollections,
    userSubcollections,
    customUserSubcollections,
    skipUserSubcollections,
    tokenFile,
    resumeDir,
  };
}

function scrubSecret(text: string, secret: string): string {
  if (!secret) return text;
  return text.split(secret).join('[REDACTED]');
}

function resolveToken(tokenFile?: string): string {
  const fromEnv = (process.env.FIREBASE_ID_TOKEN || '').trim();
  if (fromEnv) return fromEnv;

  if (tokenFile) {
    const resolved = path.isAbsolute(tokenFile)
      ? tokenFile
      : path.resolve(process.cwd(), tokenFile);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Token file not found: ${tokenFile}`);
    }
    const content = fs.readFileSync(resolved, 'utf8').trim();
    if (content) return content;
  }

  throw new Error(
    'No Firebase ID token supplied. Set FIREBASE_ID_TOKEN in your shell environment or pass --token-file <path>.'
  );
}

function inspectJwtClaims(idToken: string): TokenClaimsSummary {
  const parts = idToken.split('.');
  if (parts.length !== 3) {
    throw new Error('Supplied Firebase ID token is not a valid JWT (expected 3 segments).');
  }
  try {
    const payloadJson = Buffer.from(parts[1], 'base64url').toString('utf8');
    const claims = JSON.parse(payloadJson) as {
      email?: unknown;
      email_verified?: unknown;
      user_id?: unknown;
      sub?: unknown;
      exp?: unknown;
    };
    const expSec = typeof claims.exp === 'number' ? claims.exp : undefined;
    const isExpired = expSec !== undefined ? expSec * 1000 <= Date.now() : false;
    return {
      email: typeof claims.email === 'string' ? claims.email : undefined,
      emailVerified: typeof claims.email_verified === 'boolean' ? claims.email_verified : undefined,
      uid:
        typeof claims.user_id === 'string'
          ? claims.user_id
          : typeof claims.sub === 'string'
            ? claims.sub
            : undefined,
      expiresAtIso: expSec !== undefined ? new Date(expSec * 1000).toISOString() : undefined,
      isExpired,
    };
  } catch {
    throw new Error('Unable to parse JWT payload from supplied Firebase ID token.');
  }
}

function resolveOrCreateExportDir(rootDir: string, now: Date, resumeDir?: string): string {
  const backupsRoot = path.resolve(rootDir, 'backups');
  fs.mkdirSync(backupsRoot, { recursive: true });

  if (resumeDir) {
    const resolved = path.resolve(rootDir, resumeDir);
    const relative = path.relative(backupsRoot, resolved);
    if (relative.startsWith('..') || path.isAbsolute(relative)) {
      throw new Error('--resume-dir must resolve inside the backups/ directory.');
    }
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) {
      throw new Error(`Resume directory does not exist: ${resumeDir}`);
    }
    return resolved;
  }

  const stamp = now.toISOString().replace(/[:.]/g, '-');
  let candidate = path.join(backupsRoot, `firestore-readonly-export-${stamp}`);
  let suffix = 1;
  while (fs.existsSync(candidate)) {
    candidate = path.join(
      backupsRoot,
      `firestore-readonly-export-${stamp}-${String(suffix).padStart(2, '0')}`
    );
    suffix += 1;
  }
  fs.mkdirSync(candidate, { recursive: false });
  return candidate;
}

function sha256Buffer(buf: Buffer): string {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function extractDocId(docName: unknown): string | null {
  if (typeof docName !== 'string' || !docName) return null;
  const segments = docName.split('/').filter(Boolean);
  return segments.length > 0 ? segments[segments.length - 1] : null;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class FirestoreHttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function firestoreGetReadOnly(url: string, idToken: string): Promise<FirestoreListResponse> {
  const requestInit: RequestInit = {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    signal: AbortSignal.timeout(20000),
  };

  if (requestInit.method !== 'GET') {
    throw new Error('Safety guard triggered: only HTTP GET requests are allowed.');
  }

  const maxAttempts = 3;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const res = await fetch(url, requestInit);
      if (res.ok) {
        return (await res.json()) as FirestoreListResponse;
      }

      const rawText = await res.text().catch(() => '');
      const cleanText = scrubSecret(rawText, idToken).slice(0, 300);

      // Retry only transient rate-limit / 5xx responses on idempotent GET
      if ((res.status === 429 || res.status >= 500) && attempt < maxAttempts) {
        await sleep(attempt * 800);
        continue;
      }

      throw new FirestoreHttpError(res.status, `HTTP ${res.status}: ${cleanText}`);
    } catch (err) {
      if (err instanceof FirestoreHttpError) {
        throw err;
      }
      lastError = err;
      if (attempt < maxAttempts) {
        await sleep(attempt * 800);
        continue;
      }
    }
  }

  const msg = lastError instanceof Error ? lastError.message : String(lastError);
  throw new Error(scrubSecret(msg, idToken));
}

async function fetchCollectionPathReadOnly(params: {
  projectId: string;
  databaseId: string;
  documentPathSegments: string[];
  idToken: string;
  initialState?: {
    nextPageToken: string;
    pagesFetched: number;
    documents: FirestoreDocument[];
  };
  onPageProgress?: (progress: {
    nextPageToken: string;
    pagesFetched: number;
    documents: FirestoreDocument[];
  }) => void;
}): Promise<{ documents: FirestoreDocument[]; pagesFetched: number }> {
  const docs: FirestoreDocument[] = params.initialState
    ? [...params.initialState.documents]
    : [];
  let pageToken: string | undefined = params.initialState?.nextPageToken;
  let pagesFetched = params.initialState?.pagesFetched ?? 0;

  const encodedPath = params.documentPathSegments.map((seg) => encodeURIComponent(seg)).join('/');

  do {
    const url = new URL(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
        params.projectId
      )}/databases/${encodeURIComponent(params.databaseId)}/documents/${encodedPath}`
    );
    url.searchParams.set('pageSize', '100');
    if (pageToken) {
      url.searchParams.set('pageToken', pageToken);
    }

    const json = await firestoreGetReadOnly(url.toString(), params.idToken);
    pagesFetched += 1;
    if (Array.isArray(json.documents)) {
      docs.push(...json.documents);
    }
    pageToken = json.nextPageToken;
    if (pageToken && params.onPageProgress) {
      params.onPageProgress({
        nextPageToken: pageToken,
        pagesFetched,
        documents: docs,
      });
    }
  } while (pageToken);

  return { documents: docs, pagesFetched };
}

function writeCheckpoint(exportDir: string, checkpoint: CheckpointState): void {
  checkpoint.updatedAtIso = new Date().toISOString();
  fs.writeFileSync(
    path.join(exportDir, '_checkpoint.json'),
    JSON.stringify(checkpoint, null, 2),
    'utf8'
  );
}

function loadOrInitCheckpoint(
  exportDir: string,
  now: Date,
  config: FirebaseAppletConfig
): CheckpointState {
  const cpPath = path.join(exportDir, '_checkpoint.json');
  if (fs.existsSync(cpPath)) {
    const parsed = JSON.parse(fs.readFileSync(cpPath, 'utf8')) as CheckpointState;
    if (
      parsed.projectId !== config.projectId ||
      parsed.firestoreDatabaseId !== config.firestoreDatabaseId
    ) {
      throw new Error(
        'Resume directory checkpoint belongs to a different Firebase project or Firestore database.'
      );
    }
    return parsed;
  }
  return {
    version: 1,
    createdAtIso: now.toISOString(),
    updatedAtIso: now.toISOString(),
    projectId: config.projectId,
    firestoreDatabaseId: config.firestoreDatabaseId,
    completed: {},
  };
}

function verifyExistingRecord(exportDir: string, record?: ExportedTargetRecord): boolean {
  if (!record) return false;
  const fullPath = path.join(exportDir, record.relativeFile);
  if (!fs.existsSync(fullPath)) return false;
  const buf = fs.readFileSync(fullPath);
  return sha256Buffer(buf) === record.sha256;
}

function sanitizeUidForFilename(uid: string): string {
  const safe = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
  if (safe === uid) return safe;
  const shortHash = crypto.createHash('sha256').update(uid).digest('hex').slice(0, 8);
  return `${safe}_${shortHash}`;
}

function printUnconfirmedUsage(): void {
  console.log('Read-only Firestore export requires explicit opt-in.');
  console.log('No network calls, directory creation, or credential checks were performed.');
  console.log('');
  console.log(`Default top-level collections (${DEFAULT_TOP_LEVEL_COLLECTIONS.length}):`);
  console.log(`  ${DEFAULT_TOP_LEVEL_COLLECTIONS.join(', ')}`);
  console.log(`Default user subcollections (${DEFAULT_USER_SUBCOLLECTIONS.length}):`);
  console.log(`  ${DEFAULT_USER_SUBCOLLECTIONS.join(', ')}`);
  console.log('');
  console.log('Recommended secure usage (primary bootstrapped admin only):');
  console.log(
    '  npx tsx scripts/export-firestore-readonly.ts --confirm-readonly-export --token-file /tmp/fb-id-token.txt'
  );
  console.log('Resume an interrupted export (e.g. after 1h ID token refresh):');
  console.log(
    '  npx tsx scripts/export-firestore-readonly.ts --confirm-readonly-export --token-file /tmp/fb-id-token.txt --resume-dir backups/<dir>'
  );
  console.log('Optional filters:');
  console.log(
    '  [--collections col1,col2] [--user-subcollections sub1,sub2] [--skip-user-subcollections]'
  );
}

async function main(): Promise<void> {
  const args = parseCliArgs(process.argv.slice(2));

  if (!args.confirmed) {
    printUnconfirmedUsage();
    return;
  }

  if (args.collections.length === 0) {
    throw new Error('Specify at least one valid Firestore collection name.');
  }

  const rootDir = process.cwd();
  const configPath = path.resolve(rootDir, 'firebase-applet-config.json');
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8')) as FirebaseAppletConfig;

  const idToken = resolveToken(args.tokenFile);
  const claims = inspectJwtClaims(idToken);
  if (claims.isExpired) {
    throw new Error(
      `Supplied Firebase ID token expired at ${claims.expiresAtIso ?? 'unknown time'}. Obtain a fresh token before exporting.`
    );
  }
  if (!claims.emailVerified) {
    throw new Error(
      'Supplied Firebase ID token does not have email_verified=true; firestore.rules requires a verified account.'
    );
  }
  if (claims.email !== BOOTSTRAPPED_ADMIN_EMAIL) {
    console.warn(
      `[WARN] Token email is "${claims.email ?? 'unknown'}", not primary bootstrapped admin "${BOOTSTRAPPED_ADMIN_EMAIL}". Unfiltered list rules on several collections require the bootstrapped admin and may return HTTP 403.`
    );
  }

  const now = new Date();
  const exportDir = resolveOrCreateExportDir(rootDir, now, args.resumeDir);
  const checkpoint = loadOrInitCheckpoint(exportDir, now, config);

  const exported: ExportedTargetRecord[] = [];
  const notYetExported: SkippedTargetRecord[] = [];
  const permissionErrors: PermissionErrorRecord[] = [];
  const requestFailures: RequestFailureRecord[] = [];

  for (const col of DEFAULT_TOP_LEVEL_COLLECTIONS) {
    if (!args.collections.includes(col)) {
      notYetExported.push({
        path: col,
        scope: 'top-level',
        reason: 'Excluded by --collections CLI filter.',
      });
    }
  }

  const exportedUsersDocs: FirestoreDocument[] = [];
  let usersExportSucceeded = false;

  for (const col of args.collections) {
    const existing = checkpoint.completed[col];
    if (verifyExistingRecord(exportDir, existing)) {
      exported.push(existing);
      if (col === 'users') {
        const parsed = JSON.parse(
          fs.readFileSync(path.join(exportDir, existing.relativeFile), 'utf8')
        ) as { documents?: FirestoreDocument[] };
        if (Array.isArray(parsed.documents)) {
          exportedUsersDocs.push(...parsed.documents);
        }
        usersExportSucceeded = true;
      }
      continue;
    }

    const resumePages =
      checkpoint.inProgressPage && checkpoint.inProgressPage.targetPath === col
        ? {
            nextPageToken: checkpoint.inProgressPage.nextPageToken,
            pagesFetched: checkpoint.inProgressPage.pagesFetched,
            documents: checkpoint.inProgressPage.documents,
          }
        : undefined;

    try {
      const result = await fetchCollectionPathReadOnly({
        projectId: config.projectId,
        databaseId: config.firestoreDatabaseId,
        documentPathSegments: [col],
        idToken,
        initialState: resumePages,
        onPageProgress: (progress) => {
          checkpoint.inProgressPage = {
            targetPath: col,
            ...progress,
          };
          writeCheckpoint(exportDir, checkpoint);
        },
      });

      const fileName = `firestore-${col}.json`;
      const payload = Buffer.from(
        JSON.stringify(
          {
            exportedAtIso: new Date().toISOString(),
            projectId: config.projectId,
            firestoreDatabaseId: config.firestoreDatabaseId,
            collectionPath: col,
            documentCount: result.documents.length,
            pagesFetched: result.pagesFetched,
            documents: result.documents,
          },
          null,
          2
        ),
        'utf8'
      );
      fs.writeFileSync(path.join(exportDir, fileName), payload);

      const record: ExportedTargetRecord = {
        path: col,
        scope: 'top-level',
        documentCount: result.documents.length,
        pagesFetched: result.pagesFetched,
        relativeFile: fileName,
        sha256: sha256Buffer(payload),
      };
      exported.push(record);
      checkpoint.completed[col] = record;
      if (checkpoint.inProgressPage?.targetPath === col) {
        delete checkpoint.inProgressPage;
      }
      writeCheckpoint(exportDir, checkpoint);

      if (col === 'users') {
        exportedUsersDocs.push(...result.documents);
        usersExportSucceeded = true;
      }
    } catch (err) {
      if (err instanceof FirestoreHttpError && (err.status === 401 || err.status === 403)) {
        permissionErrors.push({
          path: col,
          scope: 'top-level',
          httpStatus: err.status,
          message: scrubSecret(err.message, idToken),
        });
      } else {
        requestFailures.push({
          path: col,
          scope: 'top-level',
          httpStatus: err instanceof FirestoreHttpError ? err.status : undefined,
          message: scrubSecret(err instanceof Error ? err.message : String(err), idToken),
        });
      }
    }
  }

  // User nested subcollections
  if (args.skipUserSubcollections) {
    notYetExported.push({
      path: 'users/{userId}/*',
      scope: 'user-subcollection',
      reason: 'Skipped by --skip-user-subcollections flag.',
    });
  } else if (!args.collections.includes('users') || !usersExportSucceeded) {
    notYetExported.push({
      path: 'users/{userId}/*',
      scope: 'user-subcollection',
      reason: !args.collections.includes('users')
        ? 'Parent "users" collection was excluded via --collections.'
        : 'Parent "users" collection export did not succeed; user IDs unavailable.',
    });
  } else {
    const userIds = Array.from(
      new Set(
        exportedUsersDocs
          .map((doc) => extractDocId(doc.name))
          .filter((id): id is string => Boolean(id))
      )
    );

    for (const subcol of DEFAULT_USER_SUBCOLLECTIONS) {
      if (!args.userSubcollections.includes(subcol)) {
        notYetExported.push({
          path: `users/{userId}/${subcol}`,
          scope: 'user-subcollection',
          reason: 'Excluded by --user-subcollections CLI filter.',
        });
      }
    }

    if (userIds.length > 0 && args.userSubcollections.length > 0) {
      fs.mkdirSync(path.join(exportDir, 'users'), { recursive: true });
    }

    for (const uid of userIds) {
      const safeUid = sanitizeUidForFilename(uid);
      const userDirRel = path.join('users', safeUid);
      fs.mkdirSync(path.join(exportDir, userDirRel), { recursive: true });

      for (const subcol of args.userSubcollections) {
        const targetPath = `users/${uid}/${subcol}`;
        const existing = checkpoint.completed[targetPath];
        if (verifyExistingRecord(exportDir, existing)) {
          exported.push(existing);
          continue;
        }

        const resumePages =
          checkpoint.inProgressPage && checkpoint.inProgressPage.targetPath === targetPath
            ? {
                nextPageToken: checkpoint.inProgressPage.nextPageToken,
                pagesFetched: checkpoint.inProgressPage.pagesFetched,
                documents: checkpoint.inProgressPage.documents,
              }
            : undefined;

        try {
          const result = await fetchCollectionPathReadOnly({
            projectId: config.projectId,
            databaseId: config.firestoreDatabaseId,
            documentPathSegments: ['users', uid, subcol],
            idToken,
            initialState: resumePages,
            onPageProgress: (progress) => {
              checkpoint.inProgressPage = {
                targetPath,
                ...progress,
              };
              writeCheckpoint(exportDir, checkpoint);
            },
          });

          const relativeFile = path.posix.join('users', safeUid, `${subcol}.json`);
          const payload = Buffer.from(
            JSON.stringify(
              {
                exportedAtIso: new Date().toISOString(),
                projectId: config.projectId,
                firestoreDatabaseId: config.firestoreDatabaseId,
                userId: uid,
                collectionPath: targetPath,
                documentCount: result.documents.length,
                pagesFetched: result.pagesFetched,
                documents: result.documents,
              },
              null,
              2
            ),
            'utf8'
          );
          fs.writeFileSync(path.join(exportDir, relativeFile), payload);

          const record: ExportedTargetRecord = {
            path: targetPath,
            scope: 'user-subcollection',
            documentCount: result.documents.length,
            pagesFetched: result.pagesFetched,
            relativeFile,
            sha256: sha256Buffer(payload),
          };
          exported.push(record);
          checkpoint.completed[targetPath] = record;
          if (checkpoint.inProgressPage?.targetPath === targetPath) {
            delete checkpoint.inProgressPage;
          }
          writeCheckpoint(exportDir, checkpoint);
        } catch (err) {
          if (err instanceof FirestoreHttpError && (err.status === 401 || err.status === 403)) {
            permissionErrors.push({
              path: targetPath,
              scope: 'user-subcollection',
              httpStatus: err.status,
              message: scrubSecret(err.message, idToken),
            });
          } else {
            requestFailures.push({
              path: targetPath,
              scope: 'user-subcollection',
              httpStatus: err instanceof FirestoreHttpError ? err.status : undefined,
              message: scrubSecret(err instanceof Error ? err.message : String(err), idToken),
            });
          }
        }
      }
    }
  }

  const backupComplete =
    !args.customCollections &&
    !args.customUserSubcollections &&
    !args.skipUserSubcollections &&
    notYetExported.length === 0 &&
    permissionErrors.length === 0 &&
    requestFailures.length === 0;

  const summaryCounts: Record<string, number> = {};
  for (const item of exported) {
    summaryCounts[item.path] = item.documentCount;
  }

  const manifestPayload = Buffer.from(
    JSON.stringify(
      {
        exportedAtIso: new Date().toISOString(),
        readOnly: true,
        httpMethodUsed: 'GET_ONLY',
        backupComplete,
        projectId: config.projectId,
        firestoreDatabaseId: config.firestoreDatabaseId,
        authenticatedAccount: {
          email: claims.email ?? null,
          emailVerified: claims.emailVerified ?? null,
          uid: claims.uid ?? null,
          matchesBootstrappedAdmin: claims.email === BOOTSTRAPPED_ADMIN_EMAIL,
        },
        coverageConfigured: {
          topLevelCollections: args.collections,
          userSubcollections: args.skipUserSubcollections ? [] : args.userSubcollections,
        },
        countsByPath: summaryCounts,
        exported,
        notYetExported,
        permissionErrors,
        requestFailures,
        unknownOrUndiscovered: KNOWN_LIMITATIONS,
      },
      null,
      2
    ),
    'utf8'
  );
  fs.writeFileSync(path.join(exportDir, 'export-manifest.json'), manifestPayload);

  const checksumLines = [
    ...exported.map((rec) => `${rec.sha256}  ${rec.relativeFile}`),
    `${sha256Buffer(manifestPayload)}  export-manifest.json`,
  ];
  fs.writeFileSync(path.join(exportDir, 'SHA256SUMS.txt'), checksumLines.join('\n') + '\n', 'utf8');

  console.log(
    backupComplete
      ? '=== READ-ONLY FIRESTORE EXPORT COMPLETE ==='
      : '=== READ-ONLY FIRESTORE EXPORT INCOMPLETE ==='
  );
  console.log(`Export directory   : ${path.relative(rootDir, exportDir)}`);
  console.log(`Backup complete    : ${backupComplete}`);
  console.log(`Exported targets   : ${exported.length}`);
  console.log(`Not yet exported   : ${notYetExported.length}`);
  console.log(`Permission errors  : ${permissionErrors.length}`);
  console.log(`Request failures   : ${requestFailures.length}`);

  if (!backupComplete) {
    console.error(
      `Export is incomplete. Re-run with --resume-dir ${path.relative(rootDir, exportDir)} after resolving failures or refreshing the admin ID token.`
    );
    process.exitCode = 1;
  }
}

main().catch((err) => {
  const tokenEnv = (process.env.FIREBASE_ID_TOKEN || '').trim();
  const raw = err instanceof Error ? err.message : String(err);
  console.error('Read-only Firestore export failed:', scrubSecret(raw, tokenEnv));
  process.exitCode = 1;
});
