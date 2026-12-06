import React, { useCallback, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  Loader2,
  Lock,
  Play,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_TOPICS,
  type CardiologyModuleId,
  type CardiologyQuestionReference,
} from '../types/cardiology';

interface SanitisedGeneralQuestion {
  id: string;
  category: string;
  subcategory: string;
  learningObjective?: string;
  difficulty: string;
  questionType: string;
  guidelineFramework: string;
  estimatedTimeSec: number;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  clinicalVignette: string;
  investigations: Array<{ parameter: string; siValue: string; referenceRange?: string; flag?: string }>;
  options: [string, string, string, string, string];
  simulatedScenarioDisclosed?: boolean;
  relatedModuleLinks?: CardiologyModuleId[];
}

interface GradedGeneralResult {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  title: string;
  learningObjective?: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<string, string>;
  pathophysiology: string;
  clinicalReasoning: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferences: CardiologyQuestionReference[];
  trialReferenceIds: string[];
  relatedModuleLinks: CardiologyModuleId[];
}

export const GeneralQuestionBankPreviewPanel: React.FC = () => {
  const { user, isAdmin, setActiveModule } = useCardiology();

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<string>('All');
  const [framework, setFramework] = useState<string>('All');
  const [trialOnly, setTrialOnly] = useState(false);
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [questions, setQuestions] = useState<SanitisedGeneralQuestion[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [grading, setGrading] = useState(false);
  const [gradedResult, setGradedResult] = useState<GradedGeneralResult | null>(null);
  const [openSession, setOpenSession] = useState(false);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const launchPreviewSession = useCallback(async () => {
    if (!isAdmin || !user) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const qs = new URLSearchParams();
      qs.set('includeDrafts', 'true');
      qs.set('page', '1');
      qs.set('pageSize', '20');
      qs.set('shuffleSeed', String(Date.now()));
      if (selectedCategories.length > 0) qs.set('categories', selectedCategories.join(','));
      if (difficulty !== 'All') qs.set('difficulty', difficulty);
      if (framework !== 'All') qs.set('guidelineFramework', framework);
      if (trialOnly) qs.set('trialOnly', 'true');
      if (search.trim()) qs.set('search', search.trim());

      const resp = await fetch(`/api/cardiology/general-questions?${qs.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      if (!data.items || data.items.length === 0) {
        setError('No authored general cardiology drafts matched those filters.');
        return;
      }
      setQuestions(data.items);
      setActiveIdx(0);
      setSelectedOption(null);
      setGradedResult(null);
      setOpenSession(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load draft preview session.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin, user, selectedCategories, difficulty, framework, trialOnly, search]);

  const submitAnswer = async () => {
    const q = questions[activeIdx];
    if (!q || selectedOption === null || !user) return;
    setGrading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const resp = await fetch(
        `/api/cardiology/general-questions/${encodeURIComponent(q.id)}/grade`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ selectedIndex: selectedOption }),
        }
      );
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      setGradedResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Server-side grading failed.');
    } finally {
      setGrading(false);
    }
  };

  if (!isAdmin) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="text-xs text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-[#0B1F3A] dark:text-white">
              General Cardiology Question Bank (Phase 7A Development):
            </span>{' '}
            New postgraduate questions are stored securely server-side as unpublished drafts
            awaiting specialist cardiologist review and publication. Scored learner examinations
            remain disabled until specialist approval and production activation.
          </div>
        </div>
      </section>
    );
  }

  const currentQuestion = questions[activeIdx];

  return (
    <section className="rounded-xl border border-[#0B1F3A]/20 bg-white p-5 dark:border-rose-900/50 dark:bg-[#0D1B30]">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin-Only Server-Backed Preview · Phase 7A General Question Bank
          </div>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Protected Server-Graded Draft Runner (No Pre-Answer Key Exposure)
          </h3>
        </div>
        {openSession ? (
          <button
            type="button"
            onClick={() => setOpenSession(false)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
          >
            Back to Filters
          </button>
        ) : (
          <button
            type="button"
            disabled={loading}
            onClick={() => void launchPreviewSession()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 dark:bg-rose-700 dark:hover:bg-rose-600"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
            Start Admin Draft Preview
          </button>
        )}
      </div>

      {error && (
        <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {!openSession ? (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by subcategory or keyword..."
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="All">All Difficulties</option>
              {CARDIOLOGY_DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <select
              value={framework}
              onChange={(e) => setFramework(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="All">All Guideline Frameworks</option>
              <option value="ESC">ESC</option>
              <option value="ACC/AHA">ACC/AHA</option>
              <option value="Comparative (ESC vs ACC/AHA)">Comparative (ESC vs ACC/AHA)</option>
              <option value="International / General">International / General</option>
            </select>
            <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={trialOnly}
                onChange={(e) => setTrialOnly(e.target.checked)}
              />
              Landmark Trials Only
            </label>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CARDIOLOGY_TOPICS.map((cat) => {
              const active = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-600 dark:bg-rose-700'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        currentQuestion && (
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 text-xs dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-[#9F1239] dark:text-rose-400">
                  {currentQuestion.id}
                </span>
                <span className="text-slate-600 dark:text-slate-300">
                  Question {activeIdx + 1} of {questions.length}
                </span>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] dark:bg-slate-800">
                  {currentQuestion.category}
                </span>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] dark:bg-slate-800">
                  {currentQuestion.difficulty}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={activeIdx <= 0}
                  onClick={() => {
                    setActiveIdx((i) => i - 1);
                    setSelectedOption(null);
                    setGradedResult(null);
                  }}
                  className="rounded border border-slate-300 px-2 py-1 disabled:opacity-40 dark:border-slate-700"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={activeIdx >= questions.length - 1}
                  onClick={() => {
                    setActiveIdx((i) => i + 1);
                    setSelectedOption(null);
                    setGradedResult(null);
                  }}
                  className="rounded border border-slate-300 px-2 py-1 disabled:opacity-40 dark:border-slate-700"
                >
                  Next
                </button>
              </div>
            </div>

            <div className="space-y-2 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
              <p>{currentQuestion.clinicalVignette}</p>
              {currentQuestion.investigations.length > 0 && (
                <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                  {currentQuestion.investigations.map((inv, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900"
                    >
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {inv.parameter}:{' '}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">{inv.siValue}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = gradedResult && gradedResult.correctIndex === idx;
                const isWrongPick =
                  gradedResult && isSelected && gradedResult.correctIndex !== idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={Boolean(gradedResult)}
                    onClick={() => setSelectedOption(idx)}
                    className={`flex w-full items-start gap-2.5 rounded-lg border p-3 text-left text-xs transition-colors ${
                      isCorrect
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-100'
                        : isWrongPick
                          ? 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-100'
                          : isSelected
                            ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                            : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0D1B30]'
                    }`}
                  >
                    <span className="font-mono font-bold">{String.fromCharCode(65 + idx)}.</span>
                    <span className="flex-1">{opt}</span>
                    {isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                    {isWrongPick && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                  </button>
                );
              })}
            </div>

            {!gradedResult ? (
              <button
                type="button"
                disabled={selectedOption === null || grading}
                onClick={() => void submitAnswer()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-40 dark:bg-rose-700"
              >
                {grading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Submit for Server-Side Grading
              </button>
            ) : (
              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-[#0B1F3A] dark:text-white">
                    {gradedResult.isCorrect ? 'Correct' : 'Incorrect'} — {gradedResult.title}
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Unpublished Draft Preview (No Scored Credit)
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-200">
                  <strong>Rationale:</strong> {gradedResult.correctAnswerExplanation}
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  <strong>Pathophysiology:</strong> {gradedResult.pathophysiology}
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  <strong>Clinical Management:</strong> {gradedResult.clinicalManagementImplications}
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  <strong>Exam Pearl:</strong> {gradedResult.examinationPearl}
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  <strong>Common Trap:</strong> {gradedResult.commonExaminationTrap}
                </p>
                {gradedResult.guidelineReferences.length > 0 && (
                  <div>
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      Verified Guideline References:
                    </div>
                    <ul className="mt-1 space-y-0.5 pl-4 list-disc">
                      {gradedResult.guidelineReferences.map((ref) => (
                        <li key={ref.id}>
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#9F1239] underline dark:text-rose-400"
                          >
                            {ref.title} ({ref.organization} {ref.year})
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {gradedResult.relatedModuleLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                      <Layers className="h-3.5 w-3.5" />
                      Related Modules:
                    </span>
                    {gradedResult.relatedModuleLinks.map((mod) => (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => setActiveModule(mod)}
                        className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-200"
                      >
                        <BookOpen className="h-3 w-3" />
                        {mod}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )
      )}
    </section>
  );
};
