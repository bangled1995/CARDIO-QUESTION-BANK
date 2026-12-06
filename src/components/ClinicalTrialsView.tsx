import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Layers,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { EVIDENCE_LAST_REVIEWED } from '../data/guidelines';
import type {
  ClinicalTrial,
  ESENephTopic,
  EvidenceMedicalVerificationStatus,
} from '../types/nephrology';

function mapTrialDomainToTopic(domain: string): ESENephTopic {
  const lower = domain.toLowerCase();
  if (lower.includes('iga')) return 'IgA nephropathy';
  if (lower.includes('lupus')) return 'Lupus nephritis';
  if (lower.includes('membranous')) return 'Membranous nephropathy';
  if (lower.includes('anca') || lower.includes('vasculit')) return 'ANCA-associated vasculitis';
  if (lower.includes('diabetic') || lower.includes('finerenone')) return 'Diabetic kidney disease';
  if (lower.includes('critical care') || lower.includes('aki')) return 'Critical care nephrology';
  if (lower.includes('transplant')) return 'Kidney transplantation';
  if (lower.includes('peritoneal')) return 'Peritoneal dialysis';
  if (lower.includes('haemodialysis') || lower.includes('convective')) return 'Haemodialysis';
  if (lower.includes('anaemia') || lower.includes('anemia')) return 'Renal anaemia';
  if (lower.includes('mbd')) return 'CKD-MBD';
  return 'Chronic kidney disease';
}

const TRIAL_CLUSTER_PRESETS: { label: string; ids: string[] }[] = [
  {
    label: 'SGLT2i Kidney Trials (CREDENCE · DAPA-CKD · EMPA-KIDNEY)',
    ids: ['trial_credence', 'trial_dapa_ckd', 'trial_empa_kidney'],
  },
  {
    label: 'Diabetic Kidney Pillars (FIDELIO · FIGARO · FLOW)',
    ids: ['trial_fidelio_dkd', 'trial_figaro_dkd', 'trial_flow'],
  },
  {
    label: 'IgAN Evolution (STOP-IgAN · TESTING · NefIgArd · PROTECT)',
    ids: ['trial_stop_igan', 'trial_testing', 'trial_nefigard', 'trial_protect'],
  },
  {
    label: 'Lupus Nephritis (BLISS-LN · AURORA 1/2 · NOBILITY · REGENCY)',
    ids: ['trial_bliss_ln', 'trial_aurora_1', 'trial_aurora_2', 'trial_nobility', 'trial_regency'],
  },
  {
    label: 'Dialysis & ICU KRT (STARRT-AKI · IDEAL · HEMO · CONVINCE)',
    ids: ['trial_starrt_aki', 'trial_ideal', 'trial_hemo', 'trial_convince'],
  },
];

