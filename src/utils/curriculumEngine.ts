import {
  CURRICULUM_DOMAINS,
  type CurriculumDomainDefinition,
  type CurriculumPathologyRef,
  type CurriculumSubtopicDefinition,
} from '../data/curriculumBlueprint';
import {
  type CaseAttempt,
  type ClinicalCase,
  type ESENephTopic,
  type ExamSession,
  type FlashcardReviewLog,
  type GuidelineItem,
  type Question,
  type QuestionAttempt,
  type QuestionDifficulty,
  type QuestionType,
  type SmartFlashcard,
} from '../types/nephrology';
import { computeStemSimilarity } from './questionQualityControl';
import { isCardDueToday, isCardOverdue } from './spacedRepetition';

export type QuestionMappingStatus = 'admin_verified' | 'provisional_topic_match' | 'unmapped';

export interface QuestionCurriculumMapping {
  questionId: string;
  domainId: string | null;
  domainTitle: string | null;
  subtopicId: string | null;
  subtopicTitle: string | null;
  mappingStatus: QuestionMappingStatus;
  reason: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export type CurriculumCompletionStatus =
  | 'Not started'
  | 'In progress'
  | 'Reviewed'
  | 'Needs revision';

export interface CurriculumCaseMetric {
  caseId: string;
  title: string;
  source: 'clinical_case' | 'pathology_case';
  topic: ESENephTopic;
  status: 'not_started' | 'in_progress' | 'completed';
  completedStages: number;
  totalStages: number;
  overallScore: number | null;
  latestFeedback: string | null;
  updatedAtMs: number | null;
}

export interface SubtopicProgressMetric {
  id: string;
  domainId: string;
  title: string;
  description: string;
  isCustomAdminAdded: boolean;
  questionsAvailable: number;
  questionIds: string[];
  questionsAttempted: number;
  correctAnswers: number;
  accuracy: number | null;
  examAttempted: number;
  examCorrect: number;
  examMissCount: number;
  bookmarkedCount: number;
  incorrectCount: number;
  lastStudiedMs: number | null;
  flashcardsTotal: number;
  flashcardsDue: number;
  flashcardsOverdue: number;
  relatedCases: CurriculumCaseMetric[];
  relatedGuidelines: GuidelineItem[];
  outdatedGuidelines: GuidelineItem[];
  relatedPathologyCount: number;
  completionStatus: CurriculumCompletionStatus;
}

export interface DomainProgressMetric {
  id: string;
  number: number;
  title: string;
  summary: string;
  relatedESENephTopics: ESENephTopic[];
  questionsAvailable: number;
  verifiedMappedCount: number;
  provisionalMappedCount: number;
  questionsAttempted: number;
  correctAnswers: number;
  accuracy: number | null;
  combinedGradedCount: number;
  combinedCorrectCount: number;
  combinedAccuracy: number | null;
  adequateData: boolean; // >= 3 graded items
  coveragePct: number;
  examAttempted: number;
  examCorrect: number;
  examAccuracy: number | null;
  flashcardsTotal: number;
  flashcardsDue: number;
  flashcardsOverdue: number;
  bookmarkedQuestionIds: string[];
  incorrectQuestionIds: string[];
  casesAvailable: number;
  casesCompleted: number;
  casesInProgress: number;
  relatedCases: CurriculumCaseMetric[];
  relatedGuidelines: GuidelineItem[];
  outdatedGuidelines: GuidelineItem[];
  pathologyRefs: CurriculumPathologyRef[];
  lastStudiedMs: number | null;
  completionStatus: CurriculumCompletionStatus;
  subtopics: SubtopicProgressMetric[];
  subtopicsReviewedCount: number;
  lacksQuestions: boolean;
}

export interface ExamDomainTrendSession {
  sessionId: string;
  title: string;
  createdAtMs: number;
  percentage: number;
  totalQuestions: number;
  domainsTested: string[];
}

export interface CurriculumProgressReport {
  domains: DomainProgressMetric[];
  questionMappings: Record<string, QuestionCurriculumMapping>;
  mappedQuestionsCount: number;
  adminVerifiedMappingsCount: number;
  provisionalMappingsCount: number;
  unmappedQuestions: Question[];
  totalQuestionsCount: number;
  domainsStartedCount: number;
  domainsNotStartedCount: number;
  domainsReviewedCount: number;
  domainsNeedsRevisionCount: number;
  domainsLackingQuestions: DomainProgressMetric[];
  domainsWithOutdatedGuidelines: DomainProgressMetric[];
  weakestDomains: DomainProgressMetric[];
  strongestDomains: DomainProgressMetric[]; // strictly adequateData (>=3 graded) & accuracy >= 75%
  recentDomains: DomainProgressMetric[];
  suggestedNextDomain: DomainProgressMetric | null;
  suggestedNextReason: string;
  repeatedlyMissedSubtopics: {
    domainId: string;
    domainTitle: string;
    subtopicId: string;
    subtopicTitle: string;
    missCount: number;
  }[];
  examSessionsTrend: ExamDomainTrendSession[];
  totalExamQuestionsMapped: number;
  bookmarkedQuestionIds: string[];
  incorrectQuestionIds: string[];
  totalFlashcardsDue: number;
  totalFlashcardsOverdue: number;
  totalCasesAvailable: number;
  totalCasesCompleted: number;
}

export interface CurriculumPlannerConfig {
  targetExamDate: string; // YYYY-MM-DD or ''
  studyDaysPerWeek: number; // 1..7
  studyMinutesPerSession: number; // 15..240
}

export interface CurriculumPlanSessionItem {
  sessionNumber: number;
  weekNumber: number;
  focusDomainId: string;
  focusDomainTitle: string;
  priorityTag: 'Needs Revision' | 'Due Flashcards' | 'Uncovered Domain' | 'Consolidation';
  actionSummary: string;
  estimatedMinutes: number;
  subtopicsToTarget: string[];
}

export interface CurriculumStudyPlanResult {
  localTimezone: string;
  todayLocalKey: string;
  daysUntilExam: number | null;
  weeksUntilExam: number | null;
  sessionsRemaining: number | null;
  weeklyStudyMinutes: number;
  uncoveredDomainsCount: number;
  revisionDomainsCount: number;
  dueFlashcardsCount: number;
  recommendedWeeklyHours: number;
  pacingSummary: string;
  upcomingSessions: CurriculumPlanSessionItem[];
}

const DAY_MS = 24 * 60 * 60 * 1000;
const CUSTOM_SUBTOPICS_STORAGE_KEY = 'neph_curriculum_custom_subtopics_v1';
const PLANNER_LOCAL_PREFS_PREFIX = 'neph_curriculum_planner_v1_';
const CURRICULUM_TAG_REGEX = /\[CURRICULUM_MAP:([^|\]]*)\|([^|\]]*)\|([^|\]]*)(?:\|([^|\]]*)\|([^\]]*))?\]/;

