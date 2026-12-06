/**
 * Cardiology Masterclass — Phase 7F: Server-Authoritative Unified Examination & Intelligent Revision Service
 *
 * Unifies all 3,050 authored questions across all 9 protected server-side banks:
 *  1. General Cardiology (2,100)
 *  2. ECG Masterclass (300)
 *  3. Echocardiography Masterclass (200)
 *  4. Coronary Angiography & PCI (100)
 *  5. Cardiac MRI (75)
 *  6. Cardiac CT (75)
 *  7. Invasive Haemodynamics (50)
 *  8. Integrated Multimodal Clinical Cases (100)
 *  9. Guidelines & Landmark Trials (50)
 *
 * Security & Clinical Governance Guarantees:
 * - 100% deterministic without GEMINI_API_KEY
 * - Fail-closed learner boundary: unpublished drafts are NEVER returned or graded for non-admins (HTTP 403 / 0 items)
 * - Scored learner examinations remain disabled (`scoredLearnerExamsEnabled: false`, `overallProductionReady: false`)
 * - Pre-submission payloads strictly strip `correctIndex`, `diagnosticTitle`, explanations, pearls, and traps
 * - Timed Exam mode withholds grading feedback until explicit completion or server deadline expiry
 * - Bounded in-memory session table (`MAX_ACTIVE_SESSIONS = 200`) with strict `ownerUid` verification
 */

import crypto from 'node:crypto';
import type { CardiologyQuestionDifficulty } from '../src/types/cardiology.ts';
import type {
  UnifiedBankCatalogEntry,
  UnifiedBankKey,
  UnifiedCatalogSummary,
  UnifiedDeckFilter,
  UnifiedDomainBreakdownRow,
  UnifiedExamCompletionReport,
  UnifiedExamMode,
  UnifiedExamPreset,
  UnifiedExamSessionPayload,
  UnifiedExamSessionSummary,
  UnifiedPresetDescriptor,
  UnifiedQuestionGradingFeedback,
  UnifiedSanitizedQuestion,
} from '../src/types/unifiedExam.ts';
import { getAllGeneralCardiologyQuestions } from './generalCardiologyBankService.ts';
import { ECG_MASTERCLASS_FULL_BANK } from './data/ecgExpansion/index.ts';
import { ECHO_MASTERCLASS_FULL_BANK } from './data/echoExpansion/index.ts';
import {
  ANGIO_FULL_BANK,
  CMR_FULL_BANK,
  CT_FULL_BANK,
  HAEMO_FULL_BANK,
} from './data/imagingHaemodynamicsExpansion/index.ts';
import { INTEGRATED_CASES_FULL_BANK } from './data/integratedCasesExpansion/index.ts';
import { EVIDENCE_PILOT_QUESTIONS } from './data/evidencePilotQuestions.ts';

export class UnifiedExamHttpError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

interface UnifiedProtectedRecord {
  id: string;
  bankKey: UnifiedBankKey;
  bankLabel: string;
  learnerSafeCode: string;
  category: string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework: string;
  stem: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferenceIds: string[];
  trialReferenceIds: string[];
  estimatedTimeSec: number;
  workflowStatus: string;
  published: boolean;
  isCompleteDraft: boolean;
  hasLinkedMedia: boolean;
  scenarioDisclosure: string;
}

interface UnifiedActiveSession {
  sessionId: string;
  ownerUid: string;
  ownerEmail: string;
  preset: UnifiedExamPreset;
  title: string;
  mode: UnifiedExamMode;
  isAdminPreview: boolean;
  questionIds: string[];
  selectedBanks: UnifiedBankKey[];
  difficultyFilter: string;
  guidelineFilter: string;
  challengeKey: string | null;
  startedAtIso: string;
  deadlineIso: string | null;
  completed: boolean;
  completedAtIso: string | null;
  flaggedIds: Set<string>;
  answers: Record<
    string,
    {
      selectedIndex: number;
      isCorrect: boolean;
      confidence?: 'low' | 'moderate' | 'high';
      answeredAtIso: string;
    }
  >;
}

const MAX_ACTIVE_SESSIONS = 200;
const activeSessions = new Map<string, UnifiedActiveSession>();

const BANK_META: Record<
  UnifiedBankKey,
  { label: string; shortLabel: string; targetCount: number }
> = {
  general: { label: 'General Cardiology', shortLabel: 'General', targetCount: 2100 },
  ecg: { label: 'ECG Masterclass', shortLabel: 'ECG', targetCount: 300 },
  echo: { label: 'Echocardiography Masterclass', shortLabel: 'Echo', targetCount: 200 },
  angio: { label: 'Coronary Angiography & PCI', shortLabel: 'Angio/PCI', targetCount: 100 },
  cmr: { label: 'Cardiac MRI', shortLabel: 'CMR', targetCount: 75 },
  ct: { label: 'Cardiac CT', shortLabel: 'Cardiac CT', targetCount: 75 },
  haemodynamics: { label: 'Invasive Haemodynamics', shortLabel: 'Haemodynamics', targetCount: 50 },
  integratedCases: {
    label: 'Integrated Multimodal Clinical Cases',
    shortLabel: 'Integrated Cases',
    targetCount: 100,
  },
  evidence: { label: 'Guidelines & Landmark Trials', shortLabel: 'Evidence/Trials', targetCount: 50 },
};

