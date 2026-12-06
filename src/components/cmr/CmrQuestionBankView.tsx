import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  Lock,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { CMR_75_QUESTION_BLUEPRINT } from '../../data/cmrCurriculum';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../../data/cardiologyGuidelinesRegistry';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../../data/cardiologyTrialsRegistry';
import type {
  CardiologyCmrLearnerCaseDoc,
  CmrQuestionDomain,
  GradedCmrQuestionResult,
  SanitizedPreSubmissionCmrQuestion,
} from '../../types/cmr';
import { InteractiveCmrViewer } from './InteractiveCmrViewer';

interface CmrQuestionsApiResponse {
  questions: SanitizedPreSubmissionCmrQuestion[];
  publishedCount: number;
  draftCatalogCount: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  isAdminPreview: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const CmrQuestionBankView: React.FC = () => {
  const { user, isAdmin } = useCardiology();
  const [adminPreview, setAdminPreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [payload, setPayload] = useState<CmrQuestionsApiResponse | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);

  const [domainFilter, setDomainFilter] = useState<'all' | CmrQuestionDomain>('all');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [gradingBusy, setGradingBusy] = useState(false);
  const [gradedResult, setGradedResult] = useState<GradedCmrQuestionResult | null>(null);
  const [gradeError, setGradeError] = useState<string | null>(null);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = user ? await user.getIdToken() : null;
      setAuthToken(token);
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const query = adminPreview && isAdmin ? '?includeDrafts=true' : '';
      const res = await fetch(`/api/cardiology/cmr-questions${query}`, { headers });
      const data = (await res.json()) as CmrQuestionsApiResponse & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || `Failed to load CMR questions (HTTP ${res.status}).`);
      }
      setPayload(data);
      if (data.questions.length > 0) {
        setSelectedQuestionId((prev) =>
          prev && data.questions.some((q) => q.id === prev) ? prev : data.questions[0].id
        );
      } else {
        setSelectedQuestionId(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load CMR Question Bank.');
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin, adminPreview]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const filteredQuestions = useMemo(() => {
    const list = payload?.questions || [];
    if (domainFilter === 'all') return list;
    return list.filter((q) => q.cmrDomain === domainFilter);
  }, [payload, domainFilter]);

  const activeQuestion = useMemo(
    () =>
      filteredQuestions.find((q) => q.id === selectedQuestionId) ||
      filteredQuestions[0] ||
      null,
    [filteredQuestions, selectedQuestionId]
  );

  useEffect(() => {
    setSelectedOptionIdx(null);
    setGradedResult(null);
    setGradeError(null);
  }, [activeQuestion?.id]);

  const handleSubmitAnswer = async () => {
    if (!activeQuestion || selectedOptionIdx === null) return;
    setGradingBusy(true);
    setGradeError(null);
    try {
      const token = user ? await user.getIdToken() : null;
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch(
        `/api/cardiology/cmr-questions/${encodeURIComponent(activeQuestion.id)}/grade`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({ selectedIndex: selectedOptionIdx }),
        }
      );
      const data = (await res.json()) as GradedCmrQuestionResult & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || `Grading blocked (HTTP ${res.status}).`);
      }
      setGradedResult(data);
    } catch (err) {
      setGradeError(err instanceof Error ? err.message : 'Unable to grade submission.');
    } finally {
      setGradingBusy(false);
    }
  };

  const linkedViewerCase: CardiologyCmrLearnerCaseDoc | null = useMemo(() => {
    if (!activeQuestion || !activeQuestion.linkedCmrCaseId || !activeQuestion.linkedMediaAssets.length) {
      return null;
    }
    return {
      id: activeQuestion.linkedCmrCaseId,
      caseCode: activeQuestion.linkedCmrCaseCode || 'CMR-CASE',
      learnerSafeTitle: `${activeQuestion.learnerSafeCode} — Attached Clinical CMR Acquisition`,
      category: 'Normal cardiac anatomy and ventricular function',
      difficulty: activeQuestion.difficulty,
      sequencesIncluded: Array.from(
        new Set(activeQuestion.linkedMediaAssets.map((a) => a.sequenceCode))
      ),
      planesIncluded: Array.from(
        new Set(activeQuestion.linkedMediaAssets.map((a) => a.imagingPlane))
      ),
      clinicalContext: activeQuestion.clinicalVignette,
      scenarioDisclosure: activeQuestion.scenarioDisclosure,
      mediaAssets: activeQuestion.linkedMediaAssets,
      nonSpoilerAnnotations: activeQuestion.nonSpoilerAnnotations,
      fieldStrengthTesla: activeQuestion.linkedMediaAssets[0]?.fieldStrengthTesla ?? null,
      hasVerifiedSpatialCalibration:
        activeQuestion.mediaCalibrationStatus === 'verified_spatial_calibration',
      volumetryReady: false,
      mappingReady: false,
      flowMeasurementReady: false,
      samePatientMultiSequenceConfirmed: activeQuestion.linkedMediaAssets.length > 1,
      suitableForExamination:
        activeQuestion.examinationSuitability === 'exam_eligible_after_specialist_approval',
      preSubmissionLicenceNote: activeQuestion.preSubmissionLicenceNote,
      attributionRevealsDiagnosis: activeQuestion.attributionRevealsDiagnosis,
      workflowStatus: activeQuestion.workflowStatus,
      published: activeQuestion.published,
      version: activeQuestion.version,
      updatedAtIso: activeQuestion.updatedAtIso,
    };
  }, [activeQuestion]);

  const guidelinesById = useMemo(
    () => new Map(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => [g.id, g])),
    []
  );
  const studiesById = useMemo(
    () => new Map(CARDIOLOGY_TRIALS_REGISTRY.map((t) => [t.id, t])),
    []
  );

  return (
    <div className="space-y-6">
      {/* 75-Question CMR Blueprint Allocation Table */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <BookOpenCheck className="w-5 h-5 text-sky-700" />
              75-Question Final CMR Blueprint &amp; 30-Item Phase 5B Pilot Status
            </h3>
            <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
              Pilot authored: {payload?.draftCatalogCount ?? 30} / 75 blueprint items ({payload?.completeDraftCount ?? 28} complete drafts, {payload?.incompleteTemplateCount ?? 2} incomplete visual templates) · Published for learners: {payload?.publishedCount ?? 0}. Remaining 45 items deferred until specialist sign-off.
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={() => setAdminPreview((v) => !v)}
              className={`min-h-10 px-3.5 py-2 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                adminPreview
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Eye className="w-4 h-4" />
              {adminPreview ? 'Admin Preview Active (30 Drafts)' : 'Enable Admin Draft Preview'}
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wide">
                <th className="py-2 pr-3">Curriculum Category</th>
                <th className="py-2 pr-3 text-right">Final Blueprint</th>
                <th className="py-2 pr-3 text-right">Phase 5B Pilot</th>
                <th className="py-2">Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {CMR_75_QUESTION_BLUEPRINT.map((row) => (
                <tr key={row.category}>
                  <td className="py-2 pr-3 font-medium text-slate-900">{row.category}</td>
                  <td className="py-2 pr-3 text-right font-mono tabular-nums">{row.targetFinalCount}</td>
                  <td className="py-2 pr-3 text-right font-mono tabular-nums font-semibold text-sky-800">
                    {row.pilotAuthoredTarget}
                  </td>
                  <td className="py-2 text-slate-600">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Practice Workspace or Honest Empty State */}
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          Loading protected CMR question bank...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-rose-300 bg-rose-50 p-5 text-sm text-rose-900 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0" />
          <span>{error}</span>
        </div>
      ) : !payload || payload.questions.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 space-y-3 text-center max-w-2xl mx-auto">
          <Lock className="w-8 h-8 text-slate-400 mx-auto" />
          <h4 className="text-base font-semibold text-slate-900">
            0 Published Clinical CMR Questions Available for Learners
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed">
            All {payload?.draftCatalogCount ?? 30} Phase 5B CMR pilot questions (10 imaging/sequence recognition, 10 constructed numerical, 10 guideline reasoning) are securely held unpublished on the server pending consultant CMR specialist review, dual-publication verification, and visual frame sign-off.
          </p>
          <p className="text-xs text-slate-500">
            No separate CMR examination engine is deployed in Phase 5B. Authorised cardiology administrators can toggle Admin Draft Preview above or curate items inside Admin Governance → Cardiac MRI Studio.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Question Navigator */}
          <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {payload.isAdminPreview ? 'Admin Preview Queue' : 'Published CMR Items'} ({filteredQuestions.length})
              </span>
            </div>
            <select
              aria-label="Filter by CMR domain"
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as 'all' | CmrQuestionDomain)}
              className="w-full min-h-10 rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-900"
            >
              <option value="all">All 3 Domains ({payload.questions.length})</option>
              <option value="imaging_sequence_recognition">Domain A: Imaging &amp; Sequence Recognition</option>
              <option value="constructed_numerical_quantification">Domain B: Constructed Numerical Quantification</option>
              <option value="guideline_clinical_reasoning">Domain C: Guideline &amp; Clinical Reasoning</option>
            </select>

            <div className="max-h-[540px] overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-lg">
              {filteredQuestions.map((q) => {
                const isSelected = q.id === activeQuestion?.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setSelectedQuestionId(q.id)}
                    className={`w-full text-left px-3 py-2.5 transition-colors min-h-12 ${
                      isSelected ? 'bg-sky-50 border-l-4 border-l-sky-700' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                      <span className="font-semibold text-slate-800">{q.learnerSafeCode}</span>
                      <span>{q.difficulty}</span>
                    </div>
                    <div className="text-xs text-slate-700 mt-0.5 line-clamp-2">
                      {q.subcategory}
                      {q.draftCompletenessStatus === 'incomplete_template' && (
                        <span className="ml-1.5 text-amber-800 font-semibold">[Template]</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Question Stage */}
          {activeQuestion && (
            <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-5 space-y-5">
              <div className="border-b border-slate-200 pb-3 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-sky-800">
                    {activeQuestion.learnerSafeCode} · {activeQuestion.cmrCurriculumCategory}
                  </span>
                  <span>
                    {activeQuestion.difficulty} · {activeQuestion.guidelineFramework}
                  </span>
                </div>
                <div className="rounded-md bg-slate-50 border border-slate-200 px-3 py-2 text-[11px] font-medium text-slate-700">
                  {activeQuestion.scenarioDisclosure}
                </div>
              </div>

              {linkedViewerCase && (
                <InteractiveCmrViewer
                  caseDoc={linkedViewerCase}
                  annotations={activeQuestion.nonSpoilerAnnotations}
                  authToken={authToken}
                />
              )}

              <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-line">
                {activeQuestion.clinicalVignette}
              </p>

              {/* Best-of-Five Options */}
              <div className="space-y-2.5">
                {activeQuestion.options.map((opt, idx) => {
                  const isChosen = selectedOptionIdx === idx;
                  const isGradedCorrect = gradedResult && gradedResult.correctIndex === idx;
                  const isGradedWrongChoice =
                    gradedResult && isChosen && gradedResult.correctIndex !== idx;

                  let style = 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800';
                  if (isGradedCorrect) {
                    style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                  } else if (isGradedWrongChoice) {
                    style = 'border-rose-500 bg-rose-50 text-rose-950';
                  } else if (isChosen) {
                    style = 'border-sky-700 bg-sky-50 text-sky-950 font-medium';
                  }

                  return (
                    <button
                      key={OPTION_LETTERS[idx]}
                      type="button"
                      disabled={Boolean(gradedResult)}
                      onClick={() => setSelectedOptionIdx(idx)}
                      className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors flex items-start gap-3 min-h-12 ${style}`}
                    >
                      <span className="font-mono font-bold shrink-0 mt-0.5">
                        {OPTION_LETTERS[idx]}.
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {gradeError && (
                <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
                  {gradeError}
                </div>
              )}

              {!gradedResult ? (
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-500">
                    Answer key &amp; specialist explanation are strictly server-side until submission.
                  </span>
                  <button
                    type="button"
                    disabled={selectedOptionIdx === null || gradingBusy}
                    onClick={handleSubmitAnswer}
                    className="min-h-11 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-40"
                  >
                    {gradingBusy ? 'Grading on Server...' : 'Submit Answer'}
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                  <div className="flex items-start gap-2.5">
                    {gradedResult.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {gradedResult.isCorrect ? 'Correct' : 'Incorrect'} — Answer:{' '}
                        {OPTION_LETTERS[gradedResult.correctIndex]} ({gradedResult.diagnosticTitle})
                      </div>
                      <p className="text-sm text-slate-800 mt-1.5 leading-relaxed">
                        {gradedResult.correctAnswerExplanation}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs border-t border-slate-200 pt-3">
                    <div className="font-semibold text-slate-900">Option-by-Option Rationale</div>
                    {OPTION_LETTERS.map((letter, idx) => (
                      <div key={letter} className="text-slate-700">
                        <span className="font-mono font-semibold text-slate-900">{letter}: </span>
                        {gradedResult.incorrectOptionExplanations[String(idx) as '0' | '1' | '2' | '3' | '4']}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg border border-sky-200 bg-sky-50 p-3">
                      <div className="font-semibold text-sky-950">Clinical Pearl</div>
                      <p className="text-sky-900 mt-1">{gradedResult.clinicalPearl}</p>
                    </div>
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                      <div className="font-semibold text-amber-950">Examination Trap</div>
                      <p className="text-amber-900 mt-1">{gradedResult.examinationTrap}</p>
                    </div>
                  </div>

                  {/* Verified Guideline & Study Citations */}
                  <div className="border-t border-slate-200 pt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-sky-700" />
                      Verified Guideline &amp; Study References
                    </div>
                    <ul className="list-disc pl-5 space-y-0.5">
                      {gradedResult.guidelineReferenceIds.map((gid) => {
                        const g = guidelinesById.get(gid);
                        return (
                          <li key={gid}>
                            {g ? `${g.title} (${g.publicationYear})${g.doi ? ` — DOI: ${g.doi}` : ''}` : gid}
                          </li>
                        );
                      })}
                      {gradedResult.studyReferenceIds.map((sid) => {
                        const s = studiesById.get(sid);
                        return (
                          <li key={sid}>
                            {s ? `${s.name} (${s.publicationYear}, ${s.journal}) — DOI: ${s.doi}` : sid}
                          </li>
                        );
                      })}
                    </ul>
                    {gradedResult.postSubmissionAttribution && (
                      <div className="pt-2 text-[11px] text-slate-500">
                        <span className="font-semibold">Post-Submission Media Attribution ({gradedResult.postSubmissionLicence}): </span>
                        {gradedResult.postSubmissionAttribution}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
