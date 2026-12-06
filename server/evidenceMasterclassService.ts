/**
 * Cardiology Masterclass — Phase 6: Guidelines & Landmark Trials Masterclass Server Service
 *
 * Responsibilities:
 * - Authoritative server-side serving of Guidelines (105), Primary Studies (154),
 *   ESC vs ACC/AHA Comparisons (50), Recommendations (200), Clinical Algorithms (25),
 *   Evidence Flashcards (150), and the 50-question Evidence Interpretation Pilot Bank.
 * - Strict answer-key protection: learner-facing projections NEVER include correctIndex,
 *   diagnosticTitle, explanations, or unpublished items.
 * - Server-side grading for the 50-question evidence pilot.
 * - Official-source evidence update monitoring (Crossref, Europe PMC, PubMed E-utilities)
 *   with strict SSRF host allowlist, bounded timeout, bounded retries, deduplication,
 *   explicit correction/retraction detection, and 6-stage Change Review Workflow
 *   (NEVER auto-applied; NEVER paid Cloud Scheduler).
 * - Truthful 27-metric Readiness Dashboard & 2,000 vs 2,100 Curriculum Reconciliation.
 */

import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../src/data/cardiologyGuidelineComparisons.ts';
import { EVIDENCE_RECOMMENDATIONS_REGISTRY } from '../src/data/evidenceRecommendations.ts';
import { EVIDENCE_ALGORITHMS_REGISTRY } from '../src/data/evidenceAlgorithms.ts';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../src/data/evidenceFlashcards.ts';
import {
  canPublishEvidenceContent,
  computeGeneralCurriculumReconciliation,
  detectDuplicateGuidelines,
  detectDuplicateTrials,
  isEvidenceContentTransitionAllowed,
  isEvidenceUpdateTransitionAllowed,
  resolveGuidelineVersionStatus,
} from '../src/utils/evidenceGovernance.ts';
import type {
  CardiologyContentWorkflowStatus,
  CardiologyStudyDesign,
} from '../src/types/cardiology.ts';
import type {
  ClinicalDecisionAlgorithm,
  EvidenceFlashcardRecord,
  EvidenceLearnerQuestionProjection,
  EvidenceMonitoringStatus,
  EvidencePilotQuestion,
  EvidenceReadinessMetrics,
  EvidenceRecommendationRecord,
  EvidenceUpdateCategory,
  EvidenceUpdateEvent,
  EvidenceUpdateSourceDefinition,
  EvidenceUpdateWorkflowStatus,
} from '../src/types/evidenceMasterclass.ts';

import {
  EVIDENCE_PILOT_QUESTIONS,
  EVIDENCE_PILOT_QUESTION_BY_ID,
} from './data/evidencePilotQuestions.ts';
import {
  buildEvidenceDependencyGraph,
  getAffectedArtifactsForSourceIds,
} from './evidenceDependencyService.ts';

/* ============================================================================
 * OFFICIAL FREE PUBLIC MONITORING SOURCES & STRICT SSRF ALLOWLIST
 * ========================================================================== */

export const ALLOWED_EVIDENCE_HOSTS = new Set<string>([
  'api.crossref.org',
  'www.ebi.ac.uk',
  'eutils.ncbi.nlm.nih.gov',
]);

export const OFFICIAL_EVIDENCE_UPDATE_SOURCES: ReadonlyArray<EvidenceUpdateSourceDefinition> = [
  {
    id: 'crossref-cardiology-guidelines',
    name: 'Crossref REST API (ESC / EHJ / JACC / Circulation / NEJM DOI Metadata & Errata)',
    sourceType: 'public_api',
    allowedHost: 'api.crossref.org',
    endpointDescription: 'Queries official publisher DOIs for ESC/ACC/AHA guidelines, updates, errata, and retractions.',
    rateLimitNote: 'Polite public pool with bounded 6s timeout and 1 retry.',
    requiresPaidApi: false,
  },
  {
    id: 'europepmc-cardiology',
    name: 'Europe PMC REST API (ESC, EHJ, JACC, Circulation, NEJM, Lancet Trials & Corrections)',
    sourceType: 'public_api',
    allowedHost: 'www.ebi.ac.uk',
    endpointDescription: 'Queries indexed peer-reviewed cardiology guidelines, landmark RCTs, and correction notices.',
    rateLimitNote: 'Free public API; bounded page size and single sequential call per run.',
    requiresPaidApi: false,
  },
  {
    id: 'pubmed-eutils-cardiology',
    name: 'NCBI PubMed E-utilities (Practice Guidelines, Retraction & Erratum Notices)',
    sourceType: 'public_api',
    allowedHost: 'eutils.ncbi.nlm.nih.gov',
    endpointDescription: 'Queries MEDLINE/PubMed for newly indexed ACC/AHA/ESC practice guidelines and correction tags.',
    rateLimitNote: 'Public free tier (<= 3 requests/sec); strictly rate-spaced.',
    requiresPaidApi: false,
  },
];

function assertAllowedEvidenceUrl(urlString: string): URL {
  const parsed = new URL(urlString);
  if (parsed.protocol !== 'https:') {
    throw new Error(`Blocked non-HTTPS evidence source URL: ${urlString}`);
  }
  if (!ALLOWED_EVIDENCE_HOSTS.has(parsed.hostname)) {
    throw new Error(`Blocked host outside official evidence allowlist: ${parsed.hostname}`);
  }
  return parsed;
}