export const DETERMINISTIC_TOPIC_TO_DOMAIN: Partial<Record<ESENephTopic, string>> = {
  'AKI and acute kidney disease': 'dom_02_aki',
  'Chronic kidney disease': 'dom_03_ckd',
  'CKD-MBD': 'dom_03_ckd',
  'Renal anaemia': 'dom_03_ckd',
  'Glomerular diseases': 'dom_04_glom',
  'IgA nephropathy': 'dom_04_glom',
  'Membranous nephropathy': 'dom_04_glom',
  'Tubular disorders': 'dom_05_tin',
  'Electrolyte disorders': 'dom_06_elec',
  'Acid-base disorders': 'dom_07_acid',
  Hypertension: 'dom_08_htn',
  'Diabetic kidney disease': 'dom_09_dkd',
  Haemodialysis: 'dom_10_hd',
  'Peritoneal dialysis': 'dom_11_pd',
  'Kidney transplantation': 'dom_12_tx',
  'Renal pathology': 'dom_13_path',
  'Inherited kidney diseases': 'dom_14_hered',
  'Pregnancy and kidney disease': 'dom_16_preg',
  'Lupus nephritis': 'dom_17_sys',
  'ANCA-associated vasculitis': 'dom_17_sys',
  'Renal pharmacology': 'dom_18_pharm',
  'Critical care nephrology': 'dom_19_ccn',
  'Paediatric nephrology': 'dom_20_paed',
};

export function stripQuestionCurriculumTag(reviewNotes?: string): string {
  if (!reviewNotes) return '';
  return reviewNotes.replace(CURRICULUM_TAG_REGEX, '').trim();
}

export function parseQuestionCurriculumTag(reviewNotes?: string): {
  domainId: string | null;
  subtopicId: string | null;
  status: 'approved' | 'unmapped';
  reviewedBy?: string;
  reviewedAt?: string;
} | null {
  if (!reviewNotes) return null;
  const match = reviewNotes.match(CURRICULUM_TAG_REGEX);
  if (!match) return null;
  const [, rawDom, rawSub, rawStatus, rawReviewer, rawDate] = match;
  const status = rawStatus === 'unmapped' ? 'unmapped' : 'approved';
  return {
    domainId: rawDom?.trim() || null,
    subtopicId: rawSub?.trim() || null,
    status,
    reviewedBy: rawReviewer?.trim() || undefined,
    reviewedAt: rawDate?.trim() || undefined,
  };
}

export function embedQuestionCurriculumTag(
  existingReviewNotes: string | undefined,
  tag: {
    domainId: string | null;
    subtopicId: string | null;
    status: 'approved' | 'unmapped';
    reviewedBy: string;
    reviewedAt: string;
  }
): string {
  const cleanNotes = stripQuestionCurriculumTag(existingReviewNotes);
  const token = `[CURRICULUM_MAP:${tag.domainId || ''}|${tag.subtopicId || ''}|${tag.status}|${tag.reviewedBy.replace(/[|\]]/g, '')}|${tag.reviewedAt}]`;
  const maxBodyLen = Math.max(0, 995 - token.length);
  const trimmedBody = cleanNotes.slice(0, maxBodyLen).trim();
  return trimmedBody ? `${trimmedBody}\n${token}` : token;
}

export function loadCustomCurriculumSubtopics(): Record<string, CurriculumSubtopicDefinition[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CUSTOM_SUBTOPICS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, CurriculumSubtopicDefinition[]>)
      : {};
  } catch {
    return {};
  }
}

export function saveCustomCurriculumSubtopics(
  map: Record<string, CurriculumSubtopicDefinition[]>
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CUSTOM_SUBTOPICS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota failure
  }
}

export function loadLocalPlannerPreferences(uid: string | null): { studyDaysPerWeek: number } {
  if (typeof window === 'undefined') return { studyDaysPerWeek: 5 };
  try {
    const raw = window.localStorage.getItem(`${PLANNER_LOCAL_PREFS_PREFIX}${uid || 'guest'}`);
    if (!raw) return { studyDaysPerWeek: 5 };
    const parsed = JSON.parse(raw) as { studyDaysPerWeek?: number };
    const days = Number(parsed?.studyDaysPerWeek);
    return {
      studyDaysPerWeek: Number.isFinite(days) ? Math.max(1, Math.min(7, Math.round(days))) : 5,
    };
  } catch {
    return { studyDaysPerWeek: 5 };
  }
}

export function saveLocalPlannerPreferences(
  uid: string | null,
  prefs: { studyDaysPerWeek: number }
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      `${PLANNER_LOCAL_PREFS_PREFIX}${uid || 'guest'}`,
      JSON.stringify({
        studyDaysPerWeek: Math.max(1, Math.min(7, Math.round(prefs.studyDaysPerWeek))),
      })
    );
  } catch {
    // ignore
  }
}

export function mergeDomainsWithCustomSubtopics(
  customSubtopicsByDomain: Record<string, CurriculumSubtopicDefinition[]>
): CurriculumDomainDefinition[] {
  return CURRICULUM_DOMAINS.map((dom) => {
    const extras = customSubtopicsByDomain[dom.id] || [];
    if (extras.length === 0) return dom;
    const mergedById = new Map<string, CurriculumSubtopicDefinition>();
    for (const s of dom.subtopics) mergedById.set(s.id, s);
    for (const ex of extras) mergedById.set(ex.id, { ...ex, isCustomAdminAdded: true });
    return {
      ...dom,
      subtopics: Array.from(mergedById.values()),
    };
  });
}

function pickBestSubtopic(
  domain: CurriculumDomainDefinition,
  text: string
): CurriculumSubtopicDefinition {
  const haystack = text.toLowerCase();
  let best = domain.subtopics[0];
  let bestScore = -1;
  for (const sub of domain.subtopics) {
    let score = 0;
    if (haystack.includes(sub.title.toLowerCase())) score += 6;
    for (const kw of sub.keywords) {
      if (kw && haystack.includes(kw.toLowerCase())) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = sub;
    }
  }
  return best;
}

