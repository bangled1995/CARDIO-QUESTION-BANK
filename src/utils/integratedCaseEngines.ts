/**
 * Cardiology Masterclass — Phase 5E: Deterministic Integrated Clinical Case Engines
 *
 * Implements:
 * - Chronological clinical timeline validation (relative labels, zero fabricated dates)
 * - Verified SI <-> Conventional laboratory unit conversions with assay-context guardrails
 * - Investigation selection appropriateness evaluation (distinguishing reasonable alternatives)
 * - Transparent differential diagnosis scoring (never claiming psychological bias measurement)
 * - Strictly stage-gated progressive clinical disclosure projection (zero future-stage leakage)
 * - Clinical reasoning analytics (excluding admin preview/test fixtures, insufficient-data guard)
 * - Deterministic adaptive integrated revision recommender (zero GEMINI_API_KEY dependency)
 */

import type { CardiologyQuestionDifficulty } from '../types/cardiology.ts';
import type {
  ClinicalTimelineEvent,
  DifferentialAssessmentFeedback,
  DifferentialAssessmentSubmission,
  DifferentialDiagnosisOption,
  IntegratedCaseMode,
  IntegratedCaseQuestion,
  IntegratedCaseSessionRecord,
  IntegratedClinicalCase,
  IntegratedCurriculumCategory,
  IntegratedMediaModality,
  IntegratedReasoningAnalyticsSummary,
  IntegratedStageAuthorisedView,
  InvestigationAppropriateness,
  InvestigationChoiceOption,
  LabParameterKey,
  LearnerSafeInvestigationOption,
  LearnerSafeMediaReference,
} from '../types/integratedClinicalCases.ts';
import { sanitizeIntegratedQuestionForLearner } from './integratedCasesGovernance.ts';

/* ============================================================================
 * 1. CHRONOLOGICAL CLINICAL TIMELINE VALIDATION
 * ========================================================================== */

const CALENDAR_DATE_PATTERN =
  /\b(19\d{2}|20\d{2})[-/]\d{1,2}[-/]\d{1,2}\b|\b\d{1,2}\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(19|20)\d{2}\b/i;

export function validateClinicalTimelineConsistency(
  timeline: ClinicalTimelineEvent[],
  totalStages: number,
  isConstructedCase: boolean
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!Array.isArray(timeline) || timeline.length === 0) {
    return { valid: false, errors: ['Clinical timeline cannot be empty.'] };
  }

  let prevOrder = -1;
  let prevElapsed = -1;
  let prevStage = 1;

  for (const ev of timeline) {
    if (ev.orderIndex <= prevOrder) {
      errors.push(`Timeline event "${ev.id}" orderIndex (${ev.orderIndex}) is not strictly increasing.`);
    }
    if (ev.elapsedMinutes < prevElapsed) {
      errors.push(
        `Timeline event "${ev.id}" elapsedMinutes (${ev.elapsedMinutes}) regresses chronologically (< ${prevElapsed}).`
      );
    }
    if (ev.stageUnlocked < 1 || ev.stageUnlocked > totalStages) {
      errors.push(
        `Timeline event "${ev.id}" stageUnlocked (${ev.stageUnlocked}) outside 1..${totalStages}.`
      );
    }
    if (ev.stageUnlocked < prevStage) {
      errors.push(
        `Timeline event "${ev.id}" stageUnlocked (${ev.stageUnlocked}) regresses below earlier event stage ${prevStage}.`
      );
    }
    if (isConstructedCase && CALENDAR_DATE_PATTERN.test(ev.relativeTimeLabel)) {
      errors.push(
        `Constructed case timeline event "${ev.id}" must use relative time labels, not fabricated calendar dates ("${ev.relativeTimeLabel}").`
      );
    }
    prevOrder = ev.orderIndex;
    prevElapsed = ev.elapsedMinutes;
    prevStage = ev.stageUnlocked;
  }

  return { valid: errors.length === 0, errors };
}

/* ============================================================================
 * 2. SI <-> CONVENTIONAL LABORATORY UNIT CONVERSIONS (VERIFIED FACTORS)
 * ========================================================================== */

export interface LabUnitConversionSpec {
  parameter: LabParameterKey;
  siUnit: string;
  conventionalUnit: string;
  /** conventional = si * factorToConventional */
  factorToConventional: number;
  decimalsSi: number;
  decimalsConv: number;
  clinicalCaveat: string;
}

