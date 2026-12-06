import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  FileUp,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import type { CardiologyContentWorkflowStatus } from '../../types/cardiology';
import type {
  CardiologyCtCaseRecord,
  CtFirestoreSeedReport,
  CtPilotQuestionRecord,
  CtReadinessMetrics,
} from '../../types/ct';
import { seedAndVerifyCtFirestoreCatalog } from '../../utils/ctFirestore';
import {
  sanitizeCtCaseForPreSubmission,
  validateCtCaseForPublication,
  validateCtQuestionForPublication,
} from '../../utils/ctGovernance';
import { InteractiveCtViewer } from './InteractiveCtViewer';

export const CtAdminStudio: React.FC = () => {
  const { user, isAdmin } = useCardiology();
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [cases, setCases] = useState<CardiologyCtCaseRecord[]>([]);
  const [questions, setQuestions] = useState<CtPilotQuestionRecord[]>([]);
  const [readiness, setReadiness] = useState<CtReadinessMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCaseId, setSelectedCaseId] = useState<string>('');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>('');
  const [studioTab, setStudioTab] = useState<'cases' | 'questions' | 'upload' | 'seed'>('cases');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Upload form state
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadLicence, setUploadLicence] = useState('CC BY 4.0');
  const [uploadSourceUrl, setUploadSourceUrl] = useState('');
  const [uploadAttribution, setUploadAttribution] = useState('');
  const [uploadDeIdConfirmed, setUploadDeIdConfirmed] = useState(false);

  // Firestore seed state
  const [seedReport, setSeedReport] = useState<CtFirestoreSeedReport | null>(null);
  const [seedingBusy, setSeedingBusy] = useState(false);

  const loadCatalog = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      setAuthToken(token);
      const headers = { Authorization: `Bearer ${token}` };
      const [casesRes, qRes] = await Promise.all([
        fetch('/api/cardiology/admin/ct-cases', { headers }),
        fetch('/api/cardiology/admin/ct-questions', { headers }),
      ]);
      const casesData = (await casesRes.json()) as {
        cases?: CardiologyCtCaseRecord[];
        error?: string;
      };
      const qData = (await qRes.json()) as {
        questions?: CtPilotQuestionRecord[];
        readiness?: CtReadinessMetrics;
        error?: string;
      };
      if (!casesRes.ok) {
        throw new Error(casesData.error || 'Failed to load admin Cardiac CT cases.');
      }
      if (!qRes.ok) {
        throw new Error(qData.error || 'Failed to load admin Cardiac CT questions.');
      }

      const loadedCases = casesData.cases || [];
      const loadedQuestions = qData.questions || [];
      setCases(loadedCases);
      setQuestions(loadedQuestions);
      setReadiness(qData.readiness || null);
      setSelectedCaseId((prev) =>
        prev && loadedCases.some((c) => c.id === prev) ? prev : loadedCases[0]?.id || ''
      );
      setSelectedQuestionId((prev) =>
        prev && loadedQuestions.some((q) => q.id === prev) ? prev : loadedQuestions[0]?.id || ''
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load Admin Cardiac CT Studio.');
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);

  const selectedCase = useMemo(
    () => cases.find((c) => c.id === selectedCaseId) || null,
    [cases, selectedCaseId]
  );

  const selectedQuestion = useMemo(
    () => questions.find((q) => q.id === selectedQuestionId) || null,
    [questions, selectedQuestionId]
  );

  const caseGate = useMemo(
    () => (selectedCase ? validateCtCaseForPublication(selectedCase) : null),
    [selectedCase]
  );

  const questionGate = useMemo(() => {
    if (!selectedQuestion) return null;
    const linked = selectedQuestion.linkedCtCaseId
      ? cases.find((c) => c.id === selectedQuestion.linkedCtCaseId) || null
      : null;
    return validateCtQuestionForPublication(selectedQuestion, linked);
  }, [selectedQuestion, cases]);

  const patchCase = async (patch: Record<string, unknown>, message: string) => {
    if (!selectedCase || !user) return;
    setSaving(true);
    setFeedback(null);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch(
        `/api/cardiology/admin/ct-cases/${encodeURIComponent(selectedCase.id)}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(patch),
        }
      );
      const data = (await res.json()) as { record?: CardiologyCtCaseRecord; error?: string };
      if (!res.ok || !data.record) {
        throw new Error(data.error || `Failed to update Cardiac CT case (HTTP ${res.status}).`);
      }
      setCases((prev) => prev.map((c) => (c.id === data.record!.id ? data.record! : c)));
      setFeedback(message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Case update failed.');
    } finally {
      setSaving(false);
    }
  };

  const patchQuestion = async (patch: Record<string, unknown>, message: string) => {
    if (!selectedQuestion || !user) return;
    setSaving(true);
    setFeedback(null);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch(
        `/api/cardiology/admin/ct-questions/${encodeURIComponent(selectedQuestion.id)}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(patch),
        }
      );
      const data = (await res.json()) as { record?: CtPilotQuestionRecord; error?: string };
      if (!res.ok || !data.record) {
        throw new Error(data.error || `Failed to update Cardiac CT question (HTTP ${res.status}).`);
      }
      setQuestions((prev) => prev.map((q) => (q.id === data.record!.id ? data.record! : q)));
      setFeedback(message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Question update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !uploadFile) return;
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const token = await user.getIdToken();
      const fd = new FormData();
      fd.append('file', uploadFile);
      fd.append('diagnosticTitle', uploadTitle || 'Uploaded Clinical Cardiac CT Case');
      fd.append('licence', uploadLicence);
      fd.append('sourceUrl', uploadSourceUrl);
      fd.append('attributionText', uploadAttribution);
      fd.append('deIdentificationVerified', String(uploadDeIdConfirmed));

      const res = await fetch('/api/cardiology/admin/ct-cases/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = (await res.json()) as { record?: CardiologyCtCaseRecord; error?: string };
      if (!res.ok || !data.record) {
        throw new Error(data.error || `Upload failed (HTTP ${res.status}).`);
      }
      setCases((prev) => [...prev, data.record!]);
      setSelectedCaseId(data.record.id);
      setUploadFile(null);
      setUploadTitle('');
      setFeedback(
        `Uploaded ${data.record.caseCode} to ephemeral preview disk (server/.ct-runtime-uploads). Held strictly unpublished.`
      );
      setStudioTab('cases');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleSeedFirestore = async () => {
    if (!user || !user.email) return;
    setSeedingBusy(true);
    setError(null);
    const report = await seedAndVerifyCtFirestoreCatalog({
      adminUid: user.uid,
      adminEmail: user.email,
      cases,
      questions,
    });
    setSeedReport(report);
    setSeedingBusy(false);
  };

  if (!isAdmin) {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
        Admin Cardiac CT Studio requires verified Cardiology administrator privileges.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-sky-700" />
            Admin Cardiac CT Studio (Phase 5C Governance)
          </h3>
          <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
            {cases.length} clinical Cardiac CT cases · {questions.length} pilot questions ·
            Published: {readiness?.publishedCasesCount ?? 0} cases /{' '}
            {readiness?.publishedQuestionsCount ?? 0} questions.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'cases', label: `CT Cases (${cases.length})` },
            { id: 'questions', label: `Pilot Questions (${questions.length})` },
            { id: 'upload', label: 'Import Media' },
            { id: 'seed', label: 'Firestore Seed & Readback' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStudioTab(tab.id as typeof studioTab)}
              className={`min-h-10 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                studioTab === tab.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {feedback && (
        <div className="rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-950 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {loading ? (
        <div className="py-10 text-center text-sm text-slate-600 flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading Admin Cardiac CT catalog...
        </div>
      ) : studioTab === 'cases' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 max-h-[700px] overflow-y-auto">
            {cases.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCaseId(c.id)}
                className={`w-full text-left px-3.5 py-3 min-h-12 ${
                  c.id === selectedCaseId
                    ? 'bg-sky-50 border-l-4 border-l-sky-700'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="font-semibold text-slate-900">{c.caseCode}</span>
                  <span>{c.workflowStatus}</span>
                </div>
                <div className="text-xs font-medium text-slate-800 mt-0.5 line-clamp-2">
                  {c.diagnosticTitle}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {c.mediaAssets.length} asset(s) · {c.provenance.licence} ·{' '}
                  {c.samePatientMultiViewConfirmed ? 'Same-patient pair' : 'Single view'}
                </div>
              </button>
            ))}
          </div>

          {selectedCase && (
            <div className="lg:col-span-8 space-y-5">
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-sky-800 font-semibold">
                      {selectedCase.caseCode} · {selectedCase.category} · v{selectedCase.version}
                    </div>
                    <h4 className="text-base font-semibold text-slate-900">
                      {selectedCase.diagnosticTitle}
                    </h4>
                    <div className="text-xs text-slate-600 mt-0.5">
                      Learner-safe title: {selectedCase.learnerSafeTitle}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        'Evidence Verification',
                        'Specialist Review',
                        'Approved',
                        'Published',
                        'Returned for Revision',
                      ] as CardiologyContentWorkflowStatus[]
                    ).map((st) => (
                      <button
                        key={st}
                        type="button"
                        disabled={saving}
                        onClick={() =>
                          void patchCase(
                            { workflowStatus: st, reviewNotes: `Transitioned to ${st}` },
                            `${selectedCase.caseCode} moved to ${st}.`
                          )
                        }
                        className="min-h-9 px-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800"
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <InteractiveCtViewer
                  caseDoc={sanitizeCtCaseForPreSubmission(selectedCase)}
                  adminAuthToken={authToken}
                  isAdminPreview={true}
                />

                {/* Specialist Checklist (All 6 Mandatory) */}
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-2 text-xs">
                  <div className="font-semibold text-slate-900">
                    Specialist Verification Checklist (All 6 Mandatory for Publication)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(
                      [
                        ['deIdentificationConfirmed', 'De-identification verified (zero PHI)'],
                        ['licenceAndAttributionConfirmed', 'Licence & attribution confirmed'],
                        ['samePatientAndViewVerified', 'Same-patient & acquisition views verified'],
                        [
                          'anatomicalPlaneAndSegmentVerified',
                          'Anatomical planes & SCCT coronary segments verified',
                        ],
                        [
                          'calibrationAndHuStatusConfirmed',
                          'Spatial & HU calibration status confirmed',
                        ],
                        [
                          'specialistInterpretationVerified',
                          'Consultant Cardiac CT interpretation verified',
                        ],
                      ] as const
                    ).map(([key, label]) => (
                      <label key={key} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCase.specialistChecklist[key]}
                          onChange={(e) =>
                            void patchCase(
                              {
                                specialistChecklist: {
                                  ...selectedCase.specialistChecklist,
                                  [key]: e.target.checked,
                                },
                              },
                              `Updated specialist checklist (${label}).`
                            )
                          }
                          className="w-4 h-4 accent-sky-700"
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                  {caseGate && !caseGate.eligible && (
                    <div className="rounded border border-amber-300 bg-amber-50 p-2.5 text-amber-950 mt-2">
                      <div className="font-semibold">
                        Publication Gate Blockers ({caseGate.blockers.length}):
                      </div>
                      <ul className="list-disc pl-4 mt-1 space-y-0.5">
                        {caseGate.blockers.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Provenance */}
                <div className="text-xs text-slate-600 space-y-1 border-t border-slate-200 pt-2.5">
                  <div>
                    <span className="font-semibold text-slate-800">Source Provenance: </span>
                    {selectedCase.provenance.attributionText}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Same-Patient Linkage: </span>
                    {selectedCase.provenance.samePatientNotes}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : studioTab === 'questions' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
            {questions.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setSelectedQuestionId(q.id)}
                className={`w-full text-left px-3.5 py-2.5 min-h-12 ${
                  q.id === selectedQuestionId
                    ? 'bg-sky-50 border-l-4 border-l-sky-700'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between text-[11px] font-mono text-slate-500">
                  <span className="font-semibold text-slate-900">{q.learnerSafeCode}</span>
                  <span>{q.workflowStatus}</span>
                </div>
                <div className="text-xs font-medium text-slate-800 mt-0.5 line-clamp-2">
                  {q.diagnosticTitle}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {q.ctDomain} · {q.draftCompletenessStatus}
                </div>
              </button>
            ))}
          </div>

          {selectedQuestion && (
            <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-4 text-xs">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <div className="font-mono font-semibold text-sky-800">
                    {selectedQuestion.learnerSafeCode} · {selectedQuestion.difficulty} · Key: Option{' '}
                    {['A', 'B', 'C', 'D', 'E'][selectedQuestion.correctIndex]}
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 mt-0.5">
                    {selectedQuestion.diagnosticTitle}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      'Evidence Verification',
                      'Specialist Review',
                      'Approved',
                      'Published',
                    ] as CardiologyContentWorkflowStatus[]
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      disabled={saving}
                      onClick={() =>
                        void patchQuestion(
                          { workflowStatus: st, reviewNotes: `Transitioned to ${st}` },
                          `${selectedQuestion.learnerSafeCode} updated to ${st}.`
                        )
                      }
                      className="min-h-9 px-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-medium text-slate-800"
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {selectedQuestion.requiresVisualFrameVerification && (
                <label className="flex items-center gap-2 cursor-pointer rounded-lg border border-slate-200 bg-slate-50 p-3 font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={selectedQuestion.specialistVisualVerified}
                    onChange={(e) =>
                      void patchQuestion(
                        { specialistVisualVerified: e.target.checked },
                        `${selectedQuestion.learnerSafeCode} visual verification updated.`
                      )
                    }
                    className="w-4 h-4 accent-sky-700"
                  />
                  <span>Consultant Cardiac CT specialist visual frame verification confirmed</span>
                </label>
              )}

              <p className="text-sm text-slate-800 leading-relaxed">
                {selectedQuestion.clinicalVignette}
              </p>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
                <div className="font-semibold text-slate-900">Explanation</div>
                <p className="text-slate-700 leading-relaxed">
                  {selectedQuestion.correctAnswerExplanation}
                </p>
              </div>

              {questionGate && !questionGate.eligible && (
                <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-amber-950">
                  <div className="font-semibold">
                    Publication &amp; Dual-Approval Gate Blockers ({questionGate.blockers.length}):
                  </div>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5">
                    {questionGate.blockers.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      ) : studioTab === 'upload' ? (
        <form
          onSubmit={handleUpload}
          className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 max-w-2xl text-xs"
        >
          <div>
            <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <FileUp className="w-4 h-4 text-sky-700" />
              Import De-Identified Clinical Cardiac CT Media (MP4 / WebM / PNG / JPEG)
            </h4>
            <p className="text-slate-600 mt-1">
              Native DICOM (.dcm) and NIfTI (.nii/.nii.gz) browser rendering are NOT supported in
              Phase 5C. Convert de-identified clinical Cardiac CT series to H.264 MP4 or PNG/JPEG
              prior to upload. Runtime uploads are stored on ephemeral preview disk
              (server/.ct-runtime-uploads) and remain strictly unpublished.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="sm:col-span-2 flex flex-col gap-1 font-medium text-slate-700">
              Media File (max 50 MB)
              <input
                type="file"
                accept="video/mp4,video/webm,image/png,image/jpeg"
                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                required
                className="min-h-10 rounded-lg border border-slate-300 p-2"
              />
            </label>
            <label className="sm:col-span-2 flex flex-col gap-1 font-medium text-slate-700">
              Diagnostic Title (Admin-Only)
              <input
                type="text"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                required
                className="min-h-10 rounded-lg border border-slate-300 px-3"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Licence
              <input
                type="text"
                value={uploadLicence}
                onChange={(e) => setUploadLicence(e.target.value)}
                required
                className="min-h-10 rounded-lg border border-slate-300 px-3"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Source URL / DOI
              <input
                type="text"
                value={uploadSourceUrl}
                onChange={(e) => setUploadSourceUrl(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-3"
              />
            </label>
            <label className="sm:col-span-2 flex flex-col gap-1 font-medium text-slate-700">
              Attribution Text
              <input
                type="text"
                value={uploadAttribution}
                onChange={(e) => setUploadAttribution(e.target.value)}
                required
                className="min-h-10 rounded-lg border border-slate-300 px-3"
              />
            </label>
          </div>
          <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-800">
            <input
              type="checkbox"
              checked={uploadDeIdConfirmed}
              onChange={(e) => setUploadDeIdConfirmed(e.target.checked)}
              className="w-4 h-4 accent-sky-700"
            />
            I confirm this clinical Cardiac CT asset is completely de-identified (zero PHI/burned-in
            identifiers).
          </label>
          <button
            type="submit"
            disabled={saving || !uploadFile || !uploadDeIdConfirmed}
            className="min-h-11 px-4 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 disabled:opacity-40"
          >
            {saving ? 'Uploading...' : 'Upload to Ephemeral Preview Storage (Unpublished)'}
          </button>
        </form>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 max-w-2xl text-xs">
          <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            <Database className="w-4 h-4 text-sky-700" />
            Idempotent Client-Authenticated Firestore Seeding &amp; Server Readback
          </h4>
          <p className="text-slate-600 leading-relaxed">
            Seeds unpublished Cardiac CT cases into{' '}
            <span className="font-mono">cardio_ct_cases</span> and 30 pilot questions into{' '}
            <span className="font-mono">cardio_questions</span> (
            <span className="font-mono">modality: &apos;ct&apos;</span>) on dedicated database{' '}
            <span className="font-mono">
              ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb
            </span>
            . Existing specialist-edited records are preserved; every seeded document enforces{' '}
            <span className="font-mono">published: false</span>.
          </p>
          <button
            type="button"
            disabled={seedingBusy}
            onClick={() => void handleSeedFirestore()}
            className="min-h-11 px-4 rounded-lg bg-sky-700 text-white font-semibold hover:bg-sky-600 disabled:opacity-40 flex items-center gap-2"
          >
            {seedingBusy && <Loader2 className="w-4 h-4 animate-spin" />}
            Run Idempotent Cardiac CT Firestore Seed &amp; Verify Readback
          </button>

          {seedReport && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5 font-mono">
              <div className="font-semibold text-slate-900">
                Seed State: {seedReport.state.toUpperCase()} ({seedReport.seededAtIso})
              </div>
              <div>
                Cases written: {seedReport.casesWritten} · Preserved: {seedReport.casesPreserved} ·
                Readback count: {seedReport.readbackCasesCount} · Published:{' '}
                {seedReport.publishedCasesCount}
              </div>
              <div>
                Questions written: {seedReport.questionsWritten} · Preserved:{' '}
                {seedReport.questionsPreserved} · Readback count:{' '}
                {seedReport.readbackQuestionsCount} · Published:{' '}
                {seedReport.publishedQuestionsCount}
              </div>
              {seedReport.errors.length > 0 && (
                <div className="text-rose-700">Errors: {seedReport.errors.join(' | ')}</div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
