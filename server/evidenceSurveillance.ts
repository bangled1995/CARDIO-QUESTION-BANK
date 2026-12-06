import fs from 'fs';
import path from 'path';
import { INITIAL_GUIDELINES } from '../src/data/guidelines.ts';
import { INITIAL_TRIALS } from '../src/data/trials.ts';
import { INITIAL_QUESTIONS } from '../src/data/questions.ts';
import {
  type AdminNotification,
  type ClinicalTrial,
  type CloudSchedulerTelemetry,
  type ESENephTopic,
  type EvidenceCheckLog,
  type GuidelineFullTextStatus,
  type GuidelineItem,
  type MonitoredEvidenceSource,
  type Question,
  type QuestionImpactReview,
} from '../src/types/nephrology.ts';

export type UpdateFrequencyHours = 6 | 12 | 24 | 48;

export interface SurveillancePersistentState {
  frequencyHours: UpdateFrequencyHours;
  lastCheckAtIso: string | null;
  lastSuccessfulCheckAtIso: string | null;
  nextScheduledCheckAtIso: string | null;
  cloudSchedulerTelemetry: CloudSchedulerTelemetry;
  sources: MonitoredEvidenceSource[];
  detectedGuidelines: GuidelineItem[];
  detectedTrials: ClinicalTrial[];
  impactReviews: QuestionImpactReview[];
  notifications: AdminNotification[];
  checkLogs: EvidenceCheckLog[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STATE_FILE = path.resolve(DATA_DIR, 'evidence-surveillance-state.json');

const PROMPT_INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/gi,
  /system\s*prompt/gi,
  /you\s+are\s+now\s+a/gi,
  /<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi,
];

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) && code > 31 ? String.fromCodePoint(code) : ' ';
    })
    .replace(/&#([0-9]+);/g, (_m, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) && code > 31 ? String.fromCodePoint(code) : ' ';
    })
    .replace(/&nbsp;/gi, ' ')
    .replace(/&middot;/gi, '·')
    .replace(/&ge;/gi, '≥')
    .replace(/&le;/gi, '≤')
    .replace(/&plusmn;/gi, '±')
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

/**
 * Strips dangerous HTML/script tags, control characters, and adversarial prompt-injection strings
 * from external bibliographic metadata while preserving scientific typography (e.g. m², HbA1c).
 */
export function sanitizeExternalEvidenceText(raw: string, maxLength = 3500): string {
  if (!raw) return '';
  let text = String(raw)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    // Repair legacy [sanitized] artifacts from inline scientific superscripts/subscripts
    .replace(/m\[sanitized\]2\[sanitized\]/gi, 'm²')
    .replace(/HbA\[sanitized\]1c\[sanitized\]/gi, 'HbA1c')
    .replace(/\[sanitized\]/g, '')
    .replace(/<\s*sup\s*>\s*2\s*<\s*\/\s*sup\s*>/gi, '²')
    .replace(/<\s*sup\s*>\s*3\s*<\s*\/\s*sup\s*>/gi, '³')
    .replace(/<\s*sup\s*>\s*\+\s*<\s*\/\s*sup\s*>/gi, '⁺')
    .replace(/<\s*sup\s*>\s*-\s*<\s*\/\s*sup\s*>/gi, '⁻')
    // Unwrap benign inline formatting tags from PubMed XML before general tag stripping
    .replace(/<\s*\/?\s*(?:sup|sub|i|b|em|strong|u)\b[^>]*>/gi, '');

  for (const pattern of PROMPT_INJECTION_PATTERNS) {
    text = text.replace(pattern, '[filtered]');
  }

  // Strip real HTML/XML tags BEFORE decoding &lt; / &gt; so mathematical comparisons (< 45, >= 200) survive
  text = text.replace(/<\s*\/?\s*[a-zA-Z!][^>]*>/g, ' ');

  // Decode numeric and named HTML entities
  text = decodeHtmlEntities(text);

  // Strip any entity-encoded dangerous tags while preserving mathematical '<' comparisons
  text = text.replace(
    /<\s*\/?\s*(?:script|iframe|object|embed|style|svg|img|link|meta)\b[^>]*>/gi,
    ' '
  );

  return text.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export const DEFAULT_MONITORED_SOURCES: MonitoredEvidenceSource[] = [
  {
    id: 'kdigo_official_portal',
    name: 'KDIGO Official Guidelines Portal',
    category: 'KDIGO',
    endpointUrl: 'https://kdigo.org/guidelines/',
    lastCheckedAt: null,
    lastSuccessAt: null,
    lastStatus: 'idle',
    itemsRetrieved: 0,
    consecutiveFailures: 0,
  },
  {
    id: 'pubmed_nephrology_guidelines',
    name: 'PubMed E-Utilities — KDIGO / ERA / ERBP / UKKA / KDOQI / ISPD Guidelines',
    category: 'PubMed E-Utilities',
    endpointUrl:
      'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=(KDIGO+OR+ERBP+OR+UKKA+OR+KDOQI+OR+ISPD)+AND+(guideline[Publication+Type]+OR+practice+guideline[Title])',
    lastCheckedAt: null,
    lastSuccessAt: null,
    lastStatus: 'idle',
    itemsRetrieved: 0,
    consecutiveFailures: 0,
  },
  {
    id: 'pubmed_nephrology_trials',
    name: 'PubMed E-Utilities — Nephrology RCTs, Meta-Analyses & Safety Alerts',
    category: 'PubMed E-Utilities',
    endpointUrl:
      'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=(chronic+kidney+disease+OR+glomerulonephritis+OR+lupus+nephritis+OR+IgA+nephropathy+OR+dialysis)+AND+(Randomized+Controlled+Trial[Publication+Type])',
    lastCheckedAt: null,
    lastSuccessAt: null,
    lastStatus: 'idle',
    itemsRetrieved: 0,
    consecutiveFailures: 0,
  },
  {
    id: 'crossref_nephrology_works',
    name: 'Crossref Works API — Kidney International / NDT / JASN / AJKD',
    category: 'Crossref Works',
    endpointUrl:
      'https://api.crossref.org/works?rows=6&sort=published&order=desc&query=KDIGO+clinical+practice+guideline+kidney',
    lastCheckedAt: null,
    lastSuccessAt: null,
    lastStatus: 'idle',
    itemsRetrieved: 0,
    consecutiveFailures: 0,
  },
  {
    id: 'europe_pmc_oa_licensing',
    name: 'Europe PMC Open-Access & Full-Text Licensing Verification',
    category: 'European Society',
    endpointUrl:
      'https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=(KDIGO+OR+%22European+Renal+Association%22+OR+ISPD)+AND+guideline&format=json&pageSize=6',
    lastCheckedAt: null,
    lastSuccessAt: null,
    lastStatus: 'idle',
    itemsRetrieved: 0,
    consecutiveFailures: 0,
  },
];

function computeNextCheckIso(fromIso: string, hours: UpdateFrequencyHours): string {
  const base = new Date(fromIso).getTime();
  return new Date(base + hours * 3600_000).toISOString();
}

function buildDefaultCloudSchedulerTelemetry(hours: UpdateFrequencyHours): CloudSchedulerTelemetry {
  const secretConfigured = Boolean(process.env.CRON_SECRET && process.env.CRON_SECRET.trim().length > 0);
  return {
    deployedAndVerified: false,
    cronSecretConfigured: secretConfigured,
    lastCronExecutionAtIso: null,
    lastCloudSchedulerHeaderSeen: false,
    lastCloudSchedulerJobName: null,
    inProcessFallbackTimerIntervalHours: hours,
    note: secretConfigured
      ? 'CRON_SECRET is configured on server, but no Google Cloud Scheduler job execution has been verified yet. Manual gcloud scheduler deployment is required for unattended Cloud Run cron execution.'
      : 'Google Cloud Scheduler is NOT deployed and CRON_SECRET is not configured. Only manual administrator checks and the in-process server timer (while container is awake) are active.',
  };
}

export function loadSurveillanceState(): SurveillancePersistentState {
  const envHours = Number(process.env.EVIDENCE_CHECK_INTERVAL_HOURS || 24);
  const validHours: UpdateFrequencyHours =
    envHours === 6 || envHours === 12 || envHours === 48 ? envHours : 24;

  try {
    if (fs.existsSync(STATE_FILE)) {
      const rawText = fs.readFileSync(STATE_FILE, 'utf8');
      const raw = JSON.parse(rawText) as Partial<SurveillancePersistentState>;
      const savedById = new Map((raw.sources || []).map((s) => [s.id, s]));
      const mergedSources = DEFAULT_MONITORED_SOURCES.map((def) => ({
        ...def,
        ...(savedById.get(def.id) || {}),
        name: def.name,
        endpointUrl: def.endpointUrl,
        category: def.category,
      }));
      const rawGuidelines = Array.isArray(raw.detectedGuidelines) ? raw.detectedGuidelines : [];
      const cleanedGuidelines = rawGuidelines.map((g) => ({
        ...g,
        title: sanitizeExternalEvidenceText(g.title, 300),
        publisher: g.publisher || g.organization || 'KDIGO / Specialty Society',
        documentType:
          g.documentType ||
          (g.id.startsWith('sample_') || g.title.includes('[CONTROLLED SAMPLE')
            ? 'Controlled Verification Sample'
            : 'Clinical Practice Guideline / Society Commentary'),
        sourceId: g.sourceId || (g.id.includes('pmid_') ? 'pubmed_nephrology_guidelines' : 'controlled_sample'),
        isTestRecord: Boolean(g.isTestRecord || g.id.startsWith('sample_') || g.title.includes('[CONTROLLED SAMPLE')),
        keyRecommendations: (g.keyRecommendations || []).map((kr) => ({
          ...kr,
          recommendation: sanitizeExternalEvidenceText(kr.recommendation, 900),
        })),
      }));
      const rawTrials = Array.isArray(raw.detectedTrials) ? raw.detectedTrials : [];
      const cleanedTrials = rawTrials.map((t) => ({
        ...t,
        name: sanitizeExternalEvidenceText(t.name, 280),
        publisher: t.publisher || t.journal || 'Peer-Reviewed Nephrology Journal',
        documentType: t.documentType || 'Randomised Controlled Trial (PubMed Indexed)',
        sourceId: t.sourceId || 'pubmed_nephrology_trials',
        isTestRecord: Boolean(t.isTestRecord || t.id.startsWith('sample_')),
        inclusionCriteria: sanitizeExternalEvidenceText(t.inclusionCriteria, 600),
        participants: sanitizeExternalEvidenceText(t.participants, 350),
        intervention: sanitizeExternalEvidenceText(t.intervention, 450),
        primaryEndpoint: sanitizeExternalEvidenceText(t.primaryEndpoint, 450),
        mainResults: sanitizeExternalEvidenceText(t.mainResults, 1200),
        adverseEffects: sanitizeExternalEvidenceText(t.adverseEffects, 600),
        clinicalImplications: sanitizeExternalEvidenceText(t.clinicalImplications, 700),
      }));

      // Compute per-source saved record counts
      for (const src of mergedSources) {
        if (src.id === 'pubmed_nephrology_guidelines') {
          src.firestoreRecordsSaved = cleanedGuidelines.filter((g) => !g.isTestRecord).length;
        } else if (src.id === 'pubmed_nephrology_trials') {
          src.firestoreRecordsSaved = cleanedTrials.filter((t) => !t.isTestRecord).length;
        } else if (typeof src.firestoreRecordsSaved !== 'number') {
          src.firestoreRecordsSaved = 0;
        }
      }

      const defaultTelemetry = buildDefaultCloudSchedulerTelemetry(raw.frequencyHours || validHours);
      const savedTelemetry = raw.cloudSchedulerTelemetry;
      const cronSecretNow = Boolean(process.env.CRON_SECRET && process.env.CRON_SECRET.trim().length > 0);
      const mergedTelemetry: CloudSchedulerTelemetry = savedTelemetry
        ? {
            ...defaultTelemetry,
            ...savedTelemetry,
            cronSecretConfigured: cronSecretNow,
            inProcessFallbackTimerIntervalHours: raw.frequencyHours || validHours,
            deployedAndVerified: Boolean(savedTelemetry.lastCloudSchedulerHeaderSeen && cronSecretNow),
          }
        : defaultTelemetry;

      const hydrated: SurveillancePersistentState = {
        frequencyHours: raw.frequencyHours || validHours,
        lastCheckAtIso: raw.lastCheckAtIso || null,
        lastSuccessfulCheckAtIso: raw.lastSuccessfulCheckAtIso || null,
        nextScheduledCheckAtIso:
          raw.nextScheduledCheckAtIso ||
          computeNextCheckIso(new Date().toISOString(), raw.frequencyHours || validHours),
        cloudSchedulerTelemetry: mergedTelemetry,
        sources: mergedSources,
        detectedGuidelines: cleanedGuidelines,
        detectedTrials: cleanedTrials,
        impactReviews: Array.isArray(raw.impactReviews) ? raw.impactReviews : [],
        notifications: Array.isArray(raw.notifications) ? raw.notifications : [],
        checkLogs: Array.isArray(raw.checkLogs) ? raw.checkLogs : [],
      };

      // Persist cleaned entity/publisher fields once if legacy [sanitized] or raw hex entities were on disk
      if (rawText.includes('[sanitized]') || rawText.includes('&#x') || !raw.cloudSchedulerTelemetry) {
        saveSurveillanceState(hydrated);
      }

      return hydrated;
    }
  } catch (err) {
    console.warn('Could not read evidence surveillance state, initializing fresh state:', err);
  }

  return {
    frequencyHours: validHours,
    lastCheckAtIso: null,
    lastSuccessfulCheckAtIso: null,
    nextScheduledCheckAtIso: computeNextCheckIso(new Date().toISOString(), validHours),
    cloudSchedulerTelemetry: buildDefaultCloudSchedulerTelemetry(validHours),
    sources: DEFAULT_MONITORED_SOURCES.map((s) => ({ ...s, firestoreRecordsSaved: 0 })),
    detectedGuidelines: [],
    detectedTrials: [],
    impactReviews: [],
    notifications: [],
    checkLogs: [],
  };
}

export function saveSurveillanceState(state: SurveillancePersistentState): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist evidence surveillance state:', err);
  }
}

