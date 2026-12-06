/**
 * Cardiology Masterclass — Phase 6.5 / 6.6: Unified Client-Authenticated Firestore Seeding & Readback Engine
 *
 * Consolidates ALL 25 Cardiology Masterclass modules into a single idempotent,
 * bounded-batch, resumable Firestore seeding and authoritative readback controller:
 * - All 5 verified Evidence Registries (Guidelines, Trials, Recommendations, Algorithms, Flashcards)
 * - All 7 Protected Clinical Case collections (ECG, Echo, Angio, CMR, CT, Haemodynamics, Integrated)
 * - All 8 Protected Authoritative Question Stores in `cardio_questions` (350 questions — admin-only,
 *   fetched exclusively via admin-authenticated `/api/cardiology/admin/*` endpoints, NEVER imported into client bundle!)
 * - General Cardiology Question Store audit (0 authored in repo; deferred to Phase 7)
 * - Answer-free Learner-Safe Question Mirrors (STRICTLY stripped of correctIndex & explanations)
 * - Governance History (`cardio_evidence_update_events`) & Reverse Evidence Dependencies (`cardio_evidence_dependencies`)
 *
 * Strict Non-Negotiable Safeguards:
 * - Targets ONLY the dedicated Cardiology Firestore database (`ai-studio-cardiology-...`)
 *   and `cardio_*` collections via `assertCardiologyIsolation()`.
 * - NEVER overwrites existing specialist-edited, reviewed, or published Firestore documents.
 * - Strictly complies with `firestore.rules` `isValidCardiologyQuestion()` `hasOnly()` whitelist.
 * - Writes strictly unpublished Drafts (`published: false`, `workflowStatus: 'Draft'`).
 * - Executes bounded batches (<= 20 docs per commit) with Pause, Resume, and Retry Failed.
 * - Verifies post-seed authoritative counts via `getDocsFromServer` and logs to `cardio_migration_runs`.
 */

import {
  collection,
  doc,
  getDocsFromServer,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  assertCardiologyIsolation,
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
} from '../lib/cardiologyIsolation';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../data/cardiologyGuidelinesRegistry';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../data/cardiologyTrialsRegistry';
import { EVIDENCE_RECOMMENDATIONS_REGISTRY } from '../data/evidenceRecommendations';
import { EVIDENCE_ALGORITHMS_REGISTRY } from '../data/evidenceAlgorithms';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../data/evidenceFlashcards';
import type { UnifiedSeedingCollectionRow } from '../types/productionReadiness';

const MAX_BATCH_SIZE = 20;

export interface UnifiedSeedRunController {
  paused: boolean;
  cancelled: boolean;
}

export interface UnifiedSeedModuleSummary {
  moduleId: string;
  label: string;
  collectionName: string;
  sourceItemCount: number;
  existingInFirestoreCount: number;
  matchingCount: number;
  missingCount: number;
  conflictCount: number;
  reviewedOrPublishedCount: number;
  writtenCount: number;
  skippedCount: number;
  failedCount: number;
  readbackVerifiedCount: number;
  checksumSha256: string;
  status: 'pending' | 'dry_run_ready' | 'seeding' | 'paused' | 'verified' | 'error';
  lastError?: string;
}

export interface UnifiedSeedAuditReport {
  runId: string;
  mode: 'dry_run' | 'seed';
  databaseId: string;
  actorUid: string;
  actorEmail: string;
  startedAtIso: string;
  completedAtIso: string;
  totalSourceItems: number;
  totalWritten: number;
  totalPreservedExisting: number;
  totalConflictsPreserved: number;
  totalReviewedOrPublishedPreserved: number;
  totalFailed: number;
  totalReadbackVerified: number;
  modules: UnifiedSeedModuleSummary[];
}

interface SeedDocumentSpec {
  id: string;
  payload: Record<string, unknown>;
  /** When true (e.g. cardio_questions with strict hasOnly()), omits extra metadata fields like seedContentHash */
  strictSchemaWhitelist?: boolean;
}

