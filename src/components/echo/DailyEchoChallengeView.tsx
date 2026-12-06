import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Loader2,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import type { CardiologyTopic } from '../../types/cardiology';
import type { DailyEchoChallengeRecord } from '../../types/echoExamination';
import type {
  EchoQuestionGradedResult,
  SanitizedPreSubmissionEchoQuestion,
} from '../../types/echoQuestions';
import {
  computeStreaksFromUniqueDateKeys,
  getNextUtcResetLocalLabel,
  toUtcDateKey,
} from '../../utils/cardiologyExamShared';
import {
  loadDailyEchoChallengesFromFirestore,
  recordEchoLearnerAttemptToFirestore,
  saveDailyEchoChallengeToFirestore,
} from '../../utils/echoQuestionBankFirestore';
import { InteractiveEchoViewer } from './InteractiveEchoViewer';

interface DailyChallengeApiResponse {
  dateKey: string;
  timezonePolicy: string;
  available: boolean;
  publishedEligibleCount: number;
  adminPreviewEligibleCount?: number;
  isAdminPreview: boolean;
  question: SanitizedPreSubmissionEchoQuestion | null;
}

export interface DailyEchoChallengeViewProps {
  onBack?: () => void;
}

export function DailyEchoChallengeView({ onBack }: DailyEchoChallengeViewProps) {
  const { user, isAdmin, toggleQuestionBookmark, createFlashcardFromQuestion, recordQuestionAttempt } =
    useCardiology();

  const [adminPreview, setAdminPreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dailyData, setDailyData] = useState<DailyChallengeApiResponse | null>(null);
  const [history, setHistory] = useState<DailyEchoChallengeRecord[]>([]);
  const [idToken, setIdToken] = useState('');

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [graded, setGraded] = useState<EchoQuestionGradedResult | null>(null);
  const [startedAtMs, setStartedAtMs] = useState<number>(() => Date.now());
  const [bookmarked, setBookmarked] = useState(false);
  const [flashcardSaved, setFlashcardSaved] = useState(false);
  const [duplicateNotice, setDuplicateNotice] = useState<string | null>(null);

  const todayUtc = toUtcDateKey();
  const nextResetLocal = useMemo(() => getNextUtcResetLocalLabel(), []);

  useEffect(() => {
    let active = true;
    const loadDaily = async () => {
      setLoading(true);
      setError(null);
      setGraded(null);
      setSelectedIndex(null);
      setDuplicateNotice(null);
      try {
        const headers: Record<string, string> = {};
        if (adminPreview && isAdmin && user) {
          const token = await user.getIdToken();
          if (active) setIdToken(token);
          headers.Authorization = `Bearer ${token}`;
        }
        const url =
          adminPreview && isAdmin
            ? '/api/cardiology/echo-exams/daily?adminPreview=true'
            : '/api/cardiology/echo-exams/daily';
        const res = await fetch(url, { headers });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(body.error || 'Unable to load Daily Echo Challenge.');
        }
        if (active) {
          setDailyData(body as DailyChallengeApiResponse);
          setStartedAtMs(Date.now());
        }

        if (user && user.emailVerified) {
          try {
            const records = await loadDailyEchoChallengesFromFirestore();
            if (active) setHistory(records);
          } catch {
            // Firestore daily history unavailable
          }
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load Daily Echo Challenge.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadDaily();
    return () => {
      active = false;
    };
  }, [adminPreview, isAdmin, user]);

  const genuineHistory = useMemo(
    () => history.filter((h) => !h.isAdminPreview),
    [history]
  );

  const todayAlreadyCompleted = useMemo(
    () => genuineHistory.find((h) => h.dateKey === (dailyData?.dateKey || todayUtc)) || null,
    [genuineHistory, dailyData?.dateKey, todayUtc]
  );

  const streaks = useMemo(
    () => computeStreaksFromUniqueDateKeys(genuineHistory.map((h) => h.dateKey)),
    [genuineHistory]
  );

  const handleSubmit = async () => {
    if (!dailyData?.question || selectedIndex === null) return;
    setSubmitting(true);
    setError(null);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (user) {
        const token = await user.getIdToken();
        setIdToken(token);
        headers.Authorization = `Bearer ${token}`;
      }
      const res = await fetch(
        `/api/cardiology/echo-questions/${encodeURIComponent(dailyData.question.id)}/grade`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            selectedIndex,
            adminPreview: dailyData.isAdminPreview,
          }),
        }
      );
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || 'Unable to grade Daily Echo Challenge.');
      }
      const result = body as EchoQuestionGradedResult;
      setGraded(result);

      const elapsedSec = Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));
      if (!dailyData.isAdminPreview && user) {
        const dailyRecord: DailyEchoChallengeRecord = {
          dateKey: dailyData.dateKey,
          userId: user.uid,
          questionId: dailyData.question.id,
          learnerSafeCode: dailyData.question.learnerSafeCode,
          echoDomain: dailyData.question.echoDomain,
          echoCurriculumCategory: dailyData.question.echoCurriculumCategory,
          linkedEchoCaseId: dailyData.question.linkedEchoCaseId,
          selectedIndex,
          isCorrect: result.isCorrect,
          timeSpentSec: elapsedSec,
          bookmarked,
          flashcardCreated: flashcardSaved,
          isAdminPreview: false,
          completedAtIso: new Date().toISOString(),
        };
        const saved = await saveDailyEchoChallengeToFirestore(dailyRecord).catch(() => ({
          persisted: false,
          alreadyCompletedToday: false,
        }));
        if (saved.alreadyCompletedToday) {
          setDuplicateNotice(
            'Today’s UTC Daily Echo Challenge was already recorded — duplicate submission did not inflate your streak.'
          );
        } else if (saved.persisted) {
          setHistory((prev) => [dailyRecord, ...prev]);
        }

        // Persist genuine learner attempt for analytics
        await recordEchoLearnerAttemptToFirestore({
          questionId: dailyData.question.id,
          topic: dailyData.question.category,
          subcategory: dailyData.question.subcategory,
          difficulty: dailyData.question.difficulty,
          guidelineFramework: dailyData.question.guidelineFramework,
          echoDomain: dailyData.question.echoDomain,
          echoCurriculumCategory: dailyData.question.echoCurriculumCategory,
          linkedEchoCaseId: dailyData.question.linkedEchoCaseId,
          selectedIndex,
          isCorrect: result.isCorrect,
          timeSpentSec: elapsedSec,
          isAdminPreview: false,
        }).catch(() => {});

        await recordQuestionAttempt({
          question: {
            id: dailyData.question.id,
            category: dailyData.question.category,
            subcategory: dailyData.question.subcategory,
            difficulty: dailyData.question.difficulty,
            guidelineFramework: dailyData.question.guidelineFramework,
            trialReferenceIds: [],
            version: dailyData.question.version,
          },
          selectedIndex,
          isCorrect: result.isCorrect,
          timeSpentSec: elapsedSec,
          modality: 'echo',
        }).catch(() => {});
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit Daily Echo Challenge.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookmark = async () => {
    if (!dailyData?.question) return;
    setBookmarked((b) => !b);
    await toggleQuestionBookmark(
      dailyData.question.id,
      dailyData.question.category as CardiologyTopic
    ).catch(() => {});
  };

  const handleCreateFlashcard = async () => {
    if (!dailyData?.question || !graded || flashcardSaved) return;
    const firstRef = graded.guidelineReferences[0];
    await createFlashcardFromQuestion({
      sourceQuestionId: dailyData.question.id,
      topic: dailyData.question.category,
      front: `${dailyData.question.learnerSafeCode}: ${dailyData.question.clinicalVignette.slice(0, 220)}`,
      answer: `${graded.correctAnswerExplanation}\n\nPearl: ${graded.examinationPearl}`,
      guidelineAnchor: firstRef
        ? `${firstRef.organization} ${firstRef.year}: ${firstRef.title}`
        : 'ESC / ASE / EACVI Echocardiography',
    }).catch(() => {});
    setFlashcardSaved(true);
  };

  return (
    <div className="space-y-5">
      {/* Header & Streak Bar */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Examination Centre</span>
                </button>
              )}
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
                Mode 17 · Daily Echo Challenge
              </span>
            </div>
            <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
              Daily Echocardiography Challenge ({dailyData?.dateKey || todayUtc} UTC)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Deterministic daily selection resetting at 00:00 UTC. Next reset in your local
              timezone:{' '}
              <strong className="text-slate-800 dark:text-slate-200">
                {nextResetLocal.nextResetLocalDisplay} ({nextResetLocal.timeZoneName})
              </strong>
              .
            </p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setAdminPreview((v) => !v)}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                adminPreview
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{adminPreview ? 'Admin Preview: ON' : 'Admin Preview Mode'}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
            <div className="text-slate-500 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-600" />
              <span>Current Streak</span>
            </div>
            <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
              {streaks.currentStreakDays} day{streaks.currentStreakDays === 1 ? '' : 's'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
            <div className="text-slate-500 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>Longest Streak</span>
            </div>
            <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
              {streaks.longestStreakDays} day{streaks.longestStreakDays === 1 ? '' : 's'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
            <div className="text-slate-500">Completed Days</div>
            <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
              {genuineHistory.length}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
            <div className="text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>Published Pool</span>
            </div>
            <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
              {dailyData?.publishedEligibleCount ?? 0} live
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-8 flex items-center gap-2 text-xs text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Loading Daily Echocardiography Challenge...</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/30 p-4 text-xs text-rose-900 dark:text-rose-200">
          {error}
        </div>
      )}

      {/* Honest 0-Published Empty State */}
      {!loading && dailyData && !dailyData.available && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-3">
          <AlertTriangle className="w-8 h-8 text-amber-600 mx-auto" />
          <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
            No Published Daily Echocardiography Challenge Available Yet
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Currently <strong className="font-mono">0</strong> specialist-approved echocardiography
            examination items are published to learners. Draft questions are strictly held back
            until cardiology specialist review and explicit publication. Check back once clinical
            items are published, or use the Echocardiography Calculation Laboratory and Standard
            Views reference in the meantime.
          </p>
          {isAdmin && !adminPreview && (
            <button
              type="button"
              onClick={() => setAdminPreview(true)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Preview Today&apos;s Deterministic Selection (Admin Only)</span>
            </button>
          )}
        </div>
      )}

      {/* Active Daily Question */}
      {!loading && dailyData?.available && dailyData.question && (
        <div className="space-y-4">
          {dailyData.isAdminPreview && (
            <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>
                <strong>Administrator Preview Mode:</strong> This draft question is unpublished.
                Submitting in Preview Mode will NOT record a learner streak or modify learner
                analytics.
              </span>
            </div>
          )}

          {todayAlreadyCompleted && !dailyData.isAdminPreview && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/30 p-3 text-xs text-emerald-900 dark:text-emerald-200">
              You have already completed today&apos;s UTC Daily Echo Challenge (
              {todayAlreadyCompleted.isCorrect ? 'Correct' : 'Incorrect'}). You may review it again
              without inflating your streak.
            </div>
          )}

          {duplicateNotice && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200">
              {duplicateNotice}
            </div>
          )}

          {dailyData.question.mediaBasedQuestion && dailyData.question.linkedMediaAssets.length > 0 && (
            <InteractiveEchoViewer
              assets={dailyData.question.linkedMediaAssets}
              annotations={graded ? graded.postSubmissionAnnotations : []}
              learnerMode={true}
              answerSubmitted={Boolean(graded)}
              authToken={dailyData.isAdminPreview ? idToken : undefined}
              caseIdForCacheScope={`daily_${dailyData.question.id}`}
            />
          )}

          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[#0B1F3A] dark:text-slate-200">
                  {dailyData.question.learnerSafeCode}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {dailyData.question.echoCurriculumCategory}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {dailyData.question.difficulty}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void handleBookmark()}
                className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg border text-xs font-medium cursor-pointer ${
                  bookmarked
                    ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{bookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>
            </div>

            <div className="text-sm leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-line">
              {dailyData.question.clinicalVignette}
            </div>

            {dailyData.question.haemodynamicInputPanel &&
              dailyData.question.haemodynamicInputPanel.length > 0 && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3.5 text-xs space-y-1.5">
                  <div className="font-semibold text-[#0B1F3A] dark:text-white">
                    Haemodynamic Measurements Provided
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {dailyData.question.haemodynamicInputPanel.map((inp, inpIdx) => (
                      <div
                        key={`${inp.label}_${inpIdx}`}
                        className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] px-2.5 py-1.5"
                      >
                        <div className="text-[11px] text-slate-500">{inp.label}</div>
                        <div className="font-mono font-bold text-[#0B1F3A] dark:text-white">
                          {inp.value} {inp.unit || ''}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            <div className="space-y-2">
              {dailyData.question.options.map((opt, idx) => {
                const isSelected = selectedIndex === idx;
                const isCorrectOpt = graded && graded.correctIndex === idx;
                const isWrongSelected = graded && isSelected && !graded.isCorrect;

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={Boolean(graded)}
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-full min-h-[48px] text-left rounded-lg border px-4 py-3 text-xs transition-colors flex items-start gap-3 cursor-pointer disabled:cursor-default ${
                      isCorrectOpt
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                        : isWrongSelected
                          ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100'
                          : isSelected
                            ? 'border-[#0B1F3A] dark:border-rose-500 bg-slate-100 dark:bg-slate-800/80 text-[#0B1F3A] dark:text-white'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className="font-mono font-bold shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>

            {!graded && (
              <button
                type="button"
                disabled={selectedIndex === null || submitting}
                onClick={() => void handleSubmit()}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Submit Daily Answer</span>
              </button>
            )}

            {graded && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className={`inline-flex items-center gap-1.5 font-bold ${
                      graded.isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {graded.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                    <span>
                      {graded.isCorrect ? 'Correct' : 'Incorrect'} — Correct Option:{' '}
                      {String.fromCharCode(65 + graded.correctIndex)}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={flashcardSaved}
                    onClick={() => void handleCreateFlashcard()}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50 cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{flashcardSaved ? 'Flashcard Saved' : 'Create Flashcard'}</span>
                  </button>
                </div>

                <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                  <p className="font-semibold text-[#0B1F3A] dark:text-white">Explanation</p>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {graded.correctAnswerExplanation}
                  </p>
                  {graded.examinationPearl && (
                    <p className="text-emerald-800 dark:text-emerald-300">
                      <strong>Pearl:</strong> {graded.examinationPearl}
                    </p>
                  )}
                  {graded.commonExaminationTrap && (
                    <p className="text-amber-800 dark:text-amber-300">
                      <strong>Exam Trap:</strong> {graded.commonExaminationTrap}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