export const UNIFIED_EXAM_PRESETS: UnifiedPresetDescriptor[] = [
  {
    id: 'eecc_mock',
    name: 'Full EECC-Style Board Mock',
    subtitle: '120 questions · 180 min · European Exam in Core Cardiology weighted across all 9 banks',
    defaultQuestionCount: 120,
    defaultDurationMinutes: 180,
    defaultMode: 'timed_exam',
    recommendedBanks: [
      'general',
      'ecg',
      'echo',
      'angio',
      'cmr',
      'ct',
      'haemodynamics',
      'integratedCases',
      'evidence',
    ],
    guidelineFocus: 'ESC & Comparative',
  },
  {
    id: 'acc_aha_mock',
    name: 'Full ACC/AHA ABIM-Style Board Mock',
    subtitle: '100 questions · 150 min · Cardiovascular Disease board simulation across all 9 banks',
    defaultQuestionCount: 100,
    defaultDurationMinutes: 150,
    defaultMode: 'timed_exam',
    recommendedBanks: [
      'general',
      'ecg',
      'echo',
      'angio',
      'cmr',
      'ct',
      'haemodynamics',
      'integratedCases',
      'evidence',
    ],
    guidelineFocus: 'ACC/AHA & Comparative',
  },
  {
    id: 'multimodal_gauntlet',
    name: 'Multimodality Imaging & Haemodynamics Sprint',
    subtitle: '40 questions · 60 min · ECG, Echo, Angio/PCI, CMR, Cardiac CT, Haemodynamics & Integrated Cases',
    defaultQuestionCount: 40,
    defaultDurationMinutes: 60,
    defaultMode: 'tutor',
    recommendedBanks: ['ecg', 'echo', 'angio', 'cmr', 'ct', 'haemodynamics', 'integratedCases'],
    guidelineFocus: 'All Guidelines',
  },
  {
    id: 'quick_20',
    name: 'Quick 20 Core Revision',
    subtitle: '20 questions · 30 min · Rapid mixed-specialty tutor session with immediate rationales',
    defaultQuestionCount: 20,
    defaultDurationMinutes: 30,
    defaultMode: 'tutor',
    recommendedBanks: [
      'general',
      'ecg',
      'echo',
      'angio',
      'cmr',
      'ct',
      'haemodynamics',
      'integratedCases',
      'evidence',
    ],
    guidelineFocus: 'Comparative (ESC vs ACC/AHA)',
  },
  {
    id: 'adaptive_mastery',
    name: 'Adaptive Difficulty Progression',
    subtitle: '25 questions · Progressive Foundation → Advanced → Specialist challenge calibration',
    defaultQuestionCount: 25,
    defaultDurationMinutes: 40,
    defaultMode: 'tutor',
    recommendedBanks: [
      'general',
      'ecg',
      'echo',
      'angio',
      'cmr',
      'ct',
      'haemodynamics',
      'integratedCases',
      'evidence',
    ],
    guidelineFocus: 'All Guidelines',
  },
  {
    id: 'daily_challenge',
    name: 'Daily Cardiology Challenge',
    subtitle: '10 deterministic questions · Refreshes daily at 00:00 UTC across all 9 banks',
    defaultQuestionCount: 10,
    defaultDurationMinutes: 15,
    defaultMode: 'tutor',
    recommendedBanks: [
      'general',
      'ecg',
      'echo',
      'angio',
      'cmr',
      'ct',
      'haemodynamics',
      'integratedCases',
      'evidence',
    ],
    guidelineFocus: 'All Guidelines',
  },
  {
    id: 'weekly_grand_rounds',
    name: 'Weekly Grand Rounds Assessment',
    subtitle: '25 deterministic high-yield cases & trials · Refreshes every ISO week',
    defaultQuestionCount: 25,
    defaultDurationMinutes: 40,
    defaultMode: 'timed_exam',
    recommendedBanks: ['integratedCases', 'evidence', 'ecg', 'echo', 'angio', 'cmr', 'ct', 'haemodynamics'],
    guidelineFocus: 'Comparative (ESC vs ACC/AHA)',
  },
];

/* ============================================================================
 * DETERMINISTIC PRNG & CHALLENGE KEYS (ZERO AI API DEPENDENCY)
 * ========================================================================== */

