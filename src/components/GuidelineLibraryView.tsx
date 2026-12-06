import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  History,
  Layers,
  Loader2,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { EVIDENCE_LAST_REVIEWED, GUIDELINE_COMPARISONS } from '../data/guidelines';
import { searchSmartEvidencePassages } from '../utils/evidenceRetriever';
import {
  ESENEPH_TOPICS,
  GUIDELINE_COMPARISON_CATEGORIES,
  GUIDELINE_SOCIETIES,
  type ESENephTopic,
  type EvidenceMedicalVerificationStatus,
  type GuidelineComparisonCategory,
  type GuidelineLifecycleStatus,
  type GuidelineSocietyName,
  type SmartEvidenceRagResponse,
} from '../types/nephrology';

function mapDomainToESENephTopic(domain: string): ESENephTopic {
  const lower = domain.toLowerCase();
  const exact = ESENEPH_TOPICS.find((t) => lower.includes(t.toLowerCase()));
  if (exact) return exact;
  if (lower.includes('aki') || lower.includes('acute kidney')) return 'AKI and acute kidney disease';
  if (lower.includes('ckd') || lower.includes('chronic kidney')) return 'Chronic kidney disease';
  if (lower.includes('lupus')) return 'Lupus nephritis';
  if (lower.includes('anca') || lower.includes('vasculit')) return 'ANCA-associated vasculitis';
  if (lower.includes('iga')) return 'IgA nephropathy';
  if (lower.includes('diabetes') || lower.includes('dkd')) return 'Diabetic kidney disease';
  if (lower.includes('hypertens')) return 'Hypertension';
  if (lower.includes('anaemia') || lower.includes('anemia')) return 'Renal anaemia';
  if (lower.includes('mbd') || lower.includes('bone') || lower.includes('mineral')) return 'CKD-MBD';
  if (lower.includes('transplant')) return 'Kidney transplantation';
  if (lower.includes('peritoneal') || lower.includes('ispd')) return 'Peritoneal dialysis';
  if (lower.includes('haemodialysis') || lower.includes('hemodialysis')) return 'Haemodialysis';
  if (lower.includes('adpkd') || lower.includes('polycystic')) return 'Inherited kidney diseases';
  if (lower.includes('glomerul') || lower.includes('nephrotic')) return 'Glomerular diseases';
  return 'Chronic kidney disease';
}

type SocietyFilter =
  | 'ALL'
  | 'KDIGO'
  | 'ERA / ERBP'
  | 'UKKA'
  | 'KDOQI / American'
  | 'ISPD'
  | 'ESC / ESH';

const CLINICAL_QUERY_STARTERS = [
  'SGLT2i eGFR threshold CKD',
  'Lupus nephritis quadruple therapy',
  'ISPD peritonitis empiric antibiotics',
  'ANCA vasculitis avacopan steroid taper',
  'CKD blood pressure target KDIGO vs ESH',
] as const;

function matchesSocietyFilter(organization: string, region: string, filter: SocietyFilter): boolean {
  if (filter === 'ALL') return true;
  const org = organization.toUpperCase();
  if (filter === 'KDIGO') return org.includes('KDIGO');
  if (filter === 'ERA / ERBP') return org.includes('ERA') || org.includes('ERBP');
  if (filter === 'UKKA') return org.includes('UKKA') || org.includes('UK KIDNEY');
  if (filter === 'ISPD') return org.includes('ISPD');
  if (filter === 'ESC / ESH') return org.includes('ESC') || org.includes('ESH');
  if (filter === 'KDOQI / American') {
    return (
      region === 'American' ||
      org.includes('KDOQI') ||
      org.includes('ASN') ||
      org.includes('ACC') ||
      org.includes('AHA') ||
      org.includes('ACR')
    );
  }
  return true;
}