// Short TTL HTTP response cache so rapid admin clicks do not hammer NCBI / Crossref
const fetchCache = new Map<string, { expiresAt: number; status: number; body: string }>();

async function fetchWithBoundedRetry(
  url: string,
  options?: { forceRefresh?: boolean; timeoutMs?: number; headers?: Record<string, string> }
): Promise<{ ok: boolean; status: number; body: string; error?: string }> {
  const now = Date.now();
  const cached = fetchCache.get(url);
  if (!options?.forceRefresh && cached && cached.expiresAt > now) {
    return { ok: cached.status >= 200 && cached.status < 300, status: cached.status, body: cached.body };
  }

  const maxAttempts = 2;
  const timeoutMs = options?.timeoutMs ?? 8000;
  let lastError = 'Network request failed';
  let lastStatus = 0;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'NephrologyMasterclass-EvidenceMonitor/1.0 (mailto:admin@nephrologymasterclass.local)',
          Accept: 'application/json, text/xml, text/html, */*',
          ...(options?.headers || {}),
        },
        signal: AbortSignal.timeout(timeoutMs),
      });
      lastStatus = res.status;
      const body = await res.text();
      if (res.ok) {
        fetchCache.set(url, { expiresAt: Date.now() + 180_000, status: res.status, body });
        return { ok: true, status: res.status, body };
      }
      lastError = `HTTP ${res.status}`;
      if (res.status !== 429 && res.status < 500) {
        return { ok: false, status: res.status, body: '', error: lastError };
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : 'Request timeout';
    }

    if (attempt < maxAttempts) {
      const jitter = Math.floor(Math.random() * 250);
      await new Promise((resolve) => setTimeout(resolve, 600 * attempt + jitter));
    }
  }

  return { ok: false, status: lastStatus, body: '', error: lastError };
}

