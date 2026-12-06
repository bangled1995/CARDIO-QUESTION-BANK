import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Calendar,
  CheckCircle2,
  Flame,
  Loader2,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import {
  ECG_SIMULATED_SCENARIO_DISCLOSURE,
  type CardiologyEcgLearnerQuestionDoc,
  type DailyEcgChallengeRecord,
  type EcgWaveformPayload,
  type SanitizedPreSubmissionEcgQuestion,
} from '../../types/ecg';
import { computeDailyEcgStreak, getEcgDateKey } from '../../utils/ecgExamEngine';
import {
  loadDailyEcgChallengeHistory,
  saveDailyEcgChallengeRecord,
} from '../../utils/ecgQuestionBankFirestore';
import { loadExternalEcgWaveform } from '../../utils/ecgWaveformLoader';
import { InteractiveEcgViewer } from './InteractiveEcgViewer';

interface DailyEcgChallengeViewProps {
  isDarkTheme: boolean;
  publishedLearnerDocs: CardiologyEcgLearnerQuestionDoc[];
  adminPreviewMode: boolean;
}

interface DailyGradeResponse {
  questionId: string;
  isCorrect: boolean;
  correctIndex: number;
  title: string;
  ecgCategory: string;
  correctAnswerExplanation: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferences: { id: string; organization: string; year: string; title: string; url: string }[];
}