function hashSeed(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seedNum: number): () => number {
  let a = seedNum >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  const rand = mulberry32(hashSeed(seed));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getUtcDateKey(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function getIsoWeekKey(now = new Date()): string {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

/* ============================================================================
 * UNIFIED 3,050-QUESTION PROTECTED SERVER INDEX
 * ========================================================================== */

let cachedIndex: UnifiedProtectedRecord[] | null = null;
let cachedById: Map<string, UnifiedProtectedRecord> | null = null;

function normalizeExplanations(raw: unknown): Record<'0' | '1' | '2' | '3' | '4', string> {
  const rec = (raw && typeof raw === 'object' ? raw : {}) as Record<string, string>;
  return {
    '0': String(rec['0'] || 'Review full clinical explanation.'),
    '1': String(rec['1'] || 'Review full clinical explanation.'),
    '2': String(rec['2'] || 'Review full clinical explanation.'),
    '3': String(rec['3'] || 'Review full clinical explanation.'),
    '4': String(rec['4'] || 'Review full clinical explanation.'),
  };
}

function normalizeOptions(raw: unknown): [string, string, string, string, string] {
  const arr = Array.isArray(raw) ? raw.map((x) => String(x || '')) : [];
  while (arr.length < 5) arr.push('Option unavailable');
  return [arr[0], arr[1], arr[2], arr[3], arr[4]];
}

function normalizeDifficulty(raw: unknown): CardiologyQuestionDifficulty {
  if (raw === 'Foundation' || raw === 'Advanced' || raw === 'Specialist / Board Examination') {
    return raw;
  }
  return 'Advanced';
}

function extractGuidelineIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((entry) => {
      if (typeof entry === 'string') return entry;
      if (entry && typeof entry === 'object' && 'guidelineId' in entry) {
        return String((entry as { guidelineId?: unknown }).guidelineId || '');
      }
      return '';
    })
    .filter(Boolean);
}

function buildUnifiedIndex(): UnifiedProtectedRecord[] {
  if (cachedIndex) return cachedIndex;

  const records: UnifiedProtectedRecord[] = [];

  // 1. General Cardiology (2,100)
  for (const q of getAllGeneralCardiologyQuestions()) {
    records.push({
      id: q.id,
      bankKey: 'general',
      bankLabel: BANK_META.general.label,
      learnerSafeCode: q.id.toUpperCase().replace(/^CARDIO_GEN_/, 'GEN-'),
      category: q.category || 'General Cardiology',
      subcategory: q.subcategory || q.category || 'Core Cardiology',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.title || q.subcategory || q.category,
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferences),
      trialReferenceIds: Array.isArray(q.trialReferenceIds) ? q.trialReferenceIds : [],
      estimatedTimeSec: 90,
      workflowStatus: q.workflowStatus || 'Draft',
      published: Boolean(q.published && q.workflowStatus === 'Published'),
      isCompleteDraft: true,
      hasLinkedMedia: false,
      scenarioDisclosure:
        'Simulated postgraduate cardiology clinical vignette (unpublished Draft preview — awaiting specialist clinical validation).',
    });
  }

  // 2. ECG Masterclass (300)
  for (const q of ECG_MASTERCLASS_FULL_BANK) {
    records.push({
      id: q.id,
      bankKey: 'ecg',
      bankLabel: BANK_META.ecg.label,
      learnerSafeCode: q.ecgCaseCode || q.id.toUpperCase(),
      category: q.ecgCategory || q.category || 'ECG Masterclass',
      subcategory: q.subcategory || q.ecgCategory || 'ECG Interpretation',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.title || 'ECG Interpretation',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferences),
      trialReferenceIds: Array.isArray(q.trialReferenceIds) ? q.trialReferenceIds : [],
      estimatedTimeSec: 90,
      workflowStatus: q.workflowStatus || 'Draft',
      published: Boolean(q.published && q.workflowStatus === 'Published'),
      isCompleteDraft: true,
      hasLinkedMedia: Boolean(q.opaqueWaveformAssetId || q.linkedEcgCaseId),
      scenarioDisclosure:
        'ECG Masterclass educational question linked to de-identified waveform teaching dataset (unpublished Draft preview).',
    });
  }

  // 3. Echocardiography Masterclass (200)
  for (const q of ECHO_MASTERCLASS_FULL_BANK) {
    records.push({
      id: q.id,
      bankKey: 'echo',
      bankLabel: BANK_META.echo.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.echoCurriculumCategory || q.category || 'Echocardiography',
      subcategory: q.subcategory || q.echoCurriculumCategory || 'Echocardiography',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.title || 'Echocardiography Assessment',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferences),
      trialReferenceIds: Array.isArray(q.trialReferenceIds) ? q.trialReferenceIds : [],
      estimatedTimeSec: 95,
      workflowStatus: q.workflowStatus || 'Draft',
      published: Boolean(q.published && q.workflowStatus === 'Published'),
      isCompleteDraft: q.draftCompletenessStatus !== 'incomplete_template',
      hasLinkedMedia: Boolean(q.mediaBasedQuestion),
      scenarioDisclosure:
        'Echocardiography Masterclass educational scenario (unpublished Draft preview — awaiting specialist clinical validation).',
    });
  }

  // 4. Coronary Angiography & PCI (100)
  for (const q of ANGIO_FULL_BANK) {
    records.push({
      id: q.id,
      bankKey: 'angio',
      bankLabel: BANK_META.angio.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.angioCurriculumCategory || q.category || 'Coronary Angiography & PCI',
      subcategory: q.subcategory || q.angioCurriculumCategory || 'Interventional Cardiology',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Angiography & PCI',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferences),
      trialReferenceIds: Array.isArray(q.trialReferenceIds) ? q.trialReferenceIds : [],
      estimatedTimeSec: 95,
      workflowStatus: q.workflowStatus || 'Draft',
      published: Boolean(q.published && q.workflowStatus === 'Published'),
      isCompleteDraft: q.draftCompletenessStatus !== 'incomplete_template',
      hasLinkedMedia: Boolean(q.mediaBasedQuestion),
      scenarioDisclosure:
        q.scenarioDisclosure ||
        'Simulated coronary angiography & PCI scenario (unpublished Draft preview).',
    });
  }

  // 5. Cardiac MRI (75)
  for (const q of CMR_FULL_BANK) {
    records.push({
      id: q.id,
      bankKey: 'cmr',
      bankLabel: BANK_META.cmr.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.cmrCurriculumCategory || q.category || 'Cardiac MRI',
      subcategory: q.subcategory || q.cmrCurriculumCategory || 'Cardiac MRI',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Cardiac MRI Assessment',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      clinicalManagementImplications: q.clinicalPearl || '',
      examinationPearl: q.clinicalPearl || '',
      commonExaminationTrap: q.examinationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: 100,
      workflowStatus: q.workflowStatus || 'Draft',
      published: Boolean(q.published && q.workflowStatus === 'Published'),
      isCompleteDraft: q.draftCompletenessStatus !== 'incomplete_template',
      hasLinkedMedia: Boolean(q.mediaBasedQuestion),
      scenarioDisclosure:
        q.scenarioDisclosure || 'Simulated Cardiac MRI clinical scenario (unpublished Draft preview).',
    });
  }

  // 6. Cardiac CT (75)
  for (const q of CT_FULL_BANK) {
    records.push({
      id: q.id,
      bankKey: 'ct',
      bankLabel: BANK_META.ct.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.ctCurriculumCategory || q.category || 'Cardiac CT',
      subcategory: q.subcategory || q.ctCurriculumCategory || 'Cardiac CT',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Cardiac CT Assessment',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      clinicalManagementImplications: q.clinicalPearl || '',
      examinationPearl: q.clinicalPearl || '',
      commonExaminationTrap: q.examinationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: 100,
      workflowStatus: q.workflowStatus || 'Draft',
      published: Boolean(q.published && q.workflowStatus === 'Published'),
      isCompleteDraft: q.draftCompletenessStatus !== 'incomplete_template',
      hasLinkedMedia: Boolean(q.mediaBasedQuestion),
      scenarioDisclosure:
        q.scenarioDisclosure || 'Simulated Cardiac CT clinical scenario (unpublished Draft preview).',
    });
  }

  // 7. Invasive Haemodynamics (50)
  for (const q of HAEMO_FULL_BANK) {
    records.push({
      id: q.id,
      bankKey: 'haemodynamics',
      bankLabel: BANK_META.haemodynamics.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.haemodynamicsCurriculumCategory || q.category || 'Invasive Haemodynamics',
      subcategory: q.subcategory || q.haemodynamicsCurriculumCategory || 'Haemodynamics',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Invasive Haemodynamics',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      clinicalManagementImplications: q.managementImplications || '',
      examinationPearl: q.clinicalPearl || '',
      commonExaminationTrap: q.examinationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: 105,
      workflowStatus: q.workflowStatus || 'Draft',
      published: Boolean(q.published && q.workflowStatus === 'Published'),
      isCompleteDraft: q.draftCompletenessStatus !== 'incomplete_template',
      hasLinkedMedia: Boolean(q.mediaBasedQuestion || q.schematicScenarioId),
      scenarioDisclosure:
        q.scenarioDisclosure ||
        'Simulated invasive haemodynamics waveform/calculation scenario (unpublished Draft preview).',
    });
  }

  // 8. Integrated Multimodal Clinical Cases (100)
  for (const q of INTEGRATED_CASES_FULL_BANK) {
    records.push({
      id: q.id,
      bankKey: 'integratedCases',
      bankLabel: BANK_META.integratedCases.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.curriculumCategory || 'Integrated Multimodal Clinical Cases',
      subcategory: q.cardiologyTopic || q.curriculumCategory,
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.stem,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Integrated Multimodal Clinical Case',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: q.estimatedTimeSec || 120,
      workflowStatus: q.workflowStatus || 'Draft',
      published: Boolean(q.published && q.workflowStatus === 'Published'),
      isCompleteDraft: q.draftCompletenessStatus !== 'incomplete_template',
      hasLinkedMedia: Boolean(q.linkedMediaRefIds?.length),
      scenarioDisclosure:
        'Constructed multimodal educational case vignette (unpublished Draft preview — awaiting specialist clinical validation).',
    });
  }

  // 9. Guidelines & Landmark Trials (50)
  for (const q of EVIDENCE_PILOT_QUESTIONS) {
    records.push({
      id: q.id,
      bankKey: 'evidence',
      bankLabel: BANK_META.evidence.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.evidenceDomain || q.category || 'Guidelines & Landmark Trials',
      subcategory: q.category || q.evidenceDomain || 'Evidence-Based Cardiology',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
      stem: q.vignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Evidence & Guideline Interpretation',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      clinicalManagementImplications: q.evidenceInterpretation || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: 100,
      workflowStatus: q.workflowStatus || 'Draft',
      published: Boolean(q.published && q.workflowStatus === 'Published'),
      isCompleteDraft: q.draftCompletenessStatus !== 'incomplete_template',
      hasLinkedMedia: false,
      scenarioDisclosure:
        'Evidence-based guideline & landmark trial mastery vignette (unpublished Draft preview).',
    });
  }

  cachedIndex = records;
  cachedById = new Map(records.map((r) => [r.id, r]));
  return records;
}

