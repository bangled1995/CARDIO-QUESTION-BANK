import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Lock,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { ANGIO_100_QUESTION_BLUEPRINT } from '../../data/angioCurriculum';
import type {
  AngioQuestionDomain,
  GradedAngioQuestionResult,
  SanitizedPreSubmissionAngioQuestion,
} from '../../types/angiography';
import { InteractiveAngioViewer } from './InteractiveAngioViewer';

export const AngioQuestionBankView: React.FC = () => {
  const { user, isAdmin } = useCardiology();

  const [questions, setQuestions] = useState<SanitizedPreSubmissionAngioQuestion[]>([]);
  const [meta, setMeta] = useState({
    publishedCount: 0,
    draftCatalogCount: 30,
    completeDraftCount: 28,
    incompleteTemplateCount: 2,
    isAdminPreview: false,
  });
  const [loading, setLoading] = useState(false);
  const [adminPreview, setAdminPreview] = useState(false);
  const [authToken, setAuthToken] = useState<string>('');
  const [domainFilter, setDomainFilter] = useState<AngioQuestionDomain | 'ALL'>('ALL');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [grading, setGrading] = useState(false);
  const [gradeResult, setGradeResult] = useState<GradedAngioQuestionResult | null>(null);
  const [gradeError, setGradeError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const loadQuestions = async () => {
      setLoading(true);
      try {
        const headers: Record<string, string> = {};
        if (adminPreview && isAdmin && user) {
          const token = await user.getIdToken();
          if (active) setAuthToken(token);
          headers.Authorization = `Bearer ${token}`;
        }
        const url =
          adminPreview && isAdmin
            ? '/api/cardiology/angio-questions?includeDrafts=true'
            : '/api/cardiology/angio-questions';
        const res = await fetch(url, { headers });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as {
          questions: SanitizedPreSubmissionAngioQuestion[];
          publishedCount: number;
          draftCatalogCount: number;
          completeDraftCount: number;
          incompleteTemplateCount: number;
          isAdminPreview: boolean;
        };
        if (active) {
          setQuestions(data.questions || []);
          setMeta({
            publishedCount: data.publishedCount,
            draftCatalogCount: data.draftCatalogCount,
            completeDraftCount: data.completeDraftCount,
            incompleteTemplateCount: data.incompleteTemplateCount,
            isAdminPreview: data.isAdminPreview,
          });
          if (data.questions.length > 0) {
            setSelectedQuestionId((prev) =>
              prev && data.questions.some((q) => q.id === prev) ? prev : data.questions[0].id
            );
          } else {
            setSelectedQuestionId(null);
          }
        }
      } catch {
        if (active) setQuestions([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadQuestions();
    return () => {
      active = false;
    };
  }, [adminPreview, isAdmin, user]);

  const filteredQuestions = useMemo(() => {
    if (domainFilter === 'ALL') return questions;
    return questions.filter((q) => q.angioDomain === domainFilter);
  }, [questions, domainFilter]);

  const activeQuestion = useMemo(
    () =>
      filteredQuestions.find((q) => q.id === selectedQuestionId) ||
      filteredQuestions[0] ||
      null,
    [filteredQuestions, selectedQuestionId]
  );

  const handleSelectQuestion = (id: string) => {
    setSelectedQuestionId(id);
    setSelectedOption(null);
    setGradeResult(null);
    setGradeError(null);
  };

  const handleSubmitAnswer = async () => {
    if (!activeQuestion || selectedOption === null) return;
    setGrading(true);
    setGradeError(null);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (isAdmin && user) {
        const token = await user.getIdToken();
        setAuthToken(token);
        headers.Authorization = `Bearer ${token}`;
      }
      const res = await fetch(
        `/api/cardiology/angio-questions/${encodeURIComponent(activeQuestion.id)}/grade`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({ selectedIndex: selectedOption }),
        }
      );
      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errBody.error || `Grading blocked (HTTP ${res.status}).`);
      }
      const result = (await res.json()) as GradedAngioQuestionResult;
      setGradeResult(result);
    } catch (err) {
      setGradeError(err instanceof Error ? err.message : 'Unable to grade answer.');
    } finally {
      setGrading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Admin Preview Toggle */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-rose-700" />
            <h3 className="text-base font-bold text-slate-900">
              Coronary Angiography &amp; Interventional Question Bank
            </h3>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Published learner items: <strong>{meta.publishedCount}</strong> · Authored Phase 5A pilot
            drafts (protected server-side): <strong>{meta.draftCatalogCount}</strong> ({meta.completeDraftCount}{' '}
            complete drafts, {meta.incompleteTemplateCount} incomplete visual templates) · Blueprint
            target: <strong>100 questions</strong>.
          </p>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => {
              setAdminPreview((v) => !v);
              setSelectedOption(null);
              setGradeResult(null);
            }}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition ${
              adminPreview
                ? 'bg-rose-700 text-white border-rose-700'
                : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            <Eye className="w-4 h-4" />
            {adminPreview ? 'Exit Admin Draft Preview' : 'Admin Preview (30 Pilot Drafts)'}
          </button>
        )}
      </div>

      {/* Honest Empty State for Learners when published === 0 */}
      {!loading && questions.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center space-y-3">
          <Lock className="w-8 h-8 text-slate-400 mx-auto" />
          <h4 className="text-base font-bold text-slate-900">
            0 Published Coronary Angiography Questions Available for Learners
          </h4>
          <p className="text-xs text-slate-600 max-w-xl mx-auto leading-relaxed">
            All 30 Phase 5A pilot questions are securely held on the server in unpublished{' '}
            <strong>Draft</strong> status pending consultant interventional cardiologist validation,
            guideline audit, and formal specialist sign-off. No unreviewed drafts or answer keys are
            exposed to learners.
          </p>
        </div>
      )}

      {/* Active Question Workspace (Published Learner or Admin Preview) */}
      {questions.length > 0 && (
        <div className="space-y-4">
          {meta.isAdminPreview && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-950 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                <strong>Admin Draft Preview Active:</strong> Viewing strictly sanitized pre-submission
                pilot drafts. Answer keys and explanations remain server-side until submitted for grading.
              </span>
            </div>
          )}

          {/* Domain Filter */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'ALL', label: `All (${questions.length})` },
                { id: 'angio_anatomy_interpretation', label: 'Anatomy & Interpretation (10)' },
                { id: 'constructed_physiology_calculation', label: 'Physiology & QCA Calculations (10)' },
                { id: 'guideline_pci_revascularisation', label: 'PCI, Antithrombotic & Guidelines (10)' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setDomainFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  domainFilter === f.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Item List */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-3 max-h-[680px] overflow-y-auto space-y-1.5">
              {filteredQuestions.map((q) => {
                const active = activeQuestion?.id === q.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleSelectQuestion(q.id)}
                    className={`w-full text-left p-3 rounded-lg border transition ${
                      active
                        ? 'border-rose-600 bg-rose-50/70'
                        : 'border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-slate-900">
                        {q.learnerSafeCode}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                        {q.difficulty}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-1 line-clamp-1">
                      {q.angioCurriculumCategory}
                    </div>
                    {q.draftCompletenessStatus === 'incomplete_template' && (
                      <div className="mt-1 text-[10px] font-bold text-amber-700">
                        Incomplete Visual Template (Blocked from Publication)
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Question Detail */}
            {activeQuestion && (
              <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-xs font-mono font-bold text-rose-700">
                      {activeQuestion.learnerSafeCode}
                    </span>
                    <span className="mx-2 text-slate-300">|</span>
                    <span className="text-xs font-semibold text-slate-700">
                      {activeQuestion.angioCurriculumCategory}
                    </span>
                  </div>
                  <span className="text-xs font-semibold bg-slate-100 text-slate-800 px-2.5 py-1 rounded">
                    {activeQuestion.difficulty}
                  </span>
                </div>

                {/* Scenario Disclosure */}
                <div className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-700">
                  {activeQuestion.scenarioDisclosure}
                </div>

                {/* Linked Clinical Media Viewer if media-based */}
                {activeQuestion.mediaBasedQuestion &&
                  activeQuestion.linkedAngioCaseId &&
                  activeQuestion.linkedMediaAssets &&
                  activeQuestion.linkedMediaAssets.length > 0 && (
                    <InteractiveAngioViewer
                      caseId={activeQuestion.linkedAngioCaseId}
                      assets={activeQuestion.linkedMediaAssets}
                      annotations={
                        gradeResult
                          ? gradeResult.revealedAnnotations
                          : activeQuestion.nonSpoilerAnnotations
                      }
                      showDiagnosticAnnotations={Boolean(gradeResult)}
                      authToken={authToken}
                      title={`${activeQuestion.linkedAngioCaseCode || 'Clinical Case'} — Protected Clinical Angiogram`}
                    />
                  )}

                {/* Vignette */}
                <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-line">
                  {activeQuestion.clinicalVignette}
                </p>

                {/* Options A-E */}
                <div className="space-y-2.5">
                  {activeQuestion.options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const picked = selectedOption === idx;
                    const isCorrectOpt = gradeResult && gradeResult.correctIndex === idx;
                    const isWrongPicked =
                      gradeResult && picked && gradeResult.correctIndex !== idx;

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={Boolean(gradeResult)}
                        onClick={() => setSelectedOption(idx)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-start gap-3 ${
                          isCorrectOpt
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                            : isWrongPicked
                            ? 'border-rose-500 bg-rose-50 text-rose-950'
                            : picked
                            ? 'border-slate-900 bg-slate-900 text-white'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <span className="font-mono font-bold shrink-0">{letter}.</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {gradeError && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                    {gradeError}
                  </div>
                )}

                {!gradeResult ? (
                  <button
                    type="button"
                    disabled={selectedOption === null || grading}
                    onClick={handleSubmitAnswer}
                    className="min-h-[44px] px-5 py-2.5 rounded-lg bg-rose-700 hover:bg-rose-800 disabled:opacity-40 text-white text-xs font-bold"
                  >
                    {grading ? 'Grading on Server...' : 'Submit Answer for Server Grading'}
                  </button>
                ) : (
                  <div className="space-y-4 pt-3 border-t border-slate-200">
                    <div
                      className={`p-4 rounded-xl border flex items-start gap-3 ${
                        gradeResult.isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-rose-50 border-rose-200 text-rose-950'
                      }`}
                    >
                      {gradeResult.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                      )}
                      <div className="text-xs space-y-1">
                        <div className="font-bold text-sm">
                          {gradeResult.isCorrect ? 'Correct' : 'Incorrect'} —{' '}
                          {gradeResult.diagnosticTitle}
                        </div>
                        <p className="leading-relaxed">{gradeResult.correctAnswerExplanation}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                        <div className="font-bold text-slate-900 mb-1">Pathophysiology</div>
                        <p className="text-slate-700 leading-relaxed">{gradeResult.pathophysiology}</p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                        <div className="font-bold text-slate-900 mb-1">Clinical Management</div>
                        <p className="text-slate-700 leading-relaxed">
                          {gradeResult.clinicalManagementImplications}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-emerald-50/60 border border-emerald-200">
                        <div className="font-bold text-emerald-900 mb-1">Examination Pearl</div>
                        <p className="text-emerald-950 leading-relaxed">
                          {gradeResult.examinationPearl}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200">
                        <div className="font-bold text-amber-900 mb-1">Common Examination Trap</div>
                        <p className="text-amber-950 leading-relaxed">
                          {gradeResult.commonExaminationTrap}
                        </p>
                      </div>
                    </div>

                    {gradeResult.postSubmissionAttribution && (
                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700">
                        <strong>Post-Submission Clinical Media Attribution:</strong>{' '}
                        {gradeResult.postSubmissionAttribution.attributionText} (
                        {gradeResult.postSubmissionAttribution.licence})
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 100-Question Future Blueprint Table */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-5 h-5 text-slate-700" />
          <h3 className="text-base font-bold text-slate-900">
            100-Question Coronary Angiography &amp; Interventional Blueprint (Phase 5A Pilot = 30 Authored)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="py-2 pr-4">Curriculum Category</th>
                <th className="py-2 pr-4">Target (Total = 100)</th>
                <th className="py-2">Phase 5A Pilot Drafts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {ANGIO_100_QUESTION_BLUEPRINT.map((row) => (
                <tr key={row.category}>
                  <td className="py-2 pr-4 font-semibold">{row.category}</td>
                  <td className="py-2 pr-4 font-mono">{row.targetCount}</td>
                  <td className="py-2 font-mono text-rose-700 font-semibold">{row.pilotAuthoredCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