export function mapQuestionsToCurriculum(
  questions: Question[],
  domains: CurriculumDomainDefinition[]
): Record<string, QuestionCurriculumMapping> {
  const domainById = new Map(domains.map((d) => [d.id, d]));
  const result: Record<string, QuestionCurriculumMapping> = {};

  for (const q of questions) {
    const adminTag = parseQuestionCurriculumTag(q.reviewNotes);
    if (adminTag) {
      if (adminTag.status === 'unmapped' || !adminTag.domainId) {
        result[q.id] = {
          questionId: q.id,
          domainId: null,
          domainTitle: null,
          subtopicId: null,
          subtopicTitle: null,
          mappingStatus: 'unmapped',
          reason: 'Marked unmapped by administrator review.',
          reviewedBy: adminTag.reviewedBy,
          reviewedAt: adminTag.reviewedAt,
        };
        continue;
      }
      const taggedDomain = domainById.get(adminTag.domainId);
      if (taggedDomain) {
        const taggedSub =
          taggedDomain.subtopics.find((s) => s.id === adminTag.subtopicId) ||
          taggedDomain.subtopics[0];
        result[q.id] = {
          questionId: q.id,
          domainId: taggedDomain.id,
          domainTitle: taggedDomain.title,
          subtopicId: taggedSub?.id || null,
          subtopicTitle: taggedSub?.title || null,
          mappingStatus: 'admin_verified',
          reason: 'Administrator-approved curriculum mapping.',
          reviewedBy: adminTag.reviewedBy,
          reviewedAt: adminTag.reviewedAt,
        };
        continue;
      }
    }

    // Renal Pathology Question Bank items belong to Domain 13 (Renal pathology)
    const pathologyDisease = (q as { pathologyDisease?: string }).pathologyDisease;
    if (q.id.startsWith('path_q_') || pathologyDisease) {
      const dom13 = domainById.get('dom_13_path');
      if (dom13) {
        const subId =
          pathologyDisease === 'Membranous Nephropathy' || q.id.includes('_mn_')
            ? 'sub_path_mn'
            : pathologyDisease === 'Lupus Nephritis' || q.id.includes('_ln_')
            ? 'sub_path_ln'
            : 'sub_path_iga';
        const sub = dom13.subtopics.find((s) => s.id === subId) || dom13.subtopics[0];
        result[q.id] = {
          questionId: q.id,
          domainId: dom13.id,
          domainTitle: dom13.title,
          subtopicId: sub.id,
          subtopicTitle: sub.title,
          mappingStatus: 'provisional_topic_match',
          reason: `Derived from Renal Pathology Q-Bank (${pathologyDisease || q.topic}).`,
        };
        continue;
      }
    }

    // Explicit Curriculum Domain from AI Question Generator metadata (provisional until admin-verified tag)
    if (q.generationMetadata?.curriculumDomainId) {
      const targetDom = domainById.get(q.generationMetadata.curriculumDomainId);
      if (targetDom) {
        const sub = pickBestSubtopic(
          targetDom,
          `${q.subtopic || ''} ${q.generationMetadata.learningObjective || ''} ${(q.stem || '').slice(0, 220)}`
        );
        result[q.id] = {
          questionId: q.id,
          domainId: targetDom.id,
          domainTitle: targetDom.title,
          subtopicId: sub.id,
          subtopicTitle: sub.title,
          mappingStatus: 'provisional_topic_match',
          reason: `Targeted to "${targetDom.title}" during AI question generation; awaiting specialist verification.`,
        };
        continue;
      }
    }

    // Deterministic ESENephTopic -> Domain mapping
    const deterministicDomainId = DETERMINISTIC_TOPIC_TO_DOMAIN[q.topic];
    if (deterministicDomainId) {
      const dom = domainById.get(deterministicDomainId);
      if (dom) {
        const sub = pickBestSubtopic(
          dom,
          `${q.subtopic || ''} ${q.topic} ${(q.stem || '').slice(0, 260)}`
        );
        result[q.id] = {
          questionId: q.id,
          domainId: dom.id,
          domainTitle: dom.title,
          subtopicId: sub.id,
          subtopicTitle: sub.title,
          mappingStatus: 'provisional_topic_match',
          reason: `Derived from existing question topic metadata ("${q.topic}").`,
        };
        continue;
      }
    }

    // Uncertain / cross-domain topics (e.g. Epidemiology/EBM, Renal imaging, Nephrotic & nephritic syndromes)
    result[q.id] = {
      questionId: q.id,
      domainId: null,
      domainTitle: null,
      subtopicId: null,
      subtopicTitle: null,
      mappingStatus: 'unmapped',
      reason: `Topic "${q.topic}" spans multiple domains or lacks a 1:1 curriculum match; requires administrator review.`,
    };
  }

  return result;
}

export const PATHOLOGY_MASTERCLASS_CASE_META = {
  id: 'rp_case_mn_biopsy_01',
  title: 'Case 1: Membranous Nephropathy (5-Stage Interactive Biopsy Case)',
  topic: 'Membranous nephropathy' as ESENephTopic,
  totalStages: 5,
};

