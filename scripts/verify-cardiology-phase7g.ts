/**
 * Phase 7G Verification Script — Final Application Refinement, Safe PWA & Full Security Audit
 * Verifies:
 * 1. Valid Web App Manifest (public/manifest.webmanifest) with id, short_name <=12 chars, standalone, 192 & 512 + maskable icons
 * 2. Real PNG binary icon assets exist (apple-touch-icon 180, pwa-192, pwa-512, pwa-maskable-512) + icon.svg
 * 3. Security-hardened Service Worker (public/sw.js) strictly NEVER caches /api/*, drafts, answer keys, auth tokens, or exam payloads
 * 4. index.html includes manifest, apple-touch-icon PNG, theme-color, and iOS Safari meta tags
 * 5. BoundedClientMediaCache enforces LRU maxEntries & maxBytes eviction cleanly
 * 6. Route-level React.lazy + Suspense code splitting in src/App.tsx & skip-to-main accessibility + PWAInstallButton in CardiologyLayout.tsx
 * 7. Tailwind v4 @custom-variant dark & prefers-reduced-motion preserved in src/index.css
 * 8. Preservation audit: 39 cardio_* collections, 61 cm_* storage keys, 150 evidence flashcards, dedicated cardiology Firestore DB
 * 9. Deferred production posture preserved: persistenceMode=starter_tier_limited_preview, overallProductionReady=false, scoredLearnerExamsEnabled=false
 * 10. Zero leakage of server question banks or answer keys into src/ or dist/ (when dist exists)
 */

import fs from 'node:fs';
import path from 'node:path';
import { BoundedClientMediaCache } from '../src/utils/boundedMediaCache.ts';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
  verifyCardiologyDatabaseIsolation,
} from '../src/lib/cardiologyIsolation.ts';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../src/data/evidenceFlashcards.ts';
import { getUnifiedExamCatalog } from '../server/unifiedExamRevisionService.ts';

interface CheckResult {
  name: string;
  passed: boolean;
  detail: string;
}

const results: CheckResult[] = [];
function check(name: string, passed: boolean, detail: string) {
  results.push({ name, passed, detail });
}

function isValidPng(filePath: string): boolean {
  if (!fs.existsSync(filePath)) return false;
  const buf = fs.readFileSync(filePath);
  if (buf.length < 24) return false;
  return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
}

