import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Layers,
  RotateCcw,
  ShieldAlert,
  TrendingDown,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { ESENEPH_CURRICULUM } from '../data/curriculum';
import type { ESENephTopic } from '../types/nephrology';
import { RUBRIC_DIMENSIONS } from '../utils/caseExaminer';

export function WeaknessTrackerView() {
  const {
    questionIndex,
    fetchQuestionsByIds,
    attempts,
    examSessions,
    dashboardStats,
    intelligentWeaknessReport,
    examReadinessReport,
    createFlashcardsFromQuestions,
    launchQBankWithFilter,
    launchCaseById,
    setActiveModule,
  } = useStudy();

  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});
  const [readinessExpanded, setReadinessExpanded] = useState(false);
  const [flashcardToast, setFlashcardToast] = useState<string | null>(null);

  const missedQuestions = useMemo(
    () =>
      questionIndex.filter((q) => {
        const a = attempts[q.id];
        return a && a.attemptCount > 0 && (!a.isCorrect || a.incorrectCount >= 2);
      }),
    [attempts, questionIndex]
  );

  const bookmarkedQuestions = useMemo(
    () => questionIndex.filter((q) => attempts[q.id]?.bookmarked),
    [attempts, questionIndex]
  );

  const avgTimeOverall = useMemo(() => {
    const timed = Object.values(attempts).filter((a) => a.attemptCount > 0);
    if (timed.length === 0) return 0;
    return Math.round(timed.reduce((s, a) => s + a.timeSpentSec, 0) / timed.length);
  }, [attempts]);

  const trendSessions = useMemo(() => [...examSessions].reverse().slice(-8), [examSessions]);

  const weaknessByTopic = useMemo(
    () => new Map(intelligentWeaknessReport.topics.map((t) => [t.topic, t])),
    [intelligentWeaknessReport.topics]
  );

  const handleCreateTopicCardsFromMisses = async (topic: ESENephTopic) => {
    const missedIdsForTopic = missedQuestions
      .filter((q) => q.topic === topic)
      .map((q) => q.id);
    if (missedIdsForTopic.length === 0) return;
    const fullQuestionsForTopic = await fetchQuestionsByIds(missedIdsForTopic);
    if (fullQuestionsForTopic.length === 0) return;
    const res = await createFlashcardsFromQuestions(fullQuestionsForTopic, 'qbank');
    setFlashcardToast(
      res.created > 0
        ? `Created ${res.created} flashcard${res.created > 1 ? 's' : ''} for ${topic}.`
        : `Missed questions for ${topic} are already in your flashcard deck.`
    );
    setTimeout(() => setFlashcardToast(null), 4000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-700">Module 7 · Adaptive Remediation</p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            Weakness Tracker &amp; Exam Readiness Intelligence
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Aggregates Q-Bank, timed mock examinations, AI Case Examiner rubrics, and FSRS flashcard lapses across all 26 ESENeph topics with explicit sample-size safeguards.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            disabled={missedQuestions.length === 0}
            onClick={() =>
              launchQBankWithFilter({
                questionIds: missedQuestions.map((q) => q.id),
                status: 'incorrect',
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Repeat Incorrect ({missedQuestions.length})
          </button>
          <button
            type="button"
            disabled={bookmarkedQuestions.length === 0}
            onClick={() =>
              launchQBankWithFilter({
                status: 'bookmarked',
                topic: 'ALL',
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
          >
            <Bookmark className="w-3.5 h-3.5" />
            Review Bookmarked ({bookmarkedQuestions.length})
          </button>
        </div>
      </div>

      {flashcardToast && (
        <div className="px-4 py-2.5 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-900 flex items-center justify-between">
          <span>{flashcardToast}</span>
          <button
            type="button"
            onClick={() => setActiveModule('revision')}
            className="font-semibold text-teal-800 hover:underline"
          >
            Open Revision Centre →
          </button>
        </div>
      )}

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
          <p className="text-xs text-slate-500">Adequate-Data Weak Topics (&lt;75%)</p>
          <p className="text-3xl font-bold font-mono tabular-nums text-red-700 mt-1">
            {
              intelligentWeaknessReport.topics.filter(
                (t) => t.status === 'Critical Weakness' || t.status === 'Needs Consolidation'
              ).length
            }
          </p>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">
            {intelligentWeaknessReport.adequateDataCount}/26 topics have ≥3 attempts
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
          <p className="text-xs text-slate-500">Incorrect / Repeat Misses</p>
          <p className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {missedQuestions.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
          <p className="text-xs text-slate-500">Average Time / Question</p>
          <p className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {avgTimeOverall}s
          </p>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">ESENeph target: ≤108s</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
          <p className="text-xs text-slate-500">Syllabus Coverage</p>
          <p className="text-3xl font-bold font-mono tabular-nums text-teal-700 mt-1">
            {intelligentWeaknessReport.overallTopicCoveragePct}%
          </p>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">
            {bookmarkedQuestions.length} bookmarked questions
          </p>
        </div>
      </div>

      {/* Part 6: Exam Readiness Estimate & Statistical Honesty Disclosures */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              Internal Curriculum Readiness Index
            </h2>
            <p className="text-xs text-slate-500">
              Weighted across Q-Bank, Mock Exam, Case Examiner, and FSRS flashcard stability for topics meeting minimum sampling thresholds (≥3 graded items).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <div>
              <p className="text-[11px] text-slate-500">Weighted Index</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">
                {examReadinessReport.curriculumWeightedIndex !== null
                  ? `${examReadinessReport.curriculumWeightedIndex}%`
                  : 'Insufficient Data'}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Signal Reliability</p>
              <p
                className={`text-xs font-semibold mt-1 ${
                  examReadinessReport.overallConfidence === 'High Uncertainty — Insufficient Data'
                    ? 'text-amber-800'
                    : 'text-teal-800'
                }`}
              >
                {examReadinessReport.overallConfidence}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReadinessExpanded((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50"
            >
              {readinessExpanded ? 'Hide Topic Mastery Estimates' : 'Show Topic Mastery Estimates'}
            </button>
          </div>
        </div>

        {/* Mandatory Honesty & Blueprint Limitations Notices */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-lg flex items-start gap-2.5 text-amber-950">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold">Sampling &amp; Uncertainty Notice</p>
              <p className="leading-relaxed text-amber-900">
                {examReadinessReport.uncertaintyDisclosure}
              </p>
            </div>
          </div>
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5 text-slate-800">
            <ShieldAlert className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold text-[#0B1F3A]">Blueprint Methodology Disclosure</p>
              <p className="leading-relaxed text-slate-600">
                {examReadinessReport.blueprintDisclosure}
              </p>
            </div>
          </div>
        </div>

        {readinessExpanded && (
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[#0B1F3A]">
                  <th className="py-2.5 px-4 font-semibold">Curriculum Topic</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Internal Weight</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Est. Mastery</th>
                  <th className="py-2.5 px-4 font-semibold">Confidence</th>
                  <th className="py-2.5 px-4 font-semibold">Cross-Module Signals</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {examReadinessReport.topics.map((tm) => (
                  <tr key={tm.topic} className="hover:bg-slate-50/50">
                    <td className="py-2.5 px-4 font-medium text-[#0B1F3A]">{tm.topic}</td>
                    <td className="py-2.5 px-4 text-right font-mono text-slate-500">
                      {tm.blueprintWeight}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-[#0B1F3A]">
                      {tm.estimatedMastery !== null ? `${tm.estimatedMastery}%` : '—'}
                    </td>
                    <td
                      className={`py-2.5 px-4 font-medium ${
                        tm.confidenceLevel === 'High Uncertainty — Insufficient Data'
                          ? 'text-amber-700'
                          : tm.confidenceLevel === 'Higher Confidence'
                          ? 'text-teal-700'
                          : 'text-slate-700'
                      }`}
                    >
                      {tm.confidenceLevel}
                    </td>
                    <td className="py-2.5 px-4 text-slate-600 font-mono text-[11px]">
                      {tm.signalSummary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Performance Over Time & Intelligent Multi-Factor Priority List */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <section className="xl:col-span-6 min-w-0 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#0B1F3A]">
            Examination Performance Over Time
          </h2>
          {trendSessions.length === 0 ? (
            <div className="py-12 px-4 text-center border border-dashed border-slate-200 rounded-lg text-xs text-slate-500">
              Complete timed mock examinations in the Simulator to plot your score trajectory over time.
            </div>
          ) : (
            <div className="space-y-3">
              <svg viewBox="0 0 560 180" className="w-full h-44 bg-slate-50 rounded-lg border border-slate-200">
                <line x1="40" y1="145" x2="530" y2="145" stroke="#CBD5E1" strokeWidth="1" />
                <line x1="40" y1="75" x2="530" y2="75" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1" />
                <text x="8" y="79" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono">65%</text>
                <text x="8" y="29" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono">100%</text>
                {trendSessions.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="2.5"
                    points={trendSessions
                      .map((s, idx) => {
                        const x = 55 + (idx / (trendSessions.length - 1)) * 460;
                        const y = 145 - (s.percentage / 100) * 120;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                )}
                {trendSessions.map((s, idx) => {
                  const x =
                    trendSessions.length === 1
                      ? 280
                      : 55 + (idx / (trendSessions.length - 1)) * 460;
                  const y = 145 - (s.percentage / 100) * 120;
                  return (
                    <g key={s.id}>
                      <circle cx={x} cy={y} r="5" fill="#0B1F3A" stroke="#FFFFFF" strokeWidth="2" />
                      <text x={x} y={y - 10} textAnchor="middle" fill="#0B1F3A" fontSize="10" fontFamily="IBM Plex Mono">
                        {s.percentage}%
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </section>

        <section className="xl:col-span-6 min-w-0 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-teal-700 shrink-0" />
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Ranked Remediation Priority Queue
              </h2>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Multi-signal score</span>
          </div>
          <div className="divide-y divide-slate-100">
            {intelligentWeaknessReport.topics.slice(0, 5).map((item) => {
              const hasTopicMisses = missedQuestions.some((q) => q.topic === item.topic);
              return (
                <div
                  key={item.topic}
                  className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-sm font-semibold text-[#0B1F3A] leading-snug break-words">
                      {item.topic}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed break-words">
                      {item.priorityTier} Priority ({item.dataAdequacy}) ·{' '}
                      {item.reasons.join(' · ') || `Internal weight ${item.blueprintWeight}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                    {hasTopicMisses && (
                      <button
                        type="button"
                        onClick={() => void handleCreateTopicCardsFromMisses(item.topic)}
                        className="px-2.5 py-1.5 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                      >
                        + Cards
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => launchQBankWithFilter({ topic: item.topic, status: 'all' })}
                      className="px-3.5 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200/70 rounded-lg whitespace-nowrap"
                    >
                      Practice
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Clinical Case Examiner Rubric & Resume Panel */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Award className="w-4 h-4 text-teal-700 shrink-0" />
            <div>
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Clinical Case Examiner Progress &amp; Rubric Breakdown
              </h2>
              <p className="text-xs text-slate-500">
                Tracks multi-stage case scores, weakest consultant domain, and incomplete cases to resume.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveModule('cases')}
            className="text-xs font-medium text-teal-700 hover:underline whitespace-nowrap shrink-0"
          >
            Open AI Case Examiner
          </button>
        </div>

        {dashboardStats.caseStats.startedCount === 0 ? (
          <div className="py-8 px-4 text-center border border-dashed border-slate-200 rounded-lg text-xs text-slate-500 space-y-2">
            <p>
              No interactive clinical cases started yet. Attempt a progressive case discussion to track consultant rubric metrics.
            </p>
            <button
              type="button"
              onClick={() => setActiveModule('cases')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800"
            >
              Start Clinical Case Discussion
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <p className="text-[11px] text-slate-500">Cases Started</p>
                  <p className="text-xl font-bold font-mono text-[#0B1F3A] mt-0.5">
                    {dashboardStats.caseStats.startedCount}
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <p className="text-[11px] text-slate-500">Completed</p>
                  <p className="text-xl font-bold font-mono text-teal-700 mt-0.5">
                    {dashboardStats.caseStats.completedCount}
                  </p>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <p className="text-[11px] text-slate-500">Avg Weighted Rubric</p>
                  <p className="text-xl font-bold font-mono text-[#0B1F3A] mt-0.5">
                    {dashboardStats.caseStats.averageScore > 0
                      ? `${dashboardStats.caseStats.averageScore}%`
                      : '—'}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {RUBRIC_DIMENSIONS.map((dim) => {
                  const score = dashboardStats.caseStats.rubricAverages[dim.key];
                  return (
                    <div key={dim.key} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-700 font-medium truncate">
                          {dim.label} ({dim.weightPercent}%)
                        </span>
                        <span className="font-mono tabular-nums font-semibold text-[#0B1F3A]">
                          {dashboardStats.caseStats.averageScore > 0 ? `${score}%` : '—'}
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-sm overflow-hidden">
                        <div
                          className={`h-full ${
                            dashboardStats.caseStats.averageScore === 0
                              ? 'w-0'
                              : score >= 75
                                ? 'bg-teal-600'
                                : score >= 55
                                  ? 'bg-amber-500'
                                  : 'bg-red-600'
                          }`}
                          style={{
                            width: `${dashboardStats.caseStats.averageScore > 0 ? Math.max(4, score) : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {dashboardStats.caseStats.weakestRubricDomain && (
                <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  Weakest examiner domain:{' '}
                  <strong>{dashboardStats.caseStats.weakestRubricDomain.label}</strong> (
                  {dashboardStats.caseStats.weakestRubricDomain.score}%)
                </p>
              )}
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <p className="text-xs font-semibold text-[#0B1F3A]">
                Recent &amp; Incomplete Clinical Cases
              </p>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
                {dashboardStats.caseStats.recentAttempts.map((ca) => (
                  <div
                    key={ca.caseId}
                    className="p-3 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-xs font-semibold text-[#0B1F3A] truncate">
                        {ca.caseTitle || ca.topic}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {ca.topic} · {ca.status === 'completed' ? 'Completed' : `Stage ${ca.unlockedStage}/6`}
                        {ca.overallScore > 0 ? ` · Rubric ${ca.overallScore}%` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => launchCaseById(ca.caseId)}
                      className="px-3 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200/70 rounded-lg whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      {ca.status === 'completed' ? 'Review Case' : `Resume Stage ${ca.unlockedStage}/6`}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Full 26-Topic Cross-Module Weakness & Subtopic Matrix */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              Complete 26-Topic Cross-Module Weakness &amp; Subtopic Matrix
            </h2>
            <p className="text-xs text-slate-500">
              Combines Q-Bank, Mock Exams, Case Rubric, and Flashcard lapses. Topics with &lt;3 graded items are marked Insufficient Data.
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            Adequate Data: {intelligentWeaknessReport.adequateDataCount}/26
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[#0B1F3A]">
                <th className="py-3 px-4 font-semibold">#</th>
                <th className="py-3 px-4 font-semibold">Curriculum Topic &amp; Subtopics</th>
                <th className="py-3 px-4 font-semibold">Classification</th>
                <th className="py-3 px-4 font-semibold text-right">Combined Acc</th>
                <th className="py-3 px-4 font-semibold text-right">Cards Due / Lapses</th>
                <th className="py-3 px-4 font-semibold text-right">Coverage</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ESENEPH_CURRICULUM.map((bp) => {
                const w = weaknessByTopic.get(bp.topic);
                const st = dashboardStats.topicStats.find((t) => t.topic === bp.topic);
                const hasSubtopics = Boolean(w && w.subtopics.length > 0);
                const isExpanded = Boolean(expandedTopics[bp.topic]);
                const topicHasMisses = missedQuestions.some((q) => q.topic === bp.topic);
                const combinedAcc = w?.combinedAccuracy ?? null;

                return (
                  <React.Fragment key={bp.topic}>
                    <tr className="hover:bg-slate-50/50">
                      <td className="py-2.5 px-4 font-mono text-slate-500">{bp.number}</td>
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-1.5">
                          {hasSubtopics && (
                            <button
                              type="button"
                              aria-label={`Toggle subtopics for ${bp.topic}`}
                              onClick={() =>
                                setExpandedTopics((prev) => ({
                                  ...prev,
                                  [bp.topic]: !prev[bp.topic],
                                }))
                              }
                              className="p-0.5 text-slate-400 hover:text-[#0B1F3A]"
                            >
                              {isExpanded ? (
                                <ChevronDown className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronRight className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                          <div>
                            <p className="font-medium text-[#0B1F3A]">{bp.topic}</p>
                            <p className="text-[11px] font-mono text-slate-400">
                              Weight {bp.blueprintWeight}
                              {st && st.attempted > 0 ? ` · Avg pace ${st.avgTimeSec}s` : ''}
                              {w?.daysSinceLastRevision !== null && w?.daysSinceLastRevision !== undefined
                                ? ` · Revised ${w.daysSinceLastRevision}d ago`
                                : ''}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 px-4 text-xs">
                        <span
                          className={`font-medium ${
                            w?.status === 'Critical Weakness'
                              ? 'text-red-700'
                              : w?.status === 'Needs Consolidation'
                              ? 'text-amber-700'
                              : w?.status === 'On Track'
                              ? 'text-teal-700'
                              : 'text-slate-500'
                          }`}
                        >
                          {w?.status || 'Insufficient Data'}
                        </span>
                        <span className="block text-[11px] text-slate-400 font-mono">
                          {w?.combinedAttempts || 0} items · {w?.dataAdequacy || 'Insufficient Data'}
                        </span>
                      </td>
                      <td
                        className={`py-2.5 px-4 text-right font-mono tabular-nums font-semibold ${
                          combinedAcc === null
                            ? 'text-slate-400'
                            : combinedAcc >= 75
                            ? 'text-teal-700'
                            : combinedAcc >= 55
                            ? 'text-amber-700'
                            : 'text-red-700'
                        }`}
                      >
                        {combinedAcc !== null ? `${combinedAcc}%` : '—'}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-xs text-slate-600">
                        {w ? `${w.flashcardDueCount} due / ${w.flashcardLapses} laps` : '0 / 0'}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-xs text-slate-600">
                        {w ? `${w.coveragePct}%` : '0%'}
                      </td>
                      <td className="py-2.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-3 text-xs">
                          {topicHasMisses && (
                            <button
                              type="button"
                              onClick={() => void handleCreateTopicCardsFromMisses(bp.topic)}
                              className="font-medium text-[#0B1F3A] hover:underline"
                            >
                              Make Cards
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setActiveModule('revision')}
                            className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-[#0B1F3A]"
                          >
                            <Layers className="w-3 h-3" />
                            Cards
                          </button>
                          <button
                            type="button"
                            onClick={() => launchQBankWithFilter({ topic: bp.topic, status: 'all' })}
                            className="font-medium text-teal-700 hover:underline"
                          >
                            Practice
                          </button>
                        </div>
                      </td>
                    </tr>
                    {isExpanded && w && w.subtopics.length > 0 && (
                      <tr className="bg-slate-50/70">
                        <td />
                        <td colSpan={6} className="py-2.5 px-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
                            {w.subtopics.map((sub) => (
                              <div
                                key={sub.subtopic}
                                className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-md px-3 py-1.5"
                              >
                                <span className="truncate text-[#0B1F3A] font-medium">
                                  {sub.subtopic}
                                </span>
                                <span className="font-mono tabular-nums text-slate-600 shrink-0">
                                  {sub.accuracy}% ({sub.correct}/{sub.attempted})
                                  {!sub.adequateData ? ' · <3q' : ''}
                                </span>
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