export const LAB_UNIT_CONVERSION_SPECS: Partial<Record<LabParameterKey, LabUnitConversionSpec>> = {
  creatinine: {
    parameter: 'creatinine',
    siUnit: 'µmol/L',
    conventionalUnit: 'mg/dL',
    factorToConventional: 1 / 88.4,
    decimalsSi: 0,
    decimalsConv: 2,
    clinicalCaveat: 'Interpret alongside baseline creatinine, eGFR (CKD-EPI 2021), and volume status.',
  },
  ldl_cholesterol: {
    parameter: 'ldl_cholesterol',
    siUnit: 'mmol/L',
    conventionalUnit: 'mg/dL',
    factorToConventional: 38.67,
    decimalsSi: 2,
    decimalsConv: 0,
    clinicalCaveat: 'LDL-C targets depend on cardiovascular risk category and ESC vs ACC/AHA framework.',
  },
  haemoglobin: {
    parameter: 'haemoglobin',
    siUnit: 'g/L',
    conventionalUnit: 'g/dL',
    factorToConventional: 0.1,
    decimalsSi: 0,
    decimalsConv: 1,
    clinicalCaveat: 'Reference limits vary by sex, altitude, and laboratory platform.',
  },
  bilirubin: {
    parameter: 'bilirubin',
    siUnit: 'µmol/L',
    conventionalUnit: 'mg/dL',
    factorToConventional: 1 / 17.1,
    decimalsSi: 0,
    decimalsConv: 2,
    clinicalCaveat: 'Cholestatic or congestive bilirubin elevation tracks central venous pressure in right heart failure.',
  },
  hs_troponin_i: {
    parameter: 'hs_troponin_i',
    siUnit: 'ng/L',
    conventionalUnit: 'pg/mL',
    factorToConventional: 1,
    decimalsSi: 0,
    decimalsConv: 0,
    clinicalCaveat:
      'Assay-specific sex-adjusted 99th percentile URL and dynamic rise/fall (0h/1h or 0h/2h) are mandatory — NEVER diagnose myocardial infarction from an isolated elevated troponin without acute ischaemic context.',
  },
  hs_troponin_t: {
    parameter: 'hs_troponin_t',
    siUnit: 'ng/L',
    conventionalUnit: 'pg/mL',
    factorToConventional: 1,
    decimalsSi: 0,
    decimalsConv: 0,
    clinicalCaveat:
      'Assay-specific 99th percentile URL (commonly ~14 ng/L on Roche Elecsys hs-cTnT) and serial delta are required; chronic renal/myopathic elevation represents myocardial injury, not necessarily Type 1 MI.',
  },
  nt_probnp: {
    parameter: 'nt_probnp',
    siUnit: 'ng/L',
    conventionalUnit: 'pg/mL',
    factorToConventional: 1,
    decimalsSi: 0,
    decimalsConv: 0,
    clinicalCaveat: 'Age-, AF-, obesity- (lower values), and CKD-adjusted thresholds apply; assay-dependent.',
  },
  lactate: {
    parameter: 'lactate',
    siUnit: 'mmol/L',
    conventionalUnit: 'mg/dL',
    factorToConventional: 9.01,
    decimalsSi: 1,
    decimalsConv: 1,
    clinicalCaveat: 'Serial lactate clearance (<2 mmol/L trend) reflects tissue perfusion response in shock.',
  },
  abg_pao2: {
    parameter: 'abg_pao2',
    siUnit: 'kPa',
    conventionalUnit: 'mmHg',
    factorToConventional: 7.5006,
    decimalsSi: 1,
    decimalsConv: 0,
    clinicalCaveat: 'Always interpret PaO2 relative to inspired oxygen fraction (FiO2).',
  },
  abg_paco2: {
    parameter: 'abg_paco2',
    siUnit: 'kPa',
    conventionalUnit: 'mmHg',
    factorToConventional: 7.5006,
    decimalsSi: 1,
    decimalsConv: 0,
    clinicalCaveat: 'Interpret PaCO2 with pH and HCO3- for acute vs compensated respiratory/metabolic status.',
  },
};

export function convertLabValueSiToConventional(
  parameter: LabParameterKey,
  siValue: number
): number {
  const spec = LAB_UNIT_CONVERSION_SPECS[parameter];
  if (!spec) return siValue;
  return Number((siValue * spec.factorToConventional).toFixed(spec.decimalsConv));
}

export function convertLabValueConventionalToSi(
  parameter: LabParameterKey,
  conventionalValue: number
): number {
  const spec = LAB_UNIT_CONVERSION_SPECS[parameter];
  if (!spec) return conventionalValue;
  return Number((conventionalValue / spec.factorToConventional).toFixed(spec.decimalsSi));
}

/* ============================================================================
 * 3. INVESTIGATION SELECTION LABORATORY SCORING ENGINE
 * ========================================================================== */

