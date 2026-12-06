import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  FileCheck2,
  Film,
  Loader2,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { ANGIO_STANDARD_PROJECTIONS } from '../../data/angioCurriculum';
import type {
  AngioAnnotation,
  AngioAnnotationKind,
  AngioFirestoreSeedReport,
  AngioPilotQuestionRecord,
  AngioProjectionCode,
  AngioReadinessMetrics,
  CardiologyAngioCaseRecord,
  StructuredAngioInterpretation,
} from '../../types/angiography';
import type { CardiologyContentWorkflowStatus } from '../../types/cardiology';
import { seedAndVerifyAngioFirestoreCatalog } from '../../utils/angioFirestore';
import { validateAngioCaseForPublication, validateAngioQuestionForPublication } from '../../utils/angioGovernance';
import { AngioStructuredInterpretationForm } from './AngioStructuredInterpretationForm';
import { InteractiveAngioViewer } from './InteractiveAngioViewer';

const ANNOTATION_KINDS: { id: AngioAnnotationKind; label: string }[] = [
  { id: 'culprit_lesion', label: 'Culprit Lesion' },
  { id: 'stenosis_arrow', label: 'Stenosis Arrow' },
  { id: 'bifurcation_carina', label: 'Bifurcation Carina' },
  { id: 'thrombus', label: 'Thrombus' },
  { id: 'dissection_flap', label: 'Dissection Flap' },
  { id: 'calcification', label: 'Calcification' },
  { id: 'aneurysm_ectasia', label: 'Aneurysm / Ectasia' },
  { id: 'collateral_channel', label: 'Collateral Channel' },
  { id: 'stent_edge', label: 'Stent Edge' },
  { id: 'vessel_landmark', label: 'Vessel Landmark (Non-Spoiler Eligible)' },
  { id: 'region_box', label: 'Region Highlight Box' },
  { id: 'text_callout', label: 'Text Callout' },
];

type StudioSubTab = 'cases' | 'questions' | 'upload' | 'firestore';