export function computeCurriculumProgressReport(params: {
  questions: Question[];
  attempts: Record<string, QuestionAttempt>;
  examSessions: ExamSession[];
  flashcards: SmartFlashcard[];
  reviewLogs: FlashcardReviewLog[];
  clinicalCases: ClinicalCase[];
  caseAttempts: Record<string, CaseAttempt>;
  guidelines: GuidelineItem[];
  customSubtopicsByDomain?: Record<string, CurriculumSubtopicDefinition[]>;
  nowMs?: number;
}): CurriculumProgressReport {
  const nowMs = params.nowMs ?? Date.now();
  const nowDate = new Date(nowMs);
  const domains = mergeDomainsWithCustomSubtopics(params.customSubtopicsByDomain || {});
  const questionById = new Map(params.questions.map((q) => [q.id, q]));
  const guidelineById = new Map(params.guidelines.map((g) => [g.id, g]));
  const questionMappings = mapQuestionsToCurriculum(params.questions, domains);

  // Index questions per subtopic & domain
  const questionsBySubId = new Map<string, Question[]>();
  const questionsByDomId = new Map<string, Question[]>();
  const unmappedQuestions: Question[] = [];

  for (const q of params.questions) {
    const m = questionMappings[q.id];
    if (!m || m.mappingStatus === 'unmapped' || !m.domainId) {
      unmappedQuestions.push(q);
      continue;
    }
    const domArr = questionsByDomId.get(m.domainId) || [];
    domArr.push(q);
    questionsByDomId.set(m.domainId, domArr);
    if (m.subtopicId) {
      const subArr = questionsBySubId.get(m.subtopicId) || [];
      subArr.push(q);
      questionsBySubId.set(m.subtopicId, subArr);
    }
  }

  // Mock Exam per-question stats (via session.answers) + fallback topicStats
  const examBySubId = new Map<string, { attempted: number; correct: number; missed: number }>();
  const examByDomId = new Map<string, { attempted: number; correct: number; latestMs: number }>();
  const examSessionsTrend: ExamDomainTrendSession[] = [];
  let totalExamQuestionsMapped = 0;

  for (const sess of params.examSessions) {
    const sessDomains = new Set<string>();
    const answerEntries = Object.entries(sess.answers || {});
    if (answerEntries.length > 0) {
      for (const [qId, chosenIdx] of answerEntries) {
        const q = questionById.get(qId);
        const mapping = questionMappings[qId];
        if (!q || !mapping || !mapping.domainId) continue;
        totalExamQuestionsMapped += 1;
        sessDomains.add(mapping.domainTitle || mapping.domainId);
        const isCorrect = Number(chosenIdx) === q.correctIndex;

        const dStat = examByDomId.get(mapping.domainId) || { attempted: 0, correct: 0, latestMs: 0 };
        dStat.attempted += 1;
        if (isCorrect) dStat.correct += 1;
        dStat.latestMs = Math.max(dStat.latestMs, sess.createdAtMs || 0);
        examByDomId.set(mapping.domainId, dStat);

        if (mapping.subtopicId) {
          const sStat = examBySubId.get(mapping.subtopicId) || {
            attempted: 0,
            correct: 0,
            missed: 0,
          };
          sStat.attempted += 1;
          if (isCorrect) sStat.correct += 1;
          else sStat.missed += 1;
          examBySubId.set(mapping.subtopicId, sStat);
        }
      }
    } else if (sess.topicStats) {
      for (const [topicName, tStat] of Object.entries(sess.topicStats)) {
        const domId = DETERMINISTIC_TOPIC_TO_DOMAIN[topicName as ESENephTopic];
        if (!domId) continue;
        const domObj = domains.find((d) => d.id === domId);
        if (domObj) sessDomains.add(domObj.title);
        const total = Number(tStat.total || 0);
        const correct = Number(tStat.correct || 0);
        totalExamQuestionsMapped += total;
        const dStat = examByDomId.get(domId) || { attempted: 0, correct: 0, latestMs: 0 };
        dStat.attempted += total;
        dStat.correct += correct;
        dStat.latestMs = Math.max(dStat.latestMs, sess.createdAtMs || 0);
        examByDomId.set(domId, dStat);
      }
    }
    examSessionsTrend.push({
      sessionId: sess.id,
      title: sess.title,
      createdAtMs: sess.createdAtMs,
      percentage: sess.percentage,
      totalQuestions: sess.totalQuestions,
      domainsTested: Array.from(sessDomains),
    });
  }
  examSessionsTrend.sort((a, b) => a.createdAtMs - b.createdAtMs);

  // Helper to build case metric
  const allCaseCatalog: {
    id: string;
    title: string;
    topic: ESENephTopic;
    source: 'clinical_case' | 'pathology_case';
    totalStages: number;
  }[] = [
    ...params.clinicalCases.map((c) => ({
      id: c.id,
      title: c.title,
      topic: c.topic,
      source: 'clinical_case' as const,
      totalStages: c.stages.length,
    })),
    {
      id: PATHOLOGY_MASTERCLASS_CASE_META.id,
      title: PATHOLOGY_MASTERCLASS_CASE_META.title,
      topic: PATHOLOGY_MASTERCLASS_CASE_META.topic,
      source: 'pathology_case' as const,
      totalStages: PATHOLOGY_MASTERCLASS_CASE_META.totalStages,
    },
  ];
  const caseCatalogById = new Map(allCaseCatalog.map((c) => [c.id, c]));

  const buildCaseMetric = (caseId: string): CurriculumCaseMetric | null => {
    const meta = caseCatalogById.get(caseId);
    if (!meta) return null;
    const att = params.caseAttempts[caseId];
    let latestFeedback: string | null = null;
    if (att?.stageThreads) {
      const allTurns = Object.values(att.stageThreads).flat();
      const sortedTurns = [...allTurns].sort((a, b) => b.submittedAtMs - a.submittedAtMs);
      if (sortedTurns[0]?.evaluation?.clinicalAssessment) {
        latestFeedback = sortedTurns[0].evaluation.clinicalAssessment;
      }
    }
    return {
      caseId: meta.id,
      title: meta.title,
      source: meta.source,
      topic: meta.topic,
      status: att ? att.status : 'not_started',
      completedStages: att ? att.completedStages.length : 0,
      totalStages: meta.totalStages,
      overallScore: att && att.overallScore > 0 ? Math.round(att.overallScore) : null,
      latestFeedback,
      updatedAtMs: att?.updatedAtMs || null,
    };
  };

  // Review logs latest timestamp by topic
  const latestReviewByTopic = new Map<ESENephTopic, number>();
  for (const log of params.reviewLogs) {
    const prev = latestReviewByTopic.get(log.topic) || 0;
    if (log.reviewedAtMs > prev) latestReviewByTopic.set(log.topic, log.reviewedAtMs);
  }

  // Domain metrics calculation
  const domainMetrics: DomainProgressMetric[] = [];
  const repeatedlyMissedSubtopics: CurriculumProgressReport['repeatedlyMissedSubtopics'] = [];

  for (const dom of domains) {
    const domQuestions = questionsByDomId.get(dom.id) || [];
    const domTopicsSet = new Set(dom.relatedESENephTopics);

    // Subtopic-level calculations
    const subtopicMetrics: SubtopicProgressMetric[] = dom.subtopics.map((sub) => {
      const subQuestions = questionsBySubId.get(sub.id) || [];
      let qAttempted = 0;
      let qCorrect = 0;
      let bookmarkedCount = 0;
      let incorrectCount = 0;
      let repeatMisses = 0;
      let latestQMs = 0;

      for (const q of subQuestions) {
        const att = params.attempts[q.id];
        if (!att) continue;
        if (att.bookmarked) bookmarkedCount += 1;
        if (att.attemptCount > 0) {
          qAttempted += 1;
          if (att.isCorrect) qCorrect += 1;
          else incorrectCount += 1;
          if (att.incorrectCount >= 2) repeatMisses += 1;
          latestQMs = Math.max(latestQMs, att.updatedAtMs || 0);
        }
      }

      const exSub = examBySubId.get(sub.id) || { attempted: 0, correct: 0, missed: 0 };
      const combinedAttempted = qAttempted + exSub.attempted;
      const combinedCorrect = qCorrect + exSub.correct;
      const combinedAcc =
        combinedAttempted > 0 ? Math.round((combinedCorrect / combinedAttempted) * 100) : null;

      if (exSub.missed >= 2 || repeatMisses > 0) {
        repeatedlyMissedSubtopics.push({
          domainId: dom.id,
          domainTitle: dom.title,
          subtopicId: sub.id,
          subtopicTitle: sub.title,
          missCount: exSub.missed + incorrectCount,
        });
      }

      // Flashcards matching this subtopic (by subtopic title/keywords or domain topic fallback)
      const matchingCards = params.flashcards.filter((c) => {
        if (!domTopicsSet.has(c.topic)) return false;
        const text = `${c.subtopic} ${c.front}`.toLowerCase();
        if (text.includes(sub.title.toLowerCase())) return true;
        return sub.keywords.some((kw) => kw && text.includes(kw.toLowerCase()));
      });
      const flashcardsDue = matchingCards.filter((c) => isCardDueToday(c, nowDate)).length;
      const flashcardsOverdue = matchingCards.filter((c) => isCardOverdue(c, nowDate)).length;
      const latestCardMs = matchingCards.reduce(
        (m, c) => Math.max(m, c.srs.lastReviewedAtMs || 0),
        0
      );
      const reviewedCardsCount = matchingCards.filter((c) => c.srs.reps > 0).length;

      // Cases matching subtopic
      const subCaseMetrics = sub.caseIds
        .map(buildCaseMetric)
        .filter((x): x is CurriculumCaseMetric => x !== null);
      const casesStarted = subCaseMetrics.filter((c) => c.status !== 'not_started').length;
      const casesCompleted = subCaseMetrics.filter((c) => c.status === 'completed').length;
      const latestCaseMs = subCaseMetrics.reduce((m, c) => Math.max(m, c.updatedAtMs || 0), 0);
      const caseLowScore = subCaseMetrics.some((c) => c.overallScore !== null && c.overallScore < 70);

      // Guidelines
      const subGuidelines = sub.guidelineIds
        .map((gid) => guidelineById.get(gid))
        .filter((g): g is GuidelineItem => Boolean(g));
      const outdatedGuidelines = subGuidelines.filter(
        (g) => g.status === 'Superseded' || g.status === 'Withdrawn' || Boolean(g.supersededById)
      );

      // Pathology material refs for this subtopic
      const relatedPathologyCount =
        dom.pathologyRefs.filter((r) =>
          sub.pathologyKeywords.some((pk) => r.label.toLowerCase().includes(pk.toLowerCase()))
        ).length + (dom.id === 'dom_13_path' ? 1 : 0);

      const lastStudiedMs =
        Math.max(latestQMs, latestCardMs, latestCaseMs) > 0
          ? Math.max(latestQMs, latestCardMs, latestCaseMs)
          : null;

      let completionStatus: CurriculumCompletionStatus = 'Not started';
      if (
        combinedAttempted === 0 &&
        reviewedCardsCount === 0 &&
        casesStarted === 0
      ) {
        completionStatus = 'Not started';
      } else if (
        incorrectCount > 0 ||
        exSub.missed > 0 ||
        flashcardsOverdue > 0 ||
        caseLowScore ||
        (combinedAcc !== null && combinedAcc < 70)
      ) {
        completionStatus = 'Needs revision';
      } else if (
        (combinedAttempted >= 2 && (combinedAcc === null || combinedAcc >= 75) && flashcardsOverdue === 0) ||
        (subQuestions.length > 0 &&
          qAttempted >= subQuestions.length &&
          (combinedAcc === null || combinedAcc >= 75) &&
          (reviewedCardsCount > 0 || casesCompleted > 0 || qAttempted >= 1))
      ) {
        completionStatus = 'Reviewed';
      } else {
        completionStatus = 'In progress';
      }

      return {
        id: sub.id,
        domainId: dom.id,
        title: sub.title,
        description: sub.description,
        isCustomAdminAdded: Boolean(sub.isCustomAdminAdded),
        questionsAvailable: subQuestions.length,
        questionIds: subQuestions.map((q) => q.id),
        questionsAttempted: qAttempted,
        correctAnswers: qCorrect,
        accuracy: qAttempted > 0 ? Math.round((qCorrect / qAttempted) * 100) : null,
        examAttempted: exSub.attempted,
        examCorrect: exSub.correct,
        examMissCount: exSub.missed,
        bookmarkedCount,
        incorrectCount,
        lastStudiedMs,
        flashcardsTotal: matchingCards.length,
        flashcardsDue,
        flashcardsOverdue,
        relatedCases: subCaseMetrics,
        relatedGuidelines: subGuidelines,
        outdatedGuidelines,
        relatedPathologyCount,
        completionStatus,
      };
    });

    // Domain aggregate metrics
    let domQAttempted = 0;
    let domQCorrect = 0;
    let domVerifiedCount = 0;
    let domProvisionalCount = 0;
    const domBookmarkedIds: string[] = [];
    const domIncorrectIds: string[] = [];
    let domLatestQMs = 0;

    for (const q of domQuestions) {
      const m = questionMappings[q.id];
      if (m?.mappingStatus === 'admin_verified') domVerifiedCount += 1;
      else domProvisionalCount += 1;

      const att = params.attempts[q.id];
      if (!att) continue;
      if (att.bookmarked) domBookmarkedIds.push(q.id);
      if (att.attemptCount > 0) {
        domQAttempted += 1;
        if (att.isCorrect) domQCorrect += 1;
        else domIncorrectIds.push(q.id);
        domLatestQMs = Math.max(domLatestQMs, att.updatedAtMs || 0);
      }
    }

    const domExam = examByDomId.get(dom.id) || { attempted: 0, correct: 0, latestMs: 0 };
    const combinedGraded = domQAttempted + domExam.attempted;
    const combinedCorrect = domQCorrect + domExam.correct;
    const combinedAccuracy =
      combinedGraded > 0 ? Math.round((combinedCorrect / combinedGraded) * 100) : null;
    const qAccuracy = domQAttempted > 0 ? Math.round((domQCorrect / domQAttempted) * 100) : null;
    const examAccuracy =
      domExam.attempted > 0 ? Math.round((domExam.correct / domExam.attempted) * 100) : null;
    const coveragePct =
      domQuestions.length > 0 ? Math.round((domQAttempted / domQuestions.length) * 100) : 0;

    // Domain flashcards
    const domCards = params.flashcards.filter((c) => domTopicsSet.has(c.topic));
    const domCardsDue = domCards.filter((c) => isCardDueToday(c, nowDate)).length;
    const domCardsOverdue = domCards.filter((c) => isCardOverdue(c, nowDate)).length;
    const domReviewedCards = domCards.filter((c) => c.srs.reps > 0).length;
    const domLatestCardMs = domCards.reduce((m, c) => Math.max(m, c.srs.lastReviewedAtMs || 0), 0);

    // Domain cases (merge explicitly listed caseIds + any custom cases matching domTopicsSet)
    const explicitCaseSet = new Set(dom.caseIds);
    for (const c of allCaseCatalog) {
      if (domTopicsSet.has(c.topic)) explicitCaseSet.add(c.id);
    }
    const domCases = Array.from(explicitCaseSet)
      .map(buildCaseMetric)
      .filter((x): x is CurriculumCaseMetric => x !== null);
    const domCasesCompleted = domCases.filter((c) => c.status === 'completed').length;
    const domCasesInProgress = domCases.filter((c) => c.status === 'in_progress').length;
    const domLatestCaseMs = domCases.reduce((m, c) => Math.max(m, c.updatedAtMs || 0), 0);

    // Guidelines for domain
    const domGuidelines = dom.guidelineIds
      .map((gid) => guidelineById.get(gid))
      .filter((g): g is GuidelineItem => Boolean(g));
    const domOutdatedGuidelines = domGuidelines.filter(
      (g) => g.status === 'Superseded' || g.status === 'Withdrawn' || Boolean(g.supersededById)
    );

    const topicReviewMs = dom.relatedESENephTopics.reduce(
      (m, t) => Math.max(m, latestReviewByTopic.get(t) || 0),
      0
    );
    const lastStudiedMs =
      Math.max(domLatestQMs, domExam.latestMs, domLatestCardMs, domLatestCaseMs, topicReviewMs) ||
      null;

    const subtopicsReviewedCount = subtopicMetrics.filter(
      (s) => s.completionStatus === 'Reviewed'
    ).length;

    let domStatus: CurriculumCompletionStatus = 'Not started';
    if (
      combinedGraded === 0 &&
      domReviewedCards === 0 &&
      domCasesCompleted === 0 &&
      domCasesInProgress === 0
    ) {
      domStatus = 'Not started';
    } else if (
      domIncorrectIds.length > 0 ||
      domCardsOverdue > 0 ||
      (combinedAccuracy !== null && combinedAccuracy < 70) ||
      subtopicMetrics.some((s) => s.completionStatus === 'Needs revision')
    ) {
      domStatus = 'Needs revision';
    } else if (
      combinedGraded >= 2 &&
      (combinedAccuracy === null || combinedAccuracy >= 75) &&
      domCardsOverdue === 0 &&
      (domQuestions.length === 0 || domQAttempted >= Math.min(2, domQuestions.length))
    ) {
      domStatus = 'Reviewed';
    } else {
      domStatus = 'In progress';
    }

    domainMetrics.push({
      id: dom.id,
      number: dom.number,
      title: dom.title,
      summary: dom.summary,
      relatedESENephTopics: dom.relatedESENephTopics,
      questionsAvailable: domQuestions.length,
      verifiedMappedCount: domVerifiedCount,
      provisionalMappedCount: domProvisionalCount,
      questionsAttempted: domQAttempted,
      correctAnswers: domQCorrect,
      accuracy: qAccuracy,
      combinedGradedCount: combinedGraded,
      combinedCorrectCount: combinedCorrect,
      combinedAccuracy,
      adequateData: combinedGraded >= 3,
      coveragePct,
      examAttempted: domExam.attempted,
      examCorrect: domExam.correct,
      examAccuracy,
      flashcardsTotal: domCards.length,
      flashcardsDue: domCardsDue,
      flashcardsOverdue: domCardsOverdue,
      bookmarkedQuestionIds: domBookmarkedIds,
      incorrectQuestionIds: domIncorrectIds,
      casesAvailable: domCases.length,
      casesCompleted: domCasesCompleted,
      casesInProgress: domCasesInProgress,
      relatedCases: domCases,
      relatedGuidelines: domGuidelines,
      outdatedGuidelines: domOutdatedGuidelines,
      pathologyRefs: dom.pathologyRefs,
      lastStudiedMs,
      completionStatus: domStatus,
      subtopics: subtopicMetrics,
      subtopicsReviewedCount,
      lacksQuestions: domQuestions.length === 0,
    });
  }

  const mappedQuestionsCount = params.questions.length - unmappedQuestions.length;
  const allMappings = Object.values(questionMappings);
  const adminVerifiedMappingsCount = allMappings.filter(
    (m) => m.mappingStatus === 'admin_verified'
  ).length;
  const provisionalMappingsCount = allMappings.filter(
    (m) => m.mappingStatus === 'provisional_topic_match'
  ).length;

  const domainsStartedCount = domainMetrics.filter(
    (d) => d.completionStatus !== 'Not started'
  ).length;
  const domainsNotStartedCount = domainMetrics.length - domainsStartedCount;
  const domainsReviewedCount = domainMetrics.filter(
    (d) => d.completionStatus === 'Reviewed'
  ).length;
  const domainsNeedsRevisionCount = domainMetrics.filter(
    (d) => d.completionStatus === 'Needs revision'
  ).length;

  const weakestDomains = domainMetrics
    .filter(
      (d) =>
        d.completionStatus === 'Needs revision' ||
        (d.adequateData && d.combinedAccuracy !== null && d.combinedAccuracy < 75)
    )
    .sort((a, b) => (a.combinedAccuracy ?? 100) - (b.combinedAccuracy ?? 100))
    .slice(0, 5);

  const strongestDomains = domainMetrics
    .filter((d) => d.adequateData && d.combinedAccuracy !== null && d.combinedAccuracy >= 75)
    .sort((a, b) => (b.combinedAccuracy ?? 0) - (a.combinedAccuracy ?? 0))
    .slice(0, 5);

  const recentDomains = domainMetrics
    .filter((d) => d.lastStudiedMs !== null)
    .sort((a, b) => (b.lastStudiedMs ?? 0) - (a.lastStudiedMs ?? 0))
    .slice(0, 5);

  // Suggest next revision topic
  let suggestedNextDomain: DomainProgressMetric | null = null;
  let suggestedNextReason = '';
  const topRevision = domainMetrics
    .filter((d) => d.completionStatus === 'Needs revision')
    .sort((a, b) => {
      const aScore = (a.incorrectQuestionIds.length + a.flashcardsOverdue) * 10 - (a.combinedAccuracy ?? 70);
      const bScore = (b.incorrectQuestionIds.length + b.flashcardsOverdue) * 10 - (b.combinedAccuracy ?? 70);
      return bScore - aScore;
    })[0];

  if (topRevision) {
    suggestedNextDomain = topRevision;
    suggestedNextReason = `Flagged for revision (${topRevision.incorrectQuestionIds.length} incorrect Q-Bank, ${topRevision.flashcardsOverdue} overdue flashcards).`;
  } else {
    const dueCardDomain = domainMetrics
      .filter((d) => d.flashcardsDue > 0)
      .sort((a, b) => b.flashcardsDue - a.flashcardsDue)[0];
    if (dueCardDomain) {
      suggestedNextDomain = dueCardDomain;
      suggestedNextReason = `${dueCardDomain.flashcardsDue} spaced-repetition flashcard${dueCardDomain.flashcardsDue > 1 ? 's' : ''} due in your local timezone.`;
    } else {
      const unstartedWithQ = domainMetrics.find(
        (d) => d.completionStatus === 'Not started' && d.questionsAvailable > 0
      );
      if (unstartedWithQ) {
        suggestedNextDomain = unstartedWithQ;
        suggestedNextReason = `Not yet studied — ${unstartedWithQ.questionsAvailable} mapped question${unstartedWithQ.questionsAvailable > 1 ? 's' : ''} ready to start.`;
      }
    }
  }

  const allBookmarked = Object.values(params.attempts)
    .filter((a) => a.bookmarked)
    .map((a) => a.questionId);
  const allIncorrect = Object.values(params.attempts)
    .filter((a) => a.attemptCount > 0 && (!a.isCorrect || a.incorrectCount >= 2))
    .map((a) => a.questionId);

  return {
    domains: domainMetrics,
    questionMappings,
    mappedQuestionsCount,
    adminVerifiedMappingsCount,
    provisionalMappingsCount,
    unmappedQuestions,
    totalQuestionsCount: params.questions.length,
    domainsStartedCount,
    domainsNotStartedCount,
    domainsReviewedCount,
    domainsNeedsRevisionCount,
    domainsLackingQuestions: domainMetrics.filter((d) => d.lacksQuestions),
    domainsWithOutdatedGuidelines: domainMetrics.filter((d) => d.outdatedGuidelines.length > 0),
    weakestDomains,
    strongestDomains,
    recentDomains,
    suggestedNextDomain,
    suggestedNextReason,
    repeatedlyMissedSubtopics: repeatedlyMissedSubtopics.sort((a, b) => b.missCount - a.missCount),
    examSessionsTrend,
    totalExamQuestionsMapped,
    bookmarkedQuestionIds: allBookmarked,
    incorrectQuestionIds: allIncorrect,
    totalFlashcardsDue: params.flashcards.filter((c) => isCardDueToday(c, nowDate)).length,
    totalFlashcardsOverdue: params.flashcards.filter((c) => isCardOverdue(c, nowDate)).length,
    totalCasesAvailable: allCaseCatalog.length,
    totalCasesCompleted: allCaseCatalog.filter(
      (c) => params.caseAttempts[c.id]?.status === 'completed'
    ).length,
  };
}

