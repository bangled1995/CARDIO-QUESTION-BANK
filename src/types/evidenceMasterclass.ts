/**
 * Cardiology Masterclass — Phase 6: Guidelines & Landmark Trials Masterclass Types
 *
 * Strictly preserves existing authoritative registries while adding:
 * - Recommendation class & level of evidence taxonomies (ESC vs ACC/AHA, explicitly non-interchangeable)
 * - High-yield original recommendation summaries (paraphrased, never verbatim copies)
 * - Interactive clinical decision algorithms (educational only, never autonomous CDSS)
 * - Evidence flashcards (unpublished by default until specialist approval)
 * - 50-question evidence interpretation pilot bank (tracked separately from the 900-item specialist bank)
 * - Reverse evidence dependency graph & official source update monitoring workflow
 * - General Cardiology 2,000 vs 2,100 curriculum reconciliation report
 */

import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
  CardiologyGuidelineVersionStatus,
  CardiologyQuestionDifficulty,
  CardiologyStudyDesign,
  CardiologyTopic,
} from './cardiology.ts';

export type EvidenceMasterclassSectionId =
  | 'dashboard'
  | 'guidelines'
  | 'comparisons'
  | 'recommendations'
  | 'algorithms'
  | 'trials'
  | 'statistics-lab'
  | 'critical-appraisal'
  | 'flashcards'
  | 'question-bank'
  | 'updates'
  | 'admin-studio';

export const EVIDENCE_MASTERCLASS_SECTIONS: ReadonlyArray<{
  id: EvidenceMasterclassSectionId;
  order: number;
  label: string;
  shortLabel: string;
  adminOnly?: boolean;
}> = [
  { id: 'dashboard', order: 1, label: 'Evidence Learning Dashboard', shortLabel: 'Dashboard' },
  { id: 'guidelines', order: 2, label: 'Guidelines Library', shortLabel: 'Guidelines' },
  { id: 'comparisons', order: 3, label: 'ESC vs ACC/AHA Comparison Centre', shortLabel: 'ESC vs ACC/AHA' },
  { id: 'recommendations', order: 4, label: 'High-Yield Recommendations', shortLabel: 'Recommendations' },
  { id: 'algorithms', order: 5, label: 'Clinical Decision Algorithms', shortLabel: 'Algorithms' },
  { id: 'trials', order: 6, label: 'Landmark Trials Library', shortLabel: 'Landmark Trials' },
  { id: 'statistics-lab', order: 7, label: 'Trial Statistics Laboratory', shortLabel: 'Statistics Lab' },
  { id: 'critical-appraisal', order: 8, label: 'Critical Appraisal Centre', shortLabel: 'Critical Appraisal' },
  { id: 'flashcards', order: 9, label: 'Evidence Flashcards', shortLabel: 'Flashcards' },
  { id: 'question-bank', order: 10, label: 'Evidence-Based Question Bank', shortLabel: 'Question Bank' },
  { id: 'updates', order: 11, label: 'Guideline and Trial Updates', shortLabel: 'Updates' },
  {
    id: 'admin-studio',
    order: 12,
    label: 'Administrator Evidence Studio',
    shortLabel: 'Admin Studio',
    adminOnly: true,
  },
] as const;

/* ============================================================================
 * RECOMMENDATION CLASS & LEVEL OF EVIDENCE TAXONOMIES (SECTION 9)
 * ========================================================================== */

export type EscRecommendationClass = 'Class I' | 'Class IIa' | 'Class IIb' | 'Class III';
export type EscLevelOfEvidence = 'Level A' | 'Level B' | 'Level C';

export type AccAhaRecommendationClass =
  | 'Class 1'
  | 'Class 2a'
  | 'Class 2b'
  | 'Class 3: No Benefit'
  | 'Class 3: Harm';
export type AccAhaLevelOfEvidence = 'A' | 'B-R' | 'B-NR' | 'C-LD' | 'C-EO';

export interface RecommendationTaxonomyEntry {
  system: 'ESC' | 'ACC/AHA';
  code: string;
  label: string;
  wordingConvention: string;
  definition: string;
  clinicalMeaning: string;
  examinationNote: string;
}

/* ============================================================================
 * HIGH-YIELD ORIGINAL RECOMMENDATION SUMMARY RECORD (SECTION 10)
 * ========================================================================== */