export const AngioAdminStudio: React.FC = () => {
  const { user, isAdmin } = useCardiology();
  const [subTab, setSubTab] = useState<StudioSubTab>('cases');
  const [authToken, setAuthToken] = useState('');

  const [cases, setCases] = useState<CardiologyAngioCaseRecord[]>([]);
  const [questions, setQuestions] = useState<AngioPilotQuestionRecord[]>([]);
  const [readiness, setReadiness] = useState<AngioReadinessMetrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Selected case editing state
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [caseReviewNotes, setCaseReviewNotes] = useState('');
  const [annKind, setAnnKind] = useState<AngioAnnotationKind>('culprit_lesion');
  const [annLabel, setAnnLabel] = useState('');
  const [annRevealsDiagnosis, setAnnRevealsDiagnosis] = useState(true);
  const [busy, setBusy] = useState(false);

  // Selected question editing state
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [questionReviewNotes, setQuestionReviewNotes] = useState('');

  // Upload form state
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadVessel, setUploadVessel] = useState('LAD');
  const [uploadProj, setUploadProj] = useState<AngioProjectionCode>('RAO_CRANIAL');
  const [uploadLicence, setUploadLicence] = useState('CC BY 4.0');
  const [uploadAttribution, setUploadAttribution] = useState('');
  const [uploadSourceUrl, setUploadSourceUrl] = useState('');
  const [uploadVignette, setUploadVignette] = useState('');
  const [uploadDeIdConfirmed, setUploadDeIdConfirmed] = useState(false);
  const [uploadAttrReveals, setUploadAttrReveals] = useState(true);

  // Firestore seed & verify state (6-state workflow)
  const [seedReport, setSeedReport] = useState<AngioFirestoreSeedReport | null>(null);
  const [seeding, setSeeding] = useState(false);

  const loadAdminData = useCallback(async () => {
    if (!isAdmin || !user) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      setAuthToken(token);
      const headers = { Authorization: `Bearer ${token}` };
      const [casesRes, qRes] = await Promise.all([
        fetch('/api/cardiology/admin/angio-cases', { headers }),
        fetch('/api/cardiology/admin/angio-questions', { headers }),
      ]);
      if (!casesRes.ok) throw new Error(`Admin cases HTTP ${casesRes.status}`);
      if (!qRes.ok) throw new Error(`Admin questions HTTP ${qRes.status}`);
      const cJson = (await casesRes.json()) as { cases: CardiologyAngioCaseRecord[] };
      const qJson = (await qRes.json()) as {
        questions: AngioPilotQuestionRecord[];
        readiness: AngioReadinessMetrics;
      };
      setCases(cJson.cases || []);
      setQuestions(qJson.questions || []);
      setReadiness(qJson.readiness || null);
      setSelectedCaseId((prev) => prev || cJson.cases?.[0]?.id || null);
      setSelectedQuestionId((prev) => prev || qJson.questions?.[0]?.id || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load Angiography Admin Studio.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin, user]);

  useEffect(() => {
    void loadAdminData();
  }, [loadAdminData]);

  const activeCase = cases.find((c) => c.id === selectedCaseId) || cases[0] || null;
  const activeQuestion = questions.find((q) => q.id === selectedQuestionId) || questions[0] || null;

  const patchCase = async (caseId: string, body: Record<string, unknown>, msg: string) => {
    if (!user) return;
    setBusy(true);
    setFeedback(null);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch(`/api/cardiology/admin/angio-cases/${encodeURIComponent(caseId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      const json = (await res.json()) as { record?: CardiologyAngioCaseRecord; error?: string };
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
      if (json.record) {
        setCases((prev) => prev.map((c) => (c.id === caseId ? json.record! : c)));
      }
      setFeedback(msg);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Case update failed.');
    } finally {
      setBusy(false);
    }
  };

  const patchQuestion = async (questionId: string, body: Record<string, unknown>, msg: string) => {
    if (!user) return;
    setBusy(true);
    setFeedback(null);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch(
        `/api/cardiology/admin/angio-questions/${encodeURIComponent(questionId)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(body),
        }
      );
      const json = (await res.json()) as { record?: AngioPilotQuestionRecord; error?: string };
      if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
      if (json.record) {
        setQuestions((prev) => prev.map((q) => (q.id === questionId ? json.record! : q)));
      }
      setFeedback(msg);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Question update failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleAddAnnotationFromViewer = (coord: {
    xNorm: number;
    yNorm: number;
    assetId: string;
    currentTimeSec: number;
  }) => {
    if (!activeCase) return;
    const label = annLabel.trim() || ANNOTATION_KINDS.find((k) => k.id === annKind)?.label || 'Finding';
    const nextAnn: AngioAnnotation = {
      id: `ann_${Date.now()}`,
      assetId: coord.assetId,
      kind: annKind,
      label,
      xNorm: coord.xNorm,
      yNorm: coord.yNorm,
      startTimeSec: coord.currentTimeSec > 0 ? Math.max(0, coord.currentTimeSec - 0.5) : undefined,
      endTimeSec: coord.currentTimeSec > 0 ? coord.currentTimeSec + 1.5 : undefined,
      revealsDiagnosis: annRevealsDiagnosis,
      color: annRevealsDiagnosis ? '#f43f5e' : '#38bdf8',
    };
    const updated = [...activeCase.annotations, nextAnn];
    void patchCase(
      activeCase.id,
      { annotations: updated, reviewNotes: `Added annotation "${label}"` },
      `Placed normalized [${coord.xNorm}, ${coord.yNorm}] annotation "${label}".`
    );
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !uploadFile) return;
    setBusy(true);
    setError(null);
    setFeedback(null);
    try {
      const token = await user.getIdToken();
      const form = new FormData();
      form.append('file', uploadFile);
      form.append('diagnosticTitle', uploadTitle || 'Uploaded Coronary Angiography Case');
      form.append('vesselFocus', uploadVessel);
      form.append('projectionCode', uploadProj);
      form.append('licence', uploadLicence);
      form.append('attributionText', uploadAttribution || 'Specialist clinical upload');
      form.append('sourceUrl', uploadSourceUrl);
      form.append(
        'clinicalVignette',
        uploadVignette || 'Uploaded coronary angiography case awaiting consultant specialist verification.'
      );
      form.append('deIdentificationVerified', String(uploadDeIdConfirmed));
      form.append('attributionRevealsDiagnosis', String(uploadAttrReveals));

      const res = await fetch('/api/cardiology/admin/angio-cases/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });
      const json = (await res.json()) as { record?: CardiologyAngioCaseRecord; error?: string };
      if (!res.ok) throw new Error(json.error || `Upload failed HTTP ${res.status}`);
      if (json.record) {
        setCases((prev) => [...prev, json.record!]);
        setSelectedCaseId(json.record.id);
        setSubTab('cases');
      }
      setUploadFile(null);
      setUploadTitle('');
      setFeedback('Clinical angiography media uploaded to ephemeral preview storage (unpublished Draft).');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeedFirestore = async () => {
    if (!user || !isAdmin) return;
    setSeeding(true);
    setError(null);
    try {
      const report = await seedAndVerifyAngioFirestoreCatalog({
        adminUid: user.uid,
        adminEmail: user.email || 'admin',
        cases,
        questions,
      });
      setSeedReport(report);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Firestore seeding error.');
    } finally {
      setSeeding(false);
    }
  };

  const caseGate = activeCase ? validateAngioCaseForPublication(activeCase) : null;
  const linkedCaseForQuestion = activeQuestion?.linkedAngioCaseId
    ? cases.find((c) => c.id === activeQuestion.linkedAngioCaseId) || null
    : null;
  const questionGate = activeQuestion
    ? validateAngioQuestionForPublication(activeQuestion, linkedCaseForQuestion)
    : null;

  return (
    <div className="space-y-5">
      {/* Studio Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-rose-700" />
            <h2 className="text-base font-bold text-slate-900">
              Coronary Angiography &amp; Interventional Admin Studio (Phase 5A)
            </h2>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">
            {cases.length} clinical cases ({readiness?.publishedCasesCount ?? 0} published) ·{' '}
            {questions.length} pilot questions ({readiness?.publishedQuestionsCount ?? 0} published) ·
            Strict specialist governance enforced.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'cases', label: `Clinical Cases (${cases.length})`, icon: Film },
              { id: 'questions', label: `Pilot Questions (${questions.length})`, icon: FileCheck2 },
              { id: 'upload', label: 'Upload Media', icon: Upload },
              { id: 'firestore', label: 'Seed & Verify Firestore', icon: Database },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                  subTab === t.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => void loadAdminData()}
            className="min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}
      {feedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {feedback}
        </div>
      )}

      {/* TAB 1: CASES GOVERNANCE, ANNOTATIONS & 25-FIELD INTERPRETATION */}
      {subTab === 'cases' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-3 space-y-1.5 max-h-[760px] overflow-y-auto">
            {cases.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedCaseId(c.id);
                  setCaseReviewNotes(c.reviewNotes || '');
                }}
                className={`w-full text-left p-3 rounded-lg border transition ${
                  activeCase?.id === c.id
                    ? 'border-rose-600 bg-rose-50/70'
                    : 'border-slate-100 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-slate-900">{c.caseCode}</span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                    {c.workflowStatus}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-900 mt-1 line-clamp-1">
                  {c.diagnosticTitle}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {c.mediaAssets.length} asset(s) · {c.provenance.licence}
                </div>
              </button>
            ))}
          </div>

          {activeCase && (
            <div className="lg:col-span-8 space-y-4">
              <InteractiveAngioViewer
                caseId={activeCase.id}
                assets={activeCase.mediaAssets}
                annotations={activeCase.annotations}
                showDiagnosticAnnotations={true}
                authToken={authToken}
                title={`ADMIN REVIEW: ${activeCase.caseCode} — ${activeCase.diagnosticTitle}`}
                onSelectCoordForAdmin={handleAddAnnotationFromViewer}
              />

              {/* Click-to-Place Normalized Annotation Editor */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-rose-700" />
                  Normalized [0..1] Annotation Editor (click anywhere on media above to place)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select
                    value={annKind}
                    onChange={(e) => setAnnKind(e.target.value as AngioAnnotationKind)}
                    className="rounded-lg border border-slate-300 px-2.5 py-2"
                  >
                    {ANNOTATION_KINDS.map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={annLabel}
                    onChange={(e) => setAnnLabel(e.target.value)}
                    placeholder="Annotation label (e.g. Prox LAD stenosis)"
                    className="rounded-lg border border-slate-300 px-2.5 py-2"
                  />
                  <label className="flex items-center gap-2 px-2">
                    <input
                      type="checkbox"
                      checked={annRevealsDiagnosis}
                      onChange={(e) => setAnnRevealsDiagnosis(e.target.checked)}
                    />
                    <span>Spoiler (hide pre-submit)</span>
                  </label>
                </div>

                {activeCase.annotations.length > 0 && (
                  <div className="space-y-1 pt-2 border-t border-slate-100">
                    {activeCase.annotations.map((ann) => (
                      <div
                        key={ann.id}
                        className="flex items-center justify-between bg-slate-50 px-2.5 py-1.5 rounded"
                      >
                        <span>
                          <strong>{ann.label}</strong> ({ann.kind}) @ [{ann.xNorm}, {ann.yNorm}]{' '}
                          {ann.revealsDiagnosis ? '· Spoiler' : '· Non-spoiler'}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            void patchCase(
                              activeCase.id,
                              {
                                annotations: activeCase.annotations.filter((a) => a.id !== ann.id),
                              },
                              'Annotation removed.'
                            )
                          }
                          className="text-rose-700 hover:text-rose-900 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Provenance, Checklist & Workflow Governance */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
                <div className="font-bold text-slate-900">
                  Provenance, Licence &amp; Specialist Checklist
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div>
                    <strong>Source:</strong> {activeCase.provenance.datasetName} ·{' '}
                    <strong>Licence:</strong> {activeCase.provenance.licence}
                  </div>
                  <div>
                    <strong>Attribution:</strong> {activeCase.provenance.attributionText}
                  </div>
                  <div>
                    <strong>Exam Eligibility:</strong> {activeCase.provenance.examinationEligibility}{' '}
                    (Attribution reveals diagnosis:{' '}
                    {activeCase.provenance.attributionRevealsDiagnosis ? 'Yes' : 'No'})
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(
                    [
                      ['deIdentificationConfirmed', 'De-identification visually verified (zero PHI)'],
                      ['licenceAndAttributionConfirmed', 'Licence & attribution compliance verified'],
                      ['projectionAndAnatomyVerified', 'Projection & coronary anatomy verified'],
                      ['calibrationStatusConfirmed', 'Calibration status verified'],
                      ['clinicalInterpretationVerified', 'Consultant clinical interpretation verified'],
                    ] as const
                  ).map(([key, label]) => (
                    <label
                      key={key}
                      className="flex items-center gap-2 p-2 rounded border border-slate-200 bg-slate-50/50"
                    >
                      <input
                        type="checkbox"
                        checked={activeCase.specialistChecklist[key]}
                        onChange={(e) =>
                          void patchCase(
                            activeCase.id,
                            {
                              specialistChecklist: {
                                ...activeCase.specialistChecklist,
                                [key]: e.target.checked,
                              },
                            },
                            `Checklist updated: ${label}.`
                          )
                        }
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>

                {caseGate && !caseGate.canPublish && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-950">
                    <strong>Publication Gate Blockers:</strong>
                    <ul className="list-disc list-inside mt-1 space-y-0.5">
                      {caseGate.blockers.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                  <input
                    type="text"
                    value={caseReviewNotes}
                    onChange={(e) => setCaseReviewNotes(e.target.value)}
                    placeholder="Specialist review note..."
                    className="flex-1 min-w-[200px] rounded-lg border border-slate-300 px-3 py-2"
                  />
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
                      disabled={busy}
                      onClick={() =>
                        void patchCase(
                          activeCase.id,
                          { workflowStatus: st, reviewNotes: caseReviewNotes || `Moved to ${st}` },
                          `Case transitioned to ${st}.`
                        )
                      }
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold text-slate-800"
                    >
                      → {st}
                    </button>
                  ))}
                </div>
              </div>

              <AngioStructuredInterpretationForm
                title="Specialist 25-Field Reference Interpretation"
                value={activeCase.correctInterpretation}
                onChange={(next: StructuredAngioInterpretation) =>
                  void patchCase(
                    activeCase.id,
                    { correctInterpretation: next },
                    'Specialist 25-field interpretation saved.'
                  )
                }
              />
            </div>
          )}
        </div>
      )}

      {/* TAB 2: 30 PILOT QUESTIONS REVIEW */}
      {subTab === 'questions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-3 space-y-1.5 max-h-[680px] overflow-y-auto">
            {questions.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setSelectedQuestionId(q.id);
                  setQuestionReviewNotes(q.reviewNotes || '');
                }}
                className={`w-full text-left p-3 rounded-lg border transition ${
                  activeQuestion?.id === q.id
                    ? 'border-rose-600 bg-rose-50/70'
                    : 'border-slate-100 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-slate-900">
                    {q.learnerSafeCode}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                    {q.workflowStatus}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-900 mt-1 line-clamp-1">
                  {q.diagnosticTitle}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {q.difficulty} · {q.draftCompletenessStatus}
                </div>
              </button>
            ))}
          </div>

          {activeQuestion && (
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 space-y-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span className="font-mono font-bold text-rose-700">
                    {activeQuestion.learnerSafeCode}
                  </span>{' '}
                  · <strong className="text-slate-900">{activeQuestion.diagnosticTitle}</strong>
                </div>
                <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold">
                  Answer: {String.fromCharCode(65 + activeQuestion.correctIndex)}
                </span>
              </div>

              <p className="text-slate-800 leading-relaxed">{activeQuestion.clinicalVignette}</p>

              <div className="space-y-1.5">
                {activeQuestion.options.map((opt, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-lg border ${
                      idx === activeQuestion.correctIndex
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}. {opt}
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div>
                  <strong>Explanation:</strong> {activeQuestion.correctAnswerExplanation}
                </div>
                {activeQuestion.calculationSpec && (
                  <div className="font-mono text-sky-900 pt-1">
                    Verified Calculation Spec: {activeQuestion.calculationSpec.formulaLabel} (expected{' '}
                    {activeQuestion.calculationSpec.expectedValue} {activeQuestion.calculationSpec.unit})
                  </div>
                )}
              </div>

              {questionGate && !questionGate.canPublish && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-950">
                  <strong>Publication Gate Blockers:</strong>
                  <ul className="list-disc list-inside mt-1 space-y-0.5">
                    {questionGate.blockers.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                <input
                  type="text"
                  value={questionReviewNotes}
                  onChange={(e) => setQuestionReviewNotes(e.target.value)}
                  placeholder="Specialist review note..."
                  className="flex-1 min-w-[200px] rounded-lg border border-slate-300 px-3 py-2"
                />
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
                    disabled={busy}
                    onClick={() =>
                      void patchQuestion(
                        activeQuestion.id,
                        { workflowStatus: st, reviewNotes: questionReviewNotes || `Moved to ${st}` },
                        `Question transitioned to ${st}.`
                      )
                    }
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold text-slate-800"
                  >
                    → {st}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: UPLOAD CLINICAL MEDIA */}
      {subTab === 'upload' && (
        <form
          onSubmit={handleUploadSubmit}
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 text-xs max-w-2xl"
        >
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-950">
            <strong>Ephemeral Preview Storage Disclosure:</strong> Uploaded MP4, WebM, PNG, or JPEG
            files are saved on ephemeral runtime preview disk (<code>server/.angio-runtime-uploads</code>)
            with opaque filenames and held unpublished in Draft status. Native DICOM is not supported.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block sm:col-span-2">
              <span className="font-semibold text-slate-800">
                Clinical Angiography Media File (MP4, WebM, PNG, JPEG — max 50 MB)
              </span>
              <input
                type="file"
                accept="video/mp4,video/webm,image/png,image/jpeg"
                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                required
                className="mt-1 block w-full text-xs"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="font-semibold text-slate-800">Admin Diagnostic Title</span>
              <input
                type="text"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                required
                placeholder="e.g. Proximal LAD Critical Stenosis (RAO Cranial)"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-800">Primary Vessel Focus</span>
              <input
                type="text"
                value={uploadVessel}
                onChange={(e) => setUploadVessel(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-800">Standard Projection</span>
              <select
                value={uploadProj}
                onChange={(e) => setUploadProj(e.target.value as AngioProjectionCode)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              >
                {ANGIO_STANDARD_PROJECTIONS.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="font-semibold text-slate-800">Licence</span>
              <input
                type="text"
                value={uploadLicence}
                onChange={(e) => setUploadLicence(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-800">Source URL</span>
              <input
                type="url"
                value={uploadSourceUrl}
                onChange={(e) => setUploadSourceUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="font-semibold text-slate-800">Attribution Citation</span>
              <input
                type="text"
                value={uploadAttribution}
                onChange={(e) => setUploadAttribution(e.target.value)}
                required
                placeholder="Author / Institution / Journal / Licence"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="font-semibold text-slate-800">Clinical Vignette (Learner-Safe)</span>
              <textarea
                rows={3}
                value={uploadVignette}
                onChange={(e) => setUploadVignette(e.target.value)}
                required
                placeholder="Provide de-identified clinical presentation without revealing the final diagnosis..."
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
          </div>

          <label className="flex items-center gap-2 font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={uploadDeIdConfirmed}
              onChange={(e) => setUploadDeIdConfirmed(e.target.checked)}
              required
            />
            I confirm zero patient identifiers (name, DOB, MRN, institution ID) appear in this file.
          </label>
          <label className="flex items-center gap-2 text-slate-700">
            <input
              type="checkbox"
              checked={uploadAttrReveals}
              onChange={(e) => setUploadAttrReveals(e.target.checked)}
            />
            Source attribution reveals the diagnosis (mark teaching-only &amp; withhold pre-submission).
          </label>

          <button
            type="submit"
            disabled={busy || !uploadFile || !uploadDeIdConfirmed}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-rose-700 hover:bg-rose-800 disabled:opacity-40 text-white font-bold"
          >
            {busy ? 'Uploading...' : 'Upload Unpublished Clinical Case'}
          </button>
        </form>
      )}

      {/* TAB 4: SEED & VERIFY FIRESTORE */}
      {subTab === 'firestore' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 text-xs max-w-2xl">
          <div className="font-bold text-slate-900 text-sm">
            Idempotent Firestore Seeding &amp; Authoritative Readback Verification
          </div>
          <p className="text-slate-600 leading-relaxed">
            Seeds all {cases.length} unpublished angiography cases into <code>cardio_angio_cases</code>{' '}
            and all {questions.length} unpublished pilot questions into <code>cardio_questions</code>{' '}
            (<code>modality: &apos;angio&apos;</code>) on isolated database{' '}
            <code>ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb</code>. Existing
            specialist-edited documents are preserved untouched, and authoritative{' '}
            <code>getDocsFromServer</code> readback confirms <strong>0 published</strong>.
          </p>

          <button
            type="button"
            disabled={seeding}
            onClick={handleSeedFirestore}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white font-bold flex items-center gap-2"
          >
            {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
            {seeding ? 'Seeding & Verifying...' : 'Run Idempotent Firestore Seed & Verify'}
          </button>

          {seedReport && (
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5 font-mono">
              <div>
                State: <strong>{seedReport.state}</strong>
              </div>
              <div>
                Cases written: {seedReport.casesWritten} (preserved skipped:{' '}
                {seedReport.casesSkippedPreserved})
              </div>
              <div>
                Questions written: {seedReport.questionsWritten} (preserved skipped:{' '}
                {seedReport.questionsSkippedPreserved})
              </div>
              <div>
                Authoritative Server Readback: {seedReport.verifiedCasesInFirestore} angio cases ·{' '}
                {seedReport.verifiedQuestionsInFirestore} angio questions
              </div>
              <div>
                Verified Published Count: {seedReport.verifiedPublishedCases} cases ·{' '}
                {seedReport.verifiedPublishedQuestions} questions
              </div>
              {seedReport.errorMessage && (
                <div className="text-rose-700">Error: {seedReport.errorMessage}</div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