export function buildCurriculumStudyPlan(params: {
  report: CurriculumProgressReport;
  config: CurriculumPlannerConfig;
  now?: Date;
}): CurriculumStudyPlanResult {
  const now = params.now ?? new Date();
  const localTimezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Browser Timezone';
  const todayLocalKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;

  let daysUntilExam: number | null = null;
  let weeksUntilExam: number | null = null;
  let sessionsRemaining: number | null = null;

  if (params.config.targetExamDate) {
    const [yy, mm, dd] = params.config.targetExamDate.split('-').map(Number);
    if (yy && mm && dd) {
      const targetStart = new Date(yy, mm - 1, dd, 9, 0, 0).getTime();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      daysUntilExam = Math.ceil((targetStart - todayStart) / DAY_MS);
      weeksUntilExam = Math.max(0, Number((daysUntilExam / 7).toFixed(1)));
      sessionsRemaining =
        daysUntilExam > 0
          ? Math.max(1, Math.floor((daysUntilExam / 7) * params.config.studyDaysPerWeek))
          : 0;
    }
  }

  const weeklyStudyMinutes = params.config.studyDaysPerWeek * params.config.studyMinutesPerSession;
  const recommendedWeeklyHours = Number((weeklyStudyMinutes / 60).toFixed(1));

  const revisionQueue = params.report.domains.filter(
    (d) => d.completionStatus === 'Needs revision'
  );
  const dueCardsQueue = params.report.domains.filter(
    (d) => d.completionStatus !== 'Needs revision' && d.flashcardsDue > 0
  );
  const uncoveredQueue = params.report.domains.filter(
    (d) => d.completionStatus === 'Not started'
  );
  const consolidationQueue = params.report.domains.filter(
    (d) => d.completionStatus === 'In progress' || d.completionStatus === 'Reviewed'
  );

  // Ordered sequence of candidate domain blocks
  const prioritizedBlocks: {
    domain: DomainProgressMetric;
    priorityTag: CurriculumPlanSessionItem['priorityTag'];
    actionSummary: string;
    subtopics: string[];
  }[] = [];

  for (const d of revisionQueue) {
    prioritizedBlocks.push({
      domain: d,
      priorityTag: 'Needs Revision',
      actionSummary: `Re-attempt ${Math.max(1, d.incorrectQuestionIds.length)} missed question(s) and clear ${d.flashcardsDue} due flashcards.`,
      subtopics: d.subtopics
        .filter((s) => s.completionStatus === 'Needs revision' || s.incorrectCount > 0)
        .map((s) => s.title)
        .slice(0, 2),
    });
  }

  for (const d of dueCardsQueue) {
    prioritizedBlocks.push({
      domain: d,
      priorityTag: 'Due Flashcards',
      actionSummary: `Clear ${d.flashcardsDue} due spaced-repetition card(s) and consolidate active recall.`,
      subtopics: d.subtopics.filter((s) => s.flashcardsDue > 0).map((s) => s.title).slice(0, 2),
    });
  }

  for (const d of uncoveredQueue) {
    prioritizedBlocks.push({
      domain: d,
      priorityTag: 'Uncovered Domain',
      actionSummary:
        d.questionsAvailable > 0
          ? `Initiate study with ${d.questionsAvailable} mapped question(s) and ${d.relatedGuidelines.length} guideline reference(s).`
          : `Review subtopic framework and linked KDIGO/ERA guidelines (0 bank questions currently mapped).`,
      subtopics: d.subtopics.slice(0, 2).map((s) => s.title),
    });
  }

  for (const d of consolidationQueue) {
    prioritizedBlocks.push({
      domain: d,
      priorityTag: 'Consolidation',
      actionSummary: `Complete remaining unattempted subtopics and timed exam block practice.`,
      subtopics: d.subtopics.slice(0, 2).map((s) => s.title),
    });
  }

  const maxPreviewSessions = Math.min(
    sessionsRemaining !== null && sessionsRemaining > 0 ? sessionsRemaining : params.config.studyDaysPerWeek * 2,
    Math.max(params.config.studyDaysPerWeek * 2, 10)
  );

  const upcomingSessions: CurriculumPlanSessionItem[] = [];
  if (prioritizedBlocks.length > 0) {
    for (let i = 0; i < maxPreviewSessions; i++) {
      const blk = prioritizedBlocks[i % prioritizedBlocks.length];
      upcomingSessions.push({
        sessionNumber: i + 1,
        weekNumber: Math.floor(i / params.config.studyDaysPerWeek) + 1,
        focusDomainId: blk.domain.id,
        focusDomainTitle: `${blk.domain.number}. ${blk.domain.title}`,
        priorityTag: blk.priorityTag,
        actionSummary: blk.actionSummary,
        estimatedMinutes: params.config.studyMinutesPerSession,
        subtopicsToTarget:
          blk.subtopics.length > 0 ? blk.subtopics : [blk.domain.subtopics[0]?.title || blk.domain.title],
      });
    }
  }

  let pacingSummary = '';
  if (daysUntilExam === null) {
    pacingSummary = `Set a target examination date to calculate session pacing across ${uncoveredQueue.length} uncovered domains and ${revisionQueue.length} domains needing revision.`;
  } else if (daysUntilExam <= 0) {
    pacingSummary = `Target examination date has arrived or passed (${params.config.targetExamDate}). Prioritise high-yield revision and due flashcards.`;
  } else {
    pacingSummary = `${daysUntilExam} day(s) remaining (~${sessionsRemaining} study sessions at ${params.config.studyDaysPerWeek} days/week × ${params.config.studyMinutesPerSession} min = ${recommendedWeeklyHours} hrs/week) in ${localTimezone}.`;
  }

  return {
    localTimezone,
    todayLocalKey,
    daysUntilExam,
    weeksUntilExam,
    sessionsRemaining,
    weeklyStudyMinutes,
    uncoveredDomainsCount: uncoveredQueue.length,
    revisionDomainsCount: revisionQueue.length,
    dueFlashcardsCount: params.report.totalFlashcardsDue,
    recommendedWeeklyHours,
    pacingSummary,
    upcomingSessions,
  };
}