export interface InvestigationSelectionEvaluation {
  scorePct: number;
  appropriateFirstLineChosen: number;
  appropriateFirstLineTotal: number;
  reasonableAlternativesChosen: number;
  unnecessaryChosen: number;
  prematureChosen: number;
  unsafeChosen: number;
  summaryFeedback: string;
  itemFeedback: Array<{
    id: string;
    label: string;
    appropriateness: InvestigationAppropriateness;
    pointsDelta: number;
    educationalFeedback: string;
    revealedResultSummary: string;
    guidelineReferenceIds: string[];
  }>;
}

export function evaluateInvestigationSelections(
  selectedIds: string[],
  stageOptions: InvestigationChoiceOption[]
): InvestigationSelectionEvaluation {
  const uniqueSelected = Array.from(new Set(selectedIds));
  const byId = new Map(stageOptions.map((o) => [o.id, o]));

  const firstLineTotal = stageOptions.filter(
    (o) => o.appropriateness === 'appropriate_first_line'
  ).length;

  let firstLineChosen = 0;
  let reasonableChosen = 0;
  let unnecessaryChosen = 0;
  let prematureChosen = 0;
  let unsafeChosen = 0;
  let rawPoints = 0;
  const maxPoints = Math.max(1, firstLineTotal * 20);

  const itemFeedback: InvestigationSelectionEvaluation['itemFeedback'] = [];

  for (const id of uniqueSelected) {
    const opt = byId.get(id);
    if (!opt) continue;
    let delta = 0;
    switch (opt.appropriateness) {
      case 'appropriate_first_line':
        firstLineChosen++;
        delta = 20;
        break;
      case 'reasonable_alternative':
        // Explicitly NOT treated as incorrect — modest neutral/positive credit with context
        reasonableChosen++;
        delta = 5;
        break;
      case 'unnecessary_low_yield':
        unnecessaryChosen++;
        delta = -5;
        break;
      case 'premature_wrong_stage':
        prematureChosen++;
        delta = -8;
        break;
      case 'potentially_unsafe_or_delays_care':
        unsafeChosen++;
        delta = -20;
        break;
    }
    rawPoints += delta;
    itemFeedback.push({
      id: opt.id,
      label: opt.label,
      appropriateness: opt.appropriateness,
      pointsDelta: delta,
      educationalFeedback: opt.educationalFeedback,
      revealedResultSummary: opt.revealedResultSummary,
      guidelineReferenceIds: opt.guidelineReferenceIds,
    });
  }

  const boundedPct = Math.max(0, Math.min(100, Math.round((rawPoints / maxPoints) * 100)));

  let summaryFeedback: string;
  if (unsafeChosen > 0) {
    summaryFeedback =
      'Caution: One or more selected investigations are potentially unsafe or would delay time-critical stabilisation/reperfusion. Review immediate clinical priorities first.';
  } else if (firstLineChosen === firstLineTotal && prematureChosen === 0 && unnecessaryChosen === 0) {
    summaryFeedback =
      'Strong diagnostic stewardship: all essential first-line investigations for this clinical stage were chosen without premature or low-yield testing.';
  } else if (firstLineChosen >= Math.max(1, Math.ceil(firstLineTotal * 0.6))) {
    summaryFeedback =
      reasonableChosen > 0
        ? 'Solid core work-up with reasonable alternative testing selected; review the clinical context comparing first-line versus alternative pathways.'
        : 'Core investigations identified; review any missed first-line or premature selections for this clinical stage.';
  } else {
    summaryFeedback =
      'Key first-line investigations for this stage were missed. Review immediate diagnostic yield, safety, and urgency before escalating.';
  }

  return {
    scorePct: boundedPct,
    appropriateFirstLineChosen: firstLineChosen,
    appropriateFirstLineTotal: firstLineTotal,
    reasonableAlternativesChosen: reasonableChosen,
    unnecessaryChosen,
    prematureChosen,
    unsafeChosen,
    summaryFeedback,
    itemFeedback,
  };
}

/* ============================================================================
 * 4. DIFFERENTIAL DIAGNOSIS LABORATORY (TRANSPARENT RULE-BASED SCORING)
 * ========================================================================== */

