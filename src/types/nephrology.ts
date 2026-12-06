export const ESENEPH_TOPICS = [
  'AKI and acute kidney disease',
  'Chronic kidney disease',
  'Glomerular diseases',
  'Lupus nephritis',
  'ANCA-associated vasculitis',
  'IgA nephropathy',
  'Membranous nephropathy',
  'Nephrotic and nephritic syndromes',
  'Haemodialysis',
  'Peritoneal dialysis',
  'Kidney transplantation',
  'Electrolyte disorders',
  'Acid-base disorders',
  'Hypertension',
  'Diabetic kidney disease',
  'CKD-MBD',
  'Renal anaemia',
  'Tubular disorders',
  'Inherited kidney diseases',
  'Renal pathology',
  'Renal pharmacology',
  'Critical care nephrology',
  'Renal imaging',
  'Pregnancy and kidney disease',
  'Paediatric nephrology',
  'Epidemiology and evidence-based medicine',
] as const;

export type ESENephTopic = (typeof ESENEPH_TOPICS)[number];

export type QuestionDifficulty =
  | 'Basic'
  | 'Intermediate'
  | 'Advanced'
  | 'Expert / Consultant';

export type QuestionType =
  | 'Clinical vignette'
  | 'Pathology'
  | 'Investigation interpretation'
  | 'Guideline application'
  | 'Clinical trial interpretation';

export const QUESTION_TYPE_OPTIONS: readonly QuestionType[] = [
  'Clinical vignette',
  'Pathology',
  'Investigation interpretation',
  'Guideline application',
  'Clinical trial interpretation',
];

export type QuestionVerificationStatus =
  | 'Verified & Approved'
  | 'Requires Guideline Review'
  | 'Pending Medical Verification'
  | 'Needs Expert Review'
  | 'Draft / Unverified'
  | 'AI-Generated Draft';

export interface LabValue {
  parameter: string;
  value: string;
  referenceRange: string;
  flag?: 'High' | 'Low' | 'Critical' | 'Normal';
}

export interface EvidenceReference {
  citation: string;
  year: string;
  doiOrPmid: string;
  url: string;
}

export interface QuestionExplanation {
  correctRationale: string;
  optionBreakdowns: [string, string, string, string, string];
  pathophysiology: string;
  clinicalReasoning: string;
  kdigoRecommendation: string;
  europeanAndAmericanGuidelines: string;
  supportingTrials: string;
  examPearls: string[];
  takeHomeMessage: string;
  references: EvidenceReference[];
}

export type EvidenceSourceType =
  | 'Uploaded Document'
  | 'KDIGO Guideline'
  | 'European Guideline'
  | 'American Guideline'
  | 'Clinical Trial'
  | 'PubMed Record'
  | 'Crossref Record';

export type EvidencePublicationStatus =
  | 'Final Published'
  | 'Peer-Reviewed Published'
  | 'Draft / Consultation'
  | 'Superseded'
  | 'Withdrawn'
  | 'Conference Abstract / Ongoing';

export type EvidenceMedicalVerificationStatus =
  | 'Verified & Approved'
  | 'Pending Medical Verification'
  | 'Needs Expert Review';

export type GuidelineFullTextStatus =
  | 'Open-Access Full Text'
  | 'Authorised Summary / Metadata Only'
  | 'Uploaded PDF Available'
  | 'Paywalled — Manual Import Required';

export interface EvidenceSourceRecord {
  id: string;
  title: string;
  sourceType: EvidenceSourceType;
  publicationStatus: EvidencePublicationStatus;
  year: string;
  version?: string;
  medicalVerificationStatus?: EvidenceMedicalVerificationStatus;
  publisher: string;
  url: string;
  doiOrPmid: string;
  lastReviewedDate: string;
  excerpt?: string;
  sectionRef?: string;
}

export interface QualityCheckItem {
  name: string;
  status: 'pass' | 'warn' | 'fail';
  message: string;
}

export interface QualityCheckResult {
  passed: boolean;
  passedCount: number;
  totalChecks: number;
  warnings: string[];
  errors: string[];
  duplicateScore: number;
  nearestExistingId?: string;
  verifiedCitations: string[];
  checks: QualityCheckItem[];
}

export interface ApprovalHistoryEntry {
  action:
    | 'Generated'
    | 'Edited'
    | 'Approved & Published'
    | 'Rejected / Held'
    | 'Flagged for Guideline Update';
  actorEmail: string;
  actorUid: string;
  timestampIso: string;
  evidenceVersion: string;
  notes: string;
}

export interface QuestionGenerationMetadata {
  model: string;
  generatedAtIso: string;
  topic: ESENephTopic;
  subtopic: string;
  difficulty: QuestionDifficulty;
  requestedCount: number;
  evidenceFilter: string;
  clinicalFocus: string;
  generatorRequestId: string;
  curriculumDomainId?: string;
  questionType?: QuestionType;
  learningObjective?: string;
}