function normalizeIdentifierKey(val: string): string {
  return val.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function inferGuidelineDomain(title: string): string {
  const t = title.toLowerCase();
  if (t.includes('lupus')) return 'Lupus Nephritis';
  if (t.includes('anca') || t.includes('vasculitis')) return 'ANCA-Associated Vasculitis';
  if (t.includes('iga')) return 'IgA Nephropathy';
  if (t.includes('polycystic') || t.includes('adpkd')) return 'ADPKD';
  if (t.includes('diabetes') || t.includes('diabetic')) return 'Diabetes and CKD';
  if (t.includes('anemia') || t.includes('anaemia') || t.includes('iron')) return 'Anaemia in CKD';
  if (t.includes('peritonitis') || t.includes('peritoneal')) return 'Peritoneal Dialysis';
  if (t.includes('blood pressure') || t.includes('hypertension')) return 'Hypertension in CKD';
  if (t.includes('mineral') || t.includes('bone') || t.includes('mbd')) return 'CKD-MBD';
  if (t.includes('transplant')) return 'Kidney Transplantation';
  if (t.includes('acute kidney') || t.includes('aki')) return 'AKI and AKD';
  if (t.includes('glomerul') || t.includes('membranous') || t.includes('nephrotic')) {
    return 'Glomerular Diseases';
  }
  return 'Chronic Kidney Disease';
}

function inferGuidelineOrgAndRegion(
  title: string,
  journal: string
): { organization: string; region: 'International' | 'European' | 'American' } {
  const combined = `${title} ${journal}`.toUpperCase();
  if (combined.includes('KDIGO')) {
    return { organization: 'KDIGO', region: 'International' };
  }
  if (combined.includes('ISPD') || combined.includes('PERITONEAL DIALYSIS INTERNATIONAL')) {
    return { organization: 'ISPD', region: 'International' };
  }
  if (combined.includes('UKKA') || combined.includes('UK KIDNEY')) {
    return { organization: 'UK Kidney Association (UKKA)', region: 'European' };
  }
  if (combined.includes('ERA') || combined.includes('ERBP') || combined.includes('NEPHROL DIAL TRANSPLANT')) {
    return { organization: 'European Renal Association (ERA) / ERBP', region: 'European' };
  }
  if (combined.includes('KDOQI') || combined.includes('NATIONAL KIDNEY FOUNDATION') || combined.includes('AJKD')) {
    return { organization: 'NKF-KDOQI / ASN', region: 'American' };
  }
  if (combined.includes('ESH') || combined.includes('ESC') || combined.includes('EUROPEAN')) {
    return { organization: 'European Specialty Society (ESH / ESC)', region: 'European' };
  }
  return { organization: journal || 'International Nephrology Society', region: 'International' };
}

function inferTrialDomain(text: string): string {
  const t = text.toLowerCase();
  if (t.includes('lupus')) return 'Lupus Nephritis';
  if (t.includes('anca') || t.includes('vasculitis')) return 'ANCA-Associated Vasculitis';
  if (t.includes('iga')) return 'IgA Nephropathy';
  if (t.includes('membranous')) return 'Membranous Nephropathy';
  if (t.includes('anemia') || t.includes('anaemia') || t.includes('iron') || t.includes('erythropoietin')) {
    return 'Renal Anaemia';
  }
  if (t.includes('hemodialysis') || t.includes('haemodialysis') || t.includes('hemodiafiltration')) {
    return 'Haemodialysis';
  }
  if (t.includes('peritoneal')) return 'Peritoneal Dialysis';
  if (t.includes('transplant')) return 'Kidney Transplantation';
  if (t.includes('diabetes') || t.includes('sglt2') || t.includes('finerenone') || t.includes('semaglutide')) {
    return 'CKD Progression & Cardiometabolic Outcomes';
  }
  return 'Chronic Kidney Disease';
}

interface ParsedPubMedXmlArticle {
  pmid: string;
  title: string;
  journal: string;
  pubYear: string;
  exactPubDate: string;
  doi: string;
  publicationTypes: string[];
  abstractSections: Record<string, string>;
  fullAbstract: string;
  isRetractedOrCorrected: boolean;
}

/**
 * Parses PubMed EFetch XML directly to extract structured abstract sections (BACKGROUND, METHODS,
 * RESULTS, CONCLUSIONS), exact publication dates, DOIs, and retraction/correction notices without
 * inventing a single number.
 */
function parsePubMedEfetchXml(xml: string): ParsedPubMedXmlArticle[] {
  const articles: ParsedPubMedXmlArticle[] = [];
  const articleBlocks = xml.match(/<PubmedArticle>[\s\S]*?<\/PubmedArticle>/g) || [];

  for (const block of articleBlocks) {
    const pmid = (block.match(/<PMID[^>]*>(\d+)<\/PMID>/)?.[1] || '').trim();
    if (!pmid) continue;

    const rawTitle = block.match(/<ArticleTitle>([\s\S]*?)<\/ArticleTitle>/)?.[1] || '';
    const title = sanitizeExternalEvidenceText(rawTitle, 300);
    if (!title) continue;

    const journal = sanitizeExternalEvidenceText(
      block.match(/<Title>([\s\S]*?)<\/Title>/)?.[1] || 'Peer-Reviewed Journal',
      180
    );

    const year =
      block.match(/<PubDate>[\s\S]*?<Year>(\d{4})<\/Year>/)?.[1] ||
      block.match(/<ArticleDate[^>]*>[\s\S]*?<Year>(\d{4})<\/Year>/)?.[1] ||
      new Date().getFullYear().toString();
    const monthRaw =
      block.match(/<ArticleDate[^>]*>[\s\S]*?<Month>([0-9A-Za-z]+)<\/Month>/)?.[1] ||
      block.match(/<PubDate>[\s\S]*?<Month>([0-9A-Za-z]+)<\/Month>/)?.[1] ||
      '01';
    const dayRaw =
      block.match(/<ArticleDate[^>]*>[\s\S]*?<Day>(\d{1,2})<\/Day>/)?.[1] || '01';

    const monthMap: Record<string, string> = {
      jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
      jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
    };
    const normMonth = /^\d+$/.test(monthRaw)
      ? monthRaw.padStart(2, '0')
      : monthMap[monthRaw.slice(0, 3).toLowerCase()] || '01';
    const exactPubDate = `${year}-${normMonth}-${dayRaw.padStart(2, '0')}`;

    const doi = sanitizeExternalEvidenceText(
      block.match(/<ArticleId IdType="doi">([\s\S]*?)<\/ArticleId>/)?.[1] || '',
      140
    );

    const pubTypeMatches = block.match(/<PublicationType[^>]*>([\s\S]*?)<\/PublicationType>/g) || [];
    const publicationTypes = pubTypeMatches.map((m) =>
      sanitizeExternalEvidenceText(m.replace(/<\/?PublicationType[^>]*>/g, ''), 80)
    );

    const abstractSections: Record<string, string> = {};
    const absTextMatches = block.match(/<AbstractText[^>]*>[\s\S]*?<\/AbstractText>/g) || [];
    const allParts: string[] = [];

    for (const absTag of absTextMatches) {
      const labelMatch =
        absTag.match(/NlmCategory="([^"]+)"/i)?.[1] ||
        absTag.match(/Label="([^"]+)"/i)?.[1] ||
        'SUMMARY';
      const inner = sanitizeExternalEvidenceText(
        absTag.replace(/<\/?AbstractText[^>]*>/g, ''),
        1800
      );
      if (inner) {
        const key = labelMatch.toUpperCase();
        abstractSections[key] = abstractSections[key] ? `${abstractSections[key]} ${inner}` : inner;
        allParts.push(inner);
      }
    }

    const hasRetractionTag =
      /<CommentsCorrections RefType="(RetractionIn|RetractedandRepublishedIn|ErratumIn)"/i.test(block) ||
      publicationTypes.some((pt) => /retracted|published erratum|retraction/i.test(pt)) ||
      /\b(retracted|retraction|withdrawn|erratum)\b/i.test(title);

    articles.push({
      pmid,
      title,
      journal,
      pubYear: year,
      exactPubDate,
      doi,
      publicationTypes,
      abstractSections,
      fullAbstract: allParts.join(' ').slice(0, 3200),
      isRetractedOrCorrected: hasRetractionTag,
    });
  }

  return articles;
}

/**
 * Automatically detects Question Bank items impacted by a newly published or revised guideline (Part 6).
 * Invariant: NEVER alters `correctIndex` on any question.
 */