export function evaluateDifferentialDiagnosis(
  submission: DifferentialAssessmentSubmission,
  options: DifferentialDiagnosisOption[]
): DifferentialAssessmentFeedback {
  const rankedIds = Array.from(new Set(submission.rankedIds)).filter((id) =>
    options.some((o) => o.id === id)
  );
  const rankMap = new Map<string, number>();
  rankedIds.forEach((id, idx) => rankMap.set(id, idx + 1));

  const primary = options.filter((o) => o.tier === 'primary_working');
  const highRisk = options.filter((o) => o.tier === 'important_high_risk_alternative');
  const distractors = options.filter((o) => o.tier === 'unlikely_distractor');

  let score = 0;

  // 1. Primary diagnosis accuracy (max 45 pts)
  const topRankId = rankedIds[0];
  const primaryInTop1 = primary.some((p) => p.id === topRankId);
  const primaryInTop3 = primary.some((p) => {
    const r = rankMap.get(p.id);
    return r !== undefined && r <= 3;
  });
  if (primaryInTop1) score += 45;
  else if (primaryInTop3) score += 28;

  // 2. High-risk alternative coverage (max 35 pts)
  const highRiskCovered = highRisk.filter((h) => rankMap.has(h.id)).length;
  const highRiskScore =
    highRisk.length === 0 ? 35 : Math.round((highRiskCovered / highRisk.length) * 35);
  score += highRiskScore;

  // 3. Appropriate breadth & avoidance of distractors (max 20 pts)
  const distractorsPicked = distractors.filter((d) => rankMap.has(d.id)).length;
  const breadthOk = rankedIds.length >= 2 && rankedIds.length <= 5;
  if (breadthOk) score += 20;
  else if (rankedIds.length === 1) score += 6;
  else if (rankedIds.length > 5) score += 10;
  score = Math.max(0, Math.min(100, score - distractorsPicked * 10));

  const diagnosticAccuracy: DifferentialAssessmentFeedback['diagnosticAccuracy'] =
    score >= 80 ? 'High' : score >= 55 ? 'Moderate' : 'Needs Refinement';

  const prematureClosureWarning =
    rankedIds.length <= 1
      ? 'Only one diagnosis was selected — in early clinical stages, maintain at least 2–4 ranked possibilities to avoid prematurely closing before definitive investigations return.'
      : null;

  const anchoringObservation =
    !primaryInTop1 && distractorsPicked > 0
      ? 'Review whether an isolated feature pulled attention away from the unifying cardiovascular syndrome; re-weigh both supporting and conflicting findings.'
      : null;

  const highRiskCoverageFeedback =
    highRisk.length === 0
      ? 'No additional emergent life-threatening mimics flagged for this stage.'
      : highRiskCovered === highRisk.length
      ? `All ${highRisk.length} high-risk alternative diagnoses were appropriately considered.`
      : `${highRiskCovered} of ${highRisk.length} high-risk alternatives were included. Ensure critical must-not-miss diagnoses (${highRisk
          .filter((h) => !rankMap.has(h.id))
          .map((h) => h.label)
          .join('; ')}) remain actively evaluated until excluded.`;

  const breadthFeedback =
    rankedIds.length < 2
      ? 'Differential list is too narrow for an evolving clinical presentation.'
      : rankedIds.length > 5
      ? 'Differential list is broad (>5 items); prioritise the highest-probability and highest-risk possibilities.'
      : `Well-calibrated working differential breadth (${rankedIds.length} ranked hypotheses).`;

  return {
    scorePct: score,
    diagnosticAccuracy,
    breadthFeedback,
    highRiskCoverageFeedback,
    prematureClosureWarning,
    anchoringObservation,
    reassessmentGuidance:
      'Re-rank your working diagnosis explicitly after each new investigation stage — update probability upward for concordant findings and downward when objective tests conflict.',
    itemBreakdown: options.map((opt) => ({
      id: opt.id,
      label: opt.label,
      expectedTier: opt.tier,
      learnerRank: rankMap.get(opt.id) ?? null,
      rationale: opt.rationale,
      supportingFindings: opt.supportingFindings,
      conflictingFindings: opt.conflictingFindings,
      missingInformationNeeded: opt.missingInformationNeeded,
    })),
    scoringDisclosure:
      'Transparent predefined rubric (Primary diagnosis placement 45%, High-risk alternative coverage 35%, Appropriate breadth & distractor avoidance 20%). Educational feedback only — does NOT directly measure psychological cognitive bias from a single response.',
  };
}

/* ============================================================================
 * 5. STAGE-GATED PROGRESSIVE DISCLOSURE PROJECTION (ZERO FUTURE LEAKAGE)
 * ========================================================================== */