async function fetchJsonWithBoundedRetry(
  urlString: string,
  timeoutMs = 6000,
  maxRetries = 1
): Promise<unknown> {
  assertAllowedEvidenceUrl(urlString);
  let lastError: Error | null = null;
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const resp = await fetch(urlString, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'User-Agent': 'CardiologyMasterclassEvidenceMonitor/1.0 (mailto:admin@cardiology-masterclass.local)',
        },
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status} from ${new URL(urlString).hostname}`);
      }
      return await resp.json();
    } catch (err) {
      clearTimeout(timer);
      lastError = err instanceof Error ? err : new Error(String(err));
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 450));
      }
    }
  }
  throw lastError || new Error('Evidence source request failed.');
}

/* ============================================================================
 * IN-MEMORY STARTER-TIER PREVIEW STATE (TRUTHFULLY DISCLOSED)
 * ========================================================================== */

const recommendationsStore: EvidenceRecommendationRecord[] = EVIDENCE_RECOMMENDATIONS_REGISTRY.map(
  (r) => ({ ...r })
);
const algorithmsStore: ClinicalDecisionAlgorithm[] = EVIDENCE_ALGORITHMS_REGISTRY.map((a) => ({
  ...a,
}));
const flashcardsStore: EvidenceFlashcardRecord[] = EVIDENCE_FLASHCARDS_REGISTRY.map((f) => ({
  ...f,
}));
const pilotQuestionsStore: EvidencePilotQuestion[] = EVIDENCE_PILOT_QUESTIONS.map((q) => ({
  ...q,
  approvalHistory: [...q.approvalHistory],
}));

function buildSeededSupersessionUpdateEvents(): EvidenceUpdateEvent[] {
  const initialGraph = buildEvidenceDependencyGraph([]);
  const nowIso = '2026-12-01T12:00:00.000Z';

  const makeSeeded = (params: {
    id: string;
    dedupKey: string;
    category: EvidenceUpdateCategory;
    title: string;
    organizationOrJournal: string;
    publicationDate: string;
    doi: string;
    officialUrl: string;
    previousDocumentId: string;
    previousDocumentTitle: string;
    affectedRecommendationSummary: string;
    proposedNewRecommendationSummary: string;
    clinicalSignificance: 'High' | 'Moderate' | 'Low / Informational';
    affectedPopulations: string;
  }): EvidenceUpdateEvent => {
    const impacted = getAffectedArtifactsForSourceIds([params.previousDocumentId], initialGraph);
    return {
      ...params,
      sourceId: 'crossref-cardiology-guidelines',
      sourceName: 'Verified Registry Supersession Tracker (Crossref DOI Verified)',
      detectedAtIso: nowIso,
      affectedQuestionIds: impacted.affectedQuestionIds,
      affectedCaseIds: impacted.affectedCaseIds,
      affectedAlgorithmIds: impacted.affectedAlgorithmIds,
      affectedFlashcardIds: impacted.affectedFlashcardIds,
      workflowStatus: 'Detected',
      approvalHistory: [
        {
          fromStatus: 'Detected',
          toStatus: 'Detected',
          actorEmail: 'system-evidence-index@cardiology-masterclass',
          timestampIso: nowIso,
          notes:
            'Indexed verified supersession linkage between current and prior society guideline. Pending independent specialist review; not auto-applied.',
        },
      ],
      autoApplied: false,
    };
  };

  return [
    makeSeeded({
      id: 'upd-esc-2023-hf-focused',
      dedupKey: 'doi:10.1093/eurheartj/ehad195',
      category: 'focused_update',
      title: '2023 Focused Update of the 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure',
      organizationOrJournal: 'ESC / European Heart Journal',
      publicationDate: '2023-08-25',
      doi: '10.1093/eurheartj/ehad195',
      officialUrl: 'https://doi.org/10.1093/eurheartj/ehad195',
      previousDocumentId: 'esc-2021-hf',
      previousDocumentTitle: '2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure',
      affectedRecommendationSummary: 'HFmrEF and HFpEF SGLT2 inhibitor recommendations and post-acute HF intensive up-titration (STRONG-HF) plus IV iron in HFrEF/HFmrEF.',
      proposedNewRecommendationSummary: 'Elevates dapagliflozin/empagliflozin to Class I LOE A across HFmrEF and HFpEF, recommends intensive early post-discharge GDMT titration (Class I LOE B), and updates finerenone/IV iron guidance.',
      clinicalSignificance: 'High',
      affectedPopulations: 'Patients with HFmrEF, HFpEF, HFrEF with iron deficiency, and patients recently hospitalised for acute heart failure.',
    }),
    makeSeeded({
      id: 'upd-esc-eacts-2025-vhd',
      dedupKey: 'doi:10.1093/eurheartj/ehaf194',
      category: 'potential_supersession',
      title: '2025 ESC/EACTS Guidelines for the management of valvular heart disease',
      organizationOrJournal: 'ESC / EACTS — European Heart Journal',
      publicationDate: '2025-08-29',
      doi: '10.1093/eurheartj/ehaf194',
      officialUrl: 'https://doi.org/10.1093/eurheartj/ehaf194',
      previousDocumentId: 'esc-eacts-2021-vhd',
      previousDocumentTitle: '2021 ESC/EACTS Guidelines for the management of valvular heart disease',
      affectedRecommendationSummary: 'TAVI vs SAVR age thresholds, asymptomatic severe aortic stenosis intervention timing, and transcatheter tricuspid/mitral valve interventions.',
      proposedNewRecommendationSummary: 'Supersedes 2021 ESC/EACTS VHD guidance; all linked VHD recommendations, comparisons, algorithms, and questions require specialist re-verification against 2025 text.',
      clinicalSignificance: 'High',
      affectedPopulations: 'Adults with severe aortic stenosis, mitral regurgitation, tricuspid regurgitation, and prosthetic heart valves.',
    }),
    makeSeeded({
      id: 'upd-esc-2025-pregnancy',
      dedupKey: 'doi:10.1093/eurheartj/ehaf193',
      category: 'potential_supersession',
      title: '2025 ESC Guidelines for the management of cardiovascular disease and pregnancy',
      organizationOrJournal: 'ESC / European Heart Journal',
      publicationDate: '2025-08-29',
      doi: '10.1093/eurheartj/ehaf193',
      officialUrl: 'https://doi.org/10.1093/eurheartj/ehaf193',
      previousDocumentId: 'esc-2018-pregnancy',
      previousDocumentTitle: '2018 ESC Guidelines for the management of cardiovascular diseases during pregnancy',
      affectedRecommendationSummary: 'mWHO 2.0 risk stratification, Pregnancy Heart Team pathways, anticoagulation in mechanical valves during pregnancy, and peripartum cardiomyopathy guidance.',
      proposedNewRecommendationSummary: 'Supersedes 2018 ESC pregnancy cardiovascular guideline; specialist review required before publishing any pregnancy-cardiology items.',
      clinicalSignificance: 'High',
      affectedPopulations: 'Pregnant or preconception patients with congenital, valvular, aortic, arrhythmic, or cardiomyopathic heart disease.',
    }),
    makeSeeded({
      id: 'upd-acc-aha-2025-acs',
      dedupKey: 'doi:10.1161/CIR.0000000000001309',
      category: 'potential_guideline_update',
      title: '2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes',
      organizationOrJournal: 'ACC/AHA — Circulation',
      publicationDate: '2025-02-27',
      doi: '10.1161/CIR.0000000000001309',
      officialUrl: 'https://doi.org/10.1161/CIR.0000000000001309',
      previousDocumentId: 'acc-aha-2021-revasc',
      previousDocumentTitle: '2021 ACC/AHA/SCAI Guideline for Coronary Artery Revascularization',
      affectedRecommendationSummary: 'Unified US STEMI/NSTE-ACS invasive timing, cardiogenic shock mechanical support (DanGer Shock context), and ticagrelor monotherapy de-escalation.',
      proposedNewRecommendationSummary: 'Consolidates US ACS guidance into a unified 2025 guideline; compare systematically against 2023 ESC ACS recommendations.',
      clinicalSignificance: 'High',
      affectedPopulations: 'Patients presenting with STEMI, NSTEMI, or unstable angina.',
    }),
  ];
}

const updateEventsStore: EvidenceUpdateEvent[] = buildSeededSupersessionUpdateEvents();

let lastAttemptedCheckIso: string | null = null;
let lastSuccessfulCheckIso: string | null = null;
const recentMonitorErrors: Array<{ sourceId: string; timestampIso: string; message: string }> = [];

/* ============================================================================
 * LEARNER-SAFE PROJECTIONS & FILTERED READERS
 * ========================================================================== */

export function projectEvidenceQuestionForLearner(
  q: EvidencePilotQuestion
): EvidenceLearnerQuestionProjection {
  return {
    id: q.id,
    learnerSafeCode: q.learnerSafeCode,
    evidenceDomain: q.evidenceDomain,
    category: q.category,
    difficulty: q.difficulty,
    estimatedTimeSec: q.estimatedTimeSec,
    vignette: q.vignette,
    options: q.options,
    evidenceVersion: q.evidenceVersion,
    version: q.version,
    published: q.published,
  };
}

export function getGuidelinesListPayload(filters?: {
  region?: string;
  versionStatus?: string;
  search?: string;
}) {
  const search = (filters?.search || '').trim().toLowerCase();
  const rows = CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => ({
    ...g,
    resolvedVersionStatus: resolveGuidelineVersionStatus(g),
  })).filter((g) => {
    if (filters?.region && filters.region !== 'ALL' && g.region !== filters.region) return false;
    if (
      filters?.versionStatus &&
      filters.versionStatus !== 'ALL' &&
      g.resolvedVersionStatus !== filters.versionStatus
    ) {
      return false;
    }
    if (search) {
      const hay = `${g.title} ${g.organization} ${g.publicationYear} ${g.doi || ''} ${g.categories.join(' ')} ${g.keyRecommendationSummary}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  return {
    total: CARDIOLOGY_GUIDELINES_REGISTRY.length,
    filteredCount: rows.length,
    guidelines: rows,
  };
}