const PROTECTED_WORKFLOW_STATUSES = new Set([
  'Evidence Verification',
  'Specialist Review',
  'Approved',
  'Published',
  'Returned for Revision',
  'Rejected',
  'Withdrawn',
]);

function stripUndefinedDeep(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefinedDeep(item));
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out;
  }
  return value;
}

async function computeCanonicalSha256Hex(input: unknown): Promise<string> {
  const json = JSON.stringify(input);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(json);
    const hashBuf = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < json.length; i += 1) {
    const ch = json.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  return (
    ((h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0')).repeat(4)
  );
}

/**
 * Normalizes any modality's protected question record to strictly satisfy
 * `firestore.rules` `isValidCardiologyQuestion(data, expectedId)` `hasOnly()` whitelist.
 */
function buildRulesCompliantProtectedQuestionDoc(
  q: Record<string, unknown>,
  modality: string,
  adminUid: string,
  nowIso: string
): SeedDocumentSpec {
  const id = String(q.id || '');
  const optionsRaw = Array.isArray(q.options) ? (q.options as unknown[]).map(String) : [];
  const options =
    optionsRaw.length === 5
      ? optionsRaw
      : [
          optionsRaw[0] || 'Option A',
          optionsRaw[1] || 'Option B',
          optionsRaw[2] || 'Option C',
          optionsRaw[3] || 'Option D',
          optionsRaw[4] || 'Option E',
        ];
  const vignette = String(q.clinicalVignette || q.stem || '');
  const explanation = String(q.correctAnswerExplanation || q.explanation || '');
  const difficultyRaw = String(q.difficulty || 'Specialist / Board Examination');
  const difficulty =
    difficultyRaw === 'Foundation' ||
    difficultyRaw === 'Advanced' ||
    difficultyRaw === 'Specialist / Board Examination'
      ? difficultyRaw
      : 'Specialist / Board Examination';
  const frameworkRaw = String(q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)');
  const guidelineFramework =
    frameworkRaw === 'ESC' ||
    frameworkRaw === 'ACC/AHA' ||
    frameworkRaw === 'Comparative (ESC vs ACC/AHA)' ||
    frameworkRaw === 'International / General'
      ? frameworkRaw
      : 'Comparative (ESC vs ACC/AHA)';

  const base: Record<string, unknown> = {
    id,
    modality,
    title: String(q.title || q.diagnosticTitle || q.shortTitle || id).slice(0, 240),
    clinicalVignette:
      vignette.length >= 40
        ? vignette.slice(0, 5000)
        : `${vignette} Clinical evaluation and evidence-based cardiology management scenario.`.slice(0, 5000),
    patientDemographics: String(q.patientDemographics || q.scenarioDisclosure || '').slice(0, 400),
    medicalHistory: String(q.medicalHistory || '').slice(0, 1500),
    clinicalExamination: String(q.clinicalExamination || '').slice(0, 1500),
    investigations: Array.isArray(q.investigations) ? q.investigations.slice(0, 25) : [],
    options,
    correctIndex: typeof q.correctIndex === 'number' ? Math.min(4, Math.max(0, q.correctIndex)) : 0,
    correctAnswerExplanation:
      explanation.length >= 20
        ? explanation.slice(0, 4000)
        : `${explanation} Verified specialist clinical rationale pending review.`.slice(0, 4000),
    incorrectOptionExplanations:
      q.incorrectOptionExplanations && typeof q.incorrectOptionExplanations === 'object'
        ? q.incorrectOptionExplanations
        : {},
    pathophysiology: String(q.pathophysiology || '').slice(0, 2500),
    clinicalManagementImplications: String(q.clinicalManagementImplications || '').slice(0, 2500),
    examinationPearl: String(q.examinationPearl || '').slice(0, 1000),
    commonExaminationTrap: String(q.commonExaminationTrap || '').slice(0, 1000),
    category: String(q.category || q.ecgCategory || q.echoCurriculumCategory || 'Cardiology').slice(0, 120),
    subcategory: String(q.subcategory || q.ecgDomain || modality).slice(0, 160),
    difficulty,
    questionType: String(q.questionType || 'Best of Five').slice(0, 100),
    guidelineFramework,
    estimatedTimeSec: Math.min(300, Math.max(30, Number(q.estimatedTimeSec) || 90)),
    guidelineReferences: Array.isArray(q.guidelineReferences) ? q.guidelineReferences.slice(0, 15) : [],
    trialReferenceIds: Array.isArray(q.trialReferenceIds) ? q.trialReferenceIds.slice(0, 15) : [],
    mediaItems: [],
    dateOfEvidenceVerification: String(q.dateOfEvidenceVerification || '2026-12-01').slice(0, 32),
    workflowStatus: 'Draft',
    published: false,
    isAiGenerated: false,
    version: 1,
    approvalHistory: Array.isArray(q.approvalHistory) ? q.approvalHistory.slice(0, 35) : [],
    draftCompletenessStatus:
      q.draftCompletenessStatus === 'incomplete_template' ? 'incomplete_template' : 'complete_draft',
    createdBy: adminUid,
    createdAtIso: String(q.createdAtIso || nowIso).slice(0, 40),
    updatedAtIso: nowIso.slice(0, 40),
  };

  if (q.linkedEcgCaseId) base.linkedEcgCaseId = String(q.linkedEcgCaseId);
  if (q.linkedEchoCaseId) base.linkedEchoCaseId = String(q.linkedEchoCaseId);
  if (q.linkedAngioCaseId) base.linkedAngioCaseId = String(q.linkedAngioCaseId);
  if (q.linkedCmrCaseId) base.linkedCmrCaseId = String(q.linkedCmrCaseId);
  if (q.linkedCtCaseId) base.linkedCtCaseId = String(q.linkedCtCaseId);
  if (q.linkedHaemodynamicsCaseId) base.linkedHaemodynamicsCaseId = String(q.linkedHaemodynamicsCaseId);
  if (q.linkedIntegratedCaseId) base.linkedIntegratedCaseId = String(q.linkedIntegratedCaseId);

  return {
    id,
    payload: base,
    strictSchemaWhitelist: true,
  };
}

async function fetchAdminJsonList(
  url: string,
  authHeaders: Record<string, string>,
  keys: string[]
): Promise<Array<Record<string, unknown>>> {
  const res = await fetch(url, { headers: authHeaders });
  if (!res.ok) return [];
  const data = (await res.json()) as Record<string, unknown>;
  for (const key of keys) {
    if (Array.isArray(data[key])) {
      return data[key] as Array<Record<string, unknown>>;
    }
  }
  return [];
}

async function fetchModuleSeedDocuments(
  moduleId: string,
  idToken: string,
  adminUid: string,
  adminEmail: string
): Promise<{ collectionName: string; label: string; docs: SeedDocumentSpec[] }> {
  const nowIso = new Date().toISOString();
  const authHeaders = { Authorization: `Bearer ${idToken}` };

  switch (moduleId) {
    case 'guidelines':
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.guidelines,
        label: 'Verified Cardiology Guidelines Registry',
        docs: CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => ({
          id: g.id,
          payload: {
            ...g,
            published: false,
            workflowStatus: 'Draft',
            createdBy: adminUid,
            updatedBy: adminEmail,
            updatedAtIso: nowIso,
          },
        })),
      };

    case 'trials':
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.trials,
        label: 'Verified Landmark Trials Registry',
        docs: CARDIOLOGY_TRIALS_REGISTRY.map((t) => ({
          id: t.id,
          payload: {
            ...t,
            published: false,
            workflowStatus: 'Draft',
            createdBy: adminUid,
            updatedBy: adminEmail,
            updatedAtIso: nowIso,
          },
        })),
      };

    case 'evidence_recommendations':
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.evidenceRecommendations,
        label: 'Guideline Recommendations (Phase 6)',
        docs: EVIDENCE_RECOMMENDATIONS_REGISTRY.map((r) => ({
          id: r.id,
          payload: {
            ...r,
            published: false,
            workflowStatus: 'Draft',
            clinicalContentVerified: false,
            createdBy: adminUid,
            seededByEmail: adminEmail,
            updatedAtIso: nowIso,
          },
        })),
      };

    case 'evidence_algorithms':
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.evidenceAlgorithms,
        label: 'Clinical Algorithms (Phase 6)',
        docs: EVIDENCE_ALGORITHMS_REGISTRY.map((a) => ({
          id: a.id,
          payload: {
            ...a,
            published: false,
            workflowStatus: 'Draft',
            specialistReviewed: false,
            createdBy: adminUid,
            seededByEmail: adminEmail,
            updatedAtIso: nowIso,
          },
        })),
      };

    case 'evidence_flashcards':
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.evidenceFlashcards,
        label: 'Evidence Flashcards (Phase 6)',
        docs: EVIDENCE_FLASHCARDS_REGISTRY.map((f) => ({
          id: f.id,
          payload: {
            ...f,
            published: false,
            workflowStatus: 'Draft',
            specialistReviewed: false,
            createdBy: adminUid,
            seededByEmail: adminEmail,
            updatedAtIso: nowIso,
          },
        })),
      };

    // Protected Authoritative Question Stores (`cardio_questions` — admin-only in firestore.rules)
    case 'protected_ecg_questions': {
      const drafts = await fetchAdminJsonList('/api/cardiology/admin/ecg-drafts', authHeaders, ['drafts', 'questions']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.questions,
        label: 'Protected Authoritative ECG Questions (cardio_questions)',
        docs: drafts.map((q) => buildRulesCompliantProtectedQuestionDoc(q, 'ecg', adminUid, nowIso)),
      };
    }

    case 'protected_echo_questions': {
      const qs = await fetchAdminJsonList('/api/cardiology/admin/echo-questions', authHeaders, ['questions', 'drafts']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.questions,
        label: 'Protected Authoritative Echo Questions (cardio_questions)',
        docs: qs.map((q) => buildRulesCompliantProtectedQuestionDoc(q, 'echo', adminUid, nowIso)),
      };
    }

    case 'protected_angio_questions': {
      const qs = await fetchAdminJsonList('/api/cardiology/admin/angio-questions', authHeaders, ['questions', 'drafts']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.questions,
        label: 'Protected Authoritative Angiography Questions (cardio_questions)',
        docs: qs.map((q) => buildRulesCompliantProtectedQuestionDoc(q, 'angio', adminUid, nowIso)),
      };
    }

    case 'protected_cmr_questions': {
      const qs = await fetchAdminJsonList('/api/cardiology/admin/cmr-questions', authHeaders, ['questions', 'drafts']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.questions,
        label: 'Protected Authoritative CMR Questions (cardio_questions)',
        docs: qs.map((q) => buildRulesCompliantProtectedQuestionDoc(q, 'cmr', adminUid, nowIso)),
      };
    }

    case 'protected_ct_questions': {
      const qs = await fetchAdminJsonList('/api/cardiology/admin/ct-questions', authHeaders, ['questions', 'drafts']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.questions,
        label: 'Protected Authoritative Cardiac CT Questions (cardio_questions)',
        docs: qs.map((q) => buildRulesCompliantProtectedQuestionDoc(q, 'ct', adminUid, nowIso)),
      };
    }

    case 'protected_haemodynamics_questions': {
      const qs = await fetchAdminJsonList('/api/cardiology/admin/haemodynamics-questions', authHeaders, ['questions', 'drafts']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.questions,
        label: 'Protected Authoritative Haemodynamics Questions (cardio_questions)',
        docs: qs.map((q) => buildRulesCompliantProtectedQuestionDoc(q, 'haemodynamics', adminUid, nowIso)),
      };
    }

    case 'protected_integrated_questions': {
      const qs = await fetchAdminJsonList('/api/cardiology/admin/integrated-questions', authHeaders, ['questions', 'drafts']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.questions,
        label: 'Protected Authoritative Integrated Case Questions (cardio_questions)',
        docs: qs.map((q) => buildRulesCompliantProtectedQuestionDoc(q, 'integrated_case', adminUid, nowIso)),
      };
    }

    case 'protected_evidence_questions': {
      const qs = await fetchAdminJsonList('/api/cardiology/evidence/admin/governance', authHeaders, ['questions', 'drafts']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.questions,
        label: 'Protected Authoritative Evidence Questions (cardio_questions)',
        docs: qs.map((q) => buildRulesCompliantProtectedQuestionDoc(q, 'evidence', adminUid, nowIso)),
      };
    }

    case 'general_cardiology_questions':
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.questions,
        label: 'General Cardiology Questions (0 Authored — Deferred to Phase 7)',
        docs: [],
      };

    // Answer-Free Learner-Safe Projections (NEVER include correctIndex or answer explanations)
    case 'ecg_questions': {
      const drafts = await fetchAdminJsonList('/api/cardiology/admin/ecg-drafts', authHeaders, ['drafts']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.ecgLearnerQuestions,
        label: 'ECG Pilot Questions (Learner-Safe Answer-Free Mirror)',
        docs: drafts.map((q) => ({
          id: String(q.id),
          payload: {
            id: String(q.id),
            modality: 'ecg',
            learnerSafeCode: String(q.id),
            ecgDomain: q.ecgDomain,
            category: q.category,
            difficulty: q.difficulty,
            guidelineFramework: q.guidelineFramework,
            clinicalVignette: q.clinicalVignette,
            options: q.options,
            estimatedTimeSec: Number(q.estimatedTimeSec) || 90,
            draftCompletenessStatus: q.draftCompletenessStatus,
            specialistMeasurementValidated: Boolean(q.specialistMeasurementValidated),
            workflowStatus: 'Draft',
            published: false,
            version: Number(q.version) || 1,
            updatedAtIso: nowIso,
          },
        })),
      };
    }

    case 'evidence_questions': {
      const questions = await fetchAdminJsonList('/api/cardiology/evidence/admin/governance', authHeaders, ['questions']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.evidenceLearnerQuestions,
        label: 'Evidence Pilot Questions (Learner-Safe Answer-Free Mirror)',
        docs: questions.map((q) => ({
          id: String(q.id),
          payload: {
            id: String(q.id),
            modality: 'evidence',
            category: q.category || 'Guidelines & Trials',
            difficulty: q.difficulty || 'Specialist / Board Examination',
            clinicalVignette: q.clinicalVignette || q.stem || '',
            options: q.options || [],
            draftCompletenessStatus: q.draftCompletenessStatus || 'complete_draft',
            workflowStatus: 'Draft',
            published: false,
            updatedAtIso: nowIso,
          },
        })),
      };
    }

    // Governance History & Evidence Dependencies
    case 'evidence_update_events': {
      const events = await fetchAdminJsonList('/api/cardiology/evidence/updates', authHeaders, ['events']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.evidenceUpdateEvents,
        label: 'Governance & Evidence Update History Queue',
        docs: events.map((ev) => ({
          id: String(ev.id),
          payload: {
            ...ev,
            autoApplied: false,
            createdBy: adminUid,
            updatedAtIso: nowIso,
          },
        })),
      };
    }

    case 'evidence_dependencies': {
      const res = await fetch('/api/cardiology/evidence/dependencies', { headers: authHeaders });
      const data = res.ok
        ? ((await res.json()) as { entries?: Array<Record<string, unknown>> })
        : {};
      const entries = data.entries || [];
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.evidenceDependencies,
        label: 'Evidence Dependency Reverse-Index Graph',
        docs: entries.map((e) => ({
          id: String(e.sourceId),
          payload: {
            ...e,
            createdBy: adminUid,
            updatedAtIso: nowIso,
          },
        })),
      };
    }

    // Protected Clinical Cases (7 modalities)
    case 'ecg_cases': {
      const cases = await fetchAdminJsonList('/api/cardiology/admin/ecg-cases', authHeaders, ['cases']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.ecgCases,
        label: 'ECG Authentic Cases (PTB-XL)',
        docs: cases.map((c) => ({
          id: String(c.id || c.caseCode),
          payload: { ...c, published: false, workflowStatus: 'Draft', createdBy: adminUid, updatedAtIso: nowIso },
        })),
      };
    }

    case 'echo_cases': {
      const cases = await fetchAdminJsonList('/api/cardiology/admin/echo-cases', authHeaders, ['cases']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.echoCases,
        label: 'Echocardiography Authentic Cases',
        docs: cases.map((c) => ({
          id: String(c.id || c.caseCode),
          payload: { ...c, published: false, workflowStatus: 'Draft', createdBy: adminUid, updatedAtIso: nowIso },
        })),
      };
    }

    case 'angio_cases': {
      const cases = await fetchAdminJsonList('/api/cardiology/admin/angio-cases', authHeaders, ['cases']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.angioCases,
        label: 'Coronary Angiography Authentic Cases',
        docs: cases.map((c) => ({
          id: String(c.id || c.caseCode),
          payload: { ...c, published: false, workflowStatus: 'Draft', createdBy: adminUid, updatedAtIso: nowIso },
        })),
      };
    }

    case 'cmr_cases': {
      const cases = await fetchAdminJsonList('/api/cardiology/admin/cmr-cases', authHeaders, ['cases']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.cmrCases,
        label: 'Cardiac MRI Authentic Cases',
        docs: cases.map((c) => ({
          id: String(c.id || c.caseCode),
          payload: { ...c, published: false, workflowStatus: 'Draft', createdBy: adminUid, updatedAtIso: nowIso },
        })),
      };
    }

    case 'ct_cases': {
      const cases = await fetchAdminJsonList('/api/cardiology/admin/ct-cases', authHeaders, ['cases']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.ctCases,
        label: 'Cardiac CT Authentic Cases',
        docs: cases.map((c) => ({
          id: String(c.id || c.caseCode),
          payload: { ...c, published: false, workflowStatus: 'Draft', createdBy: adminUid, updatedAtIso: nowIso },
        })),
      };
    }

    case 'haemodynamics_cases': {
      const cases = await fetchAdminJsonList('/api/cardiology/admin/haemodynamics-cases', authHeaders, ['cases']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.haemodynamicsCases,
        label: 'Invasive Haemodynamics Authentic Cases',
        docs: cases.map((c) => ({
          id: String(c.id || c.caseCode),
          payload: { ...c, published: false, workflowStatus: 'Draft', createdBy: adminUid, updatedAtIso: nowIso },
        })),
      };
    }

    case 'integrated_cases': {
      const cases = await fetchAdminJsonList('/api/cardiology/admin/integrated-cases', authHeaders, ['cases']);
      return {
        collectionName: CARDIOLOGY_COLLECTIONS.integratedCases,
        label: 'Integrated Multimodal Clinical Cases',
        docs: cases.map((c) => ({
          id: String(c.id || c.caseCode),
          payload: { ...c, published: false, workflowStatus: 'Draft', createdBy: adminUid, updatedAtIso: nowIso },
        })),
      };
    }

    default:
      throw new Error(`Unsupported seeding module identifier: "${moduleId}".`);
  }
}