export function buildAuthorisedStageView(params: {
  caseRecord: IntegratedClinicalCase;
  linkedQuestions: IntegratedCaseQuestion[];
  session: IntegratedCaseSessionRecord;
}): IntegratedStageAuthorisedView {
  const { caseRecord, linkedQuestions, session } = params;
  const maxStage =
    session.mode === 'admin_preview'
      ? caseRecord.stages.length
      : Math.max(1, Math.min(session.currentAuthorisedStage, caseRecord.stages.length));

  const isExamMode = session.mode === 'examination';
  const showFinalSummary = session.completed || session.mode === 'admin_preview';

  // Strictly slice stages 1..maxStage and strip guidedHint in examination mode
  const unlockedStages = caseRecord.stages
    .filter((s) => s.stageNumber <= maxStage)
    .map((s) => {
      if (isExamMode) {
        const { guidedHint: _removed, ...rest } = s;
        return rest;
      }
      return { ...s };
    });

  // Strictly slice timeline, vitals, labs, and media to stageUnlocked <= maxStage
  const unlockedTimeline = caseRecord.timeline.filter((ev) => ev.stageUnlocked <= maxStage);
  const unlockedVitals = caseRecord.serialVitals.filter((v) => v.stageUnlocked <= maxStage);
  const unlockedLabs = caseRecord.serialLabs.filter((l) => l.stageUnlocked <= maxStage);

  const unlockedMedia: LearnerSafeMediaReference[] = caseRecord.mediaReferences
    .filter((m) => m.stageUnlocked <= maxStage)
    .map((m) => ({
      refId: m.refId,
      modality: m.modality,
      sourceCaseId: m.sourceCaseId,
      sourceAssetId: m.sourceAssetId,
      schematicWaveformId: m.schematicWaveformId,
      stageUnlocked: m.stageUnlocked,
      learnerSafeLabel: m.learnerSafeLabel,
      samePatientVerified: m.samePatientVerified,
      illustrativeOnly: m.illustrativeOnly,
      calibrationWarning: m.calibrationWarning,
    }));

  const availableInvestigations: LearnerSafeInvestigationOption[] = caseRecord.investigationChoices
    .filter((inv) => inv.stageAvailableFrom <= maxStage)
    .map((inv) => ({
      id: inv.id,
      type: inv.type,
      label: inv.label,
      stageAvailableFrom: inv.stageAvailableFrom,
      urgency: inv.urgency,
      clinicalIndication: inv.clinicalIndication,
      expectedDiagnosticContribution: inv.expectedDiagnosticContribution,
      limitations: inv.limitations,
      contraindications: inv.contraindications,
    }));

  const invById = new Map(caseRecord.investigationChoices.map((i) => [i.id, i]));
  const revealedInvestigationResults = session.orderedInvestigationIds
    .map((id) => invById.get(id))
    .filter((inv): inv is InvestigationChoiceOption => Boolean(inv && inv.stageAvailableFrom <= maxStage))
    .map((inv) => ({
      investigationId: inv.id,
      label: inv.label,
      revealedResultSummary: inv.revealedResultSummary,
      // In exam mode, do NOT reveal appropriateness/feedback until case completion
      appropriateness: !isExamMode || session.completed ? inv.appropriateness : undefined,
      educationalFeedback: !isExamMode || session.completed ? inv.educationalFeedback : undefined,
      guidelineReferenceIds: !isExamMode || session.completed ? inv.guidelineReferenceIds : undefined,
    }));

  const differentialOptions = caseRecord.differentialOptions.map((d) => ({
    id: d.id,
    label: d.label,
  }));

  // Strictly slice questions to stageNumber <= maxStage & strip all protected answer fields
  const unlockedQuestions = linkedQuestions
    .filter((q) => q.stageNumber <= maxStage)
    .sort((a, b) => a.stageNumber - b.stageNumber || a.decisionPointOrder - b.decisionPointOrder)
    .map((q) => sanitizeIntegratedQuestionForLearner(q));

  // Only reveal Heart Team panel once a stage with includesHeartTeamReview is unlocked
  const heartTeamUnlocked =
    Boolean(caseRecord.heartTeamPanel) &&
    unlockedStages.some((s) => s.includesHeartTeamReview === true);

  return {
    sessionId: session.sessionId,
    caseId: caseRecord.id,
    caseCode: caseRecord.caseCode,
    caseVersion: session.frozenCaseVersion,
    mode: session.mode,
    authenticityType: caseRecord.authenticityType,
    scenarioDisclosure: caseRecord.scenarioDisclosure,
    learnerSafeTitle: caseRecord.learnerSafeTitle,
    curriculumCategory: caseRecord.curriculumCategory,
    difficulty: caseRecord.difficulty,
    currentAuthorisedStage: maxStage,
    totalStages: caseRecord.stages.length,
    completed: session.completed,
    deadlineIso: session.deadlineIso,
    unlockedStages,
    unlockedTimeline,
    unlockedVitals,
    unlockedLabs,
    unlockedMedia,
    availableInvestigations,
    revealedInvestigationResults,
    differentialOptions,
    unlockedQuestions,
    submittedQuestionIds: Object.keys(session.submittedAnswers),
    recommendedCalculatorIds: caseRecord.recommendedCalculatorIds,
    heartTeamPanel: heartTeamUnlocked ? caseRecord.heartTeamPanel : undefined,
    finalSummary: showFinalSummary
      ? {
          diagnosticTitle: caseRecord.diagnosticTitle,
          managementDecisionsSummary: caseRecord.managementDecisionsSummary,
          followUpFindings: caseRecord.followUpFindings,
          clinicalOutcome: caseRecord.clinicalOutcome,
          discordanceExplanation: caseRecord.discordanceExplanation,
          guidelineReferenceIds: caseRecord.guidelineReferenceIds,
          guidelineComparisonIds: caseRecord.guidelineComparisonIds,
          studyReferenceIds: caseRecord.studyReferenceIds,
        }
      : undefined,
  };
}