function getRecordById(id: string): UnifiedProtectedRecord | undefined {
  buildUnifiedIndex();
  return cachedById?.get(id);
}

function sanitizeQuestionForClient(record: UnifiedProtectedRecord): UnifiedSanitizedQuestion {
  return {
    id: record.id,
    bankKey: record.bankKey,
    bankLabel: record.bankLabel,
    learnerSafeCode: record.learnerSafeCode,
    category: record.category,
    subcategory: record.subcategory,
    difficulty: record.difficulty,
    guidelineFramework: record.guidelineFramework,
    stem: record.stem,
    options: record.options,
    estimatedTimeSec: record.estimatedTimeSec,
    workflowStatus: record.workflowStatus,
    published: record.published,
    isDraftPreview: !record.published,
    hasLinkedMedia: record.hasLinkedMedia,
    scenarioDisclosure: record.scenarioDisclosure,
  };
}

function buildFeedback(
  record: UnifiedProtectedRecord,
  selectedIndex: number
): UnifiedQuestionGradingFeedback {
  const isCorrect = selectedIndex === record.correctIndex;
  const adaptiveHint: 'step_up' | 'maintain' | 'reinforce' = isCorrect
    ? record.difficulty === 'Specialist / Board Examination'
      ? 'maintain'
      : 'step_up'
    : 'reinforce';

  return {
    questionId: record.id,
    bankKey: record.bankKey,
    learnerSafeCode: record.learnerSafeCode,
    selectedIndex,
    correctIndex: record.correctIndex,
    isCorrect,
    diagnosticTitle: record.diagnosticTitle,
    correctAnswerExplanation: record.correctAnswerExplanation,
    incorrectOptionExplanations: record.incorrectOptionExplanations,
    clinicalManagementImplications: record.clinicalManagementImplications,
    examinationPearl: record.examinationPearl,
    commonExaminationTrap: record.commonExaminationTrap,
    guidelineReferenceIds: record.guidelineReferenceIds,
    trialReferenceIds: record.trialReferenceIds,
    adaptiveHint,
  };
}

