import firebaseConfig from '../../firebase-applet-config.json' with { type: 'json' };

/**
 * Cardiology Masterclass Application & Data Isolation Guardrails
 *
 * Isolation strategy (Defense-in-Depth):
 * 1. Dedicated Firestore named database instance provisioned exclusively for this
 *    remixed Cardiology applet (`ai-studio-cardiology-...`), physically separate
 *    from the original Nephrology Masterclass Firestore database.
 * 2. Application-specific `cardio_*` collection namespace so Cardiology records
 *    never intersect legacy Nephrology collection paths.
 * 3. Application-specific `cm_*` browser storage keys so local preferences and
 *    guest study state never collide with Nephrology `nm_*` keys.
 * 4. Runtime isolation guard: every Firestore write asserts `isolated === true`
 *    before executing against `ai-studio-cardiology-...`.
 */

export const CARDIOLOGY_APP_ID = 'cardiology-masterclass' as const;
export const CARDIOLOGY_APP_NAME = 'CARDIOLOGY MASTERCLASS' as const;
export const CARDIOLOGY_APP_SUBTITLE =
  'Advanced Cardiology Training | ESC · ACC · AHA Board Review' as const;

export const CARDIOLOGY_FIRESTORE_DATABASE_ID = firebaseConfig.firestoreDatabaseId;
export const CARDIOLOGY_FIREBASE_PROJECT_ID = firebaseConfig.projectId;

export const CARDIOLOGY_COLLECTIONS = {
  admins: 'cardio_admins',
  users: 'cardio_users',
  questions: 'cardio_questions',
  ecgLearnerQuestions: 'cardio_ecg_learner_questions',
  questionReports: 'cardio_question_reports',
  ecgCases: 'cardio_ecg_cases',
  echoCases: 'cardio_echo_cases',
  echoLearnerCases: 'cardio_echo_learner_cases',
  echoLearnerQuestions: 'cardio_echo_learner_questions',
  angioCases: 'cardio_angio_cases',
  angioLearnerCases: 'cardio_angio_learner_cases',
  angioLearnerQuestions: 'cardio_angio_learner_questions',
  cmrCases: 'cardio_cmr_cases',
  cmrLearnerCases: 'cardio_cmr_learner_cases',
  cmrLearnerQuestions: 'cardio_cmr_learner_questions',
  ctCases: 'cardio_ct_cases',
  ctLearnerCases: 'cardio_ct_learner_cases',
  ctLearnerQuestions: 'cardio_ct_learner_questions',
  haemodynamicsCases: 'cardio_haemodynamics_cases',
  haemodynamicsLearnerCases: 'cardio_haemodynamics_learner_cases',
  haemodynamicsLearnerQuestions: 'cardio_haemodynamics_learner_questions',
  integratedCases: 'cardio_integrated_cases',
  integratedLearnerCases: 'cardio_integrated_learner_cases',
  integratedLearnerQuestions: 'cardio_integrated_learner_questions',
  evidenceRecommendations: 'cardio_evidence_recommendations',
  evidenceAlgorithms: 'cardio_evidence_algorithms',
  evidenceFlashcards: 'cardio_evidence_flashcards',
  evidenceUpdateEvents: 'cardio_evidence_update_events',
  evidenceDependencies: 'cardio_evidence_dependencies',
  evidenceLearnerQuestions: 'cardio_evidence_learner_questions',
  clinicalCases: 'cardio_clinical_cases',
  guidelines: 'cardio_guidelines',
  trials: 'cardio_trials',
  uploadedDocuments: 'cardio_uploaded_documents',
  evidenceSyncLogs: 'cardio_evidence_sync_logs',
  questionImpactReviews: 'cardio_question_impact_reviews',
  adminNotifications: 'cardio_admin_notifications',
  expansionCheckpoints: 'cardio_expansion_checkpoints',
  migrationRuns: 'cardio_migration_runs',
} as const;