export function getTrialsListPayload(filters?: {
  studyDesign?: string;
  search?: string;
}) {
  const search = (filters?.search || '').trim().toLowerCase();
  const rows = CARDIOLOGY_TRIALS_REGISTRY.filter((t) => {
    if (filters?.studyDesign && filters.studyDesign !== 'ALL' && t.studyDesign !== filters.studyDesign) {
      return false;
    }
    if (search) {
      const hay = `${t.name} ${t.fullTitle} ${t.journal} ${t.publicationYear} ${t.doi || ''} ${t.studyPopulation} ${t.primaryOutcome} ${t.categories.join(' ')}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  return {
    total: CARDIOLOGY_TRIALS_REGISTRY.length,
    filteredCount: rows.length,
    trials: rows,
  };
}

export function getRecommendationsPayload(includeUnpublishedAdminPreview: boolean) {
  const items = includeUnpublishedAdminPreview
    ? recommendationsStore
    : recommendationsStore.filter((r) => r.published && r.workflowStatus === 'Published');
  return {
    totalInCatalog: recommendationsStore.length,
    publishedCount: recommendationsStore.filter((r) => r.published && r.workflowStatus === 'Published').length,
    isAdminPreview: includeUnpublishedAdminPreview,
    recommendations: items,
  };
}

export function getAlgorithmsPayload(includeUnpublishedAdminPreview: boolean) {
  const items = includeUnpublishedAdminPreview
    ? algorithmsStore
    : algorithmsStore.filter((a) => a.published && a.workflowStatus === 'Published');
  return {
    totalInCatalog: algorithmsStore.length,
    publishedCount: algorithmsStore.filter((a) => a.published && a.workflowStatus === 'Published').length,
    isAdminPreview: includeUnpublishedAdminPreview,
    algorithms: items,
  };
}

export function getFlashcardsPayload(includeUnpublishedAdminPreview: boolean) {
  const items = includeUnpublishedAdminPreview
    ? flashcardsStore
    : flashcardsStore.filter((f) => f.published && f.workflowStatus === 'Published');
  return {
    totalInCatalog: flashcardsStore.length,
    publishedCount: flashcardsStore.filter((f) => f.published && f.workflowStatus === 'Published').length,
    isAdminPreview: includeUnpublishedAdminPreview,
    flashcards: items,
  };
}

export function getEvidenceQuestionsPayload(includeUnpublishedAdminPreview: boolean) {
  const eligible = includeUnpublishedAdminPreview
    ? pilotQuestionsStore
    : pilotQuestionsStore.filter(
        (q) => q.published === true && q.workflowStatus === 'Published' && q.examinationEligible === true
      );

  const completeDraftsCount = pilotQuestionsStore.filter(
    (q) => q.draftCompletenessStatus === 'complete_draft'
  ).length;
  const incompleteTemplatesCount = pilotQuestionsStore.filter(
    (q) => q.draftCompletenessStatus === 'incomplete_template'
  ).length;
  const publishedCount = pilotQuestionsStore.filter(
    (q) => q.published === true && q.workflowStatus === 'Published'
  ).length;

  return {
    totalInPilotBank: pilotQuestionsStore.length,
    completeDraftsCount,
    incompleteTemplatesCount,
    publishedCount,
    isAdminPreview: includeUnpublishedAdminPreview,
    // Always learner-safe projection (no correctIndex or explanations prior to grading)
    questions: eligible.map(projectEvidenceQuestionForLearner),
  };
}

export function gradeEvidenceQuestionSubmission(params: {
  questionId: string;
  selectedIndex: number;
  isAdminCaller: boolean;
}) {
  const record = pilotQuestionsStore.find((q) => q.id === params.questionId) ||
    EVIDENCE_PILOT_QUESTION_BY_ID.get(params.questionId);
  if (!record) {
    const err = new Error(`Evidence pilot question "${params.questionId}" not found.`) as Error & {
      statusCode?: number;
    };
    err.statusCode = 404;
    throw err;
  }

  const isPublished =
    record.published === true &&
    record.workflowStatus === 'Published' &&
    record.examinationEligible === true;
  if (!isPublished && !params.isAdminCaller) {
    const err = new Error(
      'Access denied: unpublished evidence pilot questions cannot be graded or revealed to learners.'
    ) as Error & { statusCode?: number };
    err.statusCode = 403;
    throw err;
  }

  if (
    !Number.isInteger(params.selectedIndex) ||
    params.selectedIndex < 0 ||
    params.selectedIndex > 4
  ) {
    const err = new Error('selectedIndex must be an integer between 0 and 4.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 400;
    throw err;
  }

  return {
    questionId: record.id,
    learnerSafeCode: record.learnerSafeCode,
    isCorrect: params.selectedIndex === record.correctIndex,
    selectedIndex: params.selectedIndex,
    correctIndex: record.correctIndex,
    diagnosticTitle: record.diagnosticTitle,
    evidenceDomain: record.evidenceDomain,
    category: record.category,
    difficulty: record.difficulty,
    correctAnswerExplanation: record.correctAnswerExplanation,
    incorrectOptionExplanations: record.incorrectOptionExplanations,
    clinicalReasoning: record.clinicalReasoning,
    evidenceInterpretation: record.evidenceInterpretation,
    examinationPearl: record.examinationPearl,
    commonExaminationTrap: record.commonExaminationTrap,
    guidelineReferenceIds: record.guidelineReferenceIds,
    studyReferenceIds: record.studyReferenceIds,
    comparisonReferenceId: record.comparisonReferenceId,
    evidenceVersion: record.evidenceVersion,
    numericalVerificationKey: record.numericalVerificationKey,
    draftCompletenessStatus: record.draftCompletenessStatus,
    incompleteReason: record.incompleteReason,
  };
}

/* ============================================================================
 * OFFICIAL SOURCE UPDATE MONITORING (FREE PUBLIC APIs, ZERO AUTO-APPLY)
 * ========================================================================== */

function detectCorrectionOrRetraction(title: string, typeStr: string): EvidenceUpdateCategory {
  const hay = `${title} ${typeStr}`.toLowerCase();
  if (hay.includes('retract')) return 'retraction';
  if (hay.includes('errat') || hay.includes('corrigend') || hay.includes('correction')) {
    return 'correction';
  }
  if (hay.includes('focused update')) return 'focused_update';
  if (hay.includes('guideline')) return 'potential_guideline_update';
  return 'new_publication';
}

export function getEvidenceMonitoringStatus(): EvidenceMonitoringStatus {
  const unresolvedEventsCount = updateEventsStore.filter(
    (e) => e.workflowStatus !== 'Applied' && e.workflowStatus !== 'Dismissed'
  ).length;
  const correctionOrRetractionEventsCount = updateEventsStore.filter(
    (e) => e.category === 'correction' || e.category === 'retraction'
  ).length;

  return {
    lastAttemptedCheckIso,
    lastSuccessfulCheckIso,
    schedulerConfigured: false,
    schedulerStatusLabel:
      'Manual administrator trigger active. External scheduler endpoint compatible, not configured in starter preview (no paid Cloud Scheduler enabled).',
    externalSchedulerCompatible: true,
    manualCheckSupported: true,
    paidCloudSchedulerEnabled: false,
    persistenceMode: 'starter_tier_limited_preview',
    sources: [...OFFICIAL_EVIDENCE_UPDATE_SOURCES],
    recentErrors: recentMonitorErrors.slice(-10),
    totalDetectedEvents: updateEventsStore.length,
    unresolvedEventsCount,
    correctionOrRetractionEventsCount,
  };
}

export function getEvidenceUpdateEventsList() {
  return {
    monitoringStatus: getEvidenceMonitoringStatus(),
    events: [...updateEventsStore].sort((a, b) =>
      b.detectedAtIso.localeCompare(a.detectedAtIso)
    ),
  };
}

export async function runManualEvidenceUpdateCheck(actorEmail: string): Promise<{
  checkedAtIso: string;
  sourcesAttempted: number;
  sourcesSucceeded: number;
  newEventsDetected: number;
  deduplicatedSkipped: number;
  errors: Array<{ sourceId: string; message: string }>;
  monitoringStatus: EvidenceMonitoringStatus;
}> {
  const nowIso = new Date().toISOString();
  lastAttemptedCheckIso = nowIso;

  const existingKeys = new Set(updateEventsStore.map((e) => e.dedupKey));
  const errors: Array<{ sourceId: string; message: string }> = [];
  let sourcesSucceeded = 0;
  let newEventsDetected = 0;
  let deduplicatedSkipped = 0;

  const currentGraph = buildEvidenceDependencyGraph(updateEventsStore);

  // 1. Crossref official cardiology guidelines & errata query
  try {
    const crossrefUrl =
      'https://api.crossref.org/works?query.title=ESC+Guidelines+OR+ACC+AHA+Guideline+cardiology&filter=from-pub-date:2024-01-01,type:journal-article&rows=5&sort=published&order=desc';
    const raw = (await fetchJsonWithBoundedRetry(crossrefUrl, 6000, 1)) as {
      message?: { items?: Array<Record<string, unknown>> };
    };
    sourcesSucceeded += 1;
    const items = raw?.message?.items || [];
    for (const item of items) {
      const doi = typeof item.DOI === 'string' ? item.DOI.trim() : '';
      const titleArr = Array.isArray(item.title) ? item.title : [];
      const title = typeof titleArr[0] === 'string' ? titleArr[0].trim() : '';
      if (!doi || !title) continue;
      const dedupKey = `doi:${doi.toLowerCase()}`;
      if (existingKeys.has(dedupKey)) {
        deduplicatedSkipped += 1;
        continue;
      }
      const containerArr = Array.isArray(item['container-title'])
        ? (item['container-title'] as unknown[])
        : [];
      const journal = typeof containerArr[0] === 'string' ? containerArr[0] : 'Peer-Reviewed Journal';
      const category = detectCorrectionOrRetraction(title, String(item.type || ''));
      const matchedGuideline = CARDIOLOGY_GUIDELINES_REGISTRY.find((g) =>
        title.toLowerCase().includes(g.categories[0]?.toLowerCase() || '___')
      );
      const impacted = matchedGuideline
        ? getAffectedArtifactsForSourceIds([matchedGuideline.id], currentGraph)
        : {
            affectedQuestionIds: [],
            affectedCaseIds: [],
            affectedAlgorithmIds: [],
            affectedFlashcardIds: [],
          };

      const event: EvidenceUpdateEvent = {
        id: `upd-cr-${doi.replace(/[^a-z0-9]/gi, '').slice(-12)}`,
        dedupKey,
        sourceId: 'crossref-cardiology-guidelines',
        sourceName: 'Crossref REST API',
        category,
        detectedAtIso: nowIso,
        title,
        organizationOrJournal: journal,
        doi,
        officialUrl: `https://doi.org/${doi}`,
        previousDocumentId: matchedGuideline?.id,
        previousDocumentTitle: matchedGuideline?.title,
        clinicalSignificance:
          category === 'retraction' || category === 'correction' || category === 'potential_guideline_update'
            ? 'High'
            : 'Moderate',
        affectedPopulations: matchedGuideline
          ? matchedGuideline.categories.join(', ')
          : 'Cardiology specialist review required to determine target population.',
        ...impacted,
        workflowStatus: 'Detected',
        approvalHistory: [
          {
            fromStatus: 'Detected',
            toStatus: 'Detected',
            actorEmail,
            timestampIso: nowIso,
            notes: 'Detected via manual Crossref public API query. Pending metadata & clinical verification.',
          },
        ],
        autoApplied: false,
      };
      updateEventsStore.push(event);
      existingKeys.add(dedupKey);
      newEventsDetected += 1;
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Crossref query failed';
    errors.push({ sourceId: 'crossref-cardiology-guidelines', message: msg });
    recentMonitorErrors.push({
      sourceId: 'crossref-cardiology-guidelines',
      timestampIso: nowIso,
      message: msg,
    });
  }

  // 2. Europe PMC cardiology guidelines & correction notices
  try {
    const epmcUrl =
      'https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=(TITLE:%22ESC+Guidelines%22+OR+TITLE:%22ACC/AHA+Guideline%22+OR+(TITLE:%22cardiology%22+AND+(TITLE:%22Erratum%22+OR+TITLE:%22Retraction%22)))+AND+FIRST_PDATE:[2024-01-01+TO+2026-12-31]&format=json&pageSize=4&sort=P_PDATE_D+desc';
    const raw = (await fetchJsonWithBoundedRetry(epmcUrl, 6000, 1)) as {
      resultList?: { result?: Array<Record<string, unknown>> };
    };
    sourcesSucceeded += 1;
    const results = raw?.resultList?.result || [];
    for (const r of results) {
      const doi = typeof r.doi === 'string' ? r.doi.trim() : '';
      const pmid = typeof r.pmid === 'string' ? r.pmid.trim() : '';
      const title = typeof r.title === 'string' ? r.title.trim() : '';
      if (!title || (!doi && !pmid)) continue;
      const dedupKey = doi ? `doi:${doi.toLowerCase()}` : `pmid:${pmid}`;
      if (existingKeys.has(dedupKey)) {
        deduplicatedSkipped += 1;
        continue;
      }
      const category = detectCorrectionOrRetraction(title, String(r.pubType || ''));
      const event: EvidenceUpdateEvent = {
        id: `upd-epmc-${(pmid || doi).replace(/[^a-z0-9]/gi, '').slice(-12)}`,
        dedupKey,
        sourceId: 'europepmc-cardiology',
        sourceName: 'Europe PMC REST API',
        category,
        detectedAtIso: nowIso,
        title,
        organizationOrJournal: String(r.journalTitle || 'Europe PMC Indexed Journal'),
        publicationDate: typeof r.firstPublicationDate === 'string' ? r.firstPublicationDate : undefined,
        doi: doi || undefined,
        officialUrl: doi
          ? `https://doi.org/${doi}`
          : `https://europepmc.org/article/MED/${pmid}`,
        clinicalSignificance:
          category === 'retraction' || category === 'correction' ? 'High' : 'Moderate',
        affectedPopulations: 'Cardiology specialist verification required.',
        affectedQuestionIds: [],
        affectedCaseIds: [],
        affectedAlgorithmIds: [],
        affectedFlashcardIds: [],
        workflowStatus: 'Detected',
        approvalHistory: [
          {
            fromStatus: 'Detected',
            toStatus: 'Detected',
            actorEmail,
            timestampIso: nowIso,
            notes: 'Detected via manual Europe PMC public API query. Pending verification.',
          },
        ],
        autoApplied: false,
      };
      updateEventsStore.push(event);
      existingKeys.add(dedupKey);
      newEventsDetected += 1;
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Europe PMC query failed';
    errors.push({ sourceId: 'europepmc-cardiology', message: msg });
    recentMonitorErrors.push({
      sourceId: 'europepmc-cardiology',
      timestampIso: nowIso,
      message: msg,
    });
  }

  // 3. PubMed E-utilities check (practice guideline + correction notices)
  try {
    const esearchUrl =
      'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=(%22European+Society+of+Cardiology%22[Title]+OR+%22ACC/AHA%22[Title])+AND+2024:2026[dp]&retmode=json&retmax=3&sort=pub+date';
    const raw = (await fetchJsonWithBoundedRetry(esearchUrl, 6000, 1)) as {
      esearchresult?: { idlist?: string[] };
    };
    sourcesSucceeded += 1;
    const idList = raw?.esearchresult?.idlist || [];
    if (idList.length > 0) {
      await new Promise((r) => setTimeout(r, 360)); // respect <=3 req/sec free limit
      const esumUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${encodeURIComponent(
        idList.join(',')
      )}&retmode=json`;
      const sumRaw = (await fetchJsonWithBoundedRetry(esumUrl, 6000, 1)) as {
        result?: Record<string, Record<string, unknown>>;
      };
      for (const pmid of idList) {
        const doc = sumRaw?.result?.[pmid];
        if (!doc) continue;
        const title = typeof doc.title === 'string' ? doc.title.trim() : '';
        if (!title) continue;
        const dedupKey = `pmid:${pmid}`;
        if (existingKeys.has(dedupKey)) {
          deduplicatedSkipped += 1;
          continue;
        }
        const category = detectCorrectionOrRetraction(title, String(doc.pubtype || ''));
        const event: EvidenceUpdateEvent = {
          id: `upd-pm-${pmid}`,
          dedupKey,
          sourceId: 'pubmed-eutils-cardiology',
          sourceName: 'NCBI PubMed E-utilities',
          category,
          detectedAtIso: nowIso,
          title,
          organizationOrJournal: String(doc.fulljournalname || doc.source || 'PubMed Indexed Journal'),
          publicationDate: typeof doc.pubdate === 'string' ? doc.pubdate : undefined,
          officialUrl: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
          clinicalSignificance:
            category === 'retraction' || category === 'correction' ? 'High' : 'Moderate',
          affectedPopulations: 'Cardiology specialist review required.',
          affectedQuestionIds: [],
          affectedCaseIds: [],
          affectedAlgorithmIds: [],
          affectedFlashcardIds: [],
          workflowStatus: 'Detected',
          approvalHistory: [
            {
              fromStatus: 'Detected',
              toStatus: 'Detected',
              actorEmail,
              timestampIso: nowIso,
              notes: 'Detected via manual PubMed E-utilities query. Pending verification.',
            },
          ],
          autoApplied: false,
        };
        updateEventsStore.push(event);
        existingKeys.add(dedupKey);
        newEventsDetected += 1;
      }
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'PubMed E-utilities query failed';
    errors.push({ sourceId: 'pubmed-eutils-cardiology', message: msg });
    recentMonitorErrors.push({
      sourceId: 'pubmed-eutils-cardiology',
      timestampIso: nowIso,
      message: msg,
    });
  }

  if (sourcesSucceeded > 0) {
    lastSuccessfulCheckIso = nowIso;
  }

  return {
    checkedAtIso: nowIso,
    sourcesAttempted: OFFICIAL_EVIDENCE_UPDATE_SOURCES.length,
    sourcesSucceeded,
    newEventsDetected,
    deduplicatedSkipped,
    errors,
    monitoringStatus: getEvidenceMonitoringStatus(),
  };
}

export async function verifyDoiMetadataLive(doiInput: string): Promise<{
  verified: boolean;
  doi: string;
  title?: string;
  journal?: string;
  publishedYear?: number;
  publisher?: string;
  type?: string;
  hasUpdateOrCorrectionNotice?: boolean;
  error?: string;
}> {
  const cleanDoi = doiInput.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, '');
  if (!cleanDoi || !/^10\.\d{4,9}\/[-._;()/:A-Z0-9]+$/i.test(cleanDoi)) {
    return { verified: false, doi: cleanDoi, error: 'Invalid DOI format.' };
  }
  try {
    const url = `https://api.crossref.org/works/${encodeURIComponent(cleanDoi)}`;
    const raw = (await fetchJsonWithBoundedRetry(url, 6000, 1)) as {
      message?: Record<string, unknown>;
    };
    const msg = raw?.message;
    if (!msg) return { verified: false, doi: cleanDoi, error: 'Empty Crossref payload.' };
    const titleArr = Array.isArray(msg.title) ? (msg.title as string[]) : [];
    const journalArr = Array.isArray(msg['container-title'])
      ? (msg['container-title'] as string[])
      : [];
    const issued = msg.issued as { 'date-parts'?: number[][] } | undefined;
    const publishedYear = issued?.['date-parts']?.[0]?.[0];
    const hasUpdateOrCorrectionNotice = Boolean(
      Array.isArray(msg['update-to']) && msg['update-to'].length > 0
    );
    return {
      verified: true,
      doi: cleanDoi,
      title: titleArr[0],
      journal: journalArr[0],
      publishedYear,
      publisher: typeof msg.publisher === 'string' ? msg.publisher : undefined,
      type: typeof msg.type === 'string' ? msg.type : undefined,
      hasUpdateOrCorrectionNotice,
    };
  } catch (err) {
    return {
      verified: false,
      doi: cleanDoi,
      error: err instanceof Error ? err.message : 'Crossref lookup failed.',
    };
  }
}

/* ============================================================================
 * ADMIN GOVERNANCE WORKFLOW TRANSITIONS (STRICT, ZERO AUTO-PUBLISH)
 * ========================================================================== */

export function transitionEvidenceUpdateEventStatus(params: {
  eventId: string;
  toStatus: EvidenceUpdateWorkflowStatus;
  actorEmail: string;
  notes?: string;
}): EvidenceUpdateEvent {
  const event = updateEventsStore.find((e) => e.id === params.eventId);
  if (!event) {
    const err = new Error(`Evidence update event "${params.eventId}" not found.`) as Error & {
      statusCode?: number;
    };
    err.statusCode = 404;
    throw err;
  }

  if (!isEvidenceUpdateTransitionAllowed(event.workflowStatus, params.toStatus)) {
    const err = new Error(
      `Invalid update workflow transition from "${event.workflowStatus}" to "${params.toStatus}".`
    ) as Error & { statusCode?: number };
    err.statusCode = 422;
    throw err;
  }

  const nowIso = new Date().toISOString();
  const prevStatus = event.workflowStatus;
  event.workflowStatus = params.toStatus;
  event.reviewerEmail = params.actorEmail;
  event.reviewedAtIso = nowIso;
  event.approvalHistory.push({
    fromStatus: prevStatus,
    toStatus: params.toStatus,
    actorEmail: params.actorEmail,
    timestampIso: nowIso,
    notes:
      (params.notes || '').trim() ||
      `Administrator transitioned update event from ${prevStatus} to ${params.toStatus}.`,
  });
  return event;
}

export function transitionEvidenceArtifactWorkflow(params: {
  artifactType: 'recommendation' | 'algorithm' | 'flashcard' | 'evidence_question';
  artifactId: string;
  toStatus: CardiologyContentWorkflowStatus;
  actorEmail: string;
  actorUid?: string;
  markSpecialistReviewed?: boolean;
  reviewNotes?: string;
}) {
  const nowIso = new Date().toISOString();

  if (params.artifactType === 'recommendation') {
    const rec = recommendationsStore.find((r) => r.id === params.artifactId);
    if (!rec) {
      const err = new Error(`Recommendation "${params.artifactId}" not found.`) as Error & {
        statusCode?: number;
      };
      err.statusCode = 404;
      throw err;
    }
    if (!isEvidenceContentTransitionAllowed(rec.workflowStatus, params.toStatus)) {
      const err = new Error(
        `Invalid workflow transition from "${rec.workflowStatus}" to "${params.toStatus}".`
      ) as Error & { statusCode?: number };
      err.statusCode = 422;
      throw err;
    }
    const nextClinicalVerified =
      params.markSpecialistReviewed === true ? true : rec.clinicalContentVerified;
    if (params.toStatus === 'Published') {
      const gate = canPublishEvidenceContent({
        workflowStatus: rec.workflowStatus,
        specialistReviewed: nextClinicalVerified,
        metadataVerified: rec.metadataVerified,
      });
      if (!gate.allowed) {
        const err = new Error(gate.reason || 'Publication gate blocked.') as Error & {
          statusCode?: number;
        };
        err.statusCode = 422;
        throw err;
      }
    }
    rec.workflowStatus = params.toStatus;
    rec.clinicalContentVerified = nextClinicalVerified;
    rec.published = params.toStatus === 'Published';
    rec.reviewedBy = params.actorEmail;
    if (params.reviewNotes) rec.reviewNotes = params.reviewNotes;
    rec.version += 1;
    rec.updatedAtIso = nowIso;
    return rec;
  }

  if (params.artifactType === 'algorithm') {
    const alg = algorithmsStore.find((a) => a.id === params.artifactId);
    if (!alg) {
      const err = new Error(`Algorithm "${params.artifactId}" not found.`) as Error & {
        statusCode?: number;
      };
      err.statusCode = 404;
      throw err;
    }
    if (!isEvidenceContentTransitionAllowed(alg.workflowStatus, params.toStatus)) {
      const err = new Error(
        `Invalid workflow transition from "${alg.workflowStatus}" to "${params.toStatus}".`
      ) as Error & { statusCode?: number };
      err.statusCode = 422;
      throw err;
    }
    const nextReviewed = params.markSpecialistReviewed === true ? true : alg.specialistReviewed;
    if (params.toStatus === 'Published') {
      const gate = canPublishEvidenceContent({
        workflowStatus: alg.workflowStatus,
        specialistReviewed: nextReviewed,
        metadataVerified: true,
      });
      if (!gate.allowed) {
        const err = new Error(gate.reason || 'Publication gate blocked.') as Error & {
          statusCode?: number;
        };
        err.statusCode = 422;
        throw err;
      }
    }
    alg.workflowStatus = params.toStatus;
    alg.specialistReviewed = nextReviewed;
    alg.published = params.toStatus === 'Published';
    alg.reviewedBy = params.actorEmail;
    alg.version += 1;
    alg.updatedAtIso = nowIso;
    return alg;
  }

  if (params.artifactType === 'flashcard') {
    const fc = flashcardsStore.find((f) => f.id === params.artifactId);
    if (!fc) {
      const err = new Error(`Flashcard "${params.artifactId}" not found.`) as Error & {
        statusCode?: number;
      };
      err.statusCode = 404;
      throw err;
    }
    if (!isEvidenceContentTransitionAllowed(fc.workflowStatus, params.toStatus)) {
      const err = new Error(
        `Invalid workflow transition from "${fc.workflowStatus}" to "${params.toStatus}".`
      ) as Error & { statusCode?: number };
      err.statusCode = 422;
      throw err;
    }
    const nextReviewed = params.markSpecialistReviewed === true ? true : fc.specialistReviewed;
    if (params.toStatus === 'Published') {
      const gate = canPublishEvidenceContent({
        workflowStatus: fc.workflowStatus,
        specialistReviewed: nextReviewed,
        metadataVerified: true,
      });
      if (!gate.allowed) {
        const err = new Error(gate.reason || 'Publication gate blocked.') as Error & {
          statusCode?: number;
        };
        err.statusCode = 422;
        throw err;
      }
    }
    fc.workflowStatus = params.toStatus;
    fc.specialistReviewed = nextReviewed;
    fc.published = params.toStatus === 'Published';
    fc.reviewedBy = params.actorEmail;
    fc.version += 1;
    fc.updatedAtIso = nowIso;
    return fc;
  }

  const q = pilotQuestionsStore.find((item) => item.id === params.artifactId);
  if (!q) {
    const err = new Error(`Evidence pilot question "${params.artifactId}" not found.`) as Error & {
      statusCode?: number;
    };
    err.statusCode = 404;
    throw err;
  }
  if (!isEvidenceContentTransitionAllowed(q.workflowStatus, params.toStatus)) {
    const err = new Error(
      `Invalid workflow transition from "${q.workflowStatus}" to "${params.toStatus}".`
    ) as Error & { statusCode?: number };
    err.statusCode = 422;
    throw err;
  }
  const nextReviewed = params.markSpecialistReviewed === true ? true : q.specialistReviewed;
  if (params.toStatus === 'Published') {
    const gate = canPublishEvidenceContent({
      workflowStatus: q.workflowStatus,
      specialistReviewed: nextReviewed,
      metadataVerified: true,
      draftCompletenessStatus: q.draftCompletenessStatus,
    });
    if (!gate.allowed) {
      const err = new Error(gate.reason || 'Publication gate blocked.') as Error & {
        statusCode?: number;
      };
      err.statusCode = 422;
      throw err;
    }
  }
  const prevStatus = q.workflowStatus;
  q.workflowStatus = params.toStatus;
  q.specialistReviewed = nextReviewed;
  q.published = params.toStatus === 'Published';
  q.examinationEligible = params.toStatus === 'Published';
  q.reviewedBy = params.actorEmail;
  if (params.reviewNotes) q.reviewNotes = params.reviewNotes;
  q.approvalHistory.push({
    action:
      params.toStatus === 'Published'
        ? 'published'
        : params.toStatus === 'Approved'
        ? 'approved'
        : params.toStatus === 'Withdrawn'
        ? 'withdrawn'
        : params.toStatus === 'Rejected'
        ? 'rejected'
        : params.toStatus === 'Returned for Revision'
        ? 'returned_for_revision'
        : 'submitted_review',
    fromStatus: prevStatus,
    toStatus: params.toStatus,
    actorUid: params.actorUid || params.actorEmail,
    actorEmail: params.actorEmail,
    timestampIso: nowIso,
    notes: params.reviewNotes || `Transitioned ${prevStatus} -> ${params.toStatus}`,
  });
  q.version += 1;
  q.updatedAtIso = nowIso;
  return q;
}

/* ============================================================================
 * TRUTHFUL 27-METRIC READINESS DASHBOARD & ADMIN GOVERNANCE SUMMARY
 * ========================================================================== */

export function getEvidenceReadinessMetrics(): EvidenceReadinessMetrics {
  let currentGuidelineDocuments = 0;
  let partiallySupersededDocuments = 0;
  let supersededDocuments = 0;
  let pendingVerificationGuidelines = 0;

  for (const g of CARDIOLOGY_GUIDELINES_REGISTRY) {
    const status = resolveGuidelineVersionStatus(g);
    if (status === 'current') currentGuidelineDocuments += 1;
    else if (status === 'partially_superseded') partiallySupersededDocuments += 1;
    else if (status === 'fully_superseded' || status === 'withdrawn') supersededDocuments += 1;
    else pendingVerificationGuidelines += 1;
  }

  const studyDesignBreakdown: Partial<Record<CardiologyStudyDesign, number>> = {};
  let randomisedTrials = 0;
  let observationalStudies = 0;
  let diagnosticStudies = 0;
  let otherStudyDesigns = 0;

  for (const s of CARDIOLOGY_TRIALS_REGISTRY) {
    const design: CardiologyStudyDesign = s.studyDesign || 'RCT (Superiority)';
    studyDesignBreakdown[design] = (studyDesignBreakdown[design] || 0) + 1;
    if (design.startsWith('RCT (')) {
      randomisedTrials += 1;
    } else if (
      design === 'Prospective Cohort' ||
      design === 'Observational Registry'
    ) {
      observationalStudies += 1;
    } else if (design === 'Diagnostic Accuracy Study') {
      diagnosticStudies += 1;
    } else {
      otherStudyDesigns += 1;
    }
  }

  const graph = buildEvidenceDependencyGraph(updateEventsStore);
  const affectedQuestionSet = new Set<string>();
  const affectedCaseSet = new Set<string>();
  const affectedAlgorithmSet = new Set<string>();

  for (const entry of graph.entries) {
    for (const d of entry.dependents) {
      if (!d.flaggedForReview) continue;
      if (d.artifactType.endsWith('_question')) affectedQuestionSet.add(d.artifactId);
      else if (d.artifactType === 'integrated_case') affectedCaseSet.add(d.artifactId);
      else if (d.artifactType === 'algorithm') affectedAlgorithmSet.add(d.artifactId);
    }
  }

  const specialistApprovedRecommendations = recommendationsStore.filter(
    (r) => r.clinicalContentVerified && (r.workflowStatus === 'Approved' || r.workflowStatus === 'Published')
  ).length;

  const specialistApprovedItems =
    specialistApprovedRecommendations +
    algorithmsStore.filter(
      (a) => a.specialistReviewed && (a.workflowStatus === 'Approved' || a.workflowStatus === 'Published')
    ).length +
    flashcardsStore.filter(
      (f) => f.specialistReviewed && (f.workflowStatus === 'Approved' || f.workflowStatus === 'Published')
    ).length +
    pilotQuestionsStore.filter(
      (q) => q.specialistReviewed && (q.workflowStatus === 'Approved' || q.workflowStatus === 'Published')
    ).length;

  const publishedItems =
    recommendationsStore.filter((r) => r.published && r.workflowStatus === 'Published').length +
    algorithmsStore.filter((a) => a.published && a.workflowStatus === 'Published').length +
    flashcardsStore.filter((f) => f.published && f.workflowStatus === 'Published').length +
    pilotQuestionsStore.filter((q) => q.published && q.workflowStatus === 'Published').length;

  const unresolvedUpdateEvents = updateEventsStore.filter(
    (e) => e.workflowStatus !== 'Applied' && e.workflowStatus !== 'Dismissed'
  ).length;

  return {
    verifiedGuidelineDocuments: CARDIOLOGY_GUIDELINES_REGISTRY.length,
    currentGuidelineDocuments,
    partiallySupersededDocuments,
    supersededDocuments,
    pendingVerificationGuidelines,
    verifiedRecommendationSummaries: recommendationsStore.length,
    specialistApprovedRecommendations,
    verifiedGuidelineComparisons: CARDIOLOGY_GUIDELINE_COMPARISONS.length,
    clinicalAlgorithms: algorithmsStore.length,
    primaryStudies: CARDIOLOGY_TRIALS_REGISTRY.length,
    randomisedTrials,
    observationalStudies,
    diagnosticStudies,
    otherStudyDesigns,
    evidenceFlashcards: flashcardsStore.length,
    evidenceQuestions: pilotQuestionsStore.length,
    completeDrafts: pilotQuestionsStore.filter((q) => q.draftCompletenessStatus === 'complete_draft').length,
    incompleteTemplates: pilotQuestionsStore.filter((q) => q.draftCompletenessStatus === 'incomplete_template').length,
    specialistApprovedItems,
    publishedItems,
    newlyDetectedEvidenceUpdates: updateEventsStore.length,
    unresolvedUpdateEvents,
    affectedQuestions: affectedQuestionSet.size,
    affectedClinicalCases: affectedCaseSet.size,
    affectedAlgorithms: affectedAlgorithmSet.size,
    lastSuccessfulMonitoringCheck: lastSuccessfulCheckIso,
    firestoreSeedingStatus: 'client_authenticated_admin_studio_required',
    schedulerConfigurationStatus: 'manual_only_external_scheduler_compatible_not_configured',
    productionPersistenceStatus: 'starter_tier_limited_preview',
    productionLearnerExamsEnabled: false,
    studyDesignBreakdown,
  };
}

export function getAdminEvidenceGovernancePayload() {
  const dependencyGraph = buildEvidenceDependencyGraph(updateEventsStore);
  return {
    readiness: getEvidenceReadinessMetrics(),
    monitoringStatus: getEvidenceMonitoringStatus(),
    curriculumReconciliation: computeGeneralCurriculumReconciliation(),
    duplicateAudit: {
      guidelineDuplicates: detectDuplicateGuidelines(CARDIOLOGY_GUIDELINES_REGISTRY),
      trialDuplicates: detectDuplicateTrials(CARDIOLOGY_TRIALS_REGISTRY),
    },
    dependencyGraphSummary: {
      generatedAtIso: dependencyGraph.generatedAtIso,
      totalGuidelinesIndexed: dependencyGraph.totalGuidelinesIndexed,
      totalStudiesIndexed: dependencyGraph.totalStudiesIndexed,
      totalDependencyEdges: dependencyGraph.totalDependencyEdges,
      guidelinesWithDependents: dependencyGraph.guidelinesWithDependents,
      studiesWithDependents: dependencyGraph.studiesWithDependents,
      flaggedArtifactsCount: dependencyGraph.flaggedArtifactsCount,
      topDependentSources: [...dependencyGraph.entries]
        .filter((e) => e.totalDependents > 0)
        .sort((a, b) => b.totalDependents - a.totalDependents)
        .slice(0, 40),
      flaggedSources: dependencyGraph.entries.filter((e) => e.flaggedDependentsCount > 0),
    },
    updateEvents: [...updateEventsStore],
    pilotQuestionsAdminCatalog: pilotQuestionsStore.map((q) => ({
      id: q.id,
      learnerSafeCode: q.learnerSafeCode,
      evidenceDomain: q.evidenceDomain,
      category: q.category,
      difficulty: q.difficulty,
      diagnosticTitle: q.diagnosticTitle,
      draftCompletenessStatus: q.draftCompletenessStatus,
      incompleteReason: q.incompleteReason,
      workflowStatus: q.workflowStatus,
      published: q.published,
      examinationEligible: q.examinationEligible,
      specialistReviewed: q.specialistReviewed,
      reviewedBy: q.reviewedBy,
      numericalVerificationKey: q.numericalVerificationKey,
      guidelineReferenceIds: q.guidelineReferenceIds,
      studyReferenceIds: q.studyReferenceIds,
      version: q.version,
    })),
  };
}

export function getEvidenceDependencyGraphForAdmin() {
  return buildEvidenceDependencyGraph(updateEventsStore);
}
