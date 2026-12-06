import { CARDIOLOGY_GUIDELINE_BY_ID } from '../data/cardiologyGuidelinesRegistry';
import { ECHO_GUIDELINE_LINKAGE } from '../data/echoCurriculum';
import type { CardiologyQuestionAttempt } from '../types/cardiology';
import {
  ECHO_200_CURRICULUM_CATEGORIES,
  type EchoCurriculumCategory200,
  type EchoHaemodynamicCalculationEngineId,
  type EchoQuestionDomain,
} from '../types/echoQuestions';
import type {
  EchoAdaptiveQuestionPriority,
  EchoAdaptiveRevisionSummary,
  EchoAnalyticsSummary,
} from '../types/echoExamination';

/**
 * Cardiology Masterclass — Phase 4E Deterministic Adaptive Echo Revision Engine (Section 23)
 *
 * - Zero AI dependency.
 * - Explicitly distinguishes lack of exposure from poor performance.
 * - Enforces unique clinical recording selection across the recommended queue.
 * - Explains WHY every question, exam, calculation, case, guideline, and flashcard was chosen.
 */

export interface AdaptiveEchoQuestionCandidate {
  id: string;
  learnerSafeCode: string;
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: EchoCurriculumCategory200;
  linkedEchoCaseId: string | null;
  linkedEchoCaseCode: string | null;
  imagingViews?: string[];
  estimatedTimeSec?: number;
  calculationEngineId?: EchoHaemodynamicCalculationEngineId;
  guidelineIds?: string[];
}

const CALC_ENGINE_LABELS: Record<EchoHaemodynamicCalculationEngineId, string> = {
  lv_ef_volumes: 'LVEF & Ventricular Volumes',
  simpson_biplane_principles: "Simpson's Biplane Quantification",
  lv_mass_geometry: 'LV Mass Index & RWT Geometry',
  la_volume_indexing: 'LA Volume Indexing (LAVI)',
  rv_fac_tapse: 'RV FAC, TAPSE & RV-PA Coupling',
  lvot_sv_co: 'LVOT Stroke Volume & Cardiac Output',
  ava_dvi: 'Aortic Valve Area (Continuity) & DVI',
  discordant_lflg_as: 'Discordant Low-Flow Low-Gradient AS',
  mva_pht: 'Mitral Valve Area (PHT / Continuity)',
  pisa_eroa: 'PISA & EROA Regurgitation Quantification',
  regurg_vol_fraction: 'Regurgitant Volume & Fraction',
  rvsp_pulmonary_pressure: 'RVSP / PASP & Pulmonary Pressure',
  diastolic_filling_pressure: '2025 ASE Diastolic Filling Pressure',
  gls_relative_change: 'GLS Relative Change & Strain',
};

const OVERDUE_MS_DEFAULT = 5 * 86_400_000;