export function GuidelineLibraryView() {
  const {
    user,
    guidelines,
    trials,
    uploadedDocuments,
    isAdmin,
    setActiveModule,
    createFlashcardFromGuidelinePoint,
    createCustomFlashcard,
  } = useStudy();
  const [savedCardKeys, setSavedCardKeys] = useState<Record<string, string>>({});

  const [activeTab, setActiveTab] = useState<'library' | 'smart-search' | 'comparisons' | 'documents'>('library');

  // Tab 1: Smart Guideline Directory Filters
  const [search, setSearch] = useState('');
  const [societyFilter, setSocietyFilter] = useState<SocietyFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | GuidelineLifecycleStatus>('ALL');
  const [verificationFilter, setVerificationFilter] = useState<'ALL' | EvidenceMedicalVerificationStatus>('ALL');
  const [yearFilter, setYearFilter] = useState<string>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(guidelines[0]?.id ?? null);

  // Tab 2: Unified Smart Evidence Passage + RAG Search State
  const [ragQuery, setRagQuery] = useState('');
  const [ragKindFilter, setRagKindFilter] = useState<'ALL' | 'Guideline' | 'Clinical Trial' | 'Uploaded Document'>('ALL');
  const [ragOrgFilter, setRagOrgFilter] = useState('ALL');
  const [ragYearFilter, setRagYearFilter] = useState('ALL');
  const [ragGradeFilter, setRagGradeFilter] = useState('ALL');
  const [ragIncludeSuperseded, setRagIncludeSuperseded] = useState(false);
  const [ragLoading, setRagLoading] = useState(false);
  const [ragError, setRagError] = useState<string | null>(null);
  const [ragResponse, setRagResponse] = useState<SmartEvidenceRagResponse | null>(null);

  // Tab 3: Guideline Comparison Centre State
  const [compCategory, setCompCategory] = useState<'ALL' | GuidelineComparisonCategory>('ALL');
  const [compSociety, setCompSociety] = useState<'ALL' | GuidelineSocietyName>('ALL');
  const [compSearch, setCompSearch] = useState('');
  const [compViewMode, setCompViewMode] = useState<'cards' | 'matrix'>('cards');

  const filteredComparisons = useMemo(() => {
    const q = compSearch.trim().toLowerCase();
    return GUIDELINE_COMPARISONS.filter((item) => {
      if (compCategory !== 'ALL' && item.category !== compCategory) return false;
      if (compSociety !== 'ALL') {
        const hasSoc = (item.societyPositions || []).some((sp) => sp.organization === compSociety);
        if (!hasSoc) return false;
      }
      if (q) {
        const hay = [
          item.topic,
          item.category || '',
          item.clinicalDimension,
          item.clinicalQuestion || '',
          item.kdigoPosition,
          item.europeanPosition,
          item.americanPosition,
          item.importantDifferences || '',
          item.clinicalImplications || '',
          item.clinicalTakeaway,
          ...(item.societyPositions || []).map(
            (sp) => `${sp.organization} ${sp.sourceTitle} ${sp.recommendation} ${sp.evidenceStrength}`
          ),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [compCategory, compSociety, compSearch]);

  const availableYears = useMemo(() => {
    const yrs = new Set<string>();
    for (const g of guidelines) {
      const m = g.publicationYear.match(/\b(19|20)\d{2}\b/);
      if (m) yrs.add(m[0]);
    }
    for (const t of trials) {
      const m = t.year.match(/\b(19|20)\d{2}\b/);
      if (m) yrs.add(m[0]);
    }
    return Array.from(yrs).sort((a, b) => Number(b) - Number(a));
  }, [guidelines, trials]);

  const filteredGuidelines = useMemo(() => {
    return guidelines.filter((g) => {
      if (!matchesSocietyFilter(g.organization, g.region, societyFilter)) return false;
      if (statusFilter !== 'ALL' && g.status !== statusFilter) return false;
      const medVer = g.medicalVerificationStatus || 'Verified & Approved';
      if (verificationFilter !== 'ALL' && medVer !== verificationFilter) return false;
      if (yearFilter !== 'ALL' && !g.publicationYear.includes(yearFilter)) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = [
          g.title,
          g.organization,
          g.domain,
          g.version || '',
          g.doiOrPmid || '',
          ...g.keyRecommendations.map((r) => `${r.grade} ${r.sectionRef || ''} ${r.recommendation}`),
          ...(g.sectionPassages || []).map((p) => `${p.section} ${p.pageOrRef} ${p.passage}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [guidelines, search, societyFilter, statusFilter, verificationFilter, yearFilter]);

  const instantPassageHits = useMemo(() => {
    return searchSmartEvidencePassages({
      guidelines,
      trials,
      uploadedDocs: uploadedDocuments,
      queryText: ragQuery,
      organizationFilter: ragOrgFilter,
      yearFilter: ragYearFilter,
      gradeFilter: ragGradeFilter,
      kindFilter: ragKindFilter,
      includeSuperseded: ragIncludeSuperseded,
      includeUnverified: true,
      maxResults: 24,
    });
  }, [
    guidelines,
    ragGradeFilter,
    ragIncludeSuperseded,
    ragKindFilter,
    ragOrgFilter,
    ragQuery,
    ragYearFilter,
    trials,
    uploadedDocuments,
  ]);

  const handleRunRagSynthesis = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (ragQuery.trim().length < 3 || ragLoading) return;
    if (!user || !user.emailVerified) {
      setRagError(
        'Please sign in with your Google account (top right) to synthesize answers with AI Smart Evidence Search. Instant local passage matching below remains available.'
      );
      return;
    }
    setRagLoading(true);
    setRagError(null);
    try {
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/evidence/rag-search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          queryText: ragQuery.trim(),
          organizationFilter: ragOrgFilter,
          yearFilter: ragYearFilter,
          gradeFilter: ragGradeFilter,
          kindFilter: ragKindFilter,
          includeSuperseded: ragIncludeSuperseded,
          customGuidelines: guidelines.filter((g) => g.isCustom),
          customTrials: trials.filter((t) => t.isCustom),
          uploadedDocs: uploadedDocuments,
        }),
      });
      const data = (await resp.json()) as SmartEvidenceRagResponse & { error?: string };
      if (!resp.ok) {
        throw new Error(data.error || 'Unable to synthesize evidence response.');
      }
      setRagResponse(data);
    } catch (err) {
      setRagError(err instanceof Error ? err.message : 'Smart Evidence synthesis failed.');
    } finally {
      setRagLoading(false);
    }
  };

  const pendingVerificationCount = useMemo(
    () =>
      guidelines.filter(
        (g) => (g.medicalVerificationStatus || 'Verified & Approved') !== 'Verified & Approved'
      ).length,
    [guidelines]
  );

  const jumpToGuideline = (targetId: string) => {
    setSocietyFilter('ALL');
    setStatusFilter('ALL');
    setVerificationFilter('ALL');
    setYearFilter('ALL');
    setSearch('');
    setActiveTab('library');
    setExpandedId(targetId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-700">
            Module 4 · Smart Nephrology Evidence Centre · Last Curated Baseline: {EVIDENCE_LAST_REVIEWED}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            Smart Clinical Practice Guideline Library
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Version-controlled KDIGO international standards alongside ERA, ERBP, UKKA, ISPD, ESH/ESC, and KDOQI/American guidance—with publication vs discovery timestamps, open-access licensing provenance, and unified passage search.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {pendingVerificationCount > 0 && (
            <span className="px-3 py-1.5 text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200 rounded-lg">
              {pendingVerificationCount} Pending Medical Verification
            </span>
          )}
          <button
            type="button"
            onClick={() => setActiveModule('admin')}
            className="px-4 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            {isAdmin ? 'Manage & Auto-Updates' : 'Evidence & Admin'}
          </button>
        </div>
      </div>

      {/* Segmented Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('library')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
            activeTab === 'library'
              ? 'bg-white text-[#0B1F3A] shadow-xs'
              : 'text-slate-600 hover:text-[#0B1F3A]'
          }`}
        >
          Guideline Directory ({guidelines.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('smart-search')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
            activeTab === 'smart-search'
              ? 'bg-white text-[#0B1F3A] shadow-xs'
              : 'text-slate-600 hover:text-[#0B1F3A]'
          }`}
        >
          Smart Evidence Search (Unified + RAG)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('comparisons')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
            activeTab === 'comparisons'
              ? 'bg-white text-[#0B1F3A] shadow-xs'
              : 'text-slate-600 hover:text-[#0B1F3A]'
          }`}
        >
          Guideline Comparison Centre ({GUIDELINE_COMPARISONS.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('documents')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
            activeTab === 'documents'
              ? 'bg-white text-[#0B1F3A] shadow-xs'
              : 'text-slate-600 hover:text-[#0B1F3A]'
          }`}
        >
          Uploaded PDFs &amp; Documents ({uploadedDocuments.length})
        </button>
      </div>

      {/* TAB 1: SMART GUIDELINE DIRECTORY */}
      {activeTab === 'library' && (
        <div className="space-y-4">
          {/* Search & Multi-Faceted Filter Bar */}
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-4 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search disease, drug, grade, DOI/PMID, or passage..."
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-700"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  aria-label="Filter by society"
                  value={societyFilter}
                  onChange={(e) => setSocietyFilter(e.target.value as SocietyFilter)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                >
                  <option value="ALL">All Societies (KDIGO / EU / US / ISPD)</option>
                  <option value="KDIGO">KDIGO (International Primary)</option>
                  <option value="ERA / ERBP">ERA &amp; ERBP (European Renal)</option>
                  <option value="UKKA">UK Kidney Association (UKKA)</option>
                  <option value="ISPD">ISPD (Peritoneal Dialysis)</option>
                  <option value="ESC / ESH">ESC / ESH (Hypertension &amp; CV)</option>
                  <option value="KDOQI / American">KDOQI / ASN / ACC-AHA / ACR (American)</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Filter by lifecycle status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'ALL' | GuidelineLifecycleStatus)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
                >
                  <option value="ALL">All Lifecycle Statuses</option>
                  <option value="Final Published">Final Published</option>
                  <option value="Draft / Consultation">Draft / Consultation</option>
                  <option value="Superseded">Superseded (Archived)</option>
                  <option value="Withdrawn">Withdrawn</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  aria-label="Filter by medical verification"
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

              <div className="md:col-span-1">
                <select
                  aria-label="Filter by publication year"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-lg text-sm font-mono"
                >
                  <option value="ALL">Year</option>
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Showing <strong className="text-[#0B1F3A] font-mono">{filteredGuidelines.length}</strong> of{' '}
                <span className="font-mono">{guidelines.length}</span> indexed guidelines
              </span>
              {(search ||
                societyFilter !== 'ALL' ||
                statusFilter !== 'ALL' ||
                verificationFilter !== 'ALL' ||
                yearFilter !== 'ALL') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setSocietyFilter('ALL');
                    setStatusFilter('ALL');
                    setVerificationFilter('ALL');
                    setYearFilter('ALL');
                  }}
                  className="text-teal-700 font-medium hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {filteredGuidelines.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-[#0B1F3A]">
                No guidelines match the selected filters
              </p>
              <p className="text-xs text-slate-500">
                Try clearing society, year, or verification status filters.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredGuidelines.map((g) => {
                const isOpen = expandedId === g.id;
                const medVer = g.medicalVerificationStatus || 'Verified & Approved';
                const isMedVerified = medVer === 'Verified & Approved';
                const isSupersededOrWithdrawn = g.status === 'Superseded' || g.status === 'Withdrawn';

                return (
                  <div
                    key={g.id}
                    className={`bg-white border rounded-xl overflow-hidden ${
                      isSupersededOrWithdrawn
                        ? 'border-slate-300 bg-slate-50/40'
                        : !isMedVerified
                        ? 'border-amber-300'
                        : 'border-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : g.id)}
                      className="w-full p-5 text-left flex items-start justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-teal-800">{g.organization}</span>
                          <span aria-hidden="true">·</span>
                          <span>{g.region}</span>
                          <span aria-hidden="true">·</span>
                          <span>{g.domain}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">
                            Published {g.exactPublicationDate || g.publicationYear}
                          </span>
                          {g.version && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono text-slate-700">{g.version}</span>
                            </>
                          )}
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              g.status === 'Final Published'
                                ? 'text-teal-700 font-medium'
                                : g.status === 'Superseded' || g.status === 'Withdrawn'
                                ? 'text-rose-700 font-semibold'
                                : 'text-amber-700 font-medium'
                            }
                          >
                            {g.status}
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
                        <h2 className="text-base font-semibold text-[#0B1F3A]">{g.title}</h2>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 mt-1" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-6 pt-3 border-t border-slate-100 space-y-5">
                        {/* Governance Alerts for Superseded or Unverified Items */}
                        {isSupersededOrWithdrawn && (
                          <div className="p-3.5 rounded-lg bg-rose-50/80 border border-rose-200 text-xs text-rose-950 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-start gap-2">
                              <History className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                              <span>
                                <strong>Archived Historical Version ({g.status}):</strong> Preserved for version lineage and audit comparison. Do not use as active primary guidance for timed ESENeph examinations.
                              </span>
                            </div>
                            {g.supersededById && (
                              <button
                                type="button"
                                onClick={() => jumpToGuideline(g.supersededById!)}
                                className="px-2.5 py-1 bg-white border border-rose-300 rounded-md font-semibold text-rose-900 hover:bg-rose-100 shrink-0"
                              >
                                View Active Replacement →
                              </button>
                            )}
                          </div>
                        )}

                        {!isMedVerified && (
                          <div className="p-3.5 rounded-lg bg-amber-50/80 border border-amber-200 text-xs text-amber-950 flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                            <span>
                              <strong>{medVer}:</strong> Automatically detected via official evidence surveillance. Discoverable for reference, but excluded from active AI exam/case grounding until approved by an authorised medical reviewer.
                            </span>
                          </div>
                        )}

                        {/* Provenance, Timestamps & Licensing Metadata Strip */}
                        <div className="bg-slate-50/80 border border-slate-200 rounded-lg p-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                          <div>
                            <span className="text-slate-500 block">Publication Date &amp; Version</span>
                            <span className="font-mono font-medium text-[#0B1F3A]">
                              {g.exactPublicationDate || g.publicationYear} · {g.version || g.latestUpdate}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Discovery &amp; Last Source Check</span>
                            <span className="font-mono text-slate-700">
                              Discovered: {(g.discoveredAt || g.evidenceLastReviewed).slice(0, 10)} · Checked:{' '}
                              {(g.lastCheckedAt || g.evidenceLastReviewed).slice(0, 10)}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Identifier (DOI / PMID)</span>
                            <span className="font-mono text-slate-700 break-all">
                              {g.doiOrPmid || 'Official Society Guideline'}
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Full-Text &amp; Copyright Status</span>
                            <span className="font-medium text-slate-800">
                              {g.fullTextStatus || 'Authorised Summary / Metadata Only'}
                            </span>
                            {g.licensingStatus && (
                              <span className="block text-[11px] text-slate-500 mt-0.5">
                                {g.licensingStatus}
                              </span>
                            )}
                          </div>
                        </div>

                        {g.supersedesId && (
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                            <History className="w-3.5 h-3.5 text-teal-700" />
                            <span>Supersedes prior guideline record:</span>
                            <button
                              type="button"
                              onClick={() => jumpToGuideline(g.supersedesId!)}
                              className="font-mono font-semibold text-teal-700 hover:underline"
                            >
                              {g.supersedesId}
                            </button>
                          </div>
                        )}

                        {/* Key Recommendations */}
                        <div className="space-y-2.5">
                          <h3 className="text-xs font-semibold text-[#0B1F3A]">
                            Key Recommendations &amp; Evidence Grades
                          </h3>
                          <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg bg-white">
                            {g.keyRecommendations.map((rec, i) => {
                              const recKey = `${g.id}_${i}`;
                              return (
                                <div
                                  key={i}
                                  className="p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-sm"
                                >
                                  <div className="space-y-1">
                                    <p className="text-slate-700 leading-relaxed">{rec.recommendation}</p>
                                    {rec.sectionRef && (
                                      <p className="text-[11px] font-mono text-slate-500">
                                        Source Ref: {rec.sectionRef}
                                      </p>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2 shrink-0">
                                    <span className="font-mono text-xs font-semibold text-teal-800">
                                      Grade {rec.grade}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={async () => {
                                        const res = await createFlashcardFromGuidelinePoint(
                                          g,
                                          rec,
                                          mapDomainToESENephTopic(g.domain)
                                        );
                                        setSavedCardKeys((prev) => ({
                                          ...prev,
                                          [recKey]: res.duplicate ? 'In deck' : 'Saved',
                                        }));
                                      }}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-[#0B1F3A] border border-slate-200 rounded-md hover:bg-slate-50"
                                    >
                                      <Layers className="w-3 h-3 text-teal-700" />
                                      {savedCardKeys[recKey] || 'Save Card'}
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Indexed Section Passages */}
                        {g.sectionPassages && g.sectionPassages.length > 0 && (
                          <div className="space-y-2">
                            <h3 className="text-xs font-semibold text-[#0B1F3A]">
                              Indexed Source Passages &amp; Section References
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {g.sectionPassages.map((sp, idx) => (
                                <div
                                  key={idx}
                                  className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1"
                                >
                                  <div className="flex items-center justify-between gap-2 text-xs">
                                    <span className="font-semibold text-[#0B1F3A]">{sp.section}</span>
                                    <span className="font-mono text-[11px] text-teal-800">
                                      {sp.pageOrRef}
                                    </span>
                                  </div>
                                  <p className="text-xs text-slate-700 leading-relaxed">{sp.passage}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {g.changesFromPrevious.length > 0 && (
                          <div className="space-y-1.5">
                            <h3 className="text-xs font-semibold text-[#0B1F3A]">
                              Key Changes From Previous Version
                            </h3>
                            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                              {g.changesFromPrevious.map((c, i) => (
                                <li key={i} className="leading-relaxed">
                                  {c}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Version History Lineage */}
                        {g.versionHistory && g.versionHistory.length > 0 && (
                          <div className="space-y-2 pt-1">
                            <h3 className="text-xs font-semibold text-[#0B1F3A] flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-slate-500" />
                              Guideline Version Control History ({g.versionHistory.length})
                            </h3>
                            <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 text-xs bg-slate-50/40">
                              {g.versionHistory.map((vh, idx) => (
                                <div
                                  key={idx}
                                  className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                                >
                                  <div>
                                    <span className="font-mono font-semibold text-[#0B1F3A]">
                                      {vh.version}
                                    </span>{' '}
                                    <span className="text-slate-500">({vh.status})</span> —{' '}
                                    <span className="text-slate-700">{vh.summaryOfChanges}</span>
                                  </div>
                                  <span className="font-mono text-[11px] text-slate-500 shrink-0">
                                    {vh.exactPublicationDate || vh.publicationYear}
                                    {vh.approvedBy ? ` · ${vh.approvedBy}` : ''}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {g.sourceUrl && (
                          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
                            <a
                              href={g.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline"
                            >
                              View Original Official Guideline Source
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            {g.reviewedBy && (
                              <span className="text-[11px] text-slate-500">
                                Medical Verification: {g.reviewedBy}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SMART EVIDENCE SEARCH (UNIFIED PASSAGE + AI RAG SYNTHESIS) */}
      {activeTab === 'smart-search' && (
        <div className="space-y-5">
          <form
            onSubmit={handleRunRagSynthesis}
            className="bg-slate-50/70 border border-slate-200 rounded-xl p-5 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Unified Smart Evidence Passage Search &amp; Grounded RAG Synthesis
              </h2>
              <p className="text-xs text-slate-600">
                Search across KDIGO, ERA/ERBP, UKKA, ISPD, ESH/ESC, KDOQI guidelines, landmark clinical trials, and uploaded PDFs by disease, clinical question, drug, trial acronym, or recommendation grade.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  placeholder="Ask a clinical question or enter disease, drug, trial, or threshold (e.g., eGFR threshold for dapagliflozin in CKD)..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-700"
                />
              </div>
              <button
                type="submit"
                disabled={ragQuery.trim().length < 3 || ragLoading}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
              >
                {ragLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Synthesizing Grounded Answer...
                  </>
                ) : (
                  <>
                    <BookOpen className="w-3.5 h-3.5" />
                    Synthesize Clinical Answer (AI RAG)
                  </>
                )}
              </button>
            </div>

            {/* Quick Clinical Query Starters */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 font-medium">Quick queries:</span>
              {CLINICAL_QUERY_STARTERS.map((starter) => (
                <button
                  key={starter}
                  type="button"
                  onClick={() => setRagQuery(starter)}
                  className="px-2.5 py-1 bg-white border border-slate-300 rounded-md text-slate-700 hover:border-teal-700 hover:text-[#0B1F3A] transition-colors"
                >
                  {starter}
                </button>
              ))}
            </div>

            {/* Multi-Faceted Evidence Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
              <select
                aria-label="Filter evidence kind"
                value={ragKindFilter}
                onChange={(e) =>
                  setRagKindFilter(
                    e.target.value as 'ALL' | 'Guideline' | 'Clinical Trial' | 'Uploaded Document'
                  )
                }
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              >
                <option value="ALL">All Evidence Types</option>
                <option value="Guideline">Clinical Guidelines Only</option>
                <option value="Clinical Trial">Clinical Trials Only</option>
                <option value="Uploaded Document">Uploaded Documents Only</option>
              </select>

              <select
                aria-label="Filter society or journal"
                value={ragOrgFilter}
                onChange={(e) => setRagOrgFilter(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              >
                <option value="ALL">All Societies &amp; Journals</option>
                <option value="KDIGO">KDIGO</option>
                <option value="ERA">ERA / ERBP</option>
                <option value="UKKA">UKKA</option>
                <option value="ISPD">ISPD</option>
                <option value="ESH">ESH / ESC</option>
                <option value="KDOQI">KDOQI / American</option>
                <option value="NEJM">N Engl J Med</option>
                <option value="Lancet">Lancet</option>
              </select>

              <select
                aria-label="Filter publication year"
                value={ragYearFilter}
                onChange={(e) => setRagYearFilter(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono"
              >
                <option value="ALL">All Years</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter evidence grade"
                value={ragGradeFilter}
                onChange={(e) => setRagGradeFilter(e.target.value)}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              >
                <option value="ALL">All Evidence Grades</option>
                <option value="1A">Grade 1A</option>
                <option value="1B">Grade 1B</option>
                <option value="1C">Grade 1C</option>
                <option value="2A">Grade 2A</option>
                <option value="2B">Grade 2B</option>
                <option value="Practice Point">Practice Point</option>
              </select>

              <label className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={ragIncludeSuperseded}
                  onChange={(e) => setRagIncludeSuperseded(e.target.checked)}
                  className="rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                />
                Include Superseded
              </label>
            </div>
          </form>

          {ragError && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
              <strong>RAG Synthesis Notice:</strong> {ragError} (Instant deterministic passage results remain available below.)
            </div>
          )}

          {/* Grounded AI RAG Clinical Synthesis Panel */}
          {ragResponse && (
            <div className="bg-white border border-teal-300 rounded-xl overflow-hidden shadow-xs">
              <div className="bg-[#0B1F3A] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-300" />
                  <h3 className="text-sm font-semibold">
                    Grounded Evidence Synthesis (Strictly Traceable to Indexed Passages)
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-slate-300">
                  Generated {ragResponse.generatedAtIso.slice(0, 19).replace('T', ' ')} UTC
                </span>
              </div>

              <div className="p-5 space-y-4">
                <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                  {ragResponse.clinicalAnswer}
                </p>

                {ragResponse.keyRecommendations.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-[#0B1F3A]">
                      Cited Guideline &amp; Trial Statements
                    </h4>
                    <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                      {ragResponse.keyRecommendations.map((kr, idx) => (
                        <div key={idx} className="p-3.5 space-y-1 text-xs">
                          <p className="text-sm text-slate-800 leading-relaxed">{kr.statement}</p>
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500">
                            <span className="font-semibold text-teal-800">{kr.sourceTitle}</span>
                            <span aria-hidden="true">·</span>
                            <span>{kr.versionAndYear}</span>
                            <span aria-hidden="true">·</span>
                            <span>Grade: {kr.grade}</span>
                            <span aria-hidden="true">·</span>
                            <span>Ref: {kr.sectionOrPageRef}</span>
                            <span aria-hidden="true">·</span>
                            <span>{kr.verificationStatus}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {ragResponse.sourceConflicts.length > 0 && (
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                    <p className="text-xs font-semibold text-[#0B1F3A]">
                      KDIGO vs European vs American Divergence Notes
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700">
                      {ragResponse.sourceConflicts.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {ragResponse.unverifiedOrUnavailableWarnings.length > 0 && (
                  <div className="p-3.5 rounded-lg bg-amber-50/80 border border-amber-200 space-y-1">
                    <p className="text-xs font-semibold text-amber-950">
                      Verification &amp; Scope Boundaries
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-amber-900">
                      {ragResponse.unverifiedOrUnavailableWarnings.map((w, idx) => (
                        <li key={idx}>{w}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Direct Passage Results */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0B1F3A]">
                Matched Source Passages &amp; Section References ({instantPassageHits.length})
              </h3>
              <span className="text-xs text-slate-500">
                Sorted by relevance &amp; medical verification priority
              </span>
            </div>

            {instantPassageHits.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-xs text-slate-500">
                No indexed passages matched your query and filter combination.
              </div>
            ) : (
              <div className="space-y-3">
                {instantPassageHits.map((hit) => {
                  const isVerified = hit.medicalVerificationStatus === 'Verified & Approved';
                  return (
                    <div
                      key={hit.id}
                      className="bg-white border border-slate-200 rounded-xl p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2 text-slate-500">
                          <span className="font-semibold text-teal-800">{hit.kind}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#0B1F3A]">
                            {hit.organizationOrJournal}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{hit.version || hit.year}</span>
                          {hit.grade && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono text-teal-800 font-semibold">
                                Grade {hit.grade}
                              </span>
                            </>
                          )}
                          {hit.sectionOrPageRef && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono text-slate-600">
                                {hit.sectionOrPageRef}
                              </span>
                            </>
                          )}
                        </div>
                        <span
                          className={`font-medium ${
                            hit.lifecycleStatus === 'Superseded' || hit.lifecycleStatus === 'Withdrawn'
                              ? 'text-rose-700'
                              : isVerified
                              ? 'text-teal-700'
                              : 'text-amber-700'
                          }`}
                        >
                          {hit.lifecycleStatus} · {hit.medicalVerificationStatus}
                        </span>
                      </div>

                      <h4 className="text-sm font-semibold text-[#0B1F3A]">{hit.title}</h4>
                      <p className="text-sm text-slate-700 leading-relaxed">{hit.passage}</p>

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                        <span>{hit.doiOrPmid}</span>
                        {hit.sourceUrl && (
                          <a
                            href={hit.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-teal-700 font-sans font-semibold hover:underline"
                          >
                            Official Source <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: GUIDELINE COMPARISON CENTRE */}
      {activeTab === 'comparisons' && (
        <div className="space-y-5">
          {/* Header & Multi-Society Controls */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="text-xs font-medium text-teal-800">
                  KDIGO · ERA / ERBP · UKKA · KDOQI · ISPD
                </p>
                <h2 className="text-base font-semibold text-[#0B1F3A]">
                  Clinical Guideline Comparison Centre
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Side-by-side comparison of verified international, European, UK, American, and peritoneal dialysis society recommendations across 9 core ESENeph clinical domains. Only societies with published guidance on a given clinical question are shown—comparisons are never fabricated when a single society serves as the sole global standard.
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
                <button
                  type="button"
                  onClick={() => setCompViewMode('cards')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    compViewMode === 'cards'
                      ? 'bg-white text-[#0B1F3A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  Detailed Society Cards
                </button>
                <button
                  type="button"
                  onClick={() => setCompViewMode('matrix')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    compViewMode === 'matrix'
                      ? 'bg-white text-[#0B1F3A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  Summary Matrix
                </button>
              </div>
            </div>

            {/* Domain Segmented Filter */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => setCompCategory('ALL')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                  compCategory === 'ALL'
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                All 9 Clinical Domains ({GUIDELINE_COMPARISONS.length})
              </button>
              {GUIDELINE_COMPARISON_CATEGORIES.map((cat) => {
                const count = GUIDELINE_COMPARISONS.filter((c) => c.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCompCategory(cat)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                      compCategory === cat
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            {/* Search & Society Filter */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
              <div className="md:col-span-7 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={compSearch}
                  onChange={(e) => setCompSearch(e.target.value)}
                  placeholder="Search clinical question, drug (e.g. sparsentan, roxadustat, apixaban), threshold, or society..."
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm focus:outline-none focus:border-teal-700"
                />
              </div>
              <div className="md:col-span-3">
                <select
                  aria-label="Filter comparison by society"
                  value={compSociety}
                  onChange={(e) => setCompSociety(e.target.value as 'ALL' | GuidelineSocietyName)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm"
                >
                  <option value="ALL">All Applicable Societies</option>
                  {GUIDELINE_SOCIETIES.map((soc) => (
                    <option key={soc} value={soc}>
                      Includes {soc}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 flex items-center justify-end font-mono text-xs text-slate-600 tabular-nums">
                {filteredComparisons.length} of {GUIDELINE_COMPARISONS.length} shown
              </div>
            </div>
          </div>

          {filteredComparisons.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-[#0B1F3A]">
                No verified multi-society comparisons match this filter
              </p>
              <p className="text-xs text-slate-500">
                Note: Only societies that actually issue guidance on a topic are indexed (e.g., ISPD specifically covers peritoneal dialysis). Reset filters to view all {GUIDELINE_COMPARISONS.length} verified comparisons.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCompCategory('ALL');
                  setCompSociety('ALL');
                  setCompSearch('');
                }}
                className="px-3.5 py-1.5 text-xs font-semibold text-teal-800 border border-teal-200 rounded-lg hover:bg-teal-50"
              >
                Reset Filters
              </button>
            </div>
          ) : compViewMode === 'cards' ? (
            <div className="space-y-4">
              {filteredComparisons.map((row) => {
                const positions = row.societyPositions || [];
                const flashcardKey = `comp_${row.id}`;
                const mappedTopic = mapDomainToESENephTopic(
                  `${row.category || ''} ${row.topic}`
                );
                return (
                  <article
                    key={row.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                  >
                    {/* Clinical Question Header */}
                    <div className="p-5 border-b border-slate-200 bg-slate-50/60 flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs font-mono text-slate-500">
                          {row.category || 'Clinical Comparison'} · {row.clinicalDimension} ·{' '}
                          {positions.length > 0
                            ? `${positions.length} Verified Society Position${positions.length === 1 ? '' : 's'}`
                            : 'Regional Synthesis'}
                        </p>
                        <h3 className="text-base font-semibold text-[#0B1F3A]">{row.topic}</h3>
                        {row.clinicalQuestion && (
                          <p className="text-xs sm:text-sm text-slate-700 font-medium pt-0.5">
                            Clinical Question: {row.clinicalQuestion}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={async () => {
                            const { duplicate } = await createCustomFlashcard({
                              topic: mappedTopic,
                              subtopic: row.topic,
                              difficulty: 'Advanced',
                              front:
                                row.clinicalQuestion ||
                                `Compare society guideline positions on: ${row.topic} (${row.clinicalDimension})`,
                              conciseAnswer: row.clinicalTakeaway,
                              detailedExplanation: [
                                row.importantDifferences
                                  ? `Key Differences: ${row.importantDifferences}`
                                  : '',
                                row.clinicalImplications
                                  ? `Clinical Implications: ${row.clinicalImplications}`
                                  : '',
                                `KDIGO: ${row.kdigoPosition}`,
                                `European: ${row.europeanPosition}`,
                                `American: ${row.americanPosition}`,
                              ]
                                .filter(Boolean)
                                .join('\n\n'),
                              guidelineAnchor: `Guideline Comparison Centre — ${row.topic}`,
                            });
                            setSavedCardKeys((prev) => ({
                              ...prev,
                              [flashcardKey]: duplicate ? 'Already in Flashcards' : 'Saved to Smart Flashcards',
                            }));
                          }}
                          className="px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                        >
                          {savedCardKeys[flashcardKey] || 'Save Comparison Flashcard'}
                        </button>
                      </div>
                    </div>

                    {/* Side-by-Side Society Positions */}
                    {positions.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-b border-slate-200">
                        {positions.map((pos) => (
                          <div key={`${row.id}_${pos.organization}`} className="p-4 flex flex-col justify-between gap-3">
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-[#0B1F3A]">
                                  {pos.organization}
                                </span>
                                <span className="font-mono text-[11px] text-slate-600 tabular-nums">
                                  {pos.publicationYear} · {pos.evidenceStrength}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {pos.recommendation}
                              </p>
                            </div>
                            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                              <span className="text-slate-500 truncate max-w-[220px]" title={pos.sourceTitle}>
                                {pos.sourceTitle}
                              </span>
                              <div className="flex items-center gap-2.5 shrink-0">
                                {pos.guidelineId && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setExpandedId(pos.guidelineId || null);
                                      setActiveTab('library');
                                    }}
                                    className="font-semibold text-slate-700 hover:text-[#0B1F3A] underline"
                                  >
                                    Directory Entry
                                  </button>
                                )}
                                <a
                                  href={pos.sourceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
                                >
                                  Source <ExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-b border-slate-200 text-xs sm:text-sm">
                        <div className="p-4 space-y-1">
                          <p className="text-xs font-semibold text-[#0B1F3A]">KDIGO / International</p>
                          <p className="text-slate-700 leading-relaxed">{row.kdigoPosition}</p>
                        </div>
                        <div className="p-4 space-y-1">
                          <p className="text-xs font-semibold text-[#0B1F3A]">European (ERA / ERBP / UKKA)</p>
                          <p className="text-slate-700 leading-relaxed">{row.europeanPosition}</p>
                        </div>
                        <div className="p-4 space-y-1">
                          <p className="text-xs font-semibold text-[#0B1F3A]">American (KDOQI)</p>
                          <p className="text-slate-700 leading-relaxed">{row.americanPosition}</p>
                        </div>
                      </div>
                    )}

                    {/* Important Differences & Clinical Implications */}
                    <div className="p-4 bg-slate-50/40 grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#0B1F3A]">
                          Important Inter-Society Differences
                        </p>
                        <p className="text-slate-700 leading-relaxed">
                          {row.importantDifferences ||
                            `${row.kdigoPosition} vs ${row.europeanPosition}`}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-teal-900">
                          Clinical Implications &amp; ESENeph Exam Synthesis
                        </p>
                        <p className="text-slate-700 leading-relaxed">
                          {row.clinicalImplications || row.clinicalTakeaway}
                        </p>
                        {row.clinicalImplications && (
                          <p className="text-xs font-medium text-teal-900 pt-1">
                            Key Takeaway: {row.clinicalTakeaway}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[#0B1F3A]">
                      <th className="py-3 px-4 font-semibold">Clinical Question &amp; Domain</th>
                      <th className="py-3 px-4 font-semibold">KDIGO / ISPD</th>
                      <th className="py-3 px-4 font-semibold">ERA / ERBP &amp; UKKA</th>
                      <th className="py-3 px-4 font-semibold">KDOQI / US Guidance</th>
                      <th className="py-3 px-4 font-semibold">Differences &amp; Clinical Implications</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredComparisons.map((row) => (
                      <tr key={row.id} className="align-top hover:bg-slate-50/50">
                        <td className="py-3.5 px-4 min-w-[200px]">
                          <div className="text-[11px] font-mono text-slate-500">
                            {row.category || 'Comparison'}
                          </div>
                          <div className="font-semibold text-[#0B1F3A] mt-0.5">{row.topic}</div>
                          {row.clinicalQuestion && (
                            <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                              {row.clinicalQuestion}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 leading-relaxed min-w-[210px]">
                          {row.kdigoPosition}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 leading-relaxed min-w-[210px]">
                          {row.europeanPosition}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 leading-relaxed min-w-[210px]">
                          {row.americanPosition}
                        </td>
                        <td className="py-3.5 px-4 text-slate-800 bg-teal-50/30 leading-relaxed min-w-[230px] space-y-1.5">
                          {row.importantDifferences && (
                            <p className="text-xs text-slate-700">{row.importantDifferences}</p>
                          )}
                          <p className="text-xs font-medium text-teal-900">{row.clinicalTakeaway}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: UPLOADED PDFS & DOCUMENTS */}
      {activeTab === 'documents' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Uploaded Guideline PDFs &amp; Research Documents
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Institutional repository of administrator-uploaded clinical guidelines and peer-reviewed papers (automatically indexed in Smart Evidence Search).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveModule('admin')}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
            >
              Upload Document
            </button>
          </div>

          {uploadedDocuments.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-slate-200 rounded-lg space-y-2">
              <FileText className="w-6 h-6 text-slate-400 mx-auto" />
              <p className="text-sm font-medium text-[#0B1F3A]">No uploaded PDFs yet</p>
              <p className="text-xs text-slate-500">
                Administrators can upload authorised KDIGO/ERA PDFs and peer-reviewed papers via Evidence &amp; Admin.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {uploadedDocuments.map((docItem) => (
                <div
                  key={docItem.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs text-slate-500">
                      {docItem.category} · {docItem.organization} · Published {docItem.publicationDate}
                    </p>
                    <p className="text-sm font-semibold text-[#0B1F3A]">{docItem.title}</p>
                    {docItem.notes && <p className="text-xs text-slate-600">{docItem.notes}</p>}
                  </div>
                  <a
                    href={docItem.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-teal-800 border border-teal-200 bg-teal-50/50 rounded-lg hover:bg-teal-100 shrink-0"
                  >
                    Open Document ({Math.max(1, Math.round(docItem.fileSizeBytes / 1024))} KB)
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