export interface Question {
  id: string;
  topic: ESENephTopic;
  subtopic?: string;
  difficulty: QuestionDifficulty;
  stem: string;
  labs?: LabValue[];
  imageUrl?: string;
  imageCaption?: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: QuestionExplanation;
  guidelineReferences?: string[];
  clinicalTrialReferences?: string[];
  lastReviewedDate?: string;
  verificationStatus?: QuestionVerificationStatus;
  published?: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  isAiGenerated?: boolean;
  isCustom?: boolean;
  evidenceVersion?: string;
  generationMetadata?: QuestionGenerationMetadata;
  evidenceProvenance?: EvidenceSourceRecord[];
  qualityReport?: QualityCheckResult;
  approvalHistory?: ApprovalHistoryEntry[];
}

export function getQuestionVerificationLabel(
  q: Pick<Question, 'verificationStatus' | 'isAiGenerated'>
): string {
  if (q.verificationStatus === 'Verified & Approved') {
    return 'Human Verified & Approved';
  }
  if (q.verificationStatus === 'Requires Guideline Review') {
    return 'Requires Guideline Review';
  }
  if (q.verificationStatus === 'Pending Medical Verification') {
    return 'Pending Medical Verification';
  }
  if (
    q.verificationStatus === 'AI-Generated Draft' ||
    (q.isAiGenerated === true && q.verificationStatus !== 'Needs Expert Review')
  ) {
    return 'AI-Generated Draft';
  }
  if (q.verificationStatus === 'Draft / Unverified') {
    return 'Draft / Unverified';
  }
  return 'Needs Expert Review';
}

export function isQuestionExamEligible(q: Question): boolean {
  if (q.verificationStatus !== 'Verified & Approved') return false;
  if (q.published === false) return false;
  if (q.isAiGenerated === true && !q.reviewedBy?.trim()) return false;
  return true;
}

export interface QuestionAttempt {
  userId: string;
  questionId: string;
  topic: ESENephTopic;
  selectedIndex: number;
  isCorrect: boolean;
  attemptCount: number;
  incorrectCount: number;
  timeSpentSec: number;
  bookmarked: boolean;
  updatedAtMs: number;
}

export interface ExamSession {
  id: string;
  userId: string;
  title: string;
  mode: 'paper1' | 'paper2' | 'mock10' | 'mock20' | 'mock30' | 'mock40' | 'mock50' | 'custom';
  score: number;
  totalQuestions: number;
  percentage: number;
  durationSec: number;
  weakTopics: string[];
  answers: Record<string, number>;
  questionIds: string[];
  flaggedIds?: string[];
  topicStats: Record<string, { correct: number; total: number }>;
  difficultyStats?: Record<string, { correct: number; total: number }>;
  createdAtMs: number;
}

export type GuidelineLifecycleStatus =
  | 'Final Published'
  | 'Draft / Consultation'
  | 'Superseded'
  | 'Withdrawn';

export interface GuidelineSectionPassage {
  section: string;
  pageOrRef: string;
  passage: string;
  grade?: string;
}

export interface GuidelineVersionHistoryEntry {
  version: string;
  status: GuidelineLifecycleStatus;
  publicationYear: string;
  exactPublicationDate?: string;
  summaryOfChanges: string;
  recordedAtIso: string;
  approvedBy?: string;
}

export interface GuidelineItem {
  id: string;
  title: string;
  organization: string;
  region: 'International' | 'European' | 'American';
  domain: string;
  publicationYear: string;
  exactPublicationDate?: string;
  version?: string;
  latestUpdate: string;
  status: GuidelineLifecycleStatus;
  evidenceLastReviewed: string;
  lastCheckedAt?: string;
  discoveredAt?: string;
  doiOrPmid?: string;
  fullTextStatus?: GuidelineFullTextStatus;
  licensingStatus?: string;
  medicalVerificationStatus?: EvidenceMedicalVerificationStatus;
  reviewedBy?: string;
  supersedesId?: string;
  supersededById?: string;
  keyRecommendations: {
    recommendation: string;
    grade: string;
    sectionRef?: string;
  }[];
  changesFromPrevious: string[];
  sectionPassages?: GuidelineSectionPassage[];
  versionHistory?: GuidelineVersionHistoryEntry[];
  sourceUrl: string;
  isCustom?: boolean;
  publisher?: string;
  documentType?: string;
  sourceId?: string;
  isTestRecord?: boolean;
  approvedByUid?: string;
  approvedAtIso?: string;
}

export type GuidelineComparisonCategory =
  | 'CKD management'
  | 'Glomerular diseases'
  | 'Anaemia in CKD'
  | 'CKD-MBD'
  | 'Haemodialysis'
  | 'Peritoneal dialysis'
  | 'Transplantation'
  | 'Hypertension'
  | 'Electrolyte disorders';

export const GUIDELINE_COMPARISON_CATEGORIES: readonly GuidelineComparisonCategory[] = [
  'CKD management',
  'Glomerular diseases',
  'Anaemia in CKD',
  'CKD-MBD',
  'Haemodialysis',
  'Peritoneal dialysis',
  'Transplantation',
  'Hypertension',
  'Electrolyte disorders',
];

export type GuidelineSocietyName = 'KDIGO' | 'ERA / ERBP' | 'UKKA' | 'KDOQI' | 'ISPD';

export const GUIDELINE_SOCIETIES: readonly GuidelineSocietyName[] = [
  'KDIGO',
  'ERA / ERBP',
  'UKKA',
  'KDOQI',
  'ISPD',
];