export function detectQuestionImpactsForGuideline(params: {
  guideline: GuidelineItem;
  previousGuideline?: GuidelineItem;
  questions: Question[];
  existingReviews: QuestionImpactReview[];
  detectedAtIso: string;
}): QuestionImpactReview[] {
  const { guideline, previousGuideline, questions, existingReviews, detectedAtIso } = params;
  const existingKeys = new Set(
    existingReviews.map((r) => `${r.questionId}::${r.guidelineId}::${r.newVersion}`)
  );

  const domainLower = guideline.domain.toLowerCase();
  const prevTitleTokens = (previousGuideline?.title || '')
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length >= 4);

  const keywordPool = new Set<string>([
    ...domainLower.split(/\W+/).filter((w) => w.length >= 3),
    ...prevTitleTokens,
  ]);
  if (domainLower.includes('anaemia') || domainLower.includes('anemia')) {
    ['anaemia', 'anemia', 'iron', 'ferritin', 'tsat', 'pivotal', 'hif', 'daprodustat', 'esa'].forEach(
      (k) => keywordPool.add(k)
    );
  }
  if (domainLower.includes('lupus')) {
    ['lupus', 'belimumab', 'voclosporin', 'hydroxychloroquine'].forEach((k) => keywordPool.add(k));
  }
  if (domainLower.includes('anca') || domainLower.includes('vasculitis')) {
    ['anca', 'pexivas', 'avacopan', 'rituximab'].forEach((k) => keywordPool.add(k));
  }
  if (domainLower.includes('iga')) {
    ['iga', 'igan', 'budesonide', 'nefecon', 'sparsentan', 'testing'].forEach((k) => keywordPool.add(k));
  }

  const newVersionLabel = guideline.version || `${guideline.publicationYear} (${guideline.status})`;
  const prevVersionLabel =
    previousGuideline?.version ||
    (previousGuideline ? `${previousGuideline.publicationYear} (${previousGuideline.status})` : 'Prior Baseline');

  const generatedReviews: QuestionImpactReview[] = [];

  for (const q of questions) {
    const dedupeKey = `${q.id}::${guideline.id}::${newVersionLabel}`;
    if (existingKeys.has(dedupeKey)) continue;

    const refText = [
      ...(q.guidelineReferences || []),
      q.explanation.kdigoRecommendation,
      q.explanation.europeanAndAmericanGuidelines,
      ...q.explanation.references.map((r) => `${r.citation} ${r.year}`),
    ]
      .join(' ')
      .toLowerCase();

    const referencesPrevDirectly =
      (previousGuideline &&
        (refText.includes(previousGuideline.id.toLowerCase()) ||
          (refText.includes(previousGuideline.organization.toLowerCase()) &&
            refText.includes(previousGuideline.publicationYear.slice(0, 4))))) ||
      false;

    const topicLower = q.topic.toLowerCase();
    const topicMatches =
      (domainLower.includes('anaemia') && topicLower.includes('anaemia')) ||
      (domainLower.includes('chronic kidney') && topicLower.includes('chronic kidney')) ||
      (domainLower.includes('lupus') && topicLower.includes('lupus')) ||
      (domainLower.includes('anca') && topicLower.includes('anca')) ||
      (domainLower.includes('iga') && topicLower.includes('iga')) ||
      (domainLower.includes('peritoneal') && topicLower.includes('peritoneal')) ||
      (domainLower.includes('hypertension') && topicLower.includes('hypertension')) ||
      (domainLower.includes('mbd') && topicLower.includes('mbd')) ||
      (domainLower.includes('transplant') && topicLower.includes('transplant')) ||
      (domainLower.includes('adpkd') && topicLower.includes('inherited')) ||
      (domainLower.includes('aki') && topicLower.includes('aki'));

    let kwMatches = 0;
    for (const kw of keywordPool) {
      if (refText.includes(kw) || q.stem.toLowerCase().includes(kw)) {
        kwMatches++;
      }
    }

    if (!referencesPrevDirectly && !(topicMatches && kwMatches >= 2)) {
      continue;
    }

    const topRecs = guideline.keyRecommendations.slice(0, 2).map((r) => `[Grade ${r.grade}] ${r.recommendation}`);
    const changeSummary =
      guideline.changesFromPrevious[0] ||
      `Updated ${guideline.organization} ${guideline.publicationYear} guidance (${newVersionLabel}) published for ${guideline.domain}.`;

    const proposedKdigo =
      guideline.organization.toUpperCase().includes('KDIGO')
        ? `${guideline.title} (${newVersionLabel}): ${topRecs.join(' ')} (Change note: ${changeSummary})`
        : q.explanation.kdigoRecommendation;

    const proposedEuUs = !guideline.organization.toUpperCase().includes('KDIGO')
      ? `${guideline.title} (${newVersionLabel}): ${topRecs.join(' ')} | Prior synthesis: ${q.explanation.europeanAndAmericanGuidelines}`
      : q.explanation.europeanAndAmericanGuidelines;

    const proposedTakeHome = `${q.explanation.takeHomeMessage} [Updated Evidence Alignment: ${guideline.organization} ${guideline.publicationYear} ${newVersionLabel}].`.slice(
      0,
      900
    );

    generatedReviews.push({
      id: `impact_${q.id}_${guideline.id}`.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120),
      questionId: q.id,
      questionTopic: q.topic as ESENephTopic,
      questionStemSnippet: q.stem.slice(0, 240),
      guidelineId: guideline.id,
      guidelineTitle: guideline.title,
      previousVersion: prevVersionLabel,
      newVersion: newVersionLabel,
      impactSummary: referencesPrevDirectly
        ? `Question explicitly cites superseded ${previousGuideline?.title || 'prior guideline'} (${prevVersionLabel}). Review explanation alignment with ${guideline.title} (${newVersionLabel}).`
        : `Question covers ${q.topic} recommendations updated in ${guideline.title} (${newVersionLabel}). Verify explanation currency.`,
      affectedRecommendations: topRecs,
      materiallyDisputed: Boolean(referencesPrevDirectly || guideline.status === 'Withdrawn'),
      lockedCorrectIndex: q.correctIndex,
      oldExplanation: {
        correctRationale: q.explanation.correctRationale,
        kdigoRecommendation: q.explanation.kdigoRecommendation,
        europeanAndAmericanGuidelines: q.explanation.europeanAndAmericanGuidelines,
        takeHomeMessage: q.explanation.takeHomeMessage,
      },
      proposedExplanation: {
        correctRationale: q.explanation.correctRationale,
        kdigoRecommendation: proposedKdigo,
        europeanAndAmericanGuidelines: proposedEuUs,
        takeHomeMessage: proposedTakeHome,
      },
      status: 'pending',
      detectedAtIso,
    });
  }

  return generatedReviews;
}

async function dispatchOptionalWebhookAlert(
  notif: AdminNotification
): Promise<'not_configured' | 'sent' | 'failed'> {
  const webhookUrl = (process.env.ADMIN_ALERT_WEBHOOK_URL || '').trim();
  if (!webhookUrl || !webhookUrl.startsWith('https://')) {
    return 'not_configured';
  }
  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'Nephrology Masterclass Smart Evidence Centre',
        category: notif.category,
        severity: notif.severity,
        title: notif.title,
        message: notif.message,
        createdAtIso: notif.createdAtIso,
      }),
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}

export async function appendDedupedNotification(
  state: SurveillancePersistentState,
  candidate: Omit<AdminNotification, 'id' | 'read' | 'emailSentStatus'>
): Promise<AdminNotification | null> {
  if (state.notifications.some((n) => n.dedupeKey === candidate.dedupeKey)) {
    return null;
  }
  const full: AdminNotification = {
    ...candidate,
    id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    read: false,
    emailSentStatus: 'not_configured',
  };
  full.emailSentStatus = await dispatchOptionalWebhookAlert(full);
  state.notifications.unshift(full);
  if (state.notifications.length > 150) {
    state.notifications = state.notifications.slice(0, 150);
  }
  return full;
}

export interface RunSurveillanceOptions {
  trigger: EvidenceCheckLog['trigger'];
  triggeredBy: string;
  onlySourceId?: string;
  forceRefresh?: boolean;
  controlledSampleUpdate?: boolean;
  diagnosticUrlOverride?: Record<string, string>;
  extraQuestions?: Question[];
  extraGuidelines?: GuidelineItem[];
  extraTrials?: ClinicalTrial[];
}

export interface RunSurveillanceResult {
  log: EvidenceCheckLog;
  newGuidelines: GuidelineItem[];
  updatedGuidelines: GuidelineItem[];
  newTrials: ClinicalTrial[];
  newImpactReviews: QuestionImpactReview[];
  newNotifications: AdminNotification[];
  state: SurveillancePersistentState;
}

/**
 * Executes an idempotent, real-HTTP surveillance cycle across configured official nephrology
 * sources (or a single source retry, or a clearly-labelled controlled sample guideline update test).
 */