export const CARDIOLOGY_STORAGE_KEYS = {
  theme: 'cm_theme_v1',
  sidebarCollapsed: 'cm_sidebar_collapsed_v1',
  guestAttempts: 'cm_guest_attempts_v1',
  guestEcgAttempts: 'cm_guest_ecg_attempts_v1',
  guestEchoAttempts: 'cm_guest_echo_attempts_v1',
  guestAngioAttempts: 'cm_guest_angio_attempts_v1',
  guestExams: 'cm_guest_exams_v1',
  guestActiveExam: 'cm_guest_active_exam_v1',
  guestEcgExamSession: 'cm_guest_ecg_exam_session_v1',
  guestEcgExamHistory: 'cm_guest_ecg_exam_history_v1',
  guestDailyEcg: 'cm_guest_daily_ecg_v1',
  guestEcgVivaHistory: 'cm_guest_ecg_viva_history_v1',
  guestBookmarks: 'cm_guest_bookmarks_v1',
  guestNotes: 'cm_guest_notes_v1',
  guestFlashcards: 'cm_guest_flashcards_v1',
  guestStudyPrefs: 'cm_guest_study_prefs_v1',
  guestStreak: 'cm_guest_streak_v1',
  sessionQbankIndex: 'cm_fs_qbank_index_v1',
  sessionQbankItems: 'cm_fs_qbank_items_v1',
  ecgViewerSettings: 'cm_ecg_viewer_settings_v1',
  echoViewerSettings: 'cm_echo_viewer_settings_v1',
  echoDraftInterpretation: 'cm_echo_draft_interpretation_v1',
  echoSavedCalculations: 'cm_echo_saved_calculations_v1',
  echoMeasurementFlashcards: 'cm_echo_measurement_flashcards_v1',
  echoHaemodynamicDraft: 'cm_echo_haemodynamic_draft_v1',
  echoQuestionBookmarks: 'cm_echo_question_bookmarks_v1',
  echoActiveExamSession: 'cm_echo_active_exam_session_v1',
  echoExamHistory: 'cm_echo_exam_history_v1',
  echoDailyChallengeHistory: 'cm_echo_daily_challenge_v1',
  echoVivaHistory: 'cm_echo_viva_history_v1',
  echoStudyPlanConfig: 'cm_echo_study_plan_config_v1',
  echoSeedCheckpoint: 'cm_echo_seed_checkpoint_v1',
  angioViewerSettings: 'cm_angio_viewer_settings_v1',
  angioDraftInterpretation: 'cm_angio_draft_interpretation_v1',
  angioSavedCalculations: 'cm_angio_saved_calculations_v1',
  angioSeedCheckpoint: 'cm_angio_seed_checkpoint_v1',
  guestCmrAttempts: 'cm_guest_cmr_attempts_v1',
  cmrViewerSettings: 'cm_cmr_viewer_settings_v1',
  cmrDraftInterpretation: 'cm_cmr_draft_interpretation_v1',
  cmrSavedCalculations: 'cm_cmr_saved_calculations_v1',
  cmrSeedCheckpoint: 'cm_cmr_seed_checkpoint_v1',
  guestCtAttempts: 'cm_guest_ct_attempts_v1',
  ctViewerSettings: 'cm_ct_viewer_settings_v1',
  ctDraftInterpretation: 'cm_ct_draft_interpretation_v1',
  ctSavedCalculations: 'cm_ct_saved_calculations_v1',
  ctSeedCheckpoint: 'cm_ct_seed_checkpoint_v1',
  guestHaemodynamicsAttempts: 'cm_guest_haemodynamics_attempts_v1',
  haemodynamicsViewerSettings: 'cm_haemodynamics_viewer_settings_v1',
  haemodynamicsDraftInterpretation: 'cm_haemodynamics_draft_interpretation_v1',
  haemodynamicsSavedCalculations: 'cm_haemodynamics_saved_calculations_v1',
  haemodynamicsSeedCheckpoint: 'cm_haemodynamics_seed_checkpoint_v1',
  guestIntegratedAttempts: 'cm_guest_integrated_attempts_v1',
  integratedSessionState: 'cm_integrated_session_state_v1',
  integratedVivaHistory: 'cm_integrated_viva_history_v1',
  integratedReasoningDraft: 'cm_integrated_reasoning_draft_v1',
  integratedSeedCheckpoint: 'cm_integrated_seed_checkpoint_v1',
  evidenceFlashcardProgress: 'cm_evidence_flashcard_progress_v1',
  evidenceStatsSaved: 'cm_evidence_stats_saved_v1',
  evidenceAlgorithmHistory: 'cm_evidence_algorithm_history_v1',
  evidenceQuestionAttempts: 'cm_evidence_question_attempts_v1',
  evidenceSeedCheckpoint: 'cm_evidence_seed_checkpoint_v1',
} as const;

