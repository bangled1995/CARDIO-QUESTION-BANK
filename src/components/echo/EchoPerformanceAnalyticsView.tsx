import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Calculator,
  Calendar,
  Flame,
  FolderOpen,
  Layers,
  ShieldCheck,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import type {
  DailyEchoChallengeRecord,
  EchoExamModeId,
  EchoStudyPlanConfig,
} from '../../types/echoExamination';
import {
  ECHO_200_CURRICULUM_CATEGORIES,
  type EchoCurriculumCategory200,
} from '../../types/echoQuestions';
import { computeEchoPerformanceAnalytics } from '../../utils/echoAnalytics';
import { buildEchoAdaptiveRevisionPlan } from '../../utils/echoAdaptiveRevision';
import { buildDeterministicEchoStudyPlan } from '../../utils/echoExamEngine';
import { loadDailyEchoChallengesFromFirestore } from '../../utils/echoQuestionBankFirestore';

const DEFAULT_STUDY_PLAN: EchoStudyPlanConfig = {
  examDateIso: new Date(Date.now() + 56 * 86_400_000).toISOString().slice(0, 10),
  studyDaysPerWeek: 4,
  dailyStudyMinutes: 45,
  targetCategories: [...ECHO_200_CURRICULUM_CATEGORIES],
  preferredModes: ['video_interpretation', 'haemodynamic_calculations', 'guideline_reasoning'],
};

export interface EchoPerformanceAnalyticsViewProps {
  onLaunchExamMode?: (modeId: EchoExamModeId) => void;
  onOpenCalculationLab?: () => void;
  onOpenCaseLibrary?: () => void;
}

/**
 * Phase 4E Sections 22, 23, 24:
 * - All 20 Echocardiography Performance Analytics metrics (n<5 flagged, unattempted = "Not attempted")
 * - Deterministic Adaptive Echo Revision Engine (separating lack of exposure vs poor performance)
 * - Deterministic Personalised Echo Study Planner (schedules only actual published content)
 */