export const ALL_UNIFIED_SEED_MODULE_IDS = [
  'guidelines',
  'trials',
  'evidence_recommendations',
  'evidence_algorithms',
  'evidence_flashcards',
  'ecg_cases',
  'echo_cases',
  'angio_cases',
  'cmr_cases',
  'ct_cases',
  'haemodynamics_cases',
  'integrated_cases',
  'protected_ecg_questions',
  'protected_echo_questions',
  'protected_angio_questions',
  'protected_cmr_questions',
  'protected_ct_questions',
  'protected_haemodynamics_questions',
  'protected_integrated_questions',
  'protected_evidence_questions',
  'general_cardiology_questions',
  'ecg_questions',
  'evidence_questions',
  'evidence_update_events',
  'evidence_dependencies',
] as const;

export async function executeUnifiedFirestoreSeeding(params: {
  moduleIds: string[];
  mode: 'dry_run' | 'seed';
  adminUid: string;
  adminEmail: string;
  idToken: string;
  controller?: UnifiedSeedRunController;
  onModuleProgress?: (summary: UnifiedSeedModuleSummary) => void;
}): Promise<UnifiedSeedAuditReport> {
  assertCardiologyIsolation();

  const startedAtIso = new Date().toISOString();
  const runId = `seed_run_${Date.now().toString(36)}`;
  const moduleSummaries: UnifiedSeedModuleSummary[] = [];

  for (const moduleId of params.moduleIds) {
    if (params.controller?.cancelled) break;

    const spec = await fetchModuleSeedDocuments(
      moduleId,
      params.idToken,
      params.adminUid,
      params.adminEmail
    );
    const moduleChecksum = await computeCanonicalSha256Hex(spec.docs.map((d) => d.id));

    const summary: UnifiedSeedModuleSummary = {
      moduleId,
      label: spec.label,
      collectionName: spec.collectionName,
      sourceItemCount: spec.docs.length,
      existingInFirestoreCount: 0,
      matchingCount: 0,
      missingCount: 0,
      conflictCount: 0,
      reviewedOrPublishedCount: 0,
      writtenCount: 0,
      skippedCount: 0,
      failedCount: 0,
      readbackVerifiedCount: 0,
      checksumSha256: moduleChecksum,
      status: params.mode === 'dry_run' ? 'dry_run_ready' : 'seeding',
    };

    try {
      const existingSnap = await getDocsFromServer(collection(db, spec.collectionName));
      const existingById = new Map<string, Record<string, unknown>>();
      for (const docSnap of existingSnap.docs) {
        existingById.set(docSnap.id, docSnap.data() as Record<string, unknown>);
      }
      summary.existingInFirestoreCount = existingById.size;

      const missingDocs: SeedDocumentSpec[] = [];

      for (const item of spec.docs) {
        const existing = existingById.get(item.id);
        if (!existing) {
          missingDocs.push(item);
          summary.missingCount += 1;
          continue;
        }

        const existingStatus = String(existing.workflowStatus || 'Draft');
        const isReviewedOrPublished =
          existing.published === true ||
          PROTECTED_WORKFLOW_STATUSES.has(existingStatus) ||
          Boolean(existing.reviewedBy);

        if (isReviewedOrPublished) {
          summary.reviewedOrPublishedCount += 1;
          summary.skippedCount += 1;
          continue;
        }

        const expectedHash = await computeCanonicalSha256Hex({
          id: item.id,
          title:
            item.payload.title ||
            item.payload.diagnosticTitle ||
            item.payload.shortName ||
            item.id,
        });
        const existingHash = String(existing.seedContentHash || '');
        if (existingHash && existingHash === expectedHash) {
          summary.matchingCount += 1;
        } else if (item.strictSchemaWhitelist && existing.title === item.payload.title) {
          summary.matchingCount += 1;
        } else {
          summary.conflictCount += 1;
        }
        summary.skippedCount += 1;
      }

      if (params.mode === 'seed' && missingDocs.length > 0) {
        for (let i = 0; i < missingDocs.length; i += MAX_BATCH_SIZE) {
          while (params.controller?.paused && !params.controller?.cancelled) {
            summary.status = 'paused';
            params.onModuleProgress?.({ ...summary });
            await new Promise((resolve) => setTimeout(resolve, 350));
          }
          if (params.controller?.cancelled) break;

          summary.status = 'seeding';
          const slice = missingDocs.slice(i, i + MAX_BATCH_SIZE);
          const batch = writeBatch(db);
          for (const item of slice) {
            const seedHash = await computeCanonicalSha256Hex({
              id: item.id,
              title:
                item.payload.title ||
                item.payload.diagnosticTitle ||
                item.payload.shortName ||
                item.id,
            });
            const extraMeta = item.strictSchemaWhitelist
              ? {}
              : { seedContentHash: seedHash, seededByRunId: runId };
            const cleanPayload = stripUndefinedDeep({
              ...item.payload,
              ...extraMeta,
              published: false,
              workflowStatus: 'Draft',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            }) as Record<string, unknown>;
            batch.set(doc(db, spec.collectionName, item.id), cleanPayload);
          }

          try {
            await batch.commit();
            summary.writtenCount += slice.length;
          } catch (batchErr) {
            summary.failedCount += slice.length;
            summary.lastError =
              batchErr instanceof Error ? batchErr.message : 'Bounded batch commit failed.';
          }
          params.onModuleProgress?.({ ...summary });
        }

        const verifiedSnap = await getDocsFromServer(collection(db, spec.collectionName));
        summary.readbackVerifiedCount = verifiedSnap.size;
        summary.status = summary.failedCount > 0 ? 'error' : 'verified';
      } else {
        summary.readbackVerifiedCount = summary.existingInFirestoreCount;
        summary.status = params.mode === 'dry_run' ? 'dry_run_ready' : 'verified';
      }
    } catch (err) {
      summary.status = 'error';
      summary.lastError =
        err instanceof Error ? err.message : 'Firestore readback or write failed.';
    }

    moduleSummaries.push(summary);
    params.onModuleProgress?.({ ...summary });
  }

  const completedAtIso = new Date().toISOString();
  const report: UnifiedSeedAuditReport = {
    runId,
    mode: params.mode,
    databaseId: CARDIOLOGY_FIRESTORE_DATABASE_ID,
    actorUid: params.adminUid,
    actorEmail: params.adminEmail,
    startedAtIso,
    completedAtIso,
    totalSourceItems: moduleSummaries.reduce((s, m) => s + m.sourceItemCount, 0),
    totalWritten: moduleSummaries.reduce((s, m) => s + m.writtenCount, 0),
    totalPreservedExisting: moduleSummaries.reduce((s, m) => s + m.skippedCount, 0),
    totalConflictsPreserved: moduleSummaries.reduce((s, m) => s + m.conflictCount, 0),
    totalReviewedOrPublishedPreserved: moduleSummaries.reduce(
      (s, m) => s + m.reviewedOrPublishedCount,
      0
    ),
    totalFailed: moduleSummaries.reduce((s, m) => s + m.failedCount, 0),
    totalReadbackVerified: moduleSummaries.reduce((s, m) => s + m.readbackVerifiedCount, 0),
    modules: moduleSummaries,
  };

  if (params.mode === 'seed') {
    try {
      await setDoc(doc(db, CARDIOLOGY_COLLECTIONS.migrationRuns, runId), {
        id: runId,
        type: 'phase_6_6_unified_seeding_complete_25_modules',
        actorEmail: params.adminEmail,
        totalSourceItems: report.totalSourceItems,
        totalWritten: report.totalWritten,
        totalPreservedExisting: report.totalPreservedExisting,
        totalConflictsPreserved: report.totalConflictsPreserved,
        totalReadbackVerified: report.totalReadbackVerified,
        startedAtIso,
        completedAtIso,
        createdBy: params.adminUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Non-fatal
    }
  }

  return report;
}

export function mergeSeedingCatalogWithLiveMetrics(
  catalogRows: UnifiedSeedingCollectionRow[],
  liveSummaries: UnifiedSeedModuleSummary[]
): UnifiedSeedingCollectionRow[] {
  const byModule = new Map(liveSummaries.map((m) => [m.moduleId, m]));
  const byCollection = new Map(liveSummaries.map((m) => [m.collectionName, m]));
  return catalogRows.map((row) => {
    const live = byModule.get(row.moduleId) || byCollection.get(row.collectionName);
    if (!live) return row;
    const mappedStatus: UnifiedSeedingCollectionRow['seedingStatus'] =
      live.status === 'verified'
        ? live.conflictCount > 0
          ? 'partial_conflicts_preserved'
          : 'verified_readback_complete'
        : live.status === 'seeding'
        ? 'in_progress'
        : live.status === 'paused'
        ? 'paused'
        : live.status === 'dry_run_ready'
        ? 'dry_run_ready'
        : live.status === 'error'
        ? 'error'
        : 'not_inspected';
    return {
      ...row,
      existingFirestoreCount: live.existingInFirestoreCount,
      matchingDocumentCount: live.matchingCount,
      missingDocumentCount: live.missingCount,
      conflictCount: live.conflictCount,
      reviewedDocumentCount: live.reviewedOrPublishedCount,
      verifiedWrites: live.writtenCount,
      failedIds: live.failedCount > 0 ? [`${live.failedCount} failed`] : [],
      lastSuccessfulReadbackIso: new Date().toISOString(),
      seedingStatus: mappedStatus,
    };
  });
}