export function resetUnifiedExamRuntimeForTests(): void {
  activeSessions.clear();
}

/* ============================================================================
 * CATALOG SUMMARY ACROSS ALL 9 BANKS (3,050 QUESTIONS)
 * ========================================================================== */

export function getUnifiedExamCatalog(params: {
  isVerifiedAdmin: boolean;
  includeDrafts: boolean;
}): UnifiedCatalogSummary {
  if (params.includeDrafts && !params.isVerifiedAdmin) {
    throw new UnifiedExamHttpError(
      'Forbidden: unpublished draft question banks cannot be previewed without verified administrator privileges.',
      403
    );
  }

  const all = buildUnifiedIndex();
  const canUseDrafts = params.isVerifiedAdmin && params.includeDrafts;

  const bankOrder: UnifiedBankKey[] = [
    'general',
    'ecg',
    'echo',
    'angio',
    'cmr',
    'ct',
    'haemodynamics',
    'integratedCases',
    'evidence',
  ];

  const banks: UnifiedBankCatalogEntry[] = bankOrder.map((key) => {
    const items = all.filter((q) => q.bankKey === key);
    const publishedItems = items.filter((q) => q.published);
    const completeDrafts = items.filter((q) => q.isCompleteDraft);
    const available = canUseDrafts ? completeDrafts : publishedItems;
    return {
      key,
      label: BANK_META[key].label,
      shortLabel: BANK_META[key].shortLabel,
      targetCount: BANK_META[key].targetCount,
      authoredCount: items.length,
      completeDraftsCount: completeDrafts.length,
      publishedCount: publishedItems.length,
      availableForCallerCount: available.length,
    };
  });

  const categories = Array.from(new Set(all.map((q) => q.category))).sort((a, b) =>
    a.localeCompare(b)
  );

  return {
    totalAuthoredQuestions: all.length,
    totalTargetQuestions: 3050,
    totalPublishedQuestions: all.filter((q) => q.published).length,
    totalAvailableForCaller: banks.reduce((sum, b) => sum + b.availableForCallerCount, 0),
    isAdminPreviewEnabled: canUseDrafts,
    scoredLearnerExamsEnabled: false,
    overallProductionReady: false,
    persistenceMode: 'starter_tier_limited_preview',
    deterministicEngineOnly: true,
    banks,
    presets: UNIFIED_EXAM_PRESETS,
    dailyChallengeKey: getUtcDateKey(),
    weeklyChallengeKey: getIsoWeekKey(),
    categories,
  };
}

/* ============================================================================
 * CREATE SERVER-AUTHORITATIVE UNIFIED EXAM SESSION
 * ========================================================================== */

export interface CreateUnifiedExamSessionInput {
  ownerUid: string;
  ownerEmail: string;
  isVerifiedAdmin: boolean;
  includeDrafts: boolean;
  preset: UnifiedExamPreset;
  mode?: UnifiedExamMode;
  banks?: UnifiedBankKey[];
  categories?: string[];
  difficulty?: 'ALL' | CardiologyQuestionDifficulty;
  guidelineFramework?: 'ALL' | 'ESC' | 'ACC/AHA' | 'Comparative';
  questionCount?: number;
  durationMinutes?: number;
  deckFilter?: UnifiedDeckFilter;
  incorrectQuestionIds?: string[];
  attemptedQuestionIds?: string[];
  bookmarkedQuestionIds?: string[];
  seed?: string;
}