export interface EvidenceRecommendationRecord {
  id: string;
  guidelineId: string;
  guidelineOrganization: string;
  guidelineYear: number;
  guidelineRegion: 'European' | 'American' | 'Joint International';
  category: CardiologyTopic;
  clinicalQuestion: string;
  applicablePopulation: string;
  clinicalIndication: string;
  recommendedIntervention: string;
  relevantContraindications: string;
  importantExceptions: string;
  /** Assigned ONLY where verified from official source; undefined when source does not assign a formal class */
  recommendationClass?: EscRecommendationClass | AccAhaRecommendationClass;
  /** Assigned ONLY where verified from official source; undefined when source does not assign a formal LOE */
  evidenceLevel?: EscLevelOfEvidence | AccAhaLevelOfEvidence;
  sectionOrTableId: string;
  officialSourceUrl: string;
  verificationDate: string;
  /** Distinguishes DOI/source metadata verification from independent specialist clinical content sign-off */
  metadataVerified: boolean;
  clinicalContentVerified: boolean;
  paraphraseDisclosure: 'Original educational paraphrase — not a verbatim guideline quotation.';
  supportingStudyIds: string[];
  examinationPearl: string;
  commonExaminationTrap: string;
  supersededByRecommendationId?: string;
  versionStatus: CardiologyGuidelineVersionStatus;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  version: number;
  updatedAtIso: string;
}

/* ============================================================================
 * CLINICAL DECISION ALGORITHMS (SECTION 12)
 * ========================================================================== */

export const CLINICAL_ALGORITHM_DISCLAIMER =
  'EDUCATIONAL CLINICAL REASONING ALGORITHM ONLY — NOT AN AUTONOMOUS CLINICAL DECISION-SUPPORT SYSTEM. Does not issue patient-specific medication orders or replace bedside clinical judgement, institutional protocols, or Heart Team / specialist consultation.' as const;

export interface ClinicalAlgorithmChoice {
  label: string;
  nextNodeId: string | null;
  rationale: string;
}

export interface ClinicalAlgorithmNode {
  nodeId: string;
  stepNumber: number;
  title: string;
  nodeType: 'triage' | 'assessment' | 'branch' | 'management' | 'escalation';
  summary: string;
  requiredClinicalInputs: string[];
  relevantExclusions: string[];
  guidelineFramework: 'ESC' | 'ACC/AHA' | 'Comparative (ESC vs ACC/AHA)' | 'Joint International';
  recommendationSourceId: string;
  recommendationSourceLabel: string;
  applicablePopulation: string;
  clinicalLimitations: string;
  escalationRequirements: string;
  choices: ClinicalAlgorithmChoice[];
}

export interface ClinicalDecisionAlgorithm {
  id: string;
  number: number; // 1..25
  title: string;
  category: CardiologyTopic;
  subtitle: string;
  educationalDisclaimer: typeof CLINICAL_ALGORITHM_DISCLAIMER;
  primaryGuidelineIds: string[];
  supportingStudyIds: string[];
  entryNodeId: string;
  nodes: ClinicalAlgorithmNode[];
  keyPitfalls: string[];
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  specialistReviewed: boolean;
  reviewedBy?: string;
  version: number;
  updatedAtIso: string;
}

/* ============================================================================
 * EVIDENCE FLASHCARDS (SECTION 20)
 * ========================================================================== */

export type EvidenceFlashcardDomain =
  | 'Guideline recommendation'
  | 'Recommendation class & LOE'
  | 'Clinical threshold'
  | 'Contraindication & safety'
  | 'ESC vs ACC/AHA difference'
  | 'Landmark trial population'
  | 'Landmark trial outcome'
  | 'Clinical implication'
  | 'Statistical concept'
  | 'Examination trap';

export interface EvidenceFlashcardRecord {
  id: string;
  cardCode: string;
  domain: EvidenceFlashcardDomain;
  category: CardiologyTopic;
  front: string;
  back: string;
  linkedGuidelineIds: string[];
  linkedStudyIds: string[];
  linkedComparisonId?: string;
  evidenceVersion: string;
  examinationPearl: string;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  specialistReviewed: boolean;
  reviewedBy?: string;
  version: number;
  updatedAtIso: string;
}