export function EchoPerformanceAnalyticsView({
  onLaunchExamMode,
  onOpenCalculationLab,
  onOpenCaseLibrary,
}: EchoPerformanceAnalyticsViewProps) {
  const { user, attempts, setActiveModule } = useCardiology();
  const [dailyHistory, setDailyHistory] = useState<DailyEchoChallengeRecord[]>([]);
  const [publishedQuestionsMeta, setPublishedQuestionsMeta] = useState<
    Array<{
      id: string;
      learnerSafeCode: string;
      echoDomain: 'authentic_video_interpretation' | 'constructed_haemodynamic_calculation' | 'guideline_clinical_reasoning';
      echoCurriculumCategory: EchoCurriculumCategory200;
      linkedEchoCaseId: string | null;
      linkedEchoCaseCode: string | null;
      imagingViews?: string[];
      estimatedTimeSec?: number;
      calculationEngineId?: import('../../types/echoQuestions').EchoHaemodynamicCalculationEngineId;
    }>
  >([]);
  const [publishedCaseCount, setPublishedCaseCount] = useState(0);

  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'adaptive' | 'planner'>(
    'analytics'
  );

  const [studyPlanConfig, setStudyPlanConfig] = useState<EchoStudyPlanConfig>(() => {
    try {
      const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.echoStudyPlanConfig);
      if (raw) return { ...DEFAULT_STUDY_PLAN, ...JSON.parse(raw) };
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STUDY_PLAN;
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.echoStudyPlanConfig,
        JSON.stringify(studyPlanConfig)
      );
    } catch {
      // ignore quota errors
    }
  }, [studyPlanConfig]);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      if (user && user.emailVerified) {
        try {
          const daily = await loadDailyEchoChallengesFromFirestore();
          if (active) setDailyHistory(daily);
        } catch {
          // ignore
        }
      }

      // Fetch live published learner questions and cases honestly
      try {
        const [qRes, cRes] = await Promise.all([
          fetch('/api/cardiology/echo-questions'),
          fetch('/api/cardiology/echo-cases'),
        ]);
        const qBody = await qRes.json().catch(() => ({}));
        const cBody = await cRes.json().catch(() => ({}));
        if (active) {
          const qs = Array.isArray(qBody.questions) ? qBody.questions : [];
          setPublishedQuestionsMeta(
            qs.map((q: Record<string, unknown>) => ({
              id: String(q.id || ''),
              learnerSafeCode: String(q.learnerSafeCode || q.id || ''),
              echoDomain:
                (q.echoDomain as 'authentic_video_interpretation' | 'constructed_haemodynamic_calculation' | 'guideline_clinical_reasoning') ||
                'guideline_clinical_reasoning',
              echoCurriculumCategory:
                (q.echoCurriculumCategory as EchoCurriculumCategory200) ||
                'Valvular heart disease',
              linkedEchoCaseId: (q.linkedEchoCaseId as string) || null,
              linkedEchoCaseCode: (q.linkedEchoCaseCode as string) || null,
              imagingViews: Array.isArray(q.imagingViews) ? (q.imagingViews as string[]) : [],
              estimatedTimeSec: Number(q.estimatedTimeSec || 90),
              calculationEngineId: (q.calculationSpec as { engineId?: import('../../types/echoQuestions').EchoHaemodynamicCalculationEngineId } | undefined)?.engineId,
            }))
          );
          setPublishedCaseCount(Array.isArray(cBody.cases) ? cBody.cases.length : 0);
        }
      } catch {
        // leave 0 honestly
      }
    };
    void loadData();
    return () => {
      active = false;
    };
  }, [user]);

  const analytics = useMemo(
    () =>
      computeEchoPerformanceAnalytics({
        attempts: Object.values(attempts),
        dailyChallenges: dailyHistory,
      }),
    [attempts, dailyHistory]
  );

  const adaptivePlan = useMemo(
    () =>
      buildEchoAdaptiveRevisionPlan({
        eligibleQuestions: publishedQuestionsMeta,
        attemptsByQuestionId: attempts,
        analytics,
      }),
    [publishedQuestionsMeta, attempts, analytics]
  );

  const studyPlan = useMemo(
    () =>
      buildDeterministicEchoStudyPlan({
        config: studyPlanConfig,
        publishedQuestions: publishedQuestionsMeta,
        publishedCaseCount,
        weakCategories: adaptivePlan.weakCategories.map((w) => w.category),
      }),
    [studyPlanConfig, publishedQuestionsMeta, publishedCaseCount, adaptivePlan.weakCategories]
  );

  const formatSlice = (slice: {
    attempted: number;
    correct: number;
    accuracyPct: number | null;
    insufficientData: boolean;
  }) => {
    if (slice.attempted === 0 || slice.accuracyPct === null) return 'Not attempted';
    return `${slice.accuracyPct}% (${slice.correct}/${slice.attempted})`;
  };

  return (
    <div className="space-y-5">
      {/* Header + Sub-Tabs */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
              Phase 4E · Deterministic Analytics, Adaptive Revision &amp; Study Planner
            </p>
            <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
              Echocardiography Performance Analytics &amp; Revision Hub
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 max-w-3xl">
              20 genuine learner metrics calculated strictly from scored learner attempts. Admin
              preview sessions, non-clinical software test fixtures, and unscored viva logs are
              excluded automatically. Categories with fewer than 5 attempts are flagged as
              insufficient data; unattempted domains display &ldquo;Not attempted&rdquo; (never 0%).
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/50">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Zero Fabricated Metrics · Zero AI Required</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
          {(
            [
              { id: 'analytics', label: '20-Metric Performance Dashboard', icon: BarChart3 },
              { id: 'adaptive', label: 'Adaptive Echo Revision Engine', icon: Target },
              { id: 'planner', label: 'Personalised Echo Study Planner', icon: Calendar },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  activeSubTab === t.id
                    ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                    : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* SUB-TAB 1: 20-METRIC PERFORMANCE ANALYTICS                         */}
      {/* ================================================================= */}
      {activeSubTab === 'analytics' && (
        <div className="space-y-5">
          {!analytics.hasAnyGenuineAttempts && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">No Genuine Learner Echocardiography Attempts Yet</p>
                <p>
                  All 20 metrics below are displayed honestly as &ldquo;Not attempted&rdquo; or 0
                  until specialist-published echocardiography questions are completed. (
                  {analytics.excludedAdminPreviewCount} admin preview and{' '}
                  {analytics.excludedFixtureOrVivaCount} fixture/viva entries excluded.)
                </p>
              </div>
            </div>
          )}

          {/* Core Headline Metrics (1, 5, 6, 7, 10, 11, 14, 15, 16, 17, 18, 19, 20) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
            {[
              {
                label: '1. Overall Echo Accuracy',
                value: formatSlice(analytics.overall),
                note: analytics.overall.insufficientData ? 'n < 5 (Insufficient data)' : 'Genuine scored attempts',
              },
              {
                label: '5. Authentic Video Accuracy',
                value: formatSlice(analytics.authenticVideoAccuracy),
                note: analytics.authenticVideoAccuracy.insufficientData ? 'n < 5' : 'Domain A',
              },
              {
                label: '6. Haemodynamic Calc Accuracy',
                value: formatSlice(analytics.haemodynamicCalculationAccuracy),
                note: analytics.haemodynamicCalculationAccuracy.insufficientData ? 'n < 5' : 'Domain B',
              },
              {
                label: '7. Guideline Reasoning Accuracy',
                value: formatSlice(analytics.guidelineReasoningAccuracy),
                note: analytics.guidelineReasoningAccuracy.insufficientData ? 'n < 5' : 'Domain C',
              },
              {
                label: '10. Avg Interpretation Time',
                value:
                  analytics.averageInterpretationTimeSec !== null
                    ? `${analytics.averageInterpretationTimeSec}s`
                    : 'Not attempted',
                note: 'Domain A & C items',
              },
              {
                label: '11. Avg Calculation Time',
                value:
                  analytics.averageCalculationTimeSec !== null
                    ? `${analytics.averageCalculationTimeSec}s`
                    : 'Not attempted',
                note: 'Domain B numerical items',
              },
              {
                label: '14. Unique Recordings Attempted',
                value: String(analytics.uniqueClinicalRecordingsAttempted),
                note: 'Distinct authentic cases',
              },
              {
                label: '15. Unique Questions Attempted',
                value: String(analytics.uniqueQuestionsAttempted),
                note: 'Distinct echo items',
              },
              {
                label: '16. First-Attempt Accuracy',
                value: formatSlice(analytics.firstAttemptAccuracy),
                note: analytics.firstAttemptAccuracy.insufficientData ? 'n < 5' : 'Initial mastery',
              },
              {
                label: '17. Repeat-Attempt Accuracy',
                value: formatSlice(analytics.repeatAttemptAccuracy),
                note: analytics.repeatAttemptAccuracy.insufficientData ? 'n < 5' : 'Revision retention',
              },
              {
                label: '18. Improvement Over Time',
                value:
                  analytics.improvementOverTime.deltaPct !== null
                    ? `${analytics.improvementOverTime.deltaPct >= 0 ? '+' : ''}${analytics.improvementOverTime.deltaPct}%`
                    : 'Insufficient data',
                note: analytics.improvementOverTime.insufficientData
                  ? 'Requires >= 6 attempts'
                  : `Early ${analytics.improvementOverTime.earlyHalfAccuracyPct}% → Recent ${analytics.improvementOverTime.recentHalfAccuracyPct}%`,
              },
              {
                label: '19. Study Consistency',
                value: `${analytics.studyConsistency.activeStudyDays} active day(s)`,
                note: `Streak: ${analytics.studyConsistency.currentStreakDays}d · 7d: ${analytics.studyConsistency.attemptsLast7Days} Qs`,
              },
              {
                label: '20. Daily Challenge Streaks',
                value: `${analytics.dailyChallengeStreaks.currentStreakDays}d current / ${analytics.dailyChallengeStreaks.longestStreakDays}d best`,
                note: `${analytics.dailyChallengeStreaks.completedCount} completed (${analytics.dailyChallengeStreaks.correctCount} correct)`,
              },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-3.5"
              >
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{card.label}</div>
                <div className="mt-1 font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                  {card.value}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-500">{card.note}</div>
              </div>
            ))}
          </div>

          {/* Metric 2: Accuracy Across All 10 Curriculum Categories */}
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              2. Accuracy Across All 10 Echocardiography Curriculum Categories
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              {analytics.byCurriculumCategory.map((row) => (
                <div
                  key={row.category}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#091426] p-3 flex items-center justify-between gap-2"
                >
                  <span className="font-medium text-[#0B1F3A] dark:text-slate-100">
                    {row.category}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
                      {formatSlice(row.slice)}
                    </span>
                    {row.slice.attempted > 0 && row.slice.insufficientData && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-[10px]">
                        n&lt;5
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics 3, 4, 8, 9, 12, 13 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            {/* Metric 3 & 4: Difficulty & Domain */}
            <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  3. Accuracy by Difficulty
                </h3>
                {analytics.byDifficulty.map((d) => (
                  <div
                    key={d.difficulty}
                    className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/70"
                  >
                    <span>{d.difficulty}</span>
                    <span className="font-mono font-semibold">{formatSlice(d.slice)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 pt-2">
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  4. Accuracy by Question Domain
                </h3>
                {analytics.byDomain.map((d) => (
                  <div
                    key={d.domain}
                    className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/70"
                  >
                    <span>{d.label}</span>
                    <span className="font-mono font-semibold">{formatSlice(d.slice)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metric 8, 9, 12, 13 */}
            <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  9. Accuracy by Guideline Framework
                </h3>
                {analytics.byGuidelineFramework.map((g) => (
                  <div
                    key={g.framework}
                    className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-slate-800/70"
                  >
                    <span>{g.framework}</span>
                    <span className="font-mono font-semibold">{formatSlice(g.slice)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  12. Confidence Calibration
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { label: 'High', slice: analytics.confidenceCalibration.high },
                      { label: 'Medium', slice: analytics.confidenceCalibration.medium },
                      { label: 'Low', slice: analytics.confidenceCalibration.low },
                    ] as const
                  ).map((c) => (
                    <div
                      key={c.label}
                      className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-2.5"
                    >
                      <div className="text-[11px] text-slate-500">{c.label}</div>
                      <div className="font-mono font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                        {formatSlice(c.slice)}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500">
                  High-confidence errors: {analytics.confidenceCalibration.highConfidenceErrorCount} ·
                  Low-confidence correct: {analytics.confidenceCalibration.lowConfidenceCorrectCount}
                </p>
              </div>

              <div className="space-y-1.5 pt-2">
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  8. By Imaging View &amp; 13. Frequently Missed Concepts
                </h3>
                {analytics.byImagingView.length === 0 ? (
                  <p className="text-slate-500">Imaging views: Not attempted yet.</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {analytics.byImagingView.map((v) => (
                      <span
                        key={v.view}
                        className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[11px]"
                      >
                        {v.view}: {formatSlice(v.slice)}
                      </span>
                    ))}
                  </div>
                )}
                {analytics.frequentlyMissedConcepts.length === 0 ? (
                  <p className="text-slate-500">Frequently missed concepts: None recorded yet.</p>
                ) : (
                  <ul className="space-y-1">
                    {analytics.frequentlyMissedConcepts.map((mc) => (
                      <li key={mc.concept} className="text-rose-700 dark:text-rose-300">
                        • {mc.concept} ({mc.missCount} missed / {mc.attemptedCount} attempts)
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 2: DETERMINISTIC ADAPTIVE ECHO REVISION ENGINE             */}
      {/* ================================================================= */}
      {activeSubTab === 'adaptive' && (
        <div className="space-y-5">
          {/* Next Recommended Exam & Actions */}
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
                  <span>Deterministic Adaptive Revision Recommendations</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Explicitly separates poor performance from lack of exposure and explains why every
                  recommendation was chosen. Zero AI dependency.
                </p>
              </div>
              {adaptivePlan.recommendedNextExam && onLaunchExamMode && (
                <button
                  type="button"
                  onClick={() => onLaunchExamMode(adaptivePlan.recommendedNextExam!.modeId)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-lg bg-[#9F1239] text-white text-xs font-semibold cursor-pointer"
                >
                  <span>Start {adaptivePlan.recommendedNextExam.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {adaptivePlan.recommendedNextExam ? (
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 text-xs">
                <p className="font-bold text-emerald-900 dark:text-emerald-200">
                  Next Recommended Exam: {adaptivePlan.recommendedNextExam.title} (
                  {adaptivePlan.recommendedNextExam.questionCount} questions)
                </p>
                <p className="text-emerald-800 dark:text-emerald-300 mt-1">
                  <strong>Why selected:</strong> {adaptivePlan.recommendedNextExam.whySelected}
                </p>
              </div>
            ) : (
              <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 p-3.5 text-xs text-amber-900 dark:text-amber-200">
                <strong>No published scored examination queue available yet:</strong> 0
                specialist-published echocardiography items are currently live. Meanwhile, review
                the deterministic calculation drills and guideline references below.
              </div>
            )}

            {/* Separation of Poor Performance vs Lack of Exposure */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="rounded-lg border border-rose-200 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 p-4 space-y-2">
                <div className="font-bold text-rose-900 dark:text-rose-200">
                  Poor Performance Categories ({adaptivePlan.weakCategories.length})
                </div>
                {adaptivePlan.weakCategories.length === 0 ? (
                  <p className="text-slate-600 dark:text-slate-400">
                    None identified yet (requires at least 1 attempted question with accuracy &lt;
                    70%).
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {adaptivePlan.weakCategories.map((w) => (
                      <li key={w.category} className="text-slate-800 dark:text-slate-200">
                        <strong>{w.category}:</strong> {w.reason}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-4 space-y-2">
                <div className="font-bold text-[#0B1F3A] dark:text-white">
                  Lack of Exposure Categories ({adaptivePlan.unexposedCategories.length})
                </div>
                <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400 max-h-48 overflow-y-auto">
                  {adaptivePlan.unexposedCategories.map((u) => (
                    <li key={u.category}>
                      • <strong>{u.category}:</strong> {u.reason}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Calculation Drills, Guideline Reading, Cases & Flashcards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
            <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
                  <Calculator className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
                  <span>Recommended Haemodynamic Calculation Drills</span>
                </h4>
                {onOpenCalculationLab && (
                  <button
                    type="button"
                    onClick={onOpenCalculationLab}
                    className="text-xs font-semibold text-[#9F1239] dark:text-rose-400 cursor-pointer"
                  >
                    Open Calculation Lab →
                  </button>
                )}
              </div>
              {adaptivePlan.recommendedCalculationExercises.length === 0 ? (
                <p className="text-slate-500">
                  Explore all 14 engines in the Echocardiography Calculation Laboratory (available
                  now without waiting for clinical question publication).
                </p>
              ) : (
                <ul className="space-y-2">
                  {adaptivePlan.recommendedCalculationExercises.map((ex) => (
                    <li
                      key={ex.engineId}
                      className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-2.5"
                    >
                      <div className="font-semibold text-[#0B1F3A] dark:text-white">{ex.label}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                        {ex.whySelected}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
                  <span>Recommended Guideline Reading &amp; Flashcard Focus</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setActiveModule('guidelines')}
                  className="text-xs font-semibold text-[#9F1239] dark:text-rose-400 cursor-pointer"
                >
                  Open Guidelines →
                </button>
              </div>
              <ul className="space-y-2">
                {adaptivePlan.recommendedGuidelineReading.slice(0, 4).map((g) => (
                  <li
                    key={g.guidelineId}
                    className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-2.5"
                  >
                    <div className="font-semibold text-[#0B1F3A] dark:text-white">
                      {g.organization} ({g.year}) — {g.title}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      {g.whySelected}
                    </div>
                  </li>
                ))}
              </ul>
              {adaptivePlan.recommendedFlashcardRevision.length > 0 && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="font-semibold text-[#0B1F3A] dark:text-white mb-1 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Flashcard Revision Priorities</span>
                  </div>
                  {adaptivePlan.recommendedFlashcardRevision.slice(0, 3).map((fc) => (
                    <div key={fc.concept} className="text-[11px] text-slate-600 dark:text-slate-400">
                      • <strong>{fc.category}:</strong> {fc.whySelected}
                    </div>
                  ))}
                </div>
              )}
              {adaptivePlan.recommendedClinicalCases.length > 0 && onOpenCaseLibrary && (
                <button
                  type="button"
                  onClick={onOpenCaseLibrary}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-rose-400 cursor-pointer"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>
                    Review {adaptivePlan.recommendedClinicalCases.length} Recommended Clinical Case(s)
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 3: DETERMINISTIC PERSONALISED ECHO STUDY PLANNER           */}
      {/* ================================================================= */}
      {activeSubTab === 'planner' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Personalised Deterministic Echocardiography Study Planner
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Target Examination Date
                </span>
                <input
                  type="date"
                  value={studyPlanConfig.examDateIso}
                  onChange={(e) =>
                    setStudyPlanConfig((prev) => ({ ...prev, examDateIso: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-3 py-2 text-xs"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Study Days per Week ({studyPlanConfig.studyDaysPerWeek})
                </span>
                <input
                  type="range"
                  min={1}
                  max={7}
                  value={studyPlanConfig.studyDaysPerWeek}
                  onChange={(e) =>
                    setStudyPlanConfig((prev) => ({
                      ...prev,
                      studyDaysPerWeek: Number(e.target.value),
                    }))
                  }
                  className="w-full"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Daily Study Duration ({studyPlanConfig.dailyStudyMinutes} min)
                </span>
                <input
                  type="range"
                  min={15}
                  max={180}
                  step={15}
                  value={studyPlanConfig.dailyStudyMinutes}
                  onChange={(e) =>
                    setStudyPlanConfig((prev) => ({
                      ...prev,
                      dailyStudyMinutes: Number(e.target.value),
                    }))
                  }
                  className="w-full"
                />
              </label>
            </div>

            <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <Flame className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>Honest Content Availability:</strong> {studyPlan.honestAvailabilityNotice}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {studyPlan.weeks.map((week) => (
              <div
                key={week.weekNumber}
                className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2.5 text-xs"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="font-bold text-[#0B1F3A] dark:text-white">
                    Week {week.weekNumber} · {week.startDateIso}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    Published Qs: {week.scheduledPublishedQuestionCount} · Gap:{' '}
                    {week.unscheduledTargetGapCount}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {week.focusModules.map((fm) => (
                    <span
                      key={fm}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-medium"
                    >
                      {fm}
                    </span>
                  ))}
                </div>
                <ul className="space-y-1.5">
                  {week.activities.map((act, idx) => (
                    <li
                      key={`${week.weekNumber}_${idx}`}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#0B1F3A] dark:text-white">
                          {act.title}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0 ${
                            act.availabilityStatus === 'published_content_available'
                              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                              : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {act.availabilityStatus === 'published_content_available'
                            ? 'Available Now'
                            : 'Pending Publication'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                        {act.estimatedMinutes} min · {act.rationale}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