function sampleWeightedAcrossBanks(
  pool: UnifiedProtectedRecord[],
  targetCount: number,
  seed: string,
  preset: UnifiedExamPreset
): UnifiedProtectedRecord[] {
  if (pool.length <= targetCount) {
    return deterministicShuffle(pool, seed);
  }

  // Adaptive mastery orders Foundation -> Advanced -> Specialist
  if (preset === 'adaptive_mastery') {
    const f = deterministicShuffle(
      pool.filter((q) => q.difficulty === 'Foundation'),
      `${seed}-f`
    );
    const a = deterministicShuffle(
      pool.filter((q) => q.difficulty === 'Advanced'),
      `${seed}-a`
    );
    const s = deterministicShuffle(
      pool.filter((q) => q.difficulty === 'Specialist / Board Examination'),
      `${seed}-s`
    );
    const fTake = Math.min(f.length, Math.max(2, Math.round(targetCount * 0.2)));
    const aTake = Math.min(a.length, Math.max(4, Math.round(targetCount * 0.44)));
    const sTake = Math.min(s.length, targetCount - fTake - aTake);
    const picked = [...f.slice(0, fTake), ...a.slice(0, aTake), ...s.slice(0, sTake)];
    const used = new Set(picked.map((p) => p.id));
    if (picked.length < targetCount) {
      for (const q of deterministicShuffle(pool, `${seed}-fill`)) {
        if (!used.has(q.id)) {
          picked.push(q);
          used.add(q.id);
          if (picked.length >= targetCount) break;
        }
      }
    }
    return picked;
  }

  // Proportional stratified sampling across all represented banks so every chosen bank is represented!
  const byBank = new Map<UnifiedBankKey, UnifiedProtectedRecord[]>();
  for (const q of pool) {
    const list = byBank.get(q.bankKey) || [];
    list.push(q);
    byBank.set(q.bankKey, list);
  }

  const bankKeys = Array.from(byBank.keys());
  const picked: UnifiedProtectedRecord[] = [];
  const usedIds = new Set<string>();

  // Guarantee at least 1 item per represented bank when targetCount >= bankKeys.length
  const shuffledByBank = new Map<UnifiedBankKey, UnifiedProtectedRecord[]>();
  for (const bk of bankKeys) {
    shuffledByBank.set(bk, deterministicShuffle(byBank.get(bk)!, `${seed}-${bk}`));
  }

  if (targetCount >= bankKeys.length) {
    // Pass 1: guarantee at least 1 question from every represented bank
    for (const bk of bankKeys) {
      const list = shuffledByBank.get(bk)!;
      if (list.length > 0 && picked.length < targetCount) {
        picked.push(list[0]);
        usedIds.add(list[0].id);
      }
    }

    // Pass 2: allocate remaining slots proportionally across banks
    const remainingSlots = targetCount - picked.length;
    if (remainingSlots > 0) {
      for (const bk of bankKeys) {
        const list = shuffledByBank.get(bk)!;
        const extra = Math.floor((list.length / pool.length) * remainingSlots);
        for (let i = 1; i <= extra && i < list.length && picked.length < targetCount; i++) {
          if (!usedIds.has(list[i].id)) {
            picked.push(list[i]);
            usedIds.add(list[i].id);
          }
        }
      }
    }
  }

  // Top up or trim deterministically to exact targetCount
  if (picked.length < targetCount) {
    const remainder = deterministicShuffle(
      pool.filter((q) => !usedIds.has(q.id)),
      `${seed}-rem`
    );
    for (const q of remainder) {
      picked.push(q);
      if (picked.length >= targetCount) break;
    }
  }

  return deterministicShuffle(picked.slice(0, targetCount), `${seed}-final`);
}

function buildSessionSummary(session: UnifiedActiveSession): UnifiedExamSessionSummary {
  return {
    sessionId: session.sessionId,
    preset: session.preset,
    title: session.title,
    mode: session.mode,
    isAdminPreview: session.isAdminPreview,
    scoredLearnerExamsEnabled: false,
    excludedFromOfficialBoardScore: session.isAdminPreview,
    totalQuestions: session.questionIds.length,
    answeredCount: Object.keys(session.answers).length,
    flaggedIds: Array.from(session.flaggedIds),
    startedAtIso: session.startedAtIso,
    deadlineIso: session.deadlineIso,
    completed: session.completed,
    completedAtIso: session.completedAtIso,
    selectedBanks: session.selectedBanks,
    difficultyFilter: session.difficultyFilter,
    guidelineFilter: session.guidelineFilter,
    challengeKey: session.challengeKey,
  };
}

function enforceDeadline(session: UnifiedActiveSession): void {
  if (session.completed || !session.deadlineIso) return;
  if (Date.now() > Date.parse(session.deadlineIso)) {
    session.completed = true;
    session.completedAtIso = new Date().toISOString();
  }
}

function assertSessionOwner(
  sessionId: string,
  callerUid: string
): UnifiedActiveSession {
  const session = activeSessions.get(sessionId);
  if (!session) {
    throw new UnifiedExamHttpError('Unified exam session not found.', 404);
  }
  if (session.ownerUid !== callerUid) {
    throw new UnifiedExamHttpError(
      'Forbidden: exam session belongs to a different authenticated user.',
      403
    );
  }
  enforceDeadline(session);
  return session;
}