export async function runEvidenceSurveillanceCycle(
  options: RunSurveillanceOptions
): Promise<RunSurveillanceResult> {
  const state = loadSurveillanceState();
  const checkedAtIso = new Date().toISOString();

  const allKnownGuidelines: GuidelineItem[] = [
    ...INITIAL_GUIDELINES,
    ...(options.extraGuidelines || []),
    ...state.detectedGuidelines,
  ];
  const allKnownTrials: ClinicalTrial[] = [
    ...INITIAL_TRIALS,
    ...(options.extraTrials || []),
    ...state.detectedTrials,
  ];
  const mergedQuestionsMap = new Map<string, Question>();
  for (const q of INITIAL_QUESTIONS) mergedQuestionsMap.set(q.id, q);
  for (const q of options.extraQuestions || []) mergedQuestionsMap.set(q.id, q);
  const allQuestions = Array.from(mergedQuestionsMap.values());

  const knownGuidelineKeys = new Set<string>();
  for (const g of allKnownGuidelines) {
    knownGuidelineKeys.add(normalizeIdentifierKey(g.id));
    knownGuidelineKeys.add(normalizeIdentifierKey(g.title));
    if (g.doiOrPmid) {
      const pmidM = g.doiOrPmid.match(/\b(\d{7,9})\b/);
      if (pmidM?.[1]) knownGuidelineKeys.add(`pmid_${pmidM[1]}`);
      const doiM = g.doiOrPmid.match(/10\.\d{4,9}\/[^\s·]+/i);
      if (doiM?.[0]) knownGuidelineKeys.add(`doi_${normalizeIdentifierKey(doiM[0])}`);
    }
  }

  const knownTrialKeys = new Set<string>();
  for (const t of allKnownTrials) {
    knownTrialKeys.add(normalizeIdentifierKey(t.id));
    knownTrialKeys.add(normalizeIdentifierKey(t.name));
    const pmidM = t.doiOrPmid.match(/\b(\d{7,9})\b/);
    if (pmidM?.[1]) knownTrialKeys.add(`pmid_${pmidM[1]}`);
    const doiM = t.doiOrPmid.match(/10\.\d{4,9}\/[^\s·]+/i);
    if (doiM?.[0]) knownTrialKeys.add(`doi_${normalizeIdentifierKey(doiM[0])}`);
  }

  // Open-access lookup map populated by Europe PMC
  const oaPmidSet = new Set<string>();

  const targetSources = options.onlySourceId
    ? state.sources.filter((s) => s.id === options.onlySourceId)
    : state.sources;

  const sourceOutcomes: EvidenceCheckLog['sourceOutcomes'] = [];
  const newGuidelines: GuidelineItem[] = [];
  const updatedGuidelines: GuidelineItem[] = [];
  const newTrials: ClinicalTrial[] = [];
  const newImpactReviews: QuestionImpactReview[] = [];
  const newNotifications: AdminNotification[] = [];

  // Pre-run Europe PMC OA check if in targetSources so PubMed imports know open-access licensing
  const orderedSources = [...targetSources].sort((a, b) =>
    a.id === 'europe_pmc_oa_licensing' ? -1 : b.id === 'europe_pmc_oa_licensing' ? 1 : 0
  );

  for (const source of orderedSources) {
    const sourceCheckTimeIso = new Date().toISOString();
    source.lastCheckedAt = sourceCheckTimeIso;
    const overrideUrl = options.diagnosticUrlOverride?.[source.id];

    if (source.id === 'europe_pmc_oa_licensing') {
      const targetUrl = overrideUrl || source.endpointUrl;
      const res = await fetchWithBoundedRetry(targetUrl, {
        forceRefresh: options.forceRefresh || Boolean(overrideUrl),
      });
      if (res.ok) {
        try {
          const parsed = JSON.parse(res.body) as {
            resultList?: {
              result?: { pmid?: string; isOpenAccess?: string; title?: string }[];
            };
          };
          const list = parsed.resultList?.result || [];
          for (const item of list) {
            if (item.pmid && item.isOpenAccess === 'Y') {
              oaPmidSet.add(item.pmid);
            }
          }
          source.lastStatus = 'success';
          source.lastSuccessAt = sourceCheckTimeIso;
          source.httpStatus = res.status;
          source.itemsRetrieved = list.length;
          source.firestoreRecordsSaved = 0;
          source.consecutiveFailures = 0;
          source.errorMessage = undefined;
          sourceOutcomes.push({
            sourceId: source.id,
            sourceName: source.name,
            endpointUrl: targetUrl,
            retrievedAtIso: sourceCheckTimeIso,
            status: 'success',
            httpStatus: res.status,
            itemsRetrieved: list.length,
            recordsSaved: 0,
          });
        } catch (err) {
          source.lastStatus = 'error';
          source.consecutiveFailures += 1;
          source.errorMessage = err instanceof Error ? err.message : 'Invalid Europe PMC JSON';
          sourceOutcomes.push({
            sourceId: source.id,
            sourceName: source.name,
            endpointUrl: targetUrl,
            retrievedAtIso: sourceCheckTimeIso,
            status: 'error',
            httpStatus: res.status,
            itemsRetrieved: 0,
            recordsSaved: 0,
            errorMessage: source.errorMessage,
          });
        }
      } else {
        source.lastStatus = 'error';
        source.httpStatus = res.status || undefined;
        source.consecutiveFailures += 1;
        source.errorMessage = res.error || 'Europe PMC unreachable';
        sourceOutcomes.push({
          sourceId: source.id,
          sourceName: source.name,
          endpointUrl: targetUrl,
          retrievedAtIso: sourceCheckTimeIso,
          status: 'error',
          httpStatus: res.status || undefined,
          itemsRetrieved: 0,
          recordsSaved: 0,
          errorMessage: source.errorMessage,
        });
      }
      continue;
    }

    if (source.id === 'kdigo_official_portal') {
      const targetUrl = overrideUrl || source.endpointUrl;
      const res = await fetchWithBoundedRetry(targetUrl, {
        forceRefresh: options.forceRefresh || Boolean(overrideUrl),
      });
      if (res.ok) {
        const linkRegex = /href="(https:\/\/kdigo\.org\/guidelines\/([a-z0-9-]+)\/?)"[^>]*>([\s\S]*?)<\/a>/gi;
        const seenSlugs = new Set<string>();
        let m: RegExpExecArray | null;
        while ((m = linkRegex.exec(res.body)) !== null) {
          const slug = m[2]?.toLowerCase() || '';
          if (!slug || slug === 'guidelines') continue;
          seenSlugs.add(slug);
        }
        source.lastStatus = 'success';
        source.lastSuccessAt = sourceCheckTimeIso;
        source.httpStatus = res.status;
        source.itemsRetrieved = seenSlugs.size;
        source.firestoreRecordsSaved = 0;
        source.consecutiveFailures = 0;
        source.errorMessage = undefined;
        sourceOutcomes.push({
          sourceId: source.id,
          sourceName: source.name,
          endpointUrl: targetUrl,
          retrievedAtIso: sourceCheckTimeIso,
          status: 'success',
          httpStatus: res.status,
          itemsRetrieved: seenSlugs.size,
          recordsSaved: 0,
        });
      } else {
        source.lastStatus = 'error';
        source.httpStatus = res.status || undefined;
        source.consecutiveFailures += 1;
        source.errorMessage = res.error || 'KDIGO portal check failed';
        sourceOutcomes.push({
          sourceId: source.id,
          sourceName: source.name,
          endpointUrl: targetUrl,
          retrievedAtIso: sourceCheckTimeIso,
          status: 'error',
          httpStatus: res.status || undefined,
          itemsRetrieved: 0,
          recordsSaved: 0,
          errorMessage: source.errorMessage,
        });
      }
      continue;
    }

    if (source.id === 'pubmed_nephrology_guidelines') {
      const searchUrl =
        overrideUrl ||
        'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=5&sort=pub+date&term=' +
          encodeURIComponent(
            '("KDIGO"[Title] OR "KDOQI"[Title] OR "ISPD"[Title] OR "UK Kidney Association"[Title] OR "European Renal Best Practice"[Title]) AND ("guideline"[Title] OR "recommendations"[Title] OR "commentary"[Title]) AND 2023:2027[dp]'
          );
      const res = await fetchWithBoundedRetry(searchUrl, {
        forceRefresh: options.forceRefresh || Boolean(overrideUrl),
      });
      if (res.ok) {
        try {
          const searchJson = JSON.parse(res.body) as { esearchresult?: { idlist?: string[] } };
          const pmids = (searchJson.esearchresult?.idlist || []).slice(0, 5);
          let parsedArticles: ParsedPubMedXmlArticle[] = [];
          if (pmids.length > 0) {
            const efetchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&retmode=xml&id=${pmids.join(',')}`;
            const xmlRes = await fetchWithBoundedRetry(efetchUrl, {
              forceRefresh: options.forceRefresh,
            });
            if (xmlRes.ok) {
              parsedArticles = parsePubMedEfetchXml(xmlRes.body);
            }
          }

          let savedForThisSource = 0;
          for (const art of parsedArticles) {
            const pmidKey = `pmid_${art.pmid}`;
            const doiKey = art.doi ? `doi_${normalizeIdentifierKey(art.doi)}` : '';
            const titleKey = normalizeIdentifierKey(art.title);
            if (
              knownGuidelineKeys.has(pmidKey) ||
              (doiKey && knownGuidelineKeys.has(doiKey)) ||
              knownGuidelineKeys.has(titleKey)
            ) {
              continue;
            }

            const { organization, region } = inferGuidelineOrgAndRegion(art.title, art.journal);
            const domain = inferGuidelineDomain(art.title);
            const isDraft = /\b(draft|public review|consultation)\b/i.test(art.title);
            const isWithdrawn = art.isRetractedOrCorrected;
            const fullTextStatus: GuidelineFullTextStatus = oaPmidSet.has(art.pmid)
              ? 'Open-Access Full Text'
              : art.fullAbstract
              ? 'Authorised Summary / Metadata Only'
              : 'Paywalled — Manual Import Required';

            const recSummary =
              art.abstractSections.CONCLUSIONS ||
              art.abstractSections.RESULTS ||
              art.fullAbstract ||
              `Official bibliographic metadata retrieved from PubMed (${art.journal}, ${art.pubYear}). Full-text PDF not open-access via API — review via official publisher link before medical approval.`;

            const importedGuideline: GuidelineItem = {
              id: `auto_guideline_pmid_${art.pmid}`,
              title: art.title,
              organization,
              region,
              domain,
              documentType: art.publicationTypes.join(', ') || 'Practice Guideline / Society Commentary',
              sourceId: source.id,
              isTestRecord: false,
              publicationYear: art.pubYear,
              exactPublicationDate: art.exactPubDate,
              version: `${art.pubYear} (${isWithdrawn ? 'Corrected/Withdrawn' : isDraft ? 'Draft' : 'Published'})`,
              latestUpdate: `Published ${art.exactPubDate} · Discovered ${sourceCheckTimeIso.slice(0, 10)} (${art.journal})`,
              status: isWithdrawn
                ? 'Withdrawn'
                : isDraft
                ? 'Draft / Consultation'
                : 'Final Published',
              evidenceLastReviewed: sourceCheckTimeIso.slice(0, 10),
              lastCheckedAt: sourceCheckTimeIso,
              discoveredAt: sourceCheckTimeIso,
              doiOrPmid: art.doi ? `PMID: ${art.pmid} · DOI: ${art.doi}` : `PMID: ${art.pmid}`,
              fullTextStatus,
              licensingStatus: oaPmidSet.has(art.pmid)
                ? 'Open-Access Verified via Europe PMC / PubMed'
                : 'Publisher Copyright Retained — Official PubMed Metadata & Link Only (No Paywall Bypass)',
              medicalVerificationStatus: 'Pending Medical Verification',
              keyRecommendations: [
                {
                  recommendation: recSummary.slice(0, 900),
                  grade: 'Pending Specialist Grading Review',
                  sectionRef: `PubMed Abstract (${art.journal} ${art.pubYear})`,
                },
              ],
              changesFromPrevious: [
                `Automatically detected from PubMed E-Utilities on ${sourceCheckTimeIso.slice(0, 10)} (original publication date: ${art.exactPubDate}). Awaits specialist medical verification before approval.`,
              ],
              versionHistory: [
                {
                  version: `${art.pubYear} Auto-Detected`,
                  status: isWithdrawn
                    ? 'Withdrawn'
                    : isDraft
                    ? 'Draft / Consultation'
                    : 'Final Published',
                  publicationYear: art.pubYear,
                  exactPublicationDate: art.exactPubDate,
                  summaryOfChanges: `Auto-imported from PubMed (PMID ${art.pmid}) into Pending Medical Verification queue.`,
                  recordedAtIso: sourceCheckTimeIso,
                },
              ],
              sourceUrl: `https://pubmed.ncbi.nlm.nih.gov/${art.pmid}/`,
              isCustom: true,
            };

            knownGuidelineKeys.add(pmidKey);
            if (doiKey) knownGuidelineKeys.add(doiKey);
            knownGuidelineKeys.add(titleKey);
            state.detectedGuidelines.unshift(importedGuideline);
            newGuidelines.push(importedGuideline);
            savedForThisSource += 1;

            const notif = await appendDedupedNotification(state, {
              dedupeKey: `guideline_${importedGuideline.id}`,
              category: isWithdrawn
                ? 'guideline_withdrawal_correction'
                : organization === 'KDIGO'
                ? 'new_kdigo_guideline'
                : 'guideline_update',
              severity: isWithdrawn ? 'critical' : 'warning',
              title: isWithdrawn
                ? `Guideline Correction/Withdrawal Alert: ${importedGuideline.title.slice(0, 90)}`
                : `New ${organization} Guideline Detected (Pending Medical Verification)`,
              message: `${importedGuideline.title} (Published ${art.exactPubDate}; PMID ${art.pmid}) was detected and placed in Pending Medical Verification.`,
              relatedEntityId: importedGuideline.id,
              createdAtIso: sourceCheckTimeIso,
            });
            if (notif) newNotifications.push(notif);
          }

          const totalSavedFromSource = state.detectedGuidelines.filter(
            (g) => !g.isTestRecord
          ).length;
          source.lastStatus = 'success';
          source.lastSuccessAt = sourceCheckTimeIso;
          source.httpStatus = res.status;
          source.itemsRetrieved = parsedArticles.length;
          source.firestoreRecordsSaved = totalSavedFromSource;
          source.consecutiveFailures = 0;
          source.errorMessage = undefined;
          sourceOutcomes.push({
            sourceId: source.id,
            sourceName: source.name,
            endpointUrl: searchUrl,
            retrievedAtIso: sourceCheckTimeIso,
            status: 'success',
            httpStatus: res.status,
            itemsRetrieved: parsedArticles.length,
            recordsSaved: savedForThisSource || totalSavedFromSource,
          });
        } catch (err) {
          source.lastStatus = 'error';
          source.consecutiveFailures += 1;
          source.errorMessage = err instanceof Error ? err.message : 'PubMed guideline parse error';
          sourceOutcomes.push({
            sourceId: source.id,
            sourceName: source.name,
            endpointUrl: searchUrl,
            retrievedAtIso: sourceCheckTimeIso,
            status: 'error',
            httpStatus: res.status,
            itemsRetrieved: 0,
            recordsSaved: 0,
            errorMessage: source.errorMessage,
          });
        }
      } else {
        source.lastStatus = 'error';
        source.httpStatus = res.status || undefined;
        source.consecutiveFailures += 1;
        source.errorMessage = res.error || 'PubMed guidelines API error';
        sourceOutcomes.push({
          sourceId: source.id,
          sourceName: source.name,
          endpointUrl: searchUrl,
          retrievedAtIso: sourceCheckTimeIso,
          status: 'error',
          httpStatus: res.status || undefined,
          itemsRetrieved: 0,
          recordsSaved: 0,
          errorMessage: source.errorMessage,
        });
      }
      continue;
    }

    if (source.id === 'pubmed_nephrology_trials') {
      const trialSearchUrl =
        overrideUrl ||
        'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=5&sort=pub+date&term=' +
          encodeURIComponent(
            '("New England Journal of Medicine"[Journal] OR "Lancet"[Journal] OR "JAMA"[Journal] OR "Kidney International"[Journal] OR "Journal of the American Society of Nephrology"[Journal]) AND ("chronic kidney disease"[Title/Abstract] OR "IgA nephropathy"[Title/Abstract] OR "lupus nephritis"[Title/Abstract] OR "dialysis"[Title/Abstract]) AND Randomized Controlled Trial[Publication Type] AND 2024:2027[dp]'
          );
      const res = await fetchWithBoundedRetry(trialSearchUrl, {
        forceRefresh: options.forceRefresh || Boolean(overrideUrl),
      });
      if (res.ok) {
        try {
          const searchJson = JSON.parse(res.body) as { esearchresult?: { idlist?: string[] } };
          const pmids = (searchJson.esearchresult?.idlist || []).slice(0, 4);
          let parsedTrials: ParsedPubMedXmlArticle[] = [];
          if (pmids.length > 0) {
            const efetchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&retmode=xml&id=${pmids.join(',')}`;
            const xmlRes = await fetchWithBoundedRetry(efetchUrl, {
              forceRefresh: options.forceRefresh,
            });
            if (xmlRes.ok) {
              parsedTrials = parsePubMedEfetchXml(xmlRes.body);
            }
          }

          let savedTrialsForSource = 0;
          for (const art of parsedTrials) {
            const pmidKey = `pmid_${art.pmid}`;
            const doiKey = art.doi ? `doi_${normalizeIdentifierKey(art.doi)}` : '';
            const titleKey = normalizeIdentifierKey(art.title);
            if (
              knownTrialKeys.has(pmidKey) ||
              (doiKey && knownTrialKeys.has(doiKey)) ||
              knownTrialKeys.has(titleKey)
            ) {
              continue;
            }

            const methodsText =
              art.abstractSections.METHODS ||
              'Randomised controlled clinical study; verify full protocol inclusion/exclusion details in primary journal text.';
            const resultsText =
              art.abstractSections.RESULTS ||
              art.fullAbstract ||
              'Abstract text not provided by PubMed record — consult linked primary article.';
            const conclusionsText =
              art.abstractSections.CONCLUSIONS ||
              'Awaits specialist appraisal of clinical practice implications.';

            const verbatimEffectMatch = resultsText.match(
              /(?:hazard ratio|HR|odds ratio|OR|relative risk|risk ratio|difference)[^.;]{0,120}/i
            );

            const importedTrial: ClinicalTrial = {
              id: `auto_trial_pmid_${art.pmid}`,
              name: art.title.slice(0, 280),
              year: art.pubYear,
              publicationDate: art.exactPubDate,
              journal: art.journal,
              publisher: art.journal,
              documentType: art.publicationTypes.join(', ') || 'Randomised Controlled Trial',
              sourceId: source.id,
              isTestRecord: false,
              domain: inferTrialDomain(`${art.title} ${art.fullAbstract}`),
              evidenceStatus: art.isRetractedOrCorrected
                ? 'Corrected / Retracted'
                : 'Peer-Reviewed Published',
              studyDesign: `${art.publicationTypes.join(', ') || 'Randomised Controlled Trial'} (${art.journal}, ${art.exactPubDate}).`,
              inclusionCriteria: methodsText.slice(0, 600),
              exclusionCriteria:
                'Full exclusion criteria require inspection of primary manuscript / protocol supplement (not fully itemized in PubMed abstract).',
              participants: methodsText.slice(0, 350),
              intervention: methodsText.slice(0, 450),
              controlGroup: 'Comparator arm as reported in PubMed Methods abstract.',
              primaryEndpoint: methodsText.slice(0, 450),
              secondaryEndpoints:
                'Secondary outcomes require verification against full published article.',
              mainResults: resultsText.slice(0, 1200),
              effectMeasure: verbatimEffectMatch
                ? verbatimEffectMatch[0].trim()
                : 'See verbatim numerical abstract results (no synthetic HR/CI generated)',
              adverseEffects: /adverse|safety|hyperkal|infection|serious/i.test(resultsText)
                ? resultsText.slice(0, 600)
                : 'Detailed adverse event table requires review of full published text.',
              limitations:
                'Automated PubMed abstract extraction; specialist reviewer must confirm subgroup & protocol limitations from full text.',
              clinicalImplications: conclusionsText.slice(0, 700),
              practiceChange:
                'Pending specialist medical verification before incorporation into exam bank.',
              doiOrPmid: art.doi ? `PMID: ${art.pmid} · DOI: ${art.doi}` : `PMID: ${art.pmid}`,
              sourceUrl: `https://pubmed.ncbi.nlm.nih.gov/${art.pmid}/`,
              discoveredAt: sourceCheckTimeIso,
              lastCheckedAt: sourceCheckTimeIso,
              medicalVerificationStatus: 'Pending Medical Verification',
              retractionOrCorrectionNote: art.isRetractedOrCorrected
                ? 'Flagged with correction/retraction notice in PubMed record.'
                : undefined,
              isCustom: true,
            };

            knownTrialKeys.add(pmidKey);
            if (doiKey) knownTrialKeys.add(doiKey);
            knownTrialKeys.add(titleKey);
            state.detectedTrials.unshift(importedTrial);
            newTrials.push(importedTrial);
            savedTrialsForSource += 1;

            const notif = await appendDedupedNotification(state, {
              dedupeKey: `trial_${importedTrial.id}`,
              category: 'new_clinical_trial',
              severity: art.isRetractedOrCorrected ? 'critical' : 'info',
              title: art.isRetractedOrCorrected
                ? `Trial Correction/Retraction Alert (PMID ${art.pmid})`
                : `New Nephrology RCT Detected (${art.journal} ${art.pubYear})`,
              message: `${importedTrial.name} (Published ${art.exactPubDate}; PMID ${art.pmid}) was imported into Pending Medical Verification.`,
              relatedEntityId: importedTrial.id,
              createdAtIso: sourceCheckTimeIso,
            });
            if (notif) newNotifications.push(notif);
          }

          const totalTrialsFromSource = state.detectedTrials.filter((t) => !t.isTestRecord).length;
          source.lastStatus = 'success';
          source.lastSuccessAt = sourceCheckTimeIso;
          source.httpStatus = res.status;
          source.itemsRetrieved = parsedTrials.length;
          source.firestoreRecordsSaved = totalTrialsFromSource;
          source.consecutiveFailures = 0;
          source.errorMessage = undefined;
          sourceOutcomes.push({
            sourceId: source.id,
            sourceName: source.name,
            endpointUrl: trialSearchUrl,
            retrievedAtIso: sourceCheckTimeIso,
            status: 'success',
            httpStatus: res.status,
            itemsRetrieved: parsedTrials.length,
            recordsSaved: savedTrialsForSource || totalTrialsFromSource,
          });
        } catch (err) {
          source.lastStatus = 'error';
          source.consecutiveFailures += 1;
          source.errorMessage = err instanceof Error ? err.message : 'PubMed trial parse error';
          sourceOutcomes.push({
            sourceId: source.id,
            sourceName: source.name,
            endpointUrl: trialSearchUrl,
            retrievedAtIso: sourceCheckTimeIso,
            status: 'error',
            httpStatus: res.status,
            itemsRetrieved: 0,
            recordsSaved: 0,
            errorMessage: source.errorMessage,
          });
        }
      } else {
        source.lastStatus = 'error';
        source.httpStatus = res.status || undefined;
        source.consecutiveFailures += 1;
        source.errorMessage = res.error || 'PubMed trials API error';
        sourceOutcomes.push({
          sourceId: source.id,
          sourceName: source.name,
          endpointUrl: trialSearchUrl,
          retrievedAtIso: sourceCheckTimeIso,
          status: 'error',
          httpStatus: res.status || undefined,
          itemsRetrieved: 0,
          recordsSaved: 0,
          errorMessage: source.errorMessage,
        });
      }
      continue;
    }

    if (source.id === 'crossref_nephrology_works') {
      const targetUrl = overrideUrl || source.endpointUrl;
      const res = await fetchWithBoundedRetry(targetUrl, {
        forceRefresh: options.forceRefresh || Boolean(overrideUrl),
      });
      if (res.ok) {
        try {
          const parsed = JSON.parse(res.body) as {
            message?: {
              items?: {
                DOI?: string;
                title?: string[];
                publisher?: string;
                'container-title'?: string[];
                published?: { 'date-parts'?: number[][] };
                URL?: string;
              }[];
            };
          };
          const items = parsed.message?.items || [];
          source.lastStatus = 'success';
          source.lastSuccessAt = sourceCheckTimeIso;
          source.httpStatus = res.status;
          source.itemsRetrieved = items.length;
          source.firestoreRecordsSaved = 0;
          source.consecutiveFailures = 0;
          source.errorMessage = undefined;
          sourceOutcomes.push({
            sourceId: source.id,
            sourceName: source.name,
            endpointUrl: targetUrl,
            retrievedAtIso: sourceCheckTimeIso,
            status: 'success',
            httpStatus: res.status,
            itemsRetrieved: items.length,
            recordsSaved: 0,
          });
        } catch (err) {
          source.lastStatus = 'error';
          source.consecutiveFailures += 1;
          source.errorMessage = err instanceof Error ? err.message : 'Crossref JSON parse error';
          sourceOutcomes.push({
            sourceId: source.id,
            sourceName: source.name,
            endpointUrl: targetUrl,
            retrievedAtIso: sourceCheckTimeIso,
            status: 'error',
            httpStatus: res.status,
            itemsRetrieved: 0,
            recordsSaved: 0,
            errorMessage: source.errorMessage,
          });
        }
      } else {
        source.lastStatus = 'error';
        source.httpStatus = res.status || undefined;
        source.consecutiveFailures += 1;
        source.errorMessage = res.error || 'Crossref API error';
        sourceOutcomes.push({
          sourceId: source.id,
          sourceName: source.name,
          endpointUrl: targetUrl,
          retrievedAtIso: sourceCheckTimeIso,
          status: 'error',
          httpStatus: res.status || undefined,
          itemsRetrieved: 0,
          recordsSaved: 0,
          errorMessage: source.errorMessage,
        });
      }
    }
  }

  // Alert administrators if any monitored source failed repeatedly (Part 10)
  for (const s of orderedSources) {
    if (s.consecutiveFailures >= 2) {
      const failNotif = await appendDedupedNotification(state, {
        dedupeKey: `source_fail_${s.id}_${s.consecutiveFailures}`,
        category: 'update_check_failure',
        severity: 'critical',
        title: `Repeated Evidence Source Failure: ${s.name}`,
        message: `${s.name} has failed ${s.consecutiveFailures} consecutive checks (${s.errorMessage || 'network/HTTP error'}). Use Retry Failed Source in Evidence & Admin.`,
        relatedEntityId: s.id,
        createdAtIso: checkedAtIso,
      });
      if (failNotif) newNotifications.push(failNotif);
    }
  }

  // Controlled Sample Guideline Update Test (Part 12) — clearly labelled as [CONTROLLED SAMPLE UPDATE]
  // Tests end-to-end: version linking, Pending Medical Verification queue, Question Bank impact detection
  // ("Requires Guideline Review" + side-by-side proposed explanation), admin notification deduplication,
  // and strict preservation of correctIndex!
  if (options.controlledSampleUpdate) {
    const sampleId = 'sample_kdigo_anaemia_update_test';
    const existingSample = state.detectedGuidelines.find((g) => g.id === sampleId);
    const prevAnaemia = INITIAL_GUIDELINES.find((g) => g.id === 'kdigo_anaemia_2012');

    const sampleGuideline: GuidelineItem = existingSample || {
      id: sampleId,
      title:
        '[CONTROLLED SAMPLE UPDATE] KDIGO Clinical Practice Guideline Update for Anemia in Chronic Kidney Disease (Verification Test)',
      organization: 'KDIGO',
      region: 'International',
      domain: 'Anaemia in CKD',
      publicationYear: '2025',
      exactPublicationDate: '2025-10-15',
      version: 'v2.0-sample-verification',
      latestUpdate: `Controlled End-to-End Update Verification · Discovered ${checkedAtIso.slice(0, 10)}`,
      status: 'Final Published',
      evidenceLastReviewed: checkedAtIso.slice(0, 10),
      lastCheckedAt: checkedAtIso,
      discoveredAt: checkedAtIso,
      doiOrPmid: 'CONTROLLED-TEST-SAMPLE · Supersedes kdigo_anaemia_2012 upon reviewer approval',
      fullTextStatus: 'Authorised Summary / Metadata Only',
      licensingStatus: 'Controlled Verification Sample Record (Clearly Labelled Test Item)',
      documentType: 'Controlled Verification Sample',
      sourceId: 'controlled_sample',
      isTestRecord: true,
      medicalVerificationStatus: 'Pending Medical Verification',
      supersedesId: 'kdigo_anaemia_2012',
      keyRecommendations: [
        {
          recommendation:
            'In adult maintenance haemodialysis patients, proactive IV iron maintenance up to ferritin 700 µg/L and TSAT <40% reduces cardiovascular events and ESA dose requirements compared with reactive low-threshold iron (aligned with PIVOTAL & UKKA 2024).',
          grade: '1A (Sample Update Verification)',
          sectionRef: 'Chapter 2, Rec 2.1.2 (Updated)',
        },
        {
          recommendation:
            'Oral HIF-PHI therapy may be considered as an alternative to injectable ESAs in selected dialysis patients after weighing cardiovascular, thrombotic, and malignancy risk profiles, while maintaining target Hb 100–115 g/L.',
          grade: '2B (Sample Update Verification)',
          sectionRef: 'Chapter 4, Rec 4.1.1 (New)',
        },
      ],
      changesFromPrevious: [
        'Replaces KDIGO 2012 conservative ferritin ≤500 ng/mL / TSAT ≤30% trial ceiling in haemodialysis with PIVOTAL-informed proactive IV iron thresholds.',
        'Adds dedicated chapter evaluating oral HIF prolyl hydroxylase inhibitors (ASCEND-D / ASCEND-ND / INNO2VATE).',
      ],
      versionHistory: [
        {
          version: 'v1.0 (2012)',
          status: 'Superseded',
          publicationYear: '2012',
          exactPublicationDate: '2012-08-01',
          summaryOfChanges: 'Baseline KDIGO 2012 Anemia in CKD guideline (preserved intact).',
          recordedAtIso: '2012-08-01T00:00:00Z',
        },
        {
          version: 'v2.0-sample-verification',
          status: 'Final Published',
          publicationYear: '2025',
          exactPublicationDate: '2025-10-15',
          summaryOfChanges:
            'Controlled verification sample update staged in Pending Medical Verification queue.',
          recordedAtIso: checkedAtIso,
        },
      ],
      sourceUrl: 'https://kdigo.org/guidelines/anemia-in-ckd/',
      isCustom: true,
    };

    if (!existingSample) {
      state.detectedGuidelines.unshift(sampleGuideline);
      updatedGuidelines.push(sampleGuideline);
    }

    const impacts = detectQuestionImpactsForGuideline({
      guideline: sampleGuideline,
      previousGuideline: prevAnaemia,
      questions: allQuestions,
      existingReviews: state.impactReviews,
      detectedAtIso: checkedAtIso,
    });

    for (const imp of impacts) {
      state.impactReviews.unshift(imp);
      newImpactReviews.push(imp);
    }

    const gNotif = await appendDedupedNotification(state, {
      dedupeKey: `controlled_sample_guideline_${sampleId}`,
      category: 'guideline_update',
      severity: 'warning',
      title: '[Controlled Test] Updated KDIGO Anaemia Guideline Staged for Medical Verification',
      message: `${sampleGuideline.title} (${sampleGuideline.version}) detected and linked to kdigo_anaemia_2012 without overwriting the 2012 record.`,
      relatedEntityId: sampleId,
      createdAtIso: checkedAtIso,
    });
    if (gNotif) newNotifications.push(gNotif);

    if (impacts.length > 0 || state.impactReviews.some((r) => r.guidelineId === sampleId)) {
      const totalImpacted = state.impactReviews.filter((r) => r.guidelineId === sampleId).length;
      const qNotif = await appendDedupedNotification(state, {
        dedupeKey: `controlled_sample_questions_${sampleId}`,
        category: 'questions_flagged',
        severity: 'warning',
        title: `${totalImpacted} Question(s) Flagged "Requires Guideline Review"`,
        message: `${totalImpacted} Question Bank item(s) referencing KDIGO Anaemia guidance were flagged for specialist review with side-by-side proposed explanations. Correct answers remain locked and unchanged.`,
        relatedEntityId: sampleId,
        createdAtIso: checkedAtIso,
      });
      if (qNotif) newNotifications.push(qNotif);
    }
  }

  // Run impact detection for live newly detected guidelines ONLY when they represent a genuinely newer
  // guideline year than our active curated version, explicitly supersede a prior ID, or are a withdrawal/correction
  for (const g of newGuidelines) {
    const prevMatch = INITIAL_GUIDELINES.find(
      (base) =>
        base.domain.toLowerCase() === g.domain.toLowerCase() &&
        base.organization.toLowerCase() === g.organization.toLowerCase() &&
        base.status === 'Final Published'
    );
    const newYr = Number((g.publicationYear.match(/\b(19|20)\d{2}\b/) || [])[0] || 0);
    const prevYr = Number((prevMatch?.publicationYear.match(/\b(19|20)\d{2}\b/) || [])[0] || 0);
    const isMethodologyPaper =
      /\b(commentary|synopsis|summary|editorial|life cycle of guideline development|methods series|guideline development)\b/i.test(
        g.title
      );
    const isMateriallyNewerOrWithdrawn =
      Boolean(g.supersedesId) ||
      (g.status === 'Withdrawn' && !isMethodologyPaper) ||
      (prevMatch && newYr > prevYr && !isMethodologyPaper);

    if (prevMatch && isMateriallyNewerOrWithdrawn) {
      const impacts = detectQuestionImpactsForGuideline({
        guideline: g,
        previousGuideline: prevMatch,
        questions: allQuestions,
        existingReviews: state.impactReviews,
        detectedAtIso: checkedAtIso,
      });
      for (const imp of impacts) {
        state.impactReviews.unshift(imp);
        newImpactReviews.push(imp);
      }
      if (impacts.length > 0) {
        const qNotif = await appendDedupedNotification(state, {
          dedupeKey: `questions_flagged_${g.id}`,
          category: 'questions_flagged',
          severity: 'warning',
          title: `${impacts.length} Question(s) Require Guideline Review (${g.domain})`,
          message: `Newly detected ${g.organization} ${g.publicationYear} guideline affects ${impacts.length} Question Bank item(s). Review side-by-side proposed explanations in Evidence & Admin.`,
          relatedEntityId: g.id,
          createdAtIso: checkedAtIso,
        });
        if (qNotif) newNotifications.push(qNotif);
      }
    }
  }

  const succeededCount = sourceOutcomes.filter((s) => s.status === 'success').length;
  const failedCount = sourceOutcomes.filter((s) => s.status === 'error').length;

  state.lastCheckAtIso = checkedAtIso;
  if (succeededCount > 0) {
    state.lastSuccessfulCheckAtIso = checkedAtIso;
  }
  state.nextScheduledCheckAtIso = computeNextCheckIso(checkedAtIso, state.frequencyHours);

  const log: EvidenceCheckLog = {
    id: `sync_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    checkedAtIso,
    trigger: options.trigger,
    triggeredBy: options.triggeredBy,
    sourcesChecked: sourceOutcomes.length,
    sourcesSucceeded: succeededCount,
    sourcesFailed: failedCount,
    newGuidelinesCount: newGuidelines.length,
    updatedGuidelinesCount: updatedGuidelines.length,
    newTrialsCount: newTrials.length,
    questionsFlaggedCount: newImpactReviews.length,
    summary: `Checked ${sourceOutcomes.length} official source(s) (${succeededCount} succeeded, ${failedCount} failed). Detected ${newGuidelines.length} new guideline(s), ${updatedGuidelines.length} updated guideline(s), ${newTrials.length} new trial(s), and flagged ${newImpactReviews.length} question(s) for specialist review.`,
    sourceOutcomes,
  };

  state.checkLogs.unshift(log);
  if (state.checkLogs.length > 80) {
    state.checkLogs = state.checkLogs.slice(0, 80);
  }

  saveSurveillanceState(state);

  return {
    log,
    newGuidelines,
    updatedGuidelines,
    newTrials,
    newImpactReviews,
    newNotifications,
    state,
  };
}

export function recordCloudSchedulerExecution(headers: Record<string, string | string[] | undefined>): void {
  const state = loadSurveillanceState();
  const nowIso = new Date().toISOString();
  const csHeader = String(headers['x-cloudscheduler'] || '').toLowerCase() === 'true';
  const jobNameRaw = headers['x-cloudscheduler-jobname'];
  const jobName = Array.isArray(jobNameRaw) ? jobNameRaw[0] : jobNameRaw || null;
  const cronSecretConfigured = Boolean(process.env.CRON_SECRET && process.env.CRON_SECRET.trim().length > 0);

  state.cloudSchedulerTelemetry = {
    deployedAndVerified: Boolean(csHeader && cronSecretConfigured),
    cronSecretConfigured,
    lastCronExecutionAtIso: nowIso,
    lastCloudSchedulerHeaderSeen: csHeader,
    lastCloudSchedulerJobName: jobName ? String(jobName).slice(0, 120) : null,
    inProcessFallbackTimerIntervalHours: state.frequencyHours,
    note:
      csHeader && cronSecretConfigured
        ? `Verified Google Cloud Scheduler execution (${jobName || 'scheduled job'}) at ${nowIso}.`
        : 'Cron endpoint executed via authenticated HTTP call (no X-CloudScheduler: true header detected — external Google Cloud Scheduler job is not yet verified as deployed).',
  };
  saveSurveillanceState(state);
}

export function cleanupControlledTestRecords(): SurveillancePersistentState {
  const state = loadSurveillanceState();
  state.detectedGuidelines = state.detectedGuidelines.filter(
    (g) => !g.isTestRecord && !g.id.startsWith('sample_') && !g.title.includes('[CONTROLLED SAMPLE')
  );
  state.detectedTrials = state.detectedTrials.filter(
    (t) => !t.isTestRecord && !t.id.startsWith('sample_')
  );
  state.impactReviews = state.impactReviews.filter(
    (r) => !r.guidelineId.startsWith('sample_')
  );
  state.notifications = state.notifications.filter(
    (n) => !n.dedupeKey.includes('controlled_sample_') && !n.title.includes('[Controlled Test]')
  );
  saveSurveillanceState(state);
  return state;
}