export function buildEchoAdaptiveRevisionPlan(params: {
  eligibleQuestions: AdaptiveEchoQuestionCandidate[];
  attemptsByQuestionId: Record<string, CardiologyQuestionAttempt>;
  analytics: EchoAnalyticsSummary;
  nowMs?: number;
  maxQueueSize?: number;
}): EchoAdaptiveRevisionSummary {
  const {
    eligibleQuestions,
    attemptsByQuestionId,
    analytics,
    nowMs = Date.now(),
    maxQueueSize = 15,
  } = params;

  // Separate weak performance categories (<70% with >=1 attempt) from unexposed categories (0 attempts)
  const weakCategories: EchoAdaptiveRevisionSummary['weakCategories'] = [];
  const unexposedCategories: EchoAdaptiveRevisionSummary['unexposedCategories'] = [];

  for (const row of analytics.byCurriculumCategory) {
    const availInCat = eligibleQuestions.filter(
      (q) => q.echoCurriculumCategory === row.category
    ).length;
    if (row.slice.attempted === 0) {
      unexposedCategories.push({
        category: row.category,
        availableCount: availInCat,
        reason: `Lack of exposure: 0 genuine learner attempts recorded in ${row.category} (${availInCat} eligible item${availInCat === 1 ? '' : 's'} currently available).`,
      });
    } else if (row.slice.accuracyPct !== null && row.slice.accuracyPct < 70) {
      weakCategories.push({
        category: row.category,
        accuracyPct: row.slice.accuracyPct,
        attempted: row.slice.attempted,
        reason: `Poor performance: ${row.slice.correct}/${row.slice.attempted} (${row.slice.accuracyPct}%) accuracy in ${row.category}.`,
      });
    }
  }
  weakCategories.sort((a, b) => a.accuracyPct - b.accuracyPct);

  const weakCategorySet = new Set(weakCategories.map((w) => w.category));
  const unexposedCategorySet = new Set(unexposedCategories.map((u) => u.category));

  // Weak imaging views (<70% accuracy among attempted views)
  const weakImagingViews = analytics.byImagingView
    .filter((v) => v.slice.attempted > 0 && (v.slice.accuracyPct ?? 100) < 70)
    .map((v) => ({
      view: v.view,
      accuracyPct: v.slice.accuracyPct ?? 0,
      attempted: v.slice.attempted,
      reason: `Accuracy ${v.slice.correct}/${v.slice.attempted} (${v.slice.accuracyPct}%) on ${v.view} clips.`,
    }));
  const weakViewSet = new Set(weakImagingViews.map((v) => v.view));

  // Weak haemodynamic calculation domains
  const calcAgg = new Map<
    EchoHaemodynamicCalculationEngineId,
    { attempted: number; correct: number }
  >();
  for (const q of eligibleQuestions) {
    if (!q.calculationEngineId) continue;
    const att = attemptsByQuestionId[q.id];
    const cur = calcAgg.get(q.calculationEngineId) || { attempted: 0, correct: 0 };
    if (att && att.attemptCount > 0) {
      cur.attempted += 1;
      if (att.isCorrect) cur.correct += 1;
    }
    calcAgg.set(q.calculationEngineId, cur);
  }
  const weakCalculationDomains: EchoAdaptiveRevisionSummary['weakCalculationDomains'] = [];
  for (const [engineId, stats] of calcAgg.entries()) {
    const pct = stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : null;
    if (stats.attempted === 0 || (pct !== null && pct < 75)) {
      weakCalculationDomains.push({
        engineId,
        label: CALC_ENGINE_LABELS[engineId] || engineId,
        accuracyPct: pct,
        attempted: stats.attempted,
        reason:
          stats.attempted === 0
            ? `Unattempted haemodynamic calculation domain (${CALC_ENGINE_LABELS[engineId]}).`
            : `Calculation accuracy ${stats.correct}/${stats.attempted} (${pct}%) below 75% mastery threshold.`,
      });
    }
  }
  const weakCalcSet = new Set(
    weakCalculationDomains.filter((d) => d.attempted > 0).map((d) => d.engineId)
  );

  // Score every eligible question across all 10 deterministic factors
  const scoredCandidates: EchoAdaptiveQuestionPriority[] = eligibleQuestions.map((q) => {
    const att = attemptsByQuestionId[q.id];
    let score = 0;
    const reasons: string[] = [];
    let classification: EchoAdaptiveQuestionPriority['classification'] = 'lack_of_exposure';

    if (!att || att.attemptCount === 0) {
      score += 22;
      reasons.push('Unattempted question (lack of exposure — distinct from poor performance).');
      if (unexposedCategorySet.has(q.echoCurriculumCategory)) {
        score += 18;
        reasons.push(`Underrepresented curriculum category: ${q.echoCurriculumCategory}.`);
      }
      classification = 'lack_of_exposure';
    } else {
      // 1. Previously incorrect
      if (!att.isCorrect) {
        score += 55;
        reasons.push('Previously answered incorrectly on most recent attempt.');
        classification = 'poor_performance';
      }
      // 2. High-confidence incorrect (dangerous calibration error)
      if (!att.isCorrect && att.confidenceLevel === 'high') {
        score += 28;
        reasons.push('High-confidence error — high priority for calibration correction.');
        classification = 'confidence_mismatch';
      }
      // 3. Low-confidence correct (fragile mastery)
      if (att.isCorrect && att.confidenceLevel === 'low') {
        score += 24;
        reasons.push('Answered correctly with low confidence — consolidate mastery.');
        if (classification === 'lack_of_exposure') classification = 'confidence_mismatch';
      }
      // 4. Overdue spaced repetition
      const nextDueMs = att.updatedAtMs ? att.updatedAtMs + OVERDUE_MS_DEFAULT : 0;
      if (nextDueMs > 0 && nowMs >= nextDueMs) {
        score += 30;
        reasons.push('Overdue for spaced-repetition reinforcement.');
        if (att.isCorrect) classification = 'overdue_review';
      }
      // 5. Slow interpretation / calculation time
      const benchmarkSec = q.estimatedTimeSec || 90;
      if (att.timeSpentSec > benchmarkSec * 1.4) {
        score += 14;
        reasons.push(
          `Slow response time (${att.timeSpentSec}s vs ${benchmarkSec}s target benchmark).`
        );
        if (att.isCorrect && classification === 'lack_of_exposure') {
          classification = 'slow_interpretation';
        }
      }
    }

    // 6. Weak curriculum category
    if (weakCategorySet.has(q.echoCurriculumCategory)) {
      score += 25;
      reasons.push(`Belongs to weak curriculum category (${q.echoCurriculumCategory}).`);
      if (!att || !att.isCorrect) classification = 'poor_performance';
    }
    // 7. Weak calculation domain
    if (q.calculationEngineId && weakCalcSet.has(q.calculationEngineId)) {
      score += 22;
      reasons.push(`Weak haemodynamic calculation domain (${CALC_ENGINE_LABELS[q.calculationEngineId]}).`);
    }
    // 8. Weak imaging view
    if ((q.imagingViews || []).some((v) => weakViewSet.has(v))) {
      score += 18;
      reasons.push('Linked to an imaging view with below-target interpretation accuracy.');
    }

    return {
      questionId: q.id,
      learnerSafeCode: q.learnerSafeCode,
      echoDomain: q.echoDomain,
      echoCurriculumCategory: q.echoCurriculumCategory,
      linkedEchoCaseId: q.linkedEchoCaseId,
      priorityScore: score,
      classification,
      reasons,
    };
  });

  scoredCandidates.sort(
    (a, b) => b.priorityScore - a.priorityScore || a.questionId.localeCompare(b.questionId)
  );

  // Enforce unique clinical recording selection across the adaptive queue
  const prioritizedQueue: EchoAdaptiveQuestionPriority[] = [];
  const usedCaseIds = new Set<string>();
  for (const item of scoredCandidates) {
    if (prioritizedQueue.length >= maxQueueSize) break;
    if (item.linkedEchoCaseId && usedCaseIds.has(item.linkedEchoCaseId)) continue;
    prioritizedQueue.push(item);
    if (item.linkedEchoCaseId) usedCaseIds.add(item.linkedEchoCaseId);
  }

  // Recommended next examination
  let recommendedNextExam: EchoAdaptiveRevisionSummary['recommendedNextExam'] = null;
  if (prioritizedQueue.length > 0) {
    const topWeak = weakCategories[0];
    if (topWeak) {
      recommendedNextExam = {
        modeId: 'adaptive_revision',
        title: `Adaptive Echo Revision — Focus on ${topWeak.category}`,
        questionCount: Math.min(10, prioritizedQueue.length),
        whySelected: `Selected because genuine accuracy in ${topWeak.category} is ${topWeak.accuracyPct}% (n=${topWeak.attempted}), prioritising non-repeating items.`,
      };
    } else {
      recommendedNextExam = {
        modeId: prioritizedQueue.length >= 10 ? 'standard_10' : 'quick_5',
        title:
          prioritizedQueue.length >= 10
            ? 'Standard Echo Quiz (10 Questions)'
            : `Quick Echo Quiz (${Math.min(5, prioritizedQueue.length)} Questions)`,
        questionCount: Math.min(10, prioritizedQueue.length),
        whySelected:
          'No weak categories identified yet — recommends balanced baseline exposure across unattempted curriculum categories.',
      };
    }
  }

  // Recommended calculation exercises
  const recommendedCalculationExercises = (
    weakCalculationDomains.length > 0
      ? weakCalculationDomains.slice(0, 4)
      : ([
          {
            engineId: 'ava_dvi' as EchoHaemodynamicCalculationEngineId,
            label: CALC_ENGINE_LABELS.ava_dvi,
            reason: 'High-yield board continuity equation & dimensionless index exercise.',
          },
          {
            engineId: 'diastolic_filling_pressure' as EchoHaemodynamicCalculationEngineId,
            label: CALC_ENGINE_LABELS.diastolic_filling_pressure,
            reason: 'Core 2025 ASE diastolic function & filling pressure algorithm drill.',
          },
          {
            engineId: 'pisa_eroa' as EchoHaemodynamicCalculationEngineId,
            label: CALC_ENGINE_LABELS.pisa_eroa,
            reason: 'Essential valvular regurgitation PISA/EROA quantification drill.',
          },
        ] as Array<{
          engineId: EchoHaemodynamicCalculationEngineId;
          label: string;
          reason: string;
        }>)
  ).map((c) => ({
    engineId: c.engineId,
    label: c.label,
    whySelected: c.reason,
  }));

  // Recommended clinical cases (unique, strictly from eligible candidates)
  const seenCases = new Set<string>();
  const recommendedClinicalCases: EchoAdaptiveRevisionSummary['recommendedClinicalCases'] = [];
  for (const item of prioritizedQueue) {
    if (!item.linkedEchoCaseId || seenCases.has(item.linkedEchoCaseId)) continue;
    const cand = eligibleQuestions.find((q) => q.id === item.questionId);
    seenCases.add(item.linkedEchoCaseId);
    recommendedClinicalCases.push({
      caseId: item.linkedEchoCaseId,
      caseCode: cand?.linkedEchoCaseCode || item.linkedEchoCaseId,
      category: item.echoCurriculumCategory,
      whySelected: item.reasons[0] || 'High-priority visual review case.',
    });
    if (recommendedClinicalCases.length >= 4) break;
  }

  // Recommended verified guideline reading (mapped from weak or unexposed domains)
  const recommendedGuidelineReading: EchoAdaptiveRevisionSummary['recommendedGuidelineReading'] = [];
  const addedGids = new Set<string>();
  const targetDomainKeywords = [
    ...weakCategories.map((w) => w.category.toLowerCase()),
    ...unexposedCategories.slice(0, 3).map((u) => u.category.toLowerCase()),
  ];
  for (const link of ECHO_GUIDELINE_LINKAGE) {
    const matchReason = targetDomainKeywords.find((kw) =>
      link.domainLabel.toLowerCase().includes(kw.split(' ')[0])
    );
    for (const gid of link.verifiedRegistryIds) {
      if (addedGids.has(gid)) continue;
      const g = CARDIOLOGY_GUIDELINE_BY_ID[gid];
      if (!g || g.superseded) continue;
      addedGids.add(gid);
      recommendedGuidelineReading.push({
        guidelineId: g.id,
        title: g.title,
        organization: g.organization,
        year: g.publicationYear,
        whySelected: matchReason
          ? `Directly underpins ${link.domainLabel} where targeted review is prioritised.`
          : `Core verified reference for ${link.domainLabel}.`,
      });
      if (recommendedGuidelineReading.length >= 4) break;
    }
    if (recommendedGuidelineReading.length >= 4) break;
  }

  // Recommended flashcard revision
  const recommendedFlashcardRevision = (
    analytics.frequentlyMissedConcepts.length > 0
      ? analytics.frequentlyMissedConcepts.slice(0, 4).map((m) => ({
          category: (ECHO_200_CURRICULUM_CATEGORIES.find((c) =>
            m.concept.toLowerCase().includes(c.toLowerCase().split(' ')[0])
          ) || 'Valvular heart disease') as EchoCurriculumCategory200,
          concept: m.concept,
          whySelected: `Missed ${m.missCount} of ${m.attemptedCount} genuine attempts — high-yield flashcard consolidation.`,
        }))
      : [
          {
            category: 'Valvular heart disease' as EchoCurriculumCategory200,
            concept: 'Continuity equation (AVA) and PISA/EROA severe thresholds',
            whySelected: 'Foundational high-yield echocardiography board thresholds for spaced-repetition review.',
          },
          {
            category: 'Diastolic function' as EchoCurriculumCategory200,
            concept: '2025 ASE diastolic grading & elevated LAP criteria',
            whySelected: 'Frequently tested guideline update across EECC and EACVI curricula.',
          },
        ]
  );

  return {
    prioritizedQueue,
    weakCategories,
    unexposedCategories,
    weakCalculationDomains,
    weakImagingViews,
    recommendedNextExam,
    recommendedCalculationExercises,
    recommendedClinicalCases,
    recommendedGuidelineReading,
    recommendedFlashcardRevision,
  };
}