export interface GuidelineSocietyPosition {
  organization: GuidelineSocietyName;
  recommendation: string;
  publicationYear: string;
  evidenceStrength: string;
  sourceTitle: string;
  sourceUrl: string;
  doiOrPmid?: string;
  guidelineId?: string;
}

export interface GuidelineComparison {
  id: string;
  category?: GuidelineComparisonCategory;
  topic: string;
  clinicalDimension: string;
  clinicalQuestion?: string;
  kdigoPosition: string;
  europeanPosition: string;
  americanPosition: string;
  societyPositions?: GuidelineSocietyPosition[];
  importantDifferences?: string;
  clinicalImplications?: string;
  clinicalTakeaway: string;
}

export interface TrialRelatedGuidelineRec {
  organization: string;
  guidelineTitle: string;
  year: string;
  grade?: string;
  recommendationSummary: string;
  guidelineId?: string;
  sourceUrl?: string;
}

export interface ClinicalTrial {
  id: string;
  name: string;
  year: string;
  publicationDate?: string;
  journal: string;
  domain: string;
  evidenceStatus: 'Peer-Reviewed Published' | 'Conference Abstract / Ongoing' | 'Corrected / Retracted';
  studyDesign: string;
  inclusionCriteria: string;
  exclusionCriteria: string;
  participants: string;
  intervention: string;
  controlGroup: string;
  primaryEndpoint: string;
  secondaryEndpoints: string;
  mainResults: string;
  effectMeasure: string;
  adverseEffects: string;
  limitations: string;
  clinicalImplications: string;
  practiceChange: string;
  doiOrPmid: string;
  sourceUrl: string;
  discoveredAt?: string;
  lastCheckedAt?: string;
  medicalVerificationStatus?: EvidenceMedicalVerificationStatus;
  reviewedBy?: string;
  retractionOrCorrectionNote?: string;
  isCustom?: boolean;
  publisher?: string;
  documentType?: string;
  sourceId?: string;
  isTestRecord?: boolean;
  approvedByUid?: string;
  approvedAtIso?: string;
  relatedGuidelineRecommendations?: TrialRelatedGuidelineRec[];
}

export interface MonitoredEvidenceSource {
  id: string;
  name: string;
  category: 'KDIGO' | 'European Society' | 'American Society' | 'PubMed E-Utilities' | 'Crossref Works';
  endpointUrl: string;
  lastCheckedAt: string | null;
  lastSuccessAt: string | null;
  lastStatus: 'idle' | 'success' | 'error';
  httpStatus?: number;
  itemsRetrieved: number;
  firestoreRecordsSaved?: number;
  consecutiveFailures: number;
  errorMessage?: string;
}

export interface CloudSchedulerTelemetry {
  deployedAndVerified: boolean;
  cronSecretConfigured: boolean;
  lastCronExecutionAtIso: string | null;
  lastCloudSchedulerHeaderSeen: boolean;
  lastCloudSchedulerJobName: string | null;
  inProcessFallbackTimerIntervalHours: number;
  note: string;
}

export interface EvidenceCheckLog {
  id: string;
  checkedAtIso: string;
  trigger: 'manual' | 'scheduled_cron' | 'background_timer' | 'retry_source' | 'controlled_sample';
  triggeredBy: string;
  sourcesChecked: number;
  sourcesSucceeded: number;
  sourcesFailed: number;
  newGuidelinesCount: number;
  updatedGuidelinesCount: number;
  newTrialsCount: number;
  questionsFlaggedCount: number;
  summary: string;
  sourceOutcomes: {
    sourceId: string;
    sourceName: string;
    endpointUrl?: string;
    retrievedAtIso?: string;
    status: 'success' | 'error';
    httpStatus?: number;
    itemsRetrieved: number;
    recordsSaved?: number;
    errorMessage?: string;
  }[];
}

export interface QuestionImpactReview {
  id: string;
  questionId: string;
  questionTopic: ESENephTopic;
  questionStemSnippet: string;
  guidelineId: string;
  guidelineTitle: string;
  previousVersion: string;
  newVersion: string;
  impactSummary: string;
  affectedRecommendations: string[];
  materiallyDisputed: boolean;
  lockedCorrectIndex: 0 | 1 | 2 | 3 | 4;
  oldExplanation: {
    correctRationale: string;
    kdigoRecommendation: string;
    europeanAndAmericanGuidelines: string;
    takeHomeMessage: string;
  };
  proposedExplanation: {
    correctRationale: string;
    kdigoRecommendation: string;
    europeanAndAmericanGuidelines: string;
    takeHomeMessage: string;
  };
  status: 'pending' | 'approved' | 'dismissed';
  detectedAtIso: string;
  reviewedBy?: string;
  reviewedAtIso?: string;
  reviewNotes?: string;
}

export interface AdminNotification {
  id: string;
  dedupeKey: string;
  category:
    | 'new_kdigo_guideline'
    | 'guideline_update'
    | 'guideline_withdrawal_correction'
    | 'new_clinical_trial'
    | 'questions_flagged'
    | 'update_check_failure';
  severity: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
  relatedEntityId?: string;
  read: boolean;
  emailSentStatus?: 'not_configured' | 'sent' | 'failed';
  createdAtIso: string;
}