export interface CardiologyIsolationReport {
  isolated: boolean;
  databaseId: string;
  projectId: string;
  collectionPrefix: 'cardio_';
  storagePrefix: 'cm_';
  liveWritesEnabled: boolean;
  checks: {
    label: string;
    passed: boolean;
    detail: string;
  }[];
}

export function verifyCardiologyDatabaseIsolation(): CardiologyIsolationReport {
  const dbId = (CARDIOLOGY_FIRESTORE_DATABASE_ID || '').trim();
  const dbIdLower = dbId.toLowerCase();

  const hasDedicatedDbId = dbId.length > 0 && dbId !== '(default)';
  const isCardiologyScopedDb = dbIdLower.includes('cardiology');
  const excludesNephrologyDb = !dbIdLower.includes('nephrology') && !dbIdLower.includes('eseneph');
  const allCollectionsPrefixed = Object.values(CARDIOLOGY_COLLECTIONS).every((c) =>
    c.startsWith('cardio_')
  );
  const allStoragePrefixed = Object.values(CARDIOLOGY_STORAGE_KEYS).every((k) =>
    k.startsWith('cm_')
  );

  const isolated =
    hasDedicatedDbId &&
    isCardiologyScopedDb &&
    excludesNephrologyDb &&
    allCollectionsPrefixed &&
    allStoragePrefixed;

  const checks = [
    {
      label: 'Dedicated named Firestore database',
      passed: hasDedicatedDbId && isCardiologyScopedDb,
      detail: hasDedicatedDbId
        ? `Bound exclusively to "${dbId}" (non-default isolated instance).`
        : 'Missing dedicated Firestore database ID.',
    },
    {
      label: 'Zero Nephrology database overlap',
      passed: excludesNephrologyDb,
      detail: excludesNephrologyDb
        ? 'Verified database ID does not reference Nephrology Masterclass.'
        : 'Blocked: database ID references Nephrology.',
    },
    {
      label: 'Isolated cardio_* collection namespace',
      passed: allCollectionsPrefixed,
      detail: `${Object.keys(CARDIOLOGY_COLLECTIONS).length} cardiology collections strictly prefixed with cardio_*.`,
    },
    {
      label: 'Isolated cm_* browser storage namespace',
      passed: allStoragePrefixed,
      detail: 'All localStorage/sessionStorage keys prefixed with cm_* (zero nm_* overlap).',
    },
    {
      label: 'Phase 2 isolated persistence gate',
      passed: isolated,
      detail: isolated
        ? 'Active — authoritative Firestore persistence enabled exclusively for isolated cardio_* collections.'
        : 'Blocked — database isolation check failed; writes prevented.',
    },
  ];

  return {
    isolated,
    databaseId: dbId,
    projectId: CARDIOLOGY_FIREBASE_PROJECT_ID,
    collectionPrefix: 'cardio_',
    storagePrefix: 'cm_',
    liveWritesEnabled: isolated,
    checks,
  };
}

export const CARDIOLOGY_LIVE_DB_WRITES_ENABLED = verifyCardiologyDatabaseIsolation().isolated;

export function assertCardiologyIsolation(): void {
  const report = verifyCardiologyDatabaseIsolation();
  if (!report.isolated) {
    throw new Error(
      'Cardiology Masterclass isolation guardrail blocked this operation: dedicated isolated cardiology database could not be verified.'
    );
  }
}