/* ============================================================================
 * 6. CLINICAL REASONING ANALYTICS & DETERMINISTIC ADAPTIVE REVISION
 * ========================================================================== */

const MIN_REQUIRED_QUESTION_SAMPLES = 4;

function pct(correct: number, total: number): number | null {
  if (total <= 0) return null;
  return Math.round((correct / total) * 100);
}

export function computeIntegratedReasoningAnalytics(params: {
  sessions: IntegratedCaseSessionRecord[];
  casesById: Map<string, IntegratedClinicalCase>;
  questionsById: Map<string, IntegratedCaseQuestion>;
}): IntegratedReasoningAnalyticsSummary {
  const { sessions, casesById, questionsById } = params;

  const excludedAdminPreviewSessions = sessions.filter(
    (s) => s.isAdminPreview || s.excludedFromLearnerAnalytics || s.mode === 'admin_preview'
  ).length;

  // Strictly exclude admin preview, test fixtures, and unsubmitted sessions
  const eligibleSessions = sessions.filter(
    (s) =>
      !s.isAdminPreview &&
      !s.excludedFromLearnerAnalytics &&
      s.mode !== 'admin_preview' &&
      Object.keys(s.submittedAnswers).length > 0
  );

  let totalQuestions = 0;
  let initialDiagCorrect = 0;
  let initialDiagTotal = 0;
  let synthCorrect = 0;
  let synthTotal = 0;
  let mgmtCorrect = 0;
  let mgmtTotal = 0;
  let emergencyCorrect = 0;
  let emergencyTotal = 0;

  let invScoreSum = 0;
  let invScoreCount = 0;
  let diffScoreSum = 0;
  let diffScoreCount = 0;

  const modalityBuckets: Record<
    IntegratedMediaModality | 'clinical_synthesis',
    { correct: number; total: number }
  > = {
    ecg: { correct: 0, total: 0 },
    echo: { correct: 0, total: 0 },
    angiography: { correct: 0, total: 0 },
    cmr: { correct: 0, total: 0 },
    ct: { correct: 0, total: 0 },
    haemodynamics: { correct: 0, total: 0 },
    haemodynamics_schematic: { correct: 0, total: 0 },
    clinical_synthesis: { correct: 0, total: 0 },
  };

  const stageBuckets = new Map<number, { correct: number; total: number }>();
  const domainBuckets = new Map<IntegratedCurriculumCategory, { correct: number; total: number }>();
  const diffBuckets: Record<CardiologyQuestionDifficulty, { correct: number; total: number }> = {
    Foundation: { correct: 0, total: 0 },
    Advanced: { correct: 0, total: 0 },
    'Specialist / Board Examination': { correct: 0, total: 0 },
  };
  const confBuckets: Record<'low' | 'moderate' | 'high', { correct: number; total: number }> = {
    low: { correct: 0, total: 0 },
    moderate: { correct: 0, total: 0 },
    high: { correct: 0, total: 0 },
  };

  let completedSessions = 0;
  let completionDurationSumSec = 0;

  for (const s of eligibleSessions) {
    const c = casesById.get(s.caseId);
    if (!c) continue;

    if (s.completed) {
      completedSessions++;
      if (s.completedAtIso) {
        const dt = Math.max(
          1,
          Math.round((new Date(s.completedAtIso).getTime() - new Date(s.startedAtIso).getTime()) / 1000)
        );
        completionDurationSumSec += dt;
      }
    }

    // Score ordered investigations if any
    if (s.orderedInvestigationIds.length > 0 && c.investigationChoices.length > 0) {
      const invEval = evaluateInvestigationSelections(
        s.orderedInvestigationIds,
        c.investigationChoices
      );
      invScoreSum += invEval.scorePct;
      invScoreCount++;
    }

    // Score differential submissions if any
    for (const sub of Object.values(s.differentialSubmissionsByStage)) {
      if (sub.rankedIds.length > 0 && c.differentialOptions.length > 0) {
        const dEval = evaluateDifferentialDiagnosis(sub, c.differentialOptions);
        diffScoreSum += dEval.scorePct;
        diffScoreCount++;
      }
    }

    for (const [qid, ans] of Object.entries(s.submittedAnswers)) {
      const q = questionsById.get(qid);
      // Exclude incomplete templates from learner analytics (Section 30)
      if (!q || q.draftCompletenessStatus !== 'complete_draft') continue;

      totalQuestions++;
      const ok = ans.isCorrect ? 1 : 0;

      if (ans.decisionPointType === 'initial_diagnosis_or_differential') {
        initialDiagTotal++;
        initialDiagCorrect += ok;
      } else if (ans.decisionPointType === 'advanced_reasoning_or_haemodynamics') {
        synthTotal++;
        synthCorrect += ok;
      } else if (ans.decisionPointType === 'management_intervention_or_followup') {
        mgmtTotal++;
        mgmtCorrect += ok;
      }

      if (c.isAcuteScenario) {
        emergencyTotal++;
        emergencyCorrect += ok;
      }

      const mod = modalityBuckets[ans.primaryModalityTested];
      if (mod) {
        mod.total++;
        mod.correct += ok;
      }

      const st = stageBuckets.get(ans.stageNumber) || { correct: 0, total: 0 };
      st.total++;
      st.correct += ok;
      stageBuckets.set(ans.stageNumber, st);

      const dom = domainBuckets.get(q.curriculumCategory) || { correct: 0, total: 0 };
      dom.total++;
      dom.correct += ok;
      domainBuckets.set(q.curriculumCategory, dom);

      diffBuckets[q.difficulty].total++;
      diffBuckets[q.difficulty].correct += ok;

      if (ans.confidenceLevel) {
        confBuckets[ans.confidenceLevel].total++;
        confBuckets[ans.confidenceLevel].correct += ok;
      }
    }
  }

  const sufficientData = totalQuestions >= MIN_REQUIRED_QUESTION_SAMPLES;

  const modalityAccuracy = Object.fromEntries(
    Object.entries(modalityBuckets).map(([k, v]) => [
      k,
      { attempts: v.total, accuracyPct: sufficientData ? pct(v.correct, v.total) : null },
    ])
  ) as IntegratedReasoningAnalyticsSummary['modalityAccuracy'];

  const byDomain = Array.from(domainBuckets.entries()).map(([domain, v]) => ({
    domain,
    attempts: v.total,
    accuracyPct: sufficientData ? pct(v.correct, v.total) : null,
  }));

  const repeatedErrorPatterns: string[] = [];
  const adaptiveRecommendations: IntegratedReasoningAnalyticsSummary['adaptiveRecommendations'] = [];

  if (sufficientData) {
    if (invScoreCount > 0 && Math.round(invScoreSum / invScoreCount) < 70) {
      repeatedErrorPatterns.push(
        'Investigation stewardship accuracy below 70% — review first-line vs premature/unsafe test sequencing.'
      );
      adaptiveRecommendations.push({
        priority: 'High',
        area: 'Investigation Selection & Diagnostic Stewardship',
        rationale: `Average investigation selection score is ${Math.round(invScoreSum / invScoreCount)}%.`,
        recommendedGuidelineIds: ['esc-2023-acs', 'esc-2024-ccs'],
        recommendedStudyIds: ['study-scot-heart-5yr', 'trial-fame-2'],
        recommendedModalityModule: 'cases',
      });
    }

    for (const d of byDomain) {
      if (d.attempts >= 2 && d.accuracyPct !== null && d.accuracyPct < 70) {
        repeatedErrorPatterns.push(`Repeated errors in "${d.domain}" (${d.accuracyPct}% across ${d.attempts} items).`);
        adaptiveRecommendations.push({
          priority: d.accuracyPct < 50 ? 'High' : 'Medium',
          area: d.domain,
          rationale: `Current accuracy is ${d.accuracyPct}% (${d.attempts} attempted questions). Focus on published guideline pathways and modality review.`,
          recommendedGuidelineIds:
            d.domain === 'Pulmonary hypertension and RV failure'
              ? ['esc-ers-2022-ph', 'wsph-2024-ph-definition-classification']
              : d.domain === 'Valvular heart disease'
              ? ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd']
              : d.domain === 'Heart failure and cardiomyopathies'
              ? ['esc-2023-hf-update', 'aha-acc-hfsa-2022-hf']
              : ['esc-2023-acs', 'acc-aha-2025-acs'],
          recommendedStudyIds:
            d.domain === 'Valvular heart disease'
              ? ['trial-partner-3', 'trial-coapt']
              : d.domain === 'Heart failure and cardiomyopathies'
              ? ['trial-dapa-hf', 'trial-emperor-preserved']
              : ['trial-complete', 'trial-ischemia'],
        });
      }
    }

    const modMap: Array<[IntegratedMediaModality, string]> = [
      ['ecg', 'ecg'],
      ['echo', 'echo'],
      ['angiography', 'angiography'],
      ['cmr', 'cmr'],
      ['ct', 'ct'],
      ['haemodynamics', 'haemodynamics'],
    ];
    for (const [mKey, moduleId] of modMap) {
      const m = modalityAccuracy[mKey];
      if (m.attempts >= 2 && m.accuracyPct !== null && m.accuracyPct < 70) {
        adaptiveRecommendations.push({
          priority: 'Medium',
          area: `${mKey.toUpperCase()} Modality Interpretation`,
          rationale: `Accuracy on ${mKey.toUpperCase()}-linked integrated decisions is ${m.accuracyPct}%.`,
          recommendedGuidelineIds: [],
          recommendedStudyIds: [],
          recommendedModalityModule: moduleId,
        });
      }
    }
  }

  return {
    sampleSizeSessions: eligibleSessions.length,
    sampleSizeQuestions: totalQuestions,
    sufficientData,
    minimumRequiredSamples: MIN_REQUIRED_QUESTION_SAMPLES,
    excludedAdminPreviewSessions,
    initialDiagnosticAccuracyPct: sufficientData ? pct(initialDiagCorrect, initialDiagTotal) : null,
    differentialPerformancePct:
      sufficientData && diffScoreCount > 0 ? Math.round(diffScoreSum / diffScoreCount) : null,
    investigationSelectionAccuracyPct:
      sufficientData && invScoreCount > 0 ? Math.round(invScoreSum / invScoreCount) : null,
    modalityAccuracy,
    clinicalSynthesisAccuracyPct: sufficientData ? pct(synthCorrect, synthTotal) : null,
    managementDecisionAccuracyPct: sufficientData ? pct(mgmtCorrect, mgmtTotal) : null,
    emergencyPrioritisationAccuracyPct: sufficientData
      ? pct(emergencyCorrect, emergencyTotal)
      : null,
    guidelineApplicationAccuracyPct: sufficientData
      ? pct(mgmtCorrect + synthCorrect, mgmtTotal + synthTotal)
      : null,
    caseCompletionRatePct:
      eligibleSessions.length > 0 ? pct(completedSessions, eligibleSessions.length) : null,
    averageCaseCompletionSec:
      completedSessions > 0 ? Math.round(completionDurationSumSec / completedSessions) : null,
    stagePerformance: Array.from(stageBuckets.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([stageNumber, v]) => ({
        stageNumber,
        attempts: v.total,
        accuracyPct: sufficientData ? pct(v.correct, v.total) : null,
      })),
    confidenceVsAccuracy: {
      low: { attempts: confBuckets.low.total, accuracyPct: sufficientData ? pct(confBuckets.low.correct, confBuckets.low.total) : null },
      moderate: {
        attempts: confBuckets.moderate.total,
        accuracyPct: sufficientData ? pct(confBuckets.moderate.correct, confBuckets.moderate.total) : null,
      },
      high: { attempts: confBuckets.high.total, accuracyPct: sufficientData ? pct(confBuckets.high.correct, confBuckets.high.total) : null },
    },
    byDomain,
    byDifficulty: {
      Foundation: {
        attempts: diffBuckets.Foundation.total,
        accuracyPct: sufficientData ? pct(diffBuckets.Foundation.correct, diffBuckets.Foundation.total) : null,
      },
      Advanced: {
        attempts: diffBuckets.Advanced.total,
        accuracyPct: sufficientData ? pct(diffBuckets.Advanced.correct, diffBuckets.Advanced.total) : null,
      },
      'Specialist / Board Examination': {
        attempts: diffBuckets['Specialist / Board Examination'].total,
        accuracyPct: sufficientData
          ? pct(
              diffBuckets['Specialist / Board Examination'].correct,
              diffBuckets['Specialist / Board Examination'].total
            )
          : null,
      },
    },
    repeatedErrorPatterns,
    adaptiveRecommendations,
  };
}