export function createUnifiedExamSession(
  input: CreateUnifiedExamSessionInput
): UnifiedExamSessionPayload {
  if (input.includeDrafts && !input.isVerifiedAdmin) {
    throw new UnifiedExamHttpError(
      'Forbidden: unpublished draft examination previews require verified administrator credentials.',
      403
    );
  }

  const presetDef = UNIFIED_EXAM_PRESETS.find((p) => p.id === input.preset);
  const mode: UnifiedExamMode =
    input.mode === 'timed_exam' || input.mode === 'tutor'
      ? input.mode
      : presetDef?.defaultMode || 'tutor';

  const selectedBanks: UnifiedBankKey[] =
    Array.isArray(input.banks) && input.banks.length > 0
      ? input.banks.filter((b): b is UnifiedBankKey => b in BANK_META)
      : presetDef?.recommendedBanks || (Object.keys(BANK_META) as UnifiedBankKey[]);

  const requestedCount = Math.max(
    1,
    Math.min(120, Math.floor(Number(input.questionCount || presetDef?.defaultQuestionCount || 20)))
  );

  const durationMinutes =
    mode === 'timed_exam'
      ? Math.max(
          5,
          Math.min(
            240,
            Math.floor(Number(input.durationMinutes || presetDef?.defaultDurationMinutes || Math.ceil(requestedCount * 1.5)))
          )
        )
      : null;

  const isAdminPreview = input.isVerifiedAdmin && input.includeDrafts;
  const all = buildUnifiedIndex();

  // Fail-closed publication gate
  let pool = all.filter((q) =>
    isAdminPreview ? q.isCompleteDraft : q.published === true && q.workflowStatus === 'Published'
  );

  if (!isAdminPreview && pool.length === 0) {
    throw new UnifiedExamHttpError(
      'Scored learner examinations are currently disabled (0 specialist-published questions). Administrators may enable Admin Draft Preview Mode to simulate examinations across all 3,050 authored drafts.',
      409
    );
  }

  pool = pool.filter((q) => selectedBanks.includes(q.bankKey));

  if (Array.isArray(input.categories) && input.categories.length > 0) {
    const catSet = new Set(input.categories);
    pool = pool.filter((q) => catSet.has(q.category));
  }

  const difficultyFilter = input.difficulty || 'ALL';
  if (difficultyFilter !== 'ALL') {
    pool = pool.filter((q) => q.difficulty === difficultyFilter);
  }

  const guidelineFilter =
    input.guidelineFramework ||
    (input.preset === 'eecc_mock'
      ? 'ESC'
      : input.preset === 'acc_aha_mock'
      ? 'ACC/AHA'
      : 'ALL');

  if (guidelineFilter === 'ESC') {
    const filtered = pool.filter(
      (q) =>
        q.guidelineFramework.includes('ESC') ||
        q.guidelineFramework.includes('Comparative')
    );
    if (filtered.length >= Math.min(requestedCount, 10)) pool = filtered;
  } else if (guidelineFilter === 'ACC/AHA') {
    const filtered = pool.filter(
      (q) =>
        q.guidelineFramework.includes('ACC/AHA') ||
        q.guidelineFramework.includes('Comparative')
    );
    if (filtered.length >= Math.min(requestedCount, 10)) pool = filtered;
  } else if (guidelineFilter === 'Comparative') {
    const filtered = pool.filter((q) => q.guidelineFramework.includes('Comparative'));
    if (filtered.length >= Math.min(requestedCount, 10)) pool = filtered;
  }

  // Deck filter (incorrect / unanswered / bookmarked)
  const deckFilter = input.deckFilter || 'all';
  if (deckFilter === 'incorrect' && Array.isArray(input.incorrectQuestionIds)) {
    const incSet = new Set(input.incorrectQuestionIds);
    pool = pool.filter((q) => incSet.has(q.id));
  } else if (deckFilter === 'unanswered' && Array.isArray(input.attemptedQuestionIds)) {
    const attSet = new Set(input.attemptedQuestionIds);
    pool = pool.filter((q) => !attSet.has(q.id));
  } else if (deckFilter === 'bookmarked' && Array.isArray(input.bookmarkedQuestionIds)) {
    const bmSet = new Set(input.bookmarkedQuestionIds);
    pool = pool.filter((q) => bmSet.has(q.id));
  }

  if (pool.length === 0) {
    throw new UnifiedExamHttpError(
      'No questions match the selected bank, category, difficulty, or revision deck filters.',
      404
    );
  }

  const challengeKey =
    input.preset === 'daily_challenge'
      ? `daily-${getUtcDateKey()}`
      : input.preset === 'weekly_grand_rounds'
      ? `weekly-${getIsoWeekKey()}`
      : null;

  const seed =
    challengeKey ||
    input.seed?.trim() ||
    `${input.preset}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;

  const selected = sampleWeightedAcrossBanks(pool, requestedCount, seed, input.preset);

  // Bounded session eviction (FIFO)
  if (activeSessions.size >= MAX_ACTIVE_SESSIONS) {
    const oldestKey = activeSessions.keys().next().value;
    if (oldestKey) activeSessions.delete(oldestKey);
  }

  const nowMs = Date.now();
  const sessionId = `uex_${crypto.randomBytes(12).toString('hex')}`;
  const title =
    presetDef?.name ||
    `Custom Cross-Bank ${mode === 'timed_exam' ? 'Exam' : 'Tutor'} (${selected.length}Q)`;

  const session: UnifiedActiveSession = {
    sessionId,
    ownerUid: input.ownerUid,
    ownerEmail: input.ownerEmail,
    preset: input.preset,
    title,
    mode,
    isAdminPreview,
    questionIds: selected.map((q) => q.id),
    selectedBanks,
    difficultyFilter,
    guidelineFilter,
    challengeKey,
    startedAtIso: new Date(nowMs).toISOString(),
    deadlineIso: durationMinutes ? new Date(nowMs + durationMinutes * 60 * 1000).toISOString() : null,
    completed: false,
    completedAtIso: null,
    flaggedIds: new Set<string>(),
    answers: {},
  };

  activeSessions.set(sessionId, session);

  return {
    session: buildSessionSummary(session),
    questions: selected.map(sanitizeQuestionForClient),
    recordedAnswers: {},
  };
}

export function submitUnifiedExamAnswer(params: {
  sessionId: string;
  callerUid: string;
  questionId: string;
  selectedIndex: number;
  confidence?: 'low' | 'moderate' | 'high';
}): {
  session: UnifiedExamSessionSummary;
  recorded: boolean;
  questionId: string;
  selectedIndex: number;
  feedback?: UnifiedQuestionGradingFeedback;
} {
  const session = assertSessionOwner(params.sessionId, params.callerUid);
  if (session.completed) {
    throw new UnifiedExamHttpError('This exam session is already completed and locked.', 400);
  }

  if (
    !Number.isInteger(params.selectedIndex) ||
    params.selectedIndex < 0 ||
    params.selectedIndex > 4
  ) {
    throw new UnifiedExamHttpError('selectedIndex must be an integer between 0 and 4.', 400);
  }

  if (!session.questionIds.includes(params.questionId)) {
    throw new UnifiedExamHttpError('Question does not belong to this exam session.', 404);
  }

  const record = getRecordById(params.questionId);
  if (!record) {
    throw new UnifiedExamHttpError('Question record not found on server.', 404);
  }

  const isCorrect = params.selectedIndex === record.correctIndex;
  session.answers[record.id] = {
    selectedIndex: params.selectedIndex,
    isCorrect,
    confidence: params.confidence,
    answeredAtIso: new Date().toISOString(),
  };

  // In Timed Exam mode, NEVER leak correctIndex or explanations before session completion!
  if (session.mode === 'timed_exam') {
    return {
      session: buildSessionSummary(session),
      recorded: true,
      questionId: record.id,
      selectedIndex: params.selectedIndex,
    };
  }

  return {
    session: buildSessionSummary(session),
    recorded: true,
    questionId: record.id,
    selectedIndex: params.selectedIndex,
    feedback: buildFeedback(record, params.selectedIndex),
  };
}

export function toggleUnifiedExamFlag(params: {
  sessionId: string;
  callerUid: string;
  questionId: string;
  flagged: boolean;
}): { session: UnifiedExamSessionSummary; flagged: boolean } {
  const session = assertSessionOwner(params.sessionId, params.callerUid);
  if (!session.questionIds.includes(params.questionId)) {
    throw new UnifiedExamHttpError('Question does not belong to this exam session.', 404);
  }

  if (params.flagged) {
    session.flaggedIds.add(params.questionId);
  } else {
    session.flaggedIds.delete(params.questionId);
  }

  return {
    session: buildSessionSummary(session),
    flagged: session.flaggedIds.has(params.questionId),
  };
}

export function completeUnifiedExamSession(params: {
  sessionId: string;
  callerUid: string;
}): UnifiedExamCompletionReport {
  const session = assertSessionOwner(params.sessionId, params.callerUid);
  if (!session.completed) {
    session.completed = true;
    session.completedAtIso = new Date().toISOString();
  }

  const startMs = Date.parse(session.startedAtIso);
  const endMs = Date.parse(session.completedAtIso || new Date().toISOString());
  const elapsedSeconds = Math.max(0, Math.round((endMs - startMs) / 1000));

  const byBankMap = new Map<string, UnifiedDomainBreakdownRow>();
  const byDiffMap = new Map<string, UnifiedDomainBreakdownRow>();
  const byCatMap = new Map<string, UnifiedDomainBreakdownRow>();

  const bump = (
    map: Map<string, UnifiedDomainBreakdownRow>,
    key: string,
    label: string,
    answered: boolean,
    isCorrect: boolean
  ) => {
    const cur = map.get(key) || { key, label, total: 0, answered: 0, correct: 0, accuracyPct: 0 };
    cur.total += 1;
    if (answered) cur.answered += 1;
    if (isCorrect) cur.correct += 1;
    cur.accuracyPct = cur.total > 0 ? Math.round((cur.correct / cur.total) * 100) : 0;
    map.set(key, cur);
  };

  let correctCount = 0;
  let answeredCount = 0;
  const items: UnifiedExamCompletionReport['items'] = [];

  for (const qId of session.questionIds) {
    const rec = getRecordById(qId);
    if (!rec) continue;
    const ans = session.answers[qId];
    const hasAnswer = Boolean(ans);
    const isCorrect = Boolean(ans?.isCorrect);
    if (hasAnswer) answeredCount++;
    if (isCorrect) correctCount++;

    bump(byBankMap, rec.bankKey, rec.bankLabel, hasAnswer, isCorrect);
    bump(byDiffMap, rec.difficulty, rec.difficulty, hasAnswer, isCorrect);
    bump(byCatMap, rec.category, rec.category, hasAnswer, isCorrect);

    items.push({
      questionId: rec.id,
      bankKey: rec.bankKey,
      bankLabel: rec.bankLabel,
      learnerSafeCode: rec.learnerSafeCode,
      category: rec.category,
      difficulty: rec.difficulty,
      stem: rec.stem,
      options: rec.options,
      selectedIndex: ans ? ans.selectedIndex : null,
      correctIndex: rec.correctIndex,
      isCorrect,
      flagged: session.flaggedIds.has(rec.id),
      diagnosticTitle: rec.diagnosticTitle,
      correctAnswerExplanation: rec.correctAnswerExplanation,
      incorrectOptionExplanations: rec.incorrectOptionExplanations,
      clinicalManagementImplications: rec.clinicalManagementImplications,
      examinationPearl: rec.examinationPearl,
      commonExaminationTrap: rec.commonExaminationTrap,
      guidelineReferenceIds: rec.guidelineReferenceIds,
      trialReferenceIds: rec.trialReferenceIds,
    });
  }

  const totalQuestions = items.length;
  const scorePct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    sessionId: session.sessionId,
    preset: session.preset,
    title: session.title,
    mode: session.mode,
    isAdminPreview: session.isAdminPreview,
    scoredLearnerExamsEnabled: false,
    totalQuestions,
    answeredCount,
    correctCount,
    scorePct,
    elapsedSeconds,
    byBank: Array.from(byBankMap.values()).sort((a, b) => b.total - a.total),
    byDifficulty: Array.from(byDiffMap.values()),
    byCategory: Array.from(byCatMap.values()).sort((a, b) => a.accuracyPct - b.accuracyPct),
    items,
  };
}
