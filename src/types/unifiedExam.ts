/**
 * Cardiology Masterclass — Phase 7F: Unified Examination & Intelligent Revision Types
 *
 * Shared TypeScript contracts (zero protected question data or answer keys).
 */

import type { CardiologyQuestionDifficulty } from './cardiology.ts';

export type UnifiedBankKey =
  | 'general'
  | 'ecg'
  | 'echo'
  | 'angio'
  | 'cmr'
  | 'ct'
  | 'haemodynamics'
  | 'integratedCases'
  | 'evidence';

export type UnifiedExamMode = 'tutor' | 'timed_exam';

export type UnifiedExamPreset =
  | 'eecc_mock'
  | 'acc_aha_mock'
  | 'multimodal_gauntlet'
  | 'quick_20'
  | 'adaptive_mastery'
  | 'daily_challenge'
  | 'weekly_grand_rounds'
  | 'custom';

export type UnifiedDeckFilter = 'all' | 'incorrect' | 'unanswered' | 'bookmarked';

export interface UnifiedBankCatalogEntry {
  key: UnifiedBankKey;
  label: string;
  shortLabel: string;
  targetCount: number;
  authoredCount: number;
  completeDraftsCount: number;
  publishedCount: number;
  availableForCallerCount: number;
}

export interface UnifiedPresetDescriptor {
  id: UnifiedExamPreset;
  name: string;
  subtitle: string;
  defaultQuestionCount: number;
  defaultDurationMinutes: number;
  defaultMode: UnifiedExamMode;
  recommendedBanks: UnifiedBankKey[];
  guidelineFocus: string;
}

export interface UnifiedCatalogSummary {
  totalAuthoredQuestions: number;
  totalTargetQuestions: number;
  totalPublishedQuestions: number;
  totalAvailableForCaller: number;
  isAdminPreviewEnabled: boolean;
  scoredLearnerExamsEnabled: false;
  overallProductionReady: false;
  persistenceMode: 'starter_tier_limited_preview';
  deterministicEngineOnly: true;
  banks: UnifiedBankCatalogEntry[];
  presets: UnifiedPresetDescriptor[];
  dailyChallengeKey: string;
  weeklyChallengeKey: string;
  categories: string[];
}

/**
 * Strictly sanitized pre-submission question payload.
 * NEVER contains correctIndex, explanations, diagnosticTitle, examinationPearl, or commonExaminationTrap.
 */
export interface UnifiedSanitizedQuestion {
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
  estimatedTimeSec: number;
  workflowStatus: string;
  published: boolean;
  isDraftPreview: boolean;
  hasLinkedMedia: boolean;
  clinicalMedia?: { kind: 'video' | 'image'; src: string; label: string }[];
  requiresUnavailableMedia?: boolean;
  scenarioDisclosure: string;
}

export interface UnifiedQuestionGradingFeedback {
  questionId: string;
  bankKey: UnifiedBankKey;
  learnerSafeCode: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferenceIds: string[];
  trialReferenceIds: string[];
  adaptiveHint: 'step_up' | 'maintain' | 'reinforce';
}

export interface UnifiedExamSessionSummary {
  sessionId: string;
  preset: UnifiedExamPreset;
  title: string;
  mode: UnifiedExamMode;
  isAdminPreview: boolean;
  scoredLearnerExamsEnabled: false;
  excludedFromOfficialBoardScore: boolean;
  totalQuestions: number;
  answeredCount: number;
  flaggedIds: string[];
  startedAtIso: string;
  deadlineIso: string | null;
  completed: boolean;
  completedAtIso: string | null;
  selectedBanks: UnifiedBankKey[];
  difficultyFilter: string;
  guidelineFilter: string;
  challengeKey: string | null;
}

export interface UnifiedExamSessionPayload {
  session: UnifiedExamSessionSummary;
  questions: UnifiedSanitizedQuestion[];
  recordedAnswers: Record<
    string,
    {
      selectedIndex: number;
      confidence?: 'low' | 'moderate' | 'high';
      feedback?: UnifiedQuestionGradingFeedback;
    }
  >;
}

export interface UnifiedDomainBreakdownRow {
  key: string;
  label: string;
  total: number;
  answered: number;
  correct: number;
  incorrect?: number;
  unanswered?: number;
  accuracyPct: number;
  /** Null when answered === 0 so unanswered categories are never treated as weak */
  attemptedAccuracyPct?: number | null;
}

export type PracticeCompletionReason = 'manual_finish' | 'timer_expired' | 'all_answered';

export interface PracticeSessionPoolPreview {
  preset: UnifiedExamPreset;
  title: string;
  poolSource: 'preset_defined' | 'custom_filtered';
  poolScopeDescription: string;
  selectedBanks: UnifiedBankKey[];
  matchingCount: number;
  requestedCount: number;
  effectiveCount: number;
  shortfall: boolean;
  shortfallMessage: string | null;
  mode: UnifiedExamMode;
  durationMinutes: number | null;
  feedbackPolicy: string;
}

export interface UnifiedExamCompletionReport {
  sessionId: string;
  preset: UnifiedExamPreset;
  title: string;
  mode: UnifiedExamMode;
  isAdminPreview: boolean;
  scoredLearnerExamsEnabled: false;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  incorrectCount?: number;
  unansweredCount?: number;
  /** Whole-block score: correctCount / totalQuestions (0-100) */
  scorePct: number;
  /** Explicit alias for correctCount / totalQuestions (0-100) */
  wholeBlockScorePct?: number;
  /** Attempted-question accuracy: correctCount / answeredCount (null when answeredCount === 0) */
  attemptedAccuracyPct?: number | null;
  completedReason?: PracticeCompletionReason;
  elapsedSeconds: number;
  byBank: UnifiedDomainBreakdownRow[];
  byDifficulty: UnifiedDomainBreakdownRow[];
  byCategory: UnifiedDomainBreakdownRow[];
  items: Array<{
    questionId: string;
    bankKey: UnifiedBankKey;
    bankLabel: string;
    learnerSafeCode: string;
    category: string;
    difficulty: CardiologyQuestionDifficulty;
    stem: string;
    options: [string, string, string, string, string];
    selectedIndex: number | null;
    correctIndex: number;
    isCorrect: boolean;
    status?: 'correct' | 'incorrect' | 'unanswered';
    flagged: boolean;
    diagnosticTitle: string;
    correctAnswerExplanation: string;
    incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
    clinicalManagementImplications: string;
    examinationPearl: string;
    commonExaminationTrap: string;
    guidelineReferenceIds: string[];
    trialReferenceIds: string[];
  }>;
}

export interface Sm2ReviewCardState {
  itemId: string;
  itemType: 'question' | 'evidence_flashcard';
  bankKey: UnifiedBankKey | 'evidence_flashcards';
  label: string;
  category: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewIso: string;
  lastQuality: 0 | 1 | 2 | 3 | 4 | 5;
  lastReviewedIso: string;
}

export interface UnifiedStudyPlanConfig {
  targetExamName: 'EECC (European Exam in Core Cardiology)' | 'ABIM Cardiovascular Disease Board' | 'Custom Cardiology Fellowship Exam';
  examDateIso: string;
  dailyQuestionTarget: number;
  dailyFlashcardTarget: number;
  preferredGuidelineLens: 'Comparative (ESC vs ACC/AHA)' | 'ESC' | 'ACC/AHA';
}