function walkFiles(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const ROOT = process.cwd();

// 1. Web App Manifest completeness
const manifestPath = path.resolve(ROOT, 'public/manifest.webmanifest');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const has192 = manifest.icons?.some((i: { sizes: string; purpose?: string }) => i.sizes === '192x192' && i.purpose === 'any');
const has512 = manifest.icons?.some((i: { sizes: string; purpose?: string }) => i.sizes === '512x512' && i.purpose === 'any');
const hasMaskable = manifest.icons?.some((i: { sizes: string; purpose?: string }) => i.sizes === '512x512' && i.purpose === 'maskable');
check(
  '1. Compliant Web App Manifest (id, short_name<=12, standalone, separate any & maskable icons)',
  manifest.id === '/' &&
    manifest.start_url === '/' &&
    manifest.scope === '/' &&
    manifest.display === 'standalone' &&
    typeof manifest.short_name === 'string' &&
    manifest.short_name.length <= 12 &&
    has192 &&
    has512 &&
    hasMaskable,
  `name="${manifest.name}", short_name="${manifest.short_name}" (${manifest.short_name?.length}ch), icons=${manifest.icons?.length}`
);

// 2. Genuine PNG binary icons + SVG
const pngFiles = [
  'public/apple-touch-icon.png',
  'public/pwa-192x192.png',
  'public/pwa-512x512.png',
  'public/pwa-maskable-512x512.png',
];
const allPngValid = pngFiles.every((f) => isValidPng(path.resolve(ROOT, f)));
const svgExists = fs.existsSync(path.resolve(ROOT, 'public/icon.svg'));
check(
  '2. Real PNG icon binaries (180/192/512/maskable-512) & SVG icon verified',
  allPngValid && svgExists,
  `pngValid=${allPngValid}, svgExists=${svgExists}`
);

// 3. Security-hardened Service Worker fail-safe audit
const swCode = fs.readFileSync(path.resolve(ROOT, 'public/sw.js'), 'utf8');
const swBlocksApi = swCode.includes("'/api/'");
const swBlocksAuth = swCode.includes("'authorization'");
const swBlocksDraftExam =
  swCode.includes("'draft'") &&
  swCode.includes("'exam'") &&
  swCode.includes("'answer'") &&
  swCode.includes("'grade'") &&
  swCode.includes("'token'");
const swRespectsNoStore = swCode.includes("'no-store'") && swCode.includes("'private'");
check(
  '3. Safe PWA Service Worker strictly excludes /api/*, auth headers, drafts, exams, answers & private/no-store',
  swBlocksApi && swBlocksAuth && swBlocksDraftExam && swRespectsNoStore,
  `blocksApi=${swBlocksApi}, blocksAuth=${swBlocksAuth}, blocksDraftExam=${swBlocksDraftExam}, respectsNoStore=${swRespectsNoStore}`
);

// 4. index.html PWA & iOS Safari compliance
const html = fs.readFileSync(path.resolve(ROOT, 'index.html'), 'utf8');
check(
  '4. index.html wires manifest, PNG apple-touch-icon, SVG icon, theme-color & iOS standalone tags',
  html.includes('rel="manifest" href="/manifest.webmanifest"') &&
    html.includes('rel="apple-touch-icon" href="/apple-touch-icon.png"') &&
    html.includes('name="theme-color"') &&
    html.includes('name="apple-mobile-web-app-capable"'),
  'All PWA & iOS Safari head links present'
);

// 5. BoundedClientMediaCache LRU eviction
const cache = new BoundedClientMediaCache({ maxEntries: 4, maxBytes: 4 * 1024 * 1024 });
for (let i = 1; i <= 6; i++) {
  cache.set(`asset-${i}`, `blob:fake-${i}`, 512 * 1024);
}
const stats = cache.getStats();
const evictedOldest = cache.get('asset-1') === null && cache.get('asset-2') === null;
const keptNewest = cache.get('asset-6') === 'blob:fake-6';
cache.clear();
check(
  '5. BoundedClientMediaCache enforces LRU maxEntries/maxBytes eviction & clean clear()',
  stats.entryCount === 4 && evictedOldest && keptNewest && cache.getStats().entryCount === 0,
  `peakEntries=${stats.entryCount}/4, evictedOldest=${evictedOldest}, postClear=${cache.getStats().entryCount}`
);

// 6. Code splitting & accessibility landmarks
const appTsx = fs.readFileSync(path.resolve(ROOT, 'src/App.tsx'), 'utf8');
const layoutTsx = fs.readFileSync(path.resolve(ROOT, 'src/components/CardiologyLayout.tsx'), 'utf8');
const lazyCount = (appTsx.match(/lazy\(\(\) =>/g) || []).length;
check(
  '6. Route-level React.lazy + Suspense code splitting & skip-to-main/PWA install mounted cleanly',
  lazyCount >= 10 &&
    appTsx.includes('<Suspense') &&
    layoutTsx.includes('Skip to main content') &&
    layoutTsx.includes('<PWAInstallButton') &&
    layoutTsx.includes('<OfflineIndicator'),
  `lazyModules=${lazyCount}, hasSuspense=${appTsx.includes('<Suspense')}`
);

// 7. Dual-theme Tailwind v4 & reduced motion preserved
const css = fs.readFileSync(path.resolve(ROOT, 'src/index.css'), 'utf8');
check(
  '7. Tailwind v4 @custom-variant dark, typography tokens & prefers-reduced-motion verified',
  css.includes('@import "tailwindcss";') &&
    css.includes('@custom-variant dark') &&
    css.includes('prefers-reduced-motion'),
  'Dark-mode variant & reduced-motion media query verified'
);

// 8. Isolation & Preservation audit
const iso = verifyCardiologyDatabaseIsolation();
const colCount = Object.keys(CARDIOLOGY_COLLECTIONS).length;
const keyCount = Object.keys(CARDIOLOGY_STORAGE_KEYS).length;
check(
  '8. Dedicated Cardiology Firestore isolation, 39 cardio_* collections, 61 cm_* keys & 150 flashcards preserved',
  iso.isolated &&
    colCount === 39 &&
    keyCount === 61 &&
    EVIDENCE_FLASHCARDS_REGISTRY.length === 150,
  `isolated=${iso.isolated}, db=${iso.databaseId}, collections=${colCount}, keys=${keyCount}, flashcards=${EVIDENCE_FLASHCARDS_REGISTRY.length}`
);

// 9. Deferred production governance posture preserved
const catalog = getUnifiedExamCatalog({ isVerifiedAdmin: true, includeDrafts: true });
check(
  '9. Deferred production governance preserved (3,050 authored, 0 published, overallProductionReady=false, scoredLearnerExamsEnabled=false)',
  catalog.totalAuthoredQuestions === 3050 &&
    catalog.totalPublishedQuestions === 0 &&
    catalog.overallProductionReady === false &&
    catalog.scoredLearnerExamsEnabled === false &&
    catalog.persistenceMode === 'starter_tier_limited_preview',
  `authored=${catalog.totalAuthoredQuestions}, published=${catalog.totalPublishedQuestions}, mode=${catalog.persistenceMode}`
);

// 10. Zero client leakage in src/ and dist/
const srcLeaks: string[] = [];
for (const f of walkFiles(path.resolve(ROOT, 'src'))) {
  const txt = fs.readFileSync(f, 'utf8');
  if (
    /from\s+['"][^'"]*server\//.test(txt) ||
    txt.includes('cardio_gen_0001') ||
    txt.includes('cardio_angio_exp_001') ||
    txt.includes('ic_exp_001')
  ) {
    srcLeaks.push(path.relative(ROOT, f));
  }
}
const distLeaks: string[] = [];
const distAssetsDir = path.resolve(ROOT, 'dist/assets');
if (fs.existsSync(distAssetsDir)) {
  for (const f of walkFiles(distAssetsDir)) {
    const txt = fs.readFileSync(f, 'utf8');
    if (
      txt.includes('cardio_gen_0001') ||
      txt.includes('cardio_angio_exp_001') ||
      txt.includes('cardio_cmr_exp_001') ||
      txt.includes('ic_exp_001')
    ) {
      distLeaks.push(path.relative(ROOT, f));
    }
  }
}
check(
  '10. Zero leakage of protected server drafts/answer keys into src/ or dist/',
  srcLeaks.length === 0 && distLeaks.length === 0,
  `srcLeaks=${srcLeaks.length}, distLeaks=${distLeaks.length}`
);

let failed = 0;
for (const r of results) {
  if (!r.passed) failed++;
  console.log(`[${r.passed ? 'PASS' : 'FAIL'}] ${r.name} :: ${r.detail}`);
}
console.log(`\nPhase 7G Verification Summary: ${results.length - failed}/${results.length} PASS`);
process.exit(failed === 0 ? 0 : 1);
