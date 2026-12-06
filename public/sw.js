/**
 * Cardiology Masterclass — Security-Hardened Safe PWA Service Worker (Phase 7G)
 *
 * STRICT SECURITY POLICY:
 * 1. Caches ONLY public static shell assets (HTML shell, manifest, icons, immutable /assets/* JS/CSS).
 * 2. NEVER caches /api/* endpoints, unpublished drafts, question banks, answer keys,
 *    examination sessions, grading payloads, authentication tokens, or Firebase/Firestore requests.
 * 3. NEVER caches non-GET requests or requests carrying an Authorization header.
 */

const SHELL_CACHE = 'cm-static-shell-v1';
const STATIC_SHELL_URLS = [
  '/',
  '/manifest.webmanifest',
  '/icon.svg',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/apple-touch-icon.png',
];

const FORBIDDEN_PATH_PATTERNS = [
  '/api/',
  'draft',
  'admin',
  'grade',
  'exam',
  'answer',
  'token',
  'firestore',
  'identitytoolkit',
  'securetoken',
  'firebase',
];

function isStrictlyForbiddenToCache(request) {
  if (request.method !== 'GET') return true;
  if (request.headers && request.headers.has('authorization')) return true;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return true;
  }

  // Only cache same-origin static shell files
  if (url.origin !== self.location.origin) return true;

  const lower = (url.pathname + url.search).toLowerCase();
  for (const pattern of FORBIDDEN_PATH_PATTERNS) {
    if (lower.includes(pattern)) return true;
  }

  return false;
}

function isCacheableStaticAsset(url) {
  const path = url.pathname;
  if (STATIC_SHELL_URLS.includes(path)) return true;
  if (path.startsWith('/assets/') && /\.(js|css|woff2?|png|svg|ico)$/i.test(path)) {
    return true;
  }
  return false;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(STATIC_SHELL_URLS))
      .catch(() => undefined)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== SHELL_CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Hard security bypass: NEVER touch or cache API, auth, exam, or draft traffic
  if (isStrictlyForbiddenToCache(request)) {
    return;
  }

  const url = new URL(request.url);

  // Navigation requests: network-first with cached shell fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => caches.match('/'))
    );
    return;
  }

  // Immutable static shell assets: stale-while-revalidate (skip private/no-store responses)
  if (isCacheableStaticAsset(url)) {
    event.respondWith(
      caches.open(SHELL_CACHE).then((cache) =>
        cache.match(request).then((cached) => {
          const networkPromise = fetch(request)
            .then((response) => {
              const cc = (response.headers.get('cache-control') || '').toLowerCase();
              if (
                response.ok &&
                response.type === 'basic' &&
                !cc.includes('no-store') &&
                !cc.includes('private')
              ) {
                cache.put(request, response.clone()).catch(() => undefined);
              }
              return response;
            })
            .catch(() => cached);

          return cached || networkPromise;
        })
      )
    );
  }
});