export interface SmartEvidencePassageHit {
  id: string;
  kind: 'Guideline' | 'Clinical Trial' | 'Uploaded Document';
  title: string;
  organizationOrJournal: string;
  year: string;
  version?: string;
  lifecycleStatus: string;
  medicalVerificationStatus: EvidenceMedicalVerificationStatus;
  grade?: string;
  sectionOrPageRef?: string;
  passage: string;
  doiOrPmid: string;
  sourceUrl: string;
  score: number;
}

export interface SmartEvidenceRagResponse {
  clinicalAnswer: string;
  keyRecommendations: {
    statement: string;
    sourceTitle: string;
    versionAndYear: string;
    grade: string;
    sectionOrPageRef: string;
    verificationStatus: string;
  }[];
  sourceConflicts: string[];
  unverifiedOrUnavailableWarnings: string[];
  citedPassages: SmartEvidencePassageHit[];
  generatedAtIso: string;
  model: string;
}

export interface FlashcardItem {
  id: string;
  topic: ESENephTopic;
  subtopic?: string;
  difficulty?: QuestionDifficulty;
  front: string;
  back: string;
  detailedExplanation?: string;
  guidelineAnchor: string;
  guidelineId?: string;
  evidenceVersion?: string;
  sourceType?: string;
  sourceId?: string;
  sourceLabel?: string;
  learningObjectiveKey?: string;
  isAiGenerated?: boolean;
  verificationStatus?: QuestionVerificationStatus;
}

export type FlashcardRecallRating = 'again' | 'hard' | 'good' | 'easy';

export type FlashcardSrsLearningState = 'new' | 'learning' | 'review' | 'relearning';

export type FlashcardSourceType =
  | 'curated'
  | 'qbank'
  | 'mock_exam'
  | 'case_discussion'
  | 'guideline'
  | 'custom';

export interface FlashcardSrsState {
  state: FlashcardSrsLearningState;
  stability: number; // Memory stability in days (FSRS S)
  difficulty: number; // Difficulty 1.0 - 10.0 (FSRS D)
  elapsedDays: number;
  scheduledDays: number;
  reps: number;
  lapses: number;
  dueAtMs: number;
  lastReviewedAtMs: number | null;
}

export interface FlashcardGuidelineFlag {
  outdated: boolean;
  reason: string;
  previousEvidenceLabel: string;
  updatedGuidelineId?: string;
  updatedGuidelineTitle?: string;
  updatedEvidenceSummary?: string;
  updatedGuidelineYear?: string;
  flaggedAtMs: number;
}