export const DailyEcgChallengeView: React.FC<DailyEcgChallengeViewProps> = ({
  isDarkTheme,
  adminPreviewMode,
}) => {
  const { user, isAdmin, toggleQuestionBookmark, createFlashcardFromQuestion, recordQuestionAttempt } =
    useCardiology();

  const todayKey = useMemo(() => getEcgDateKey(), []);
  const [loading, setLoading] = useState(true);
  const [dailyQuestion, setDailyQuestion] = useState<SanitizedPreSubmissionEcgQuestion | null>(null);
  const [publishedEligibleCount, setPublishedEligibleCount] = useState(0);
  const [waveform, setWaveform] = useState<EcgWaveformPayload | null>(null);
  const [loadingWaveform, setLoadingWaveform] = useState(false);

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [gradeResult, setGradeResult] = useState<DailyGradeResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [flashcardSaved, setFlashcardSaved] = useState(false);

  const [history, setHistory] = useState<DailyEcgChallengeRecord[]>([]);
  const startedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    let active = true;
    void loadDailyEcgChallengeHistory(user?.uid).then((rows) => {
      if (active) setHistory(rows);
    });
    return () => {
      active = false;
    };
  }, [user?.uid]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg(null);
    setGradeResult(null);
    setSelectedIdx(null);
    startedAtRef.current = Date.now();

    const loadDaily = async () => {
      try {
        const usePreview = Boolean(isAdmin && adminPreviewMode && user);
        const headers: Record<string, string> = {};
        if (usePreview && user) {
          headers.Authorization = `Bearer ${await user.getIdToken()}`;
        }
        const resp = await fetch(
          `/api/cardiology/ecg-daily?dateKey=${encodeURIComponent(todayKey)}${
            usePreview ? '&adminPreview=true' : ''
          }`,
          { headers }
        );
        const data = (await resp.json()) as {
          question: SanitizedPreSubmissionEcgQuestion | null;
          publishedEligibleCount: number;
          error?: string;
        };
        if (!active) return;
        if (!resp.ok) throw new Error(data.error || 'Unable to fetch Daily ECG Challenge.');
        setDailyQuestion(data.question);
        setPublishedEligibleCount(data.publishedEligibleCount || 0);
      } catch (err) {
        if (!active) return;
        setErrorMsg(err instanceof Error ? err.message : 'Unable to load Daily ECG Challenge.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadDaily();
    return () => {
      active = false;
    };
  }, [todayKey, isAdmin, adminPreviewMode, user]);

  useEffect(() => {
    if (!dailyQuestion) {
      setWaveform(null);
      return;
    }
    const controller = new AbortController();
    setLoadingWaveform(true);
    const run = async () => {
      try {
        const token = isAdmin && adminPreviewMode && user ? await user.getIdToken() : undefined;
        const wf = await loadExternalEcgWaveform(dailyQuestion.waveformAssetRef, controller.signal, {
          authToken: token,
        });
        if (!controller.signal.aborted) setWaveform(wf);
      } catch {
        if (!controller.signal.aborted) setWaveform(null);
      } finally {
        if (!controller.signal.aborted) setLoadingWaveform(false);
      }
    };
    void run();
    return () => controller.abort();
  }, [dailyQuestion, isAdmin, adminPreviewMode, user]);

  const streak = useMemo(() => computeDailyEcgStreak(history, todayKey), [history, todayKey]);
  const todaysRecord = useMemo(
    () => history.find((h) => h.dateKey === todayKey) || null,
    [history, todayKey]
  );

  const handleSubmitDaily = async () => {
    if (!dailyQuestion || selectedIdx === null || submitting) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (user) {
        headers.Authorization = `Bearer ${await user.getIdToken()}`;
      }
      const resp = await fetch(
        `/api/cardiology/ecg-questions/${encodeURIComponent(dailyQuestion.id)}/grade`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({ selectedIndex: selectedIdx }),
        }
      );
      const data = (await resp.json()) as DailyGradeResponse & { error?: string };
      if (!resp.ok) throw new Error(data.error || `Grading failed (HTTP ${resp.status}).`);
      setGradeResult(data);

      const elapsed = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
      const rec: DailyEcgChallengeRecord = {
        dateKey: todayKey,
        questionId: dailyQuestion.id,
        linkedEcgCaseId: dailyQuestion.linkedEcgCaseId,
        ecgCaseCode: dailyQuestion.ecgCaseCode,
        selectedIndex: selectedIdx,
        isCorrect: Boolean(data.isCorrect),
        timeSpentSec: elapsed,
        completedAtIso: new Date().toISOString(),
        isAdminPreview: Boolean(isAdmin && adminPreviewMode),
      };
      await saveDailyEcgChallengeRecord(rec, user?.uid);
      setHistory((prev) => [rec, ...prev.filter((r) => r.dateKey !== todayKey)]);

      if (!(isAdmin && adminPreviewMode)) {
        await recordQuestionAttempt({
          question: {
            id: dailyQuestion.id,
            category: 'Arrhythmias',
            subcategory: data.ecgCategory,
            difficulty: dailyQuestion.difficulty,
            guidelineFramework: dailyQuestion.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
            trialReferenceIds: [],
            version: dailyQuestion.version || 1,
          },
          selectedIndex: selectedIdx,
          isCorrect: Boolean(data.isCorrect),
          timeSpentSec: elapsed,
          modality: 'ecg',
          ecgDomain: dailyQuestion.ecgDomain,
          ecgCategory: data.ecgCategory,
          linkedEcgCaseId: dailyQuestion.linkedEcgCaseId,
        }).catch(() => {});
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to grade Daily ECG Challenge.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Daily Header & Streak KPIs */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#9F1239] dark:text-rose-400">
            Daily ECG Challenge · Deterministic UTC Rotation ({todayKey}) · Zero AI Dependency
          </p>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0B1F3A] dark:text-white">
            One Authentic 12-Lead ECG Case Every Day
          </h3>
        </div>
        <div className="flex items-center gap-5 font-mono text-xs">
          <div className="flex items-center gap-1.5">
            <Flame className="h-4 w-4 text-amber-600" />
            <div>
              <div className="text-slate-500">Current Streak</div>
              <div className="text-base font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                {streak.currentStreak}d
              </div>
            </div>
          </div>
          <div className="h-7 w-px bg-slate-200 dark:bg-slate-800" />
          <div>
            <div className="text-slate-500">Completed</div>
            <div className="text-base font-bold tabular-nums text-[#0B1F3A] dark:text-white">
              {streak.totalCompleted}
            </div>
          </div>
          <div className="h-7 w-px bg-slate-200 dark:bg-slate-800" />
          <div>
            <div className="text-slate-500">Today</div>
            <div
              className={`text-sm font-semibold ${
                streak.completedToday
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {streak.completedToday ? 'Completed' : 'Pending'}
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center text-xs text-slate-500">
          Loading deterministic Daily ECG Challenge...
        </div>
      ) : !dailyQuestion ? (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 space-y-3">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#9F1239] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                Daily ECG Challenge Awaiting Published Clinical Pool ({publishedEligibleCount}{' '}
                Published)
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                The Daily ECG Challenge deterministically rotates through specialist-approved,
                published clinical ECG questions without scheduled jobs or daily AI generation. Once
                at least one ECG question is published by a specialist reviewer, today&apos;s case
                will appear here automatically.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <div className="space-y-4">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
                {dailyQuestion.ecgCaseCode} · {dailyQuestion.difficulty}
              </span>
              {todaysRecord && (
                <span className="font-mono text-emerald-700 dark:text-emerald-400">
                  Completed earlier today ({todaysRecord.isCorrect ? 'Correct' : 'Incorrect'})
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500 italic">{ECG_SIMULATED_SCENARIO_DISCLOSURE}</p>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {dailyQuestion.clinicalVignette.replace(ECG_SIMULATED_SCENARIO_DISCLOSURE, '').trim()}
            </p>
          </section>

          <InteractiveEcgViewer
            waveform={waveform}
            loading={loadingWaveform}
            learnerMode={true}
            answerSubmitted={Boolean(gradeResult)}
            isDarkTheme={isDarkTheme}
          />

          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3 text-xs">
            <div className="space-y-2">
              {dailyQuestion.options.map((opt, idx) => {
                const isSelected = selectedIdx === idx;
                const isRight = gradeResult && gradeResult.correctIndex === idx;
                const isWrong = gradeResult && isSelected && gradeResult.correctIndex !== idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={Boolean(gradeResult)}
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full flex items-start gap-3 rounded-lg border px-3.5 py-3 text-left min-h-[46px] cursor-pointer ${
                      isRight
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                        : isWrong
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                        : isSelected
                        ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <span className="font-mono font-bold">{String.fromCharCode(65 + idx)}.</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {errorMsg && <p className="text-[#9F1239] dark:text-rose-400">{errorMsg}</p>}

            {!gradeResult ? (
              <button
                type="button"
                disabled={selectedIdx === null || submitting}
                onClick={() => void handleSubmitDaily()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-40 min-h-[44px] cursor-pointer"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Submit Daily ECG Answer</span>
              </button>
            ) : (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-semibold">
                    {gradeResult.isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-[#9F1239]" />
                    )}
                    <span className="text-[#0B1F3A] dark:text-white">{gradeResult.title}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => void toggleQuestionBookmark(dailyQuestion.id, 'Arrhythmias')}
                      className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-[#9F1239] cursor-pointer"
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                      <span>Bookmark</span>
                    </button>
                    <button
                      type="button"
                      disabled={flashcardSaved}
                      onClick={() => {
                        void createFlashcardFromQuestion({
                          topic: 'Arrhythmias',
                          subtopic: gradeResult.ecgCategory,
                          front: `Daily ECG (${dailyQuestion.ecgCaseCode}): ${gradeResult.title}`,
                          answer: `${gradeResult.correctAnswerExplanation} Pearl: ${gradeResult.examinationPearl}`,
                          guidelineAnchor: gradeResult.guidelineReferences?.[0]?.title,
                          sourceQuestionId: dailyQuestion.id,
                        });
                        setFlashcardSaved(true);
                      }}
                      className="inline-flex items-center gap-1 font-semibold text-[#9F1239] dark:text-rose-400 hover:underline disabled:opacity-50 cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{flashcardSaved ? 'Flashcard Saved' : 'Create Flashcard'}</span>
                    </button>
                  </div>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {gradeResult.correctAnswerExplanation}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  <strong>Pearl:</strong> {gradeResult.examinationPearl}
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Previous Daily Challenges History */}
      {history.length > 0 && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-2.5 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-[#0B1F3A] dark:text-white">
            <Calendar className="h-4 w-4 text-[#9F1239]" />
            <span>Previous Daily ECG Challenge History</span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {history.slice(0, 10).map((item) => (
              <div key={item.dateKey} className="py-2 flex items-center justify-between gap-2 font-mono">
                <span>
                  {item.dateKey} · {item.ecgCaseCode}
                </span>
                <span
                  className={
                    item.isCorrect
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-[#9F1239] dark:text-rose-400'
                  }
                >
                  {item.isCorrect ? 'Correct' : 'Incorrect'} · {item.timeSpentSec}s
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