export function ClinicalTrialsView() {
  const { trials, setActiveModule, createCustomFlashcard } = useStudy();

  const [search, setSearch] = useState('');
  const [domainFilter, setDomainFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<
    'ALL' | 'Peer-Reviewed Published' | 'Conference Abstract / Ongoing' | 'Corrected / Retracted'
  >('ALL');
  const [verificationFilter, setVerificationFilter] = useState<
    'ALL' | EvidenceMedicalVerificationStatus
  >('ALL');
  const [presetIds, setPresetIds] = useState<string[] | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [savedFlashcards, setSavedFlashcards] = useState<Record<string, string>>({});
  const [expandedId, setExpandedId] = useState<string | null>(trials[0]?.id ?? null);

  const domains = useMemo(
    () => Array.from(new Set(trials.map((t) => t.domain))).sort(),
    [trials]
  );

  const filtered = useMemo(() => {
    return trials.filter((t) => {
      if (presetIds && !presetIds.includes(t.id)) return false;
      if (domainFilter !== 'ALL' && t.domain !== domainFilter) return false;
      if (statusFilter !== 'ALL' && t.evidenceStatus !== statusFilter) return false;
      const medVer = t.medicalVerificationStatus || 'Verified & Approved';
      if (verificationFilter !== 'ALL' && medVer !== verificationFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const relHay = (t.relatedGuidelineRecommendations || [])
          .map((r) => `${r.organization} ${r.guidelineTitle} ${r.recommendationSummary}`)
          .join(' ');
        const hay = `${t.name} ${t.year} ${t.journal} ${t.domain} ${t.intervention} ${t.controlGroup} ${t.primaryEndpoint} ${t.mainResults} ${t.practiceChange} ${t.doiOrPmid} ${relHay}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [domainFilter, presetIds, search, statusFilter, trials, verificationFilter]);

  const comparedTrials = useMemo(
    () =>
      compareIds
        .map((id) => trials.find((t) => t.id === id))
        .filter((t): t is ClinicalTrial => Boolean(t)),
    [compareIds, trials]
  );

  const toggleCompare = (trialId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(trialId)) return prev.filter((id) => id !== trialId);
      if (prev.length >= 3) return [...prev.slice(1), trialId];
      return [...prev, trialId];
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-700">
            Module 5 · {trials.length} Verified Landmark Trials · Evidence Last Reviewed:{' '}
            {EVIDENCE_LAST_REVIEWED}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            Landmark Clinical Trial Explorer
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            Structured critical appraisal of peer-reviewed nephrology RCTs with inclusion/exclusion criteria, endpoints, effect measures, limitations, and direct links to KDIGO / ERA / UKKA / KDOQI guideline recommendations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveModule('guidelines')}
            className="px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
          >
            Guideline Comparison Centre
          </button>
          <button
            type="button"
            onClick={() => setActiveModule('admin')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] whitespace-nowrap"
          >
            Add Clinical Trial
          </button>
        </div>
      </div>

      {/* Curated Study Clusters */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#0B1F3A]">
            High-Yield ESENeph Landmark Trial Clusters (Filter or Compare Side-by-Side)
          </p>
          {presetIds && (
            <button
              type="button"
              onClick={() => setPresetIds(null)}
              className="text-xs font-medium text-teal-700 hover:underline"
            >
              Show All {trials.length} Trials
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TRIAL_CLUSTER_PRESETS.map((preset) => {
            const active =
              presetIds !== null &&
              presetIds.length === preset.ids.length &&
              preset.ids.every((id) => presetIds.includes(id));
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  if (active) {
                    setPresetIds(null);
                  } else {
                    setPresetIds(preset.ids);
                    setDomainFilter('ALL');
                    setCompareIds(preset.ids.slice(0, 3));
                  }
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                  active
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Side-by-Side Trial Comparison Matrix (when 2–3 selected) */}
      {comparedTrials.length >= 2 && (
        <div className="bg-white border border-teal-300 rounded-xl overflow-hidden">
          <div className="bg-[#0B1F3A] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-teal-300" />
              <h2 className="text-sm font-semibold">
                Side-by-Side Landmark Trial Comparison ({comparedTrials.length}/3 Selected)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
            >
              Clear Comparison <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[#0B1F3A]">
                  <th className="py-3 px-4 font-semibold w-40">Dimension</th>
                  {comparedTrials.map((ct) => (
                    <th key={ct.id} className="py-3 px-4 font-semibold min-w-[230px]">
                      <div className="flex items-center justify-between gap-2">
                        <span>
                          {ct.name} ({ct.year})
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleCompare(ct.id)}
                          className="text-slate-400 hover:text-slate-700"
                          title="Remove from comparison"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="font-normal text-[11px] text-slate-500 mt-0.5">
                        {ct.journal}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="align-top">
                  <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50/40">
                    Population &amp; Key Inclusion
                  </td>
                  {comparedTrials.map((ct) => (
                    <td key={ct.id} className="py-3 px-4 text-slate-700 leading-relaxed">
                      <p className="font-mono text-[11px] text-[#0B1F3A] mb-1">{ct.participants}</p>
                      <p>{ct.inclusionCriteria}</p>
                    </td>
                  ))}
                </tr>
                <tr className="align-top">
                  <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50/40">
                    Key Exclusions
                  </td>
                  {comparedTrials.map((ct) => (
                    <td key={ct.id} className="py-3 px-4 text-slate-700 leading-relaxed">
                      {ct.exclusionCriteria}
                    </td>
                  ))}
                </tr>
                <tr className="align-top">
                  <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50/40">
                    Intervention vs Control
                  </td>
                  {comparedTrials.map((ct) => (
                    <td key={ct.id} className="py-3 px-4 text-slate-700 leading-relaxed">
                      <strong>Active:</strong> {ct.intervention}
                      <br />
                      <strong>Comparator:</strong> {ct.controlGroup}
                    </td>
                  ))}
                </tr>
                <tr className="align-top">
                  <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50/40">
                    Primary Endpoint &amp; Effect
                  </td>
                  {comparedTrials.map((ct) => (
                    <td key={ct.id} className="py-3 px-4 text-slate-800 leading-relaxed">
                      <p>{ct.primaryEndpoint}</p>
                      <p className="font-mono font-semibold text-teal-900 mt-1">
                        {ct.effectMeasure}
                      </p>
                    </td>
                  ))}
                </tr>
                <tr className="align-top">
                  <td className="py-3 px-4 font-semibold text-slate-600 bg-slate-50/40">
                    Practice Change &amp; Limitations
                  </td>
                  {comparedTrials.map((ct) => (
                    <td key={ct.id} className="py-3 px-4 text-slate-700 leading-relaxed space-y-1">
                      <p className="font-medium text-[#0B1F3A]">{ct.practiceChange}</p>
                      <p className="text-[11px] text-slate-500">Caveat: {ct.limitations}</p>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search CREDENCE, FIGARO-DKD, STARMEN, REGENCY, PROTECT, drug, or PMID..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-700"
          />
        </div>

        <div className="md:col-span-3">
          <select
            aria-label="Filter trials by domain"
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          >
            <option value="ALL">All Nephrology Domains ({trials.length})</option>
            {domains.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            aria-label="Filter trials by evidence tier"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value as
                  | 'ALL'
                  | 'Peer-Reviewed Published'
                  | 'Conference Abstract / Ongoing'
                  | 'Corrected / Retracted'
              )
            }
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          >
            <option value="ALL">All Evidence Tiers</option>
            <option value="Peer-Reviewed Published">Peer-Reviewed Published</option>
            <option value="Conference Abstract / Ongoing">Preliminary / Ongoing</option>
            <option value="Corrected / Retracted">Corrected / Retracted</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            aria-label="Filter trials by medical verification"
            value={verificationFilter}
            onChange={(e) =>
              setVerificationFilter(e.target.value as 'ALL' | EvidenceMedicalVerificationStatus)
            }
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          >
            <option value="ALL">All Verification</option>
            <option value="Verified & Approved">Verified &amp; Approved</option>
            <option value="Pending Medical Verification">Pending Verification</option>
            <option value="Needs Expert Review">Needs Expert Review</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span className="font-mono tabular-nums">
          Showing {filtered.length} of {trials.length} verified clinical trials
        </span>
        <span>
          Select <strong>Compare (up to 3)</strong> on any trial cards to launch side-by-side endpoint analysis.
        </span>
      </div>

      {/* Trial Cards */}
      <div className="space-y-4">
        {filtered.map((t) => {
          const isOpen = expandedId === t.id;
          const isSelectedForCompare = compareIds.includes(t.id);
          const medVer = t.medicalVerificationStatus || 'Verified & Approved';
          const isMedVerified = medVer === 'Verified & Approved';
          const isRetractedOrCorrected =
            t.evidenceStatus === 'Corrected / Retracted' || Boolean(t.retractionOrCorrectionNote);
          const relatedGuidelines = t.relatedGuidelineRecommendations || [];

          return (
            <article
              key={t.id}
              className={`bg-white border rounded-xl overflow-hidden ${
                isSelectedForCompare
                  ? 'border-teal-600'
                  : isRetractedOrCorrected
                  ? 'border-rose-300'
                  : !isMedVerified
                  ? 'border-amber-300'
                  : 'border-slate-200'
              }`}
            >
              <div className="p-5 flex items-start justify-between gap-4 hover:bg-slate-50/60 transition-colors">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : t.id)}
                  className="flex-1 text-left space-y-1.5 min-w-0"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-teal-800 tabular-nums">
                      {t.year}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t.journal}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        t.evidenceStatus === 'Peer-Reviewed Published'
                          ? 'text-teal-700 font-medium'
                          : t.evidenceStatus === 'Corrected / Retracted'
                          ? 'text-rose-700 font-semibold'
                          : 'text-amber-700 font-medium'
                      }
                    >
                      {t.evidenceStatus}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        isMedVerified ? 'text-teal-800' : 'text-amber-800'
                      }`}
                    >
                      {isMedVerified ? (
                        <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
                      ) : (
                        <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
                      )}
                      {medVer}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="text-lg font-bold text-[#0B1F3A]">{t.name}</h2>
                    <span className="text-xs font-mono text-slate-600">{t.effectMeasure}</span>
                  </div>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleCompare(t.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors ${
                      isSelectedForCompare
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {isSelectedForCompare ? 'Comparing' : 'Compare'}
                  </button>
                  <button
                    type="button"
                    aria-label={isOpen ? 'Collapse trial details' : 'Expand trial details'}
                    onClick={() => setExpandedId(isOpen ? null : t.id)}
                    className="p-1 text-slate-400 hover:text-slate-700"
                  >
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="px-5 pb-6 pt-4 border-t border-slate-100 space-y-5">
                  {isRetractedOrCorrected && (
                    <div className="p-3.5 rounded-lg bg-rose-50/80 border border-rose-200 text-xs text-rose-950 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                      <span>
                        <strong>Post-Publication Correction / Retraction Alert:</strong>{' '}
                        {t.retractionOrCorrectionNote ||
                          'PubMed/Crossref surveillance flagged a correction or retraction notice on this study. Verify primary publication errata before applying to clinical practice.'}
                      </span>
                    </div>
                  )}

                  {!isMedVerified && (
                    <div className="p-3.5 rounded-lg bg-amber-50/80 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span>
                        <strong>{medVer}:</strong> Automatically retrieved via PubMed/Crossref trial surveillance (Discovered:{' '}
                        {(t.discoveredAt || t.year).slice(0, 10)}). Structured statistical fields reflect only verified abstract metadata until specialist review.
                      </span>
                    </div>
                  )}

                  {/* Top Effect Callout */}
                  <div className="bg-teal-50/50 border border-teal-200 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-teal-900">Main Results</p>
                      <p className="text-slate-800 mt-1 leading-relaxed">{t.mainResults}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-teal-900">
                        Hazard Ratio / Effect Estimate
                      </p>
                      <p className="font-mono text-sm font-semibold text-[#0B1F3A] mt-1">
                        {t.effectMeasure}
                      </p>
                    </div>
                  </div>

                  {/* Full Structured Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Study Design</p>
                      <p className="text-slate-800 leading-relaxed">{t.studyDesign}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">
                        Population &amp; Participants
                      </p>
                      <p className="text-slate-800 font-mono text-xs sm:text-sm">{t.participants}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Inclusion Criteria</p>
                      <p className="text-slate-700 leading-relaxed">{t.inclusionCriteria}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Exclusion Criteria</p>
                      <p className="text-slate-700 leading-relaxed">{t.exclusionCriteria}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Intervention</p>
                      <p className="text-slate-800 leading-relaxed">{t.intervention}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Comparator</p>
                      <p className="text-slate-700 leading-relaxed">{t.controlGroup}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Primary Endpoint</p>
                      <p className="text-slate-800 leading-relaxed">{t.primaryEndpoint}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Secondary Endpoints</p>
                      <p className="text-slate-700 leading-relaxed">{t.secondaryEndpoints}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">
                        Important Adverse Effects &amp; Safety
                      </p>
                      <p className="text-slate-700 leading-relaxed">{t.adverseEffects}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Limitations</p>
                      <p className="text-slate-700 leading-relaxed">{t.limitations}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Clinical Implications</p>
                      <p className="text-slate-800 leading-relaxed">{t.clinicalImplications}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-500">
                        How the Trial Changed Clinical Practice
                      </p>
                      <p className="text-slate-800 font-medium leading-relaxed">
                        {t.practiceChange}
                      </p>
                    </div>
                  </div>

                  {/* Related Guideline Recommendations */}
                  {relatedGuidelines.length > 0 && (
                    <div className="bg-slate-50/80 border border-slate-200 rounded-lg p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-[#0B1F3A] inline-flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-teal-700" />
                          Related Clinical Guideline Recommendations
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveModule('guidelines')}
                          className="text-xs font-semibold text-teal-700 hover:underline"
                        >
                          Open Guideline Library
                        </button>
                      </div>
                      <div className="divide-y divide-slate-200">
                        {relatedGuidelines.map((rg, idx) => (
                          <div key={`${t.id}_rg_${idx}`} className="py-2 first:pt-0 last:pb-0 text-xs space-y-0.5">
                            <p className="font-mono text-[11px] text-slate-600">
                              <strong className="font-sans text-[#0B1F3A]">{rg.organization}</strong> ·{' '}
                              {rg.guidelineTitle} ({rg.year})
                              {rg.grade ? ` · ${rg.grade}` : ''}
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                              {rg.recommendationSummary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Footer Actions & Verified PubMed / DOI Link */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-slate-500">
                      <span>{t.doiOrPmid}</span>
                      {t.lastCheckedAt && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Last Checked {t.lastCheckedAt.slice(0, 10)}</span>
                        </>
                      )}
                      {t.reviewedBy && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-sans">Verified by {t.reviewedBy}</span>
                        </>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={async () => {
                          const { duplicate } = await createCustomFlashcard({
                            topic: mapTrialDomainToTopic(t.domain),
                            subtopic: `${t.name} (${t.year}) Landmark Trial`,
                            difficulty: 'Advanced',
                            front: `In the ${t.name} (${t.year}) trial (${t.domain}), what was the intervention, population/key exclusion, primary result, and practice change?`,
                            conciseAnswer: `${t.effectMeasure} — ${t.practiceChange}`,
                            detailedExplanation: `Population: ${t.inclusionCriteria} (Excluded: ${t.exclusionCriteria})\nIntervention: ${t.intervention} vs ${t.controlGroup}\nResults: ${t.mainResults}\nClinical Implication: ${t.clinicalImplications}`,
                            guidelineAnchor: `${t.name} (${t.journal} ${t.year} · ${t.doiOrPmid})`,
                          });
                          setSavedFlashcards((prev) => ({
                            ...prev,
                            [t.id]: duplicate ? 'Already in Flashcards' : 'Saved to Smart Flashcards',
                          }));
                        }}
                        className="px-3 py-1.5 font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                      >
                        {savedFlashcards[t.id] || 'Save Trial Flashcard'}
                      </button>
                      {t.sourceUrl && (
                        <a
                          href={t.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:underline"
                        >
                          PubMed / DOI Source
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