export type CurriculumGapType =
  | 'no_questions'
  | 'low_coverage'
  | 'insufficient_advanced_expert'
  | 'high_similarity';

export interface CurriculumGapItem {
  domainId: string;
  domainNumber: number;
  domainTitle: string;
  suggestedTopic: ESENephTopic;
  suggestedSubtopic: string;
  gapTypes: CurriculumGapType[];
  severity: 'critical' | 'moderate' | 'advisory';
  totalQuestions: number;
  verifiedQuestions: number;
  advancedExpertCount: number;
  maxIntraDomainSimilarity: number;
  summary: string;
  recommendedDifficulty: QuestionDifficulty;
  recommendedQuestionType: QuestionType;
}

export function analyzeCurriculumQuestionGaps(
  questions: Question[],
  customSubtopicsByDomain?: Record<string, CurriculumSubtopicDefinition[]>
): CurriculumGapItem[] {
  const domains = mergeDomainsWithCustomSubtopics(customSubtopicsByDomain || {});
  const mappings = mapQuestionsToCurriculum(questions, domains);

  const byDom = new Map<string, Question[]>();
  for (const dom of domains) byDom.set(dom.id, []);
  for (const q of questions) {
    const m = mappings[q.id];
    if (m?.domainId && byDom.has(m.domainId)) {
      byDom.get(m.domainId)!.push(q);
    }
  }

  const gaps: CurriculumGapItem[] = [];

  for (const dom of domains) {
    const domQs = byDom.get(dom.id) || [];
    const totalQuestions = domQs.length;
    const verifiedQuestions = domQs.filter(
      (q) => q.verificationStatus === 'Verified & Approved' && q.published !== false
    ).length;
    const advancedExpertCount = domQs.filter(
      (q) => q.difficulty === 'Advanced' || q.difficulty === 'Expert / Consultant'
    ).length;

    let maxIntraDomainSimilarity = 0;
    for (let i = 0; i < domQs.length; i++) {
      for (let j = i + 1; j < domQs.length; j++) {
        const sim = computeStemSimilarity(domQs[i].stem, domQs[j].stem);
        if (sim > maxIntraDomainSimilarity) maxIntraDomainSimilarity = sim;
      }
    }

    const gapTypes: CurriculumGapType[] = [];
    if (totalQuestions === 0) {
      gapTypes.push('no_questions');
    } else if (totalQuestions <= 2) {
      gapTypes.push('low_coverage');
    }
    if (advancedExpertCount < 2) {
      gapTypes.push('insufficient_advanced_expert');
    }
    if (maxIntraDomainSimilarity >= 0.45) {
      gapTypes.push('high_similarity');
    }

    if (gapTypes.length === 0) continue;

    // Pick least covered subtopic inside the domain
    const subCounts = dom.subtopics.map((sub) => ({
      sub,
      count: domQs.filter((q) => mappings[q.id]?.subtopicId === sub.id).length,
    }));
    subCounts.sort((a, b) => a.count - b.count);
    const targetSub = subCounts[0]?.sub || dom.subtopics[0];

    const severity: CurriculumGapItem['severity'] =
      totalQuestions === 0
        ? 'critical'
        : totalQuestions <= 2 || advancedExpertCount === 0
          ? 'moderate'
          : 'advisory';

    const notes: string[] = [];
    if (gapTypes.includes('no_questions')) notes.push('0 mapped questions');
    if (gapTypes.includes('low_coverage')) notes.push(`Low coverage (${totalQuestions} question(s))`);
    if (gapTypes.includes('insufficient_advanced_expert')) {
      notes.push(`Only ${advancedExpertCount} Advanced/Expert item(s)`);
    }
    if (gapTypes.includes('high_similarity')) {
      notes.push(`High stem similarity (${Math.round(maxIntraDomainSimilarity * 100)}%)`);
    }

    const recommendedDifficulty: QuestionDifficulty =
      advancedExpertCount < 2 ? 'Advanced' : 'Expert / Consultant';
    const recommendedQuestionType: QuestionType =
      dom.id === 'dom_13_path'
        ? 'Pathology'
        : dom.id === 'dom_08_htn' || dom.id === 'dom_09_dkd'
          ? 'Clinical trial interpretation'
          : 'Clinical vignette';

    gaps.push({
      domainId: dom.id,
      domainNumber: dom.number,
      domainTitle: dom.title,
      suggestedTopic: dom.relatedESENephTopics[0] || 'Chronic kidney disease',
      suggestedSubtopic: targetSub?.title || dom.title,
      gapTypes,
      severity,
      totalQuestions,
      verifiedQuestions,
      advancedExpertCount,
      maxIntraDomainSimilarity,
      summary: notes.join(' · '),
      recommendedDifficulty,
      recommendedQuestionType,
    });
  }

  const sevRank: Record<CurriculumGapItem['severity'], number> = {
    critical: 0,
    moderate: 1,
    advisory: 2,
  };
  gaps.sort(
    (a, b) =>
      sevRank[a.severity] - sevRank[b.severity] ||
      a.totalQuestions - b.totalQuestions ||
      a.domainNumber - b.domainNumber
  );

  return gaps;
}