export interface EvidenceFlashcardSpacedState {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  dueAtMs: number;
  lastQuality: 0 | 1 | 2 | 3 | 4 | 5;
  updatedAtMs: number;
}

/* ============================================================================
 * 50-QUESTION EVIDENCE INTERPRETATION PILOT BANK (SECTION 21)
 * ========================================================================== */

export type EvidenceQuestionDomain =
  | 'Guideline recommendations'
  | 'ESC versus ACC/AHA differences'
  | 'Landmark trial interpretation'
  | 'Clinical statistics and critical appraisal'
  | 'Evidence-based clinical decision-making';

export interface EvidencePilotQuestion {
  id: string;
  modality: 'evidence';
  learnerSafeCode: string;
  evidenceDomain: EvidenceQuestionDomain;
  category: CardiologyTopic;
  difficulty: CardiologyQuestionDifficulty;
  estimatedTimeSec: number;
  vignette: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  clinicalReasoning: string;
  evidenceInterpretation: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  comparisonReferenceId?: string;
  evidenceVersion: string;
  numericalVerificationKey?: string;
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
  incompleteReason?: string;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  examinationEligible: boolean;
  specialistReviewed: boolean;
  reviewedBy?: string;
  reviewNotes?: string;
  approvalHistory: CardiologyApprovalHistoryEntry[];
  version: number;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface EvidenceLearnerQuestionProjection {
  id: string;
  learnerSafeCode: string;
  evidenceDomain: EvidenceQuestionDomain;
  category: CardiologyTopic;
  difficulty: CardiologyQuestionDifficulty;
  estimatedTimeSec: number;
  vignette: string;
  options: [string, string, string, string, string];
  evidenceVersion: string;
  version: number;
  published: boolean;
}

/* ============================================================================
 * EVIDENCE DEPENDENCY GRAPH (SECTION 22)
 * ========================================================================== */

export type EvidenceDependentArtifactType =
  | 'recommendation'
  | 'comparison'
  | 'algorithm'
  | 'flashcard'
  | 'evidence_question'
  | 'ecg_question'
  | 'echo_question'
  | 'angio_question'
  | 'cmr_question'
  | 'ct_question'
  | 'haemo_question'
  | 'integrated_case'
  | 'integrated_question';

export interface EvidenceDependencyLink {
  artifactType: EvidenceDependentArtifactType;
  artifactId: string;
  artifactLabel: string;
  flaggedForReview: boolean;
  flagReason?: string;
}

export interface EvidenceDependencyEntry {
  sourceType: 'guideline' | 'study';
  sourceId: string;
  sourceTitle: string;
  sourceStatus: string;
  dependents: EvidenceDependencyLink[];
  countsByType: Partial<Record<EvidenceDependentArtifactType, number>>;
  totalDependents: number;
  flaggedDependentsCount: number;
}

export interface EvidenceDependencyGraphSummary {
  generatedAtIso: string;
  totalGuidelinesIndexed: number;
  totalStudiesIndexed: number;
  totalDependencyEdges: number;
  guidelinesWithDependents: number;
  studiesWithDependents: number;
  flaggedArtifactsCount: number;
  entries: EvidenceDependencyEntry[];
}

/* ============================================================================
 * OFFICIAL SOURCE UPDATE MONITORING & CHANGE WORKFLOW (SECTIONS 23–25)
 * ========================================================================== */

export type EvidenceUpdateWorkflowStatus =
  | 'Detected'
  | 'Metadata Verified'
  | 'Clinical Content Verified'
  | 'Specialist Review'
  | 'Approved'
  | 'Applied'
  | 'Dismissed';

export type EvidenceUpdateCategory =
  | 'new_publication'
  | 'potential_guideline_update'
  | 'focused_update'
  | 'correction'
  | 'retraction'
  | 'potential_supersession';

export interface EvidenceUpdateSourceDefinition {
  id: string;
  name: string;
  sourceType: 'public_api' | 'official_society_index';
  allowedHost: string;
  endpointDescription: string;
  rateLimitNote: string;
  requiresPaidApi: false;
}

export interface EvidenceUpdateEvent {
  id: string;
  dedupKey: string;
  sourceId: string;
  sourceName: string;
  category: EvidenceUpdateCategory;
  detectedAtIso: string;
  title: string;
  organizationOrJournal: string;
  publicationDate?: string;
  doi?: string;
  officialUrl: string;
  previousDocumentId?: string;
  previousDocumentTitle?: string;
  affectedRecommendationSummary?: string;
  proposedNewRecommendationSummary?: string;
  clinicalSignificance: 'High' | 'Moderate' | 'Low / Informational';
  affectedPopulations: string;
  affectedQuestionIds: string[];
  affectedCaseIds: string[];
  affectedAlgorithmIds: string[];
  affectedFlashcardIds: string[];
  workflowStatus: EvidenceUpdateWorkflowStatus;
  reviewerEmail?: string;
  reviewedAtIso?: string;
  approvalHistory: Array<{
    fromStatus: EvidenceUpdateWorkflowStatus;
    toStatus: EvidenceUpdateWorkflowStatus;
    actorEmail: string;
    timestampIso: string;
    notes: string;
  }>;
  autoApplied: false;
}

export interface EvidenceMonitoringStatus {
  lastAttemptedCheckIso: string | null;
  lastSuccessfulCheckIso: string | null;
  schedulerConfigured: boolean;
  schedulerStatusLabel: string;
  externalSchedulerCompatible: true;
  manualCheckSupported: true;
  paidCloudSchedulerEnabled: false;
  persistenceMode: 'starter_tier_limited_preview';
  sources: EvidenceUpdateSourceDefinition[];
  recentErrors: Array<{ sourceId: string; timestampIso: string; message: string }>;
  totalDetectedEvents: number;
  unresolvedEventsCount: number;
  correctionOrRetractionEventsCount: number;
}

/* ============================================================================
 * GENERAL CARDIOLOGY 2,000 vs 2,100 BLUEPRINT RECONCILIATION (SECTION 29)
 * ========================================================================== */

export interface CurriculumReconciliationRow {
  number: number;
  domainId: string;
  topic: CardiologyTopic;
  currentAllocationOptionA: number;
  currentWeightPct: number;
  reconciledAllocationOptionB: number;
  reconciledWeightPct: number;
  deltaOptionBMinusA: number;
}

export interface GeneralCurriculumReconciliationReport {
  headlineTarget: number; // 2000
  currentCategorySum: number; // 2100
  discrepancy: number; // +100
  authoritativeTargetModified: false;
  administratorApprovalRequired: true;
  optionASummary: string;
  optionATotal: number; // 2100
  optionBSummary: string;
  optionBTotal: number; // 2000
  rows: CurriculumReconciliationRow[];
}

/* ============================================================================
 * TRUTHFUL READINESS DASHBOARD METRICS (SECTION 30)
 * ========================================================================== */

export interface EvidenceReadinessMetrics {
  verifiedGuidelineDocuments: number;
  currentGuidelineDocuments: number;
  partiallySupersededDocuments: number;
  supersededDocuments: number;
  pendingVerificationGuidelines: number;
  verifiedRecommendationSummaries: number;
  specialistApprovedRecommendations: number;
  verifiedGuidelineComparisons: number;
  clinicalAlgorithms: number;
  primaryStudies: number;
  randomisedTrials: number;
  observationalStudies: number;
  diagnosticStudies: number;
  otherStudyDesigns: number;
  evidenceFlashcards: number;
  evidenceQuestions: number;
  completeDrafts: number;
  incompleteTemplates: number;
  specialistApprovedItems: number;
  publishedItems: number;
  newlyDetectedEvidenceUpdates: number;
  unresolvedUpdateEvents: number;
  affectedQuestions: number;
  affectedClinicalCases: number;
  affectedAlgorithms: number;
  lastSuccessfulMonitoringCheck: string | null;
  firestoreSeedingStatus: 'client_authenticated_admin_studio_required' | 'verified_live';
  schedulerConfigurationStatus: 'manual_only_external_scheduler_compatible_not_configured';
  productionPersistenceStatus: 'starter_tier_limited_preview';
  productionLearnerExamsEnabled: false;
  studyDesignBreakdown: Partial<Record<CardiologyStudyDesign, number>>;
}

export const CONSTRUCTED_STAT_VISUAL_DISCLAIMER =
  'CONSTRUCTED EDUCATIONAL STATISTICAL EXAMPLE — NOT ORIGINAL TRIAL DATA.' as const;