export interface SmartFlashcard {
  id: string;
  userId: string;
  topic: ESENephTopic;
  subtopic: string;
  difficulty: QuestionDifficulty;
  front: string;
  conciseAnswer: string;
  detailedExplanation: string;
  guidelineAnchor: string;
  guidelineId?: string;
  evidenceVersion?: string;
  evidenceCitations?: string[];
  sourceType: FlashcardSourceType;
  sourceId?: string;
  sourceTitle?: string;
  objectiveKey: string;
  verificationStatus: QuestionVerificationStatus;
  isAiGenerated: boolean;
  reviewedBy?: string;
  bookmarked: boolean;
  personalNotes: string;
  srs: FlashcardSrsState;
  guidelineFlag?: FlashcardGuidelineFlag | null;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface FlashcardReviewLog {
  id: string;
  userId: string;
  cardId: string;
  topic: ESENephTopic;
  rating: FlashcardRecallRating;
  localDateKey: string; // YYYY-MM-DD in user's local timezone
  reviewedAtMs: number;
  previousState: FlashcardSrsLearningState;
  nextState: FlashcardSrsLearningState;
  scheduledDays: number;
}

export type RevisionIntensity = 'Light' | 'Balanced' | 'Intensive';

export interface PersonalRevisionPlan {
  id: string;
  userId: string;
  targetExamDate: string; // YYYY-MM-DD or ''
  dailyStudyMinutes: number;
  dailyFlashcardGoal: number;
  dailyQuestionGoal: number;
  preferredTopics: ESENephTopic[];
  intensity: RevisionIntensity;
  completedTaskKeysByDate: Record<string, string[]>;
  updatedAtMs: number;
}

export interface SubtopicWeaknessMetric {
  subtopic: string;
  attempted: number;
  correct: number;
  accuracy: number;
  adequateData: boolean;
}

export interface TopicWeaknessAnalysis {
  topic: ESENephTopic;
  blueprintWeight: string;
  blueprintWeightNum: number;
  qbankAttempted: number;
  qbankCorrect: number;
  qbankAccuracy: number | null;
  repeatErrorCount: number;
  examTotal: number;
  examCorrect: number;
  examAccuracy: number | null;
  caseStarted: number;
  caseAvgScore: number | null;
  flashcardCount: number;
  flashcardDueCount: number;
  flashcardLapses: number;
  flashcardAvgStability: number | null;
  combinedAttempts: number;
  combinedAccuracy: number | null;
  coveragePct: number;
  daysSinceLastRevision: number | null;
  dataAdequacy: 'Adequate Data' | 'Insufficient Data';
  status: 'Critical Weakness' | 'Needs Consolidation' | 'On Track' | 'Insufficient Data';
  priorityScore: number;
  priorityTier: 'High' | 'Medium' | 'Low';
  reasons: string[];
  subtopics: SubtopicWeaknessMetric[];
}

export interface TopicReadinessMetric {
  topic: ESENephTopic;
  blueprintWeight: string;
  estimatedMastery: number | null; // null if no data
  confidenceLevel: 'Higher Confidence' | 'Moderate Confidence' | 'High Uncertainty — Insufficient Data';
  signalSummary: string;
}

export interface DailyStudyTask {
  key: string;
  title: string;
  description: string;
  category: 'flashcards' | 'repeat_incorrect' | 'topic_practice' | 'case_review' | 'coverage';
  topic?: ESENephTopic;
  estimatedMinutes: number;
  targetCount: number;
  actionLabel: string;
}

export interface PathologyAtlasEntry {
  id: string;
  title: string;
  topic: ESENephTopic;
  imageUrl: string;
  lightMicroscopy: string;
  immunofluorescence: string;
  electronMicroscopy: string;
  clinicalCorrelation: string;
  examClues: string[];
}

export interface CaseEvidenceCitation {
  sourceId: string;
  title: string;
  sourceType: EvidenceSourceType;
  publicationStatus: EvidencePublicationStatus;
  year: string;
  publisher: string;
  doiOrPmid: string;
  url: string;
}

export interface CaseRubricBreakdown {
  diagnosticReasoning: number; // 25%
  investigationSelection: number; // 20%
  managementDecisions: number; // 25%
  guidelineKnowledge: number; // 20%
  patientSafetyMonitoring: number; // 10%
  weightedTotal: number; // 0-100
}

export interface PathologyExaminerScoreBreakdown {
  findingsIdentified: number; // 0-4
  interpretationAndDifferential: number; // 0-3
  clinicalCorrelation: number; // 0-2
  clarityAndPrioritisation: number; // 0-1
  totalScoreOutOf10: number; // 0-10
  scoringRationale: string;
}

export interface PathologyExaminerAssessment {
  mode: 'initial' | 'follow_up';
  correctObservations: string[];
  missingFindings: string[];
  incorrectInterpretations: string[];
  differentialDiagnoses: string[];
  clinicalPathologicalReasoning: string;
  followUpQuestion: string | null;
  educationalExplanation: string;
  scoringAvailable: boolean;
  scoreBreakdown: PathologyExaminerScoreBreakdown | null;
  scoringUnavailableReason?: string;
  formativeLabel: string;
}

export interface CaseExaminerEvaluation {
  clinicalAssessment: string;
  strengths: string[];
  incorrectPoints: string[];
  missingConsiderations: string[];
  acceptedAlternatives: string[];
  suggestedImprovements: string[];
  followUpQuestion: string | null;
  followUpRationale: string;
  stageMastered: boolean;
  rubric: CaseRubricBreakdown;
  guidelineAlignment: string;
  verifiedCitations: CaseEvidenceCitation[];
  unverifiedOrUnavailableEvidence: string[];
  takeHomePearl: string;
  aiDisclaimer: string;
  pathologyExaminer?: PathologyExaminerAssessment;
}

export interface CaseStageTurn {
  turnNumber: number;
  learnerResponse: string;
  examinerFollowUpPrompt?: string;
  evaluation: CaseExaminerEvaluation;
  submittedAtMs: number;
}

export interface CaseStage {
  stageNumber: number;
  title: string;
  revealedData: string;
  labs?: LabValue[];
  imageUrl?: string;
  prompt: string;
  expectedConcepts: string[];
  modelReasoning: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  topic: ESENephTopic;
  difficulty: QuestionDifficulty;
  patientSummary: string;
  guidelineAnchor: string;
  stages: CaseStage[];
  learningObjectives?: string[];
  isAiGenerated?: boolean;
  isCustom?: boolean;
  verificationStatus?: QuestionVerificationStatus;
  published?: boolean;
  reviewedBy?: string;
  lastReviewedDate?: string;
  reviewNotes?: string;
  evidenceCitations?: CaseEvidenceCitation[];
  unverifiedEvidenceNotes?: string[];
  createdAtMs?: number;
}

export interface CaseAttempt {
  userId: string;
  caseId: string;
  caseTitle: string;
  topic: ESENephTopic;
  difficulty: QuestionDifficulty;
  unlockedStage: number;
  completedStages: number[];
  revealedStages: number[];
  stageThreads: Record<string, CaseStageTurn[]>;
  stageDrafts: Record<string, string>;
  rubricScores: CaseRubricBreakdown;
  overallScore: number;
  learningObjectives: string[];
  status: 'in_progress' | 'completed';
  createdAtMs: number;
  updatedAtMs: number;
}

export interface UploadedEvidenceDoc {
  id: string;
  title: string;
  category: 'Guideline PDF' | 'Research Paper' | 'Consensus Statement';
  organization: string;
  publicationDate: string;
  fileName: string;
  fileUrl: string;
  fileSizeBytes: number;
  notes: string;
  uploadedBy: string;
  createdAtMs: number;
}

export type OptionalModuleId = 'renal-pathology';

export interface OptionalModuleConfig {
  id: OptionalModuleId;
  label: string;
  enabled: boolean;
}

export type ActiveModule =
  | 'dashboard'
  | 'curriculum'
  | 'qbank'
  | 'exam'
  | 'guidelines'
  | 'guideline-comparison'
  | 'trials'
  | 'revision'
  | 'weakness'
  | 'cases'
  | 'tutor'
  | 'admin'
  | OptionalModuleId;

export type TutorTeachingMode =
  | 'explain'
  | 'socratic'
  | 'exam_prep'
  | 'weakness_revision';

export type TutorDifficulty = 'Intermediate' | 'Advanced' | 'Expert';

export type TutorDemonstratedUnderstanding =
  | 'strong'
  | 'partial'
  | 'struggling'
  | 'not_applicable';

export interface TutorLearningFeedback {
  understoodCorrectly: string[];
  missingConcepts: string[];
  incorrectReasoning: string[];
  conciseTeachingExplanation: string;
  followUpQuestion: string;
}

export interface TutorFlashcardCandidate {
  front: string;
  conciseAnswer: string;
  detailedExplanation: string;
  guidelineAnchor: string;
}

export interface TutorCitedEvidence {
  id: string;
  title: string;
  sourceType: EvidenceSourceType;
  publisher: string;
  year: string;
  publicationStatus: EvidencePublicationStatus;
  medicalVerificationStatus?: EvidenceMedicalVerificationStatus;
  doiOrPmid: string;
  url: string;
  excerpt?: string;
}

export interface TutorMessage {
  id: string;
  role: 'learner' | 'tutor';
  content: string;
  modeAtTurn: TutorTeachingMode;
  difficultyAtTurn: TutorDifficulty;
  topicAtTurn: ESENephTopic;
  timestampMs: number;
  bookmarked?: boolean;
  clinicalExampleOrQuestion?: string;
  learningFeedback?: TutorLearningFeedback | null;
  socraticOrFollowUpQuestion?: string | null;
  demonstratedUnderstanding?: TutorDemonstratedUnderstanding;
  adaptiveDifficultyNote?: string | null;
  suggestedFollowUps?: string[];
  flashcardCandidate?: TutorFlashcardCandidate | null;
  citedEvidence?: TutorCitedEvidence[];
  evidenceCertaintyNote?: string;
  evidenceLimitations?: string[];
}

export interface TutorConversation {
  id: string;
  userId: string;
  title: string;
  topic: ESENephTopic;
  mode: TutorTeachingMode;
  difficulty: TutorDifficulty;
  adaptiveDifficultyEnabled: boolean;
  consecutiveStrongCount: number;
  messages: TutorMessage[];
  createdAtMs: number;
  updatedAtMs: number;
}

export type ExpansionBucketId =
  | 'glomerular_diseases'
  | 'aki_critical_care'
  | 'chronic_kidney_disease'
  | 'haemodialysis_krt'
  | 'peritoneal_dialysis'
  | 'kidney_transplantation'
  | 'electrolytes_acid_base'
  | 'hypertension_renovascular'
  | 'diabetic_kidney_disease'
  | 'hereditary_cystic'
  | 'tubulointerstitial_stones_obstruction'
  | 'pregnancy_systemic_pharmacology'
  | 'renal_pathology_clinical_trials';

export interface ExpansionCurriculumBucket {
  id: ExpansionBucketId;
  title: string;
  targetCount: number;
  mappedTopics: ESENephTopic[];
  subtopics: string[];
}

export const EXPANSION_CURRICULUM_BUCKETS: readonly ExpansionCurriculumBucket[] = [
  {
    id: 'glomerular_diseases',
    title: 'Glomerular diseases',
    targetCount: 140,
    mappedTopics: [
      'Glomerular diseases',
      'IgA nephropathy',
      'Membranous nephropathy',
      'Lupus nephritis',
      'ANCA-associated vasculitis',
      'Nephrotic and nephritic syndromes',
    ],
    subtopics: [
      'IgA nephropathy',
      'Membranous nephropathy',
      'Minimal change disease',
      'Focal segmental glomerulosclerosis',
      'Lupus nephritis',
      'ANCA-associated vasculitis',
      'Anti-GBM disease',
      'C3 glomerulopathy and complement disorders',
      'Infection-related glomerulonephritis',
      'Monoclonal gammopathy of renal significance and amyloidosis',
    ],
  },
  {
    id: 'aki_critical_care',
    title: 'Acute kidney injury and critical care',
    targetCount: 100,
    mappedTopics: ['AKI and acute kidney disease', 'Critical care nephrology'],
    subtopics: [
      'Pre-renal vs intrinsic AKI differentiation',
      'Sepsis-associated AKI and haemodynamics',
      'Hepatorenal syndrome-AKI',
      'Cardiorenal syndrome',
      'Contrast-associated and nephrotoxic AKI',
      'Rhabdomyolysis and tumour lysis syndrome',
      'CRRT modalities, dosing, and regional citrate anticoagulation',
      'Timing of KRT initiation and liberation in ICU',
    ],
  },
  {
    id: 'chronic_kidney_disease',
    title: 'Chronic kidney disease',
    targetCount: 100,
    mappedTopics: ['Chronic kidney disease', 'CKD-MBD', 'Renal anaemia'],
    subtopics: [
      'CGA staging, cystatin C eGFR, and KFRE risk prediction',
      'SGLT2 inhibitors and RAAS blockade in proteinuric/non-proteinuric CKD',
      'Renal anaemia, IV iron ceilings, and HIF-PHIs',
      'CKD-MBD, hyperparathyroidism, calcimimetics, and phosphate binders',
      'Metabolic acidosis and potassium homeostasis in CKD',
      'Cardiovascular risk, statins, and conservative kidney care',
    ],
  },
  {
    id: 'haemodialysis_krt',
    title: 'Haemodialysis and kidney replacement therapy',
    targetCount: 100,
    mappedTopics: ['Haemodialysis'],
    subtopics: [
      'AV fistula maturation, steal syndrome, and central venous catheter complications',
      'Dialysis adequacy (spKt/V, URR) and Incremental HD',
      'High-volume online haemodiafiltration (CONVINCE)',
      'Intradialytic hypotension, disequilibrium, and dialyser reactions',
      'Dialysate potassium, calcium, bicarbonate, and sodium profiling',
      'Anticoagulation and extracorporeal circuit thrombosis',
    ],
  },
  {
    id: 'peritoneal_dialysis',
    title: 'Peritoneal dialysis',
    targetCount: 70,
    mappedTopics: ['Peritoneal dialysis'],
    subtopics: [
      'Peritoneal membrane transport (PET), ultrafiltration failure, and icodextrin',
      'ISPD peritonitis diagnosis, empiric therapy, and refractory catheter removal',
      'Exit-site and tunnel infections',
      'CAPD vs APD prescribing and goal-directed high-quality PD',
      'Mechanical complications, hydrothorax, herniae, and encapsulating peritoneal sclerosis',
    ],
  },
  {
    id: 'kidney_transplantation',
    title: 'Kidney transplantation',
    targetCount: 100,
    mappedTopics: ['Kidney transplantation'],
    subtopics: [
      'HLA typing, virtual crossmatch, DSA, and desensitisation',
      'Induction and maintenance immunosuppression (tacrolimus, MMF, belatacept, mTORi)',
      'T-cell-mediated vs antibody-mediated rejection (Banff classification)',
      'BK polyomavirus nephropathy, CMV disease, and post-transplant infections',
      'Recurrent glomerular disease in the allograft',
      'Post-transplant diabetes, malignancy, PTLD, and cardiovascular care',
    ],
  },
  {
    id: 'electrolytes_acid_base',
    title: 'Electrolytes and acid-base',
    targetCount: 100,
    mappedTopics: ['Electrolyte disorders', 'Acid-base disorders'],
    subtopics: [
      'Severe hypotonic hyponatraemia, SIADH, and osmotic demyelination prevention',
      'Hypernatraemia, AVP deficiency/resistance, and free water deficit',
      'Acute hyperkalaemia, novel potassium binders, and hypokalaemic paralysis',
      'High-anion-gap, normal-anion-gap, and mixed acid-base disorders',
      'Disorders of calcium, phosphate, and magnesium handling',
    ],
  },
  {
    id: 'hypertension_renovascular',
    title: 'Hypertension and renovascular disease',
    targetCount: 60,
    mappedTopics: ['Hypertension'],
    subtopics: [
      'Standardised BP targets in CKD (KDIGO vs ESH/ESC)',
      'Apparent vs true treatment-resistant hypertension and spironolactone',
      'Atherosclerotic renovascular disease vs fibromuscular dysplasia',
      'Primary aldosteronism, phaeochromocytoma, and monogenic hypertension',
      'Hypertensive emergencies and thrombotic microangiopathy',
    ],
  },
  {
    id: 'diabetic_kidney_disease',
    title: 'Diabetic kidney disease',
    targetCount: 50,
    mappedTopics: ['Diabetic kidney disease'],
    subtopics: [
      'Four-pillar therapy (RASi, SGLT2i, finerenone, GLP-1 RA)',
      'Glycaemic targets, CGM vs HbA1c pitfalls in advanced CKD',
      'Indications for kidney biopsy in atypical diabetic nephropathy',
      'Euglycaemic ketoacidosis and peri-operative SGLT2i sick-day guidance',
    ],
  },
  {
    id: 'hereditary_cystic',
    title: 'Hereditary and cystic kidney diseases',
    targetCount: 50,
    mappedTopics: ['Inherited kidney diseases', 'Paediatric nephrology'],
    subtopics: [
      'ADPKD Mayo imaging classification, rapid progression, and tolvaptan',
      'Alport syndrome (COL4A3/A4/A5) and Fabry nephropathy',
      'ADTKD (UMOD, MUC1, HNF1B) and nephronophthisis',
      'Inherited tubulopathies (Gitelman, Bartter, Liddle, distal RTA, cystinuria)',
    ],
  },
  {
    id: 'tubulointerstitial_stones_obstruction',
    title: 'Tubulointerstitial disease, stones and obstruction',
    targetCount: 50,
    mappedTopics: ['Tubular disorders', 'Renal imaging'],
    subtopics: [
      'Drug-induced, autoimmune, and PPI/ICI-associated acute interstitial nephritis',
      'IgG4-related kidney disease and sarcoidosis',
      'Metabolic nephrolithiasis workup, hypercalciuria, hyperoxaluria, and uric acid stones',
      'Obstructive uropathy, post-obstructive diuresis, and retroperitoneal fibrosis',
    ],
  },
  {
    id: 'pregnancy_systemic_pharmacology',
    title: 'Pregnancy, systemic disease and pharmacology',
    targetCount: 50,
    mappedTopics: ['Pregnancy and kidney disease', 'Renal pharmacology'],
    subtopics: [
      'Pre-conception counselling, teratogenic drug switching, and CKD in pregnancy',
      'Pre-eclampsia vs lupus nephritis flare vs pregnancy-associated TMA/HELLP',
      'Complement-mediated aHUS, TTP, and scleroderma renal crisis',
      'Antimicrobial, anticoagulant, analgesic, and onconephrology drug dosing in CKD/KRT',
    ],
  },
  {
    id: 'renal_pathology_clinical_trials',
    title: 'Renal pathology and clinical trials',
    targetCount: 30,
    mappedTopics: ['Renal pathology', 'Epidemiology and evidence-based medicine'],
    subtopics: [
      'LM, IF, and EM clinicopathological integration and electron-dense deposit patterns',
      'Oxford MEST-C, ISN/RPS lupus nephritis, and Berden ANCA classifications',
      'Critical appraisal of landmark nephrology RCTs, composite endpoints, and eGFR slope',
    ],
  },
];

export function isQuestionRejected(q: Pick<Question, 'approvalHistory' | 'reviewNotes'>): boolean {
  const history = q.approvalHistory || [];
  if (history.length > 0 && history[history.length - 1].action === 'Rejected / Held') {
    return true;
  }
  return Boolean(q.reviewNotes && /\[REJECTED\]/i.test(q.reviewNotes));
}

export function hasUnresolvedEvidenceFlag(q: Question): boolean {
  if (q.verificationStatus === 'Requires Guideline Review') return true;
  const refs = q.explanation?.references || [];
  if (refs.length === 0) return true;
  if (
    refs.some(
      (r) =>
        !r.citation?.trim() ||
        /verify doi|unverified|missing/i.test(`${r.doiOrPmid || ''} ${r.citation || ''}`)
    )
  ) {
    return true;
  }
  const provenanceCheck = q.qualityReport?.checks?.find(
    (c) => c.name === 'Verified Citation Provenance'
  );
  return provenanceCheck?.status === 'fail';
}

export function resolveExpansionBucketForTopic(topic: ESENephTopic): ExpansionBucketId {
  const found = EXPANSION_CURRICULUM_BUCKETS.find((b) => b.mappedTopics.includes(topic));
  return found ? found.id : 'chronic_kidney_disease';
}

export interface LightweightQuestionIndexItem {
  id: string;
  topic: ESENephTopic;
  expansionBucket: ExpansionBucketId;
  subtopic: string;
  difficulty: QuestionDifficulty;
  verificationStatus: QuestionVerificationStatus;
  published: boolean;
  isAiGenerated: boolean;
  isRejected: boolean;
  hasUnresolvedEvidence: boolean;
  duplicateWarning: boolean;
  reviewedBy?: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface ExpansionBucketProgress {
  bucketId: ExpansionBucketId;
  title: string;
  targetCount: number;
  storedCount: number;
  approvedPublishedCount: number;
  draftPendingCount: number;
  rejectedCount: number;
  remainingApprovedNeeded: number;
}

export interface QuestionBankSummaryResponse {
  targetTotal: number;
  totalStored: number;
  approvedPublished: number;
  draftPendingVerification: number;
  awaitingReview: number;
  rejected: number;
  unresolvedEvidence: number;
  availableForPractice: number;
  remainingApprovedNeeded: number;
  duplicateWarningsCount: number;
  missingGuidelineRefsCount: number;
  difficultyBreakdown: {
    Intermediate: number;
    Advanced: number;
    'Expert / Consultant': number;
    Basic: number;
  };
  bucketProgress: ExpansionBucketProgress[];
  index: LightweightQuestionIndexItem[];
  generatedAtIso: string;
}

export interface PaginatedQuestionsResponse {
  questions: Question[];
  totalMatched: number;
  page: number;
  pageSize: number;
  totalPages: number;
  availableSubtopics: string[];
}

export interface ExpansionBatchRecord {
  batchId: string;
  bucketId: ExpansionBucketId;
  bucketTitle: string;
  topic: ESENephTopic;
  subtopic: string;
  difficulty: QuestionDifficulty;
  requestedCount: number;
  savedDraftCount: number;
  duplicateSkippedCount: number;
  status: 'completed' | 'failed';
  startedAtIso: string;
  completedAtIso: string;
  triggeredBy: string;
  errorMessage?: string;
  questionIds: string[];
}

export interface ExpansionDashboardStatus {
  runnerStatus: 'idle' | 'running' | 'paused' | 'completed' | 'error';
  maxBatchesPerRun: number;
  batchesCompletedInCurrentRun: number;
  totalBatchesCompleted: number;
  totalBatchesFailed: number;
  lastCompletedBatch: ExpansionBatchRecord | null;
  recentBatches: ExpansionBatchRecord[];
  failedBatches: ExpansionBatchRecord[];
  lastCheckpointIso: string | null;
  activeErrorMessage: string | null;
  summary: QuestionBankSummaryResponse;
}


