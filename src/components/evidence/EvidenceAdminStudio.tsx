import React, { useState } from 'react';
import {
  CheckCircle2,
  Database,
  GitFork,
  Scale,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react';
import {
  seedAndVerifyEvidenceMasterclassFirestore,
  type EvidenceFirestoreSeedReport,
} from '../../utils/evidenceMasterclassFirestore';
import type {
  EvidenceDependencyEntry,
  EvidenceReadinessMetrics,
  EvidenceUpdateEvent,
  GeneralCurriculumReconciliationReport,
} from '../../types/evidenceMasterclass';

interface AdminGovernancePayload {
  readiness: EvidenceReadinessMetrics;
  curriculumReconciliation: GeneralCurriculumReconciliationReport;
  duplicateAudit: {
    guidelineDuplicates: Array<{ reason: string; ids: string[] }>;
    trialDuplicates: Array<{ reason: string; ids: string[] }>;
  };
  dependencyGraphSummary: {
    generatedAtIso: string;
    totalGuidelinesIndexed: number;
    totalStudiesIndexed: number;
    totalDependencyEdges: number;
    guidelinesWithDependents: number;
    studiesWithDependents: number;
    flaggedArtifactsCount: number;
    topDependentSources: EvidenceDependencyEntry[];
    flaggedSources: EvidenceDependencyEntry[];
  };
  updateEvents: EvidenceUpdateEvent[];
  pilotQuestionsAdminCatalog: Array<{
    id: string;
    learnerSafeCode: string;
    evidenceDomain: string;
    category: string;
    difficulty: string;
    diagnosticTitle: string;
    draftCompletenessStatus: string;
    incompleteReason?: string;
    workflowStatus: string;
    published: boolean;
    examinationEligible: boolean;
    specialistReviewed: boolean;
  }>;
}

interface EvidenceAdminStudioProps {
  adminUid: string;
  adminEmail: string;
  governance: AdminGovernancePayload | null;
  loading: boolean;
  onRefresh: () => Promise<void>;
  getAuthHeaders: () => Promise<Record<string, string>>;
}

export const EvidenceAdminStudio: React.FC<EvidenceAdminStudioProps> = ({
  adminUid,
  adminEmail,
  governance,
  loading,
  onRefresh,
  getAuthHeaders,
}) => {
  const [doiInput, setDoiInput] = useState('10.1093/eurheartj/ehae177');
  const [doiResult, setDoiResult] = useState<string | null>(null);
  const [verifyingDoi, setVerifyingDoi] = useState(false);

  const [seeding, setSeeding] = useState(false);
  const [seedReport, setSeedReport] = useState<EvidenceFirestoreSeedReport | null>(null);

  const handleVerifyDoi = async () => {
    setVerifyingDoi(true);
    setDoiResult(null);
    try {
      const headers = await getAuthHeaders();
      const resp = await fetch('/api/cardiology/evidence/admin/verify-doi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ doi: doiInput }),
      });
      const data = await resp.json();
      if (data.verified) {
        setDoiResult(
          `Verified via Crossref: "${data.title || 'Untitled'}" (${data.journal || 'Journal'}, ${
            data.publishedYear || 'Year N/A'
          }) — Correction/Update Notice: ${data.hasUpdateOrCorrectionNotice ? 'YES' : 'None reported'}`
        );
      } else {
        setDoiResult(`Verification failed: ${data.error || 'Unknown error'}`);
      }
    } catch (err) {
      setDoiResult(err instanceof Error ? err.message : 'DOI verification failed.');
    } finally {
      setVerifyingDoi(false);
    }
  };

  const handleFirestoreSeed = async () => {
    setSeeding(true);
    try {
      const result = await seedAndVerifyEvidenceMasterclassFirestore({
        adminUid,
        adminEmail,
        updateEvents: governance?.updateEvents || [],
      });
      setSeedReport(result);
    } finally {
      setSeeding(false);
    }
  };

  if (loading && !governance) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        Loading Administrator Evidence Governance Studio...
      </div>
    );
  }

  if (!governance) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
        Authenticated Cardiology Administrator session required to load Governance Studio metrics.
      </div>
    );
  }

  const { readiness, curriculumReconciliation, duplicateAudit, dependencyGraphSummary } = governance;

  return (
    <div className="space-y-6">
      {/* 1. Truthful 27-Metric Readiness Dashboard */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-sky-600" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Truthful Evidence Masterclass Readiness Dashboard (27 Operational Metrics)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => void onRefresh()}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Refresh Metrics
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            ['Verified Guidelines', readiness.verifiedGuidelineDocuments],
            ['Current Guidelines', readiness.currentGuidelineDocuments],
            ['Partially Superseded', readiness.partiallySupersededDocuments],
            ['Superseded / Historical', readiness.supersededDocuments],
            ['Pending Verification', readiness.pendingVerificationGuidelines],
            ['Recommendation Summaries', readiness.verifiedRecommendationSummaries],
            ['Specialist-Approved Recs', readiness.specialistApprovedRecommendations],
            ['ESC vs ACC/AHA Comparisons', readiness.verifiedGuidelineComparisons],
            ['Clinical Algorithms', readiness.clinicalAlgorithms],
            ['Verified Primary Studies', readiness.primaryStudies],
            ['Randomised Trials (RCT)', readiness.randomisedTrials],
            ['Observational / Cohorts', readiness.observationalStudies],
            ['Diagnostic Accuracy Studies', readiness.diagnosticStudies],
            ['Other Designs / Follow-Ups', readiness.otherStudyDesigns],
            ['Evidence Flashcards', readiness.evidenceFlashcards],
            ['Evidence Pilot Questions', readiness.evidenceQuestions],
            ['Complete Pilot Drafts', readiness.completeDrafts],
            ['Incomplete Pilot Templates', readiness.incompleteTemplates],
            ['Specialist-Approved Items', readiness.specialistApprovedItems],
            ['Published Items (Learner)', readiness.publishedItems],
            ['Detected Update Events', readiness.newlyDetectedEvidenceUpdates],
            ['Unresolved Update Events', readiness.unresolvedUpdateEvents],
            ['Flagged Questions', readiness.affectedQuestions],
            ['Flagged Clinical Cases', readiness.affectedClinicalCases],
            ['Flagged Algorithms', readiness.affectedAlgorithms],
          ].map(([label, val]) => (
            <div
              key={String(label)}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950"
            >
              <p className="text-[11px] text-slate-500">{label}</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 dark:text-white">
                {val}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 rounded-lg bg-slate-50 p-3 font-mono text-[11px] text-slate-600 dark:bg-slate-950 dark:text-slate-400 md:grid-cols-2">
          <div>Firestore Seeding Status: {readiness.firestoreSeedingStatus}</div>
          <div>Scheduler Status: {readiness.schedulerConfigurationStatus}</div>
          <div>Production Persistence: {readiness.productionPersistenceStatus}</div>
          <div>
            Production Learner Exams Enabled: {String(readiness.productionLearnerExamsEnabled)} ·
            Last Check: {readiness.lastSuccessfulMonitoringCheck || 'None'}
          </div>
        </div>
      </div>

      {/* 2. Client-Authenticated Firestore Seeding & Live Crossref DOI Verifier */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-sky-600" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Authenticated Firestore Seeding & Server Readback
            </h4>
          </div>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
            Idempotently seeds 200 recommendations, 25 algorithms, 150 flashcards, and update events
            into isolated <code className="font-mono">cardio_evidence_*</code> collections as
            unpublished Drafts (preserves existing specialist edits), then verifies counts via{' '}
            <code className="font-mono">getDocsFromServer</code>.
          </p>
          <button
            type="button"
            disabled={seeding}
            onClick={handleFirestoreSeed}
            className="mt-3 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            {seeding ? 'Seeding & Verifying Readback...' : 'Seed & Verify cardio_evidence_* Collections'}
          </button>

          {seedReport && (
            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] dark:border-slate-800 dark:bg-slate-950">
              <p className="font-bold">State: {seedReport.state}</p>
              <p>
                Readback: Recs={seedReport.readbackRecommendationsCount}, Algs=
                {seedReport.readbackAlgorithmsCount}, Flashcards={seedReport.readbackFlashcardsCount}
                , Updates={seedReport.readbackUpdatesCount}, Published=
                {seedReport.publishedItemsCount}
              </p>
              {seedReport.errors.length > 0 && (
                <p className="mt-1 text-rose-600">Errors: {seedReport.errors.join(' | ')}</p>
              )}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <SearchCheck className="h-4 w-4 text-sky-600" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Live Crossref DOI Verification & Duplicate Audit
            </h4>
          </div>
          <div className="mt-2.5 flex gap-2">
            <input
              type="text"
              value={doiInput}
              onChange={(e) => setDoiInput(e.target.value)}
              placeholder="10.1093/eurheartj/..."
              className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
            />
            <button
              type="button"
              disabled={verifyingDoi}
              onClick={handleVerifyDoi}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              {verifyingDoi ? 'Checking...' : 'Verify DOI'}
            </button>
          </div>
          {doiResult && (
            <p className="mt-2 rounded bg-slate-50 p-2 text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-300">
              {doiResult}
            </p>
          )}
          <div className="mt-3 flex items-center gap-4 text-xs text-emerald-700 dark:text-emerald-400">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Guideline duplicates: {duplicateAudit.guidelineDuplicates.length}
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Study duplicates: {duplicateAudit.trialDuplicates.length}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Reverse Evidence Dependency Graph Inspector */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitFork className="h-4 w-4 text-sky-600" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Reverse Evidence Dependency Graph ({dependencyGraphSummary.totalDependencyEdges} edges
              across {dependencyGraphSummary.totalGuidelinesIndexed} guidelines &{' '}
              {dependencyGraphSummary.totalStudiesIndexed} studies)
            </h4>
          </div>
          <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">
            Flagged Downstream Artifacts: {dependencyGraphSummary.flaggedArtifactsCount}
          </span>
        </div>

        <div className="mt-3 max-h-[280px] overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500 dark:border-slate-800">
              <tr>
                <th className="py-2 pr-3">Source ID</th>
                <th className="py-2 pr-3">Status / Design</th>
                <th className="py-2 pr-3 text-right">Dependents</th>
                <th className="py-2 text-right">Flagged for Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {dependencyGraphSummary.topDependentSources.slice(0, 15).map((src) => (
                <tr key={`${src.sourceType}-${src.sourceId}`}>
                  <td className="py-2 pr-3 font-mono font-medium text-slate-800 dark:text-slate-200">
                    {src.sourceId}
                  </td>
                  <td className="py-2 pr-3 text-slate-600 dark:text-slate-400">
                    {src.sourceStatus}
                  </td>
                  <td className="py-2 pr-3 text-right font-mono font-semibold">
                    {src.totalDependents}
                  </td>
                  <td className="py-2 text-right font-mono font-semibold text-amber-700 dark:text-amber-400">
                    {src.flaggedDependentsCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. General Cardiology 2,000 vs 2,100 Curriculum Reconciliation Report */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Scale className="h-4 w-4 text-sky-600" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            General Cardiology Curriculum Blueprint Reconciliation (2,000 Headline vs 2,100 Category Sum)
          </h4>
        </div>
        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
          Authoritative target remains unmodified (
          <code className="font-mono">authoritativeTargetModified: false</code>). Administrator
          approval is required to adopt either Option A ({curriculumReconciliation.optionATotal}) or
          Option B ({curriculumReconciliation.optionBTotal}).
        </p>

        <div className="mt-3 grid grid-cols-1 gap-3 text-xs md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <p className="font-bold text-slate-900 dark:text-white">
              Option A: Retain 2,100 Category Sum
            </p>
            <p className="mt-1 text-slate-600 dark:text-slate-400">
              {curriculumReconciliation.optionASummary}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <p className="font-bold text-slate-900 dark:text-white">
              Option B: Reconcile to 2,000 Exact Headline Target
            </p>
            <p className="mt-1 text-slate-600 dark:text-slate-400">
              {curriculumReconciliation.optionBSummary}
            </p>
          </div>
        </div>

        <div className="mt-3 max-h-[260px] overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500 dark:border-slate-800">
              <tr>
                <th className="py-1.5 pr-2">#</th>
                <th className="py-1.5 pr-2">Topic</th>
                <th className="py-1.5 pr-2 text-right">Option A (2,100)</th>
                <th className="py-1.5 pr-2 text-right">Option B (2,000)</th>
                <th className="py-1.5 text-right">Delta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {curriculumReconciliation.rows.map((r) => (
                <tr key={r.domainId}>
                  <td className="py-1.5 pr-2 font-mono text-slate-500">{r.number}</td>
                  <td className="py-1.5 pr-2 text-slate-800 dark:text-slate-200">{r.topic}</td>
                  <td className="py-1.5 pr-2 text-right font-mono">{r.currentAllocationOptionA}</td>
                  <td className="py-1.5 pr-2 text-right font-mono">
                    {r.reconciledAllocationOptionB}
                  </td>
                  <td className="py-1.5 text-right font-mono text-slate-500">
                    {r.deltaOptionBMinusA === 0 ? '0' : r.deltaOptionBMinusA}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
