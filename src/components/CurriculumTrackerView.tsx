import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileText,
  Layers,
  Lock,
  MessageSquareText,
  Microscope,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  CURRICULUM_BLUEPRINT_METADATA,
  type CurriculumSubtopicDefinition,
} from '../data/curriculumBlueprint';
import {
  buildCurriculumStudyPlan,
  computeCurriculumProgressReport,
  embedQuestionCurriculumTag,
  loadCustomCurriculumSubtopics,
  loadLocalPlannerPreferences,
  mergeDomainsWithCustomSubtopics,
  saveCustomCurriculumSubtopics,
  saveLocalPlannerPreferences,
  type CurriculumCompletionStatus,
  type DomainProgressMetric,
  type QuestionCurriculumMapping,
} from '../utils/curriculumEngine';
import { type Question } from '../types/nephrology';

type CurriculumTab = 'dashboard' | 'mapping' | 'cases_revision' | 'planner' | 'admin';

const STATUS_STYLE: Record<CurriculumCompletionStatus, string> = {
  'Not started': 'bg-slate-100 text-slate-700 border-slate-300',
  'In progress': 'bg-blue-50 text-blue-900 border-blue-200',
  Reviewed: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  'Needs revision': 'bg-amber-50 text-amber-900 border-amber-300',
};

function formatStudyDate(ms: number | null): string {
  if (!ms) return 'Not yet studied';
  return new Date(ms).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function CurriculumAdminGovernancePanel({
  questions,
  questionMappings,
  domains,
  domainsLackingQuestions,
  domainsWithOutdatedGuidelines,
  unmappedQuestions,
  customSubtopicsByDomain,
  onCustomSubtopicsChange,
}: {
  questions: Question[];
  questionMappings: Record<string, QuestionCurriculumMapping>;
  domains: DomainProgressMetric[];
  domainsLackingQuestions: DomainProgressMetric[];
  domainsWithOutdatedGuidelines: DomainProgressMetric[];
  unmappedQuestions: Question[];
  customSubtopicsByDomain: Record<string, CurriculumSubtopicDefinition[]>;
  onCustomSubtopicsChange: (next: Record<string, CurriculumSubtopicDefinition[]>) => void;
}) {
  const { user, isAdmin, saveCustomQuestion } = useStudy();

  const [selectedDomainId, setSelectedDomainId] = useState<string>(domains[0]?.id || 'dom_01_phys_anat');
  const [newSubTitle, setNewSubTitle] = useState('');
  const [newSubDesc, setNewSubDesc] = useState('');
  const [newSubKeywords, setNewSubKeywords] = useState('');
  const [subFeedback, setSubFeedback] = useState<string | null>(null);

  const [qFilter, setQFilter] = useState<'unmapped' | 'provisional' | 'verified' | 'all'>('unmapped');
  const [qSearch, setQSearch] = useState('');
  const [draftDomainByQ, setDraftDomainByQ] = useState<Record<string, string>>({});
  const [draftSubByQ, setDraftSubByQ] = useState<Record<string, string>>({});
  const [savingQId, setSavingQId] = useState<string | null>(null);
  const [mapFeedback, setMapFeedback] = useState<string | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  const mergedDomains = useMemo(
    () => mergeDomainsWithCustomSubtopics(customSubtopicsByDomain),
    [customSubtopicsByDomain]
  );

  const filteredQuestions = useMemo(() => {
    const query = qSearch.trim().toLowerCase();
    return questions.filter((q) => {
      const m = questionMappings[q.id];
      if (qFilter === 'unmapped' && m?.mappingStatus !== 'unmapped') return false;
      if (qFilter === 'provisional' && m?.mappingStatus !== 'provisional_topic_match') return false;
      if (qFilter === 'verified' && m?.mappingStatus !== 'admin_verified') return false;
      if (query) {
        const hay = `${q.id} ${q.topic} ${q.subtopic || ''} ${q.stem}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [qFilter, qSearch, questionMappings, questions]);

  if (!user || !isAdmin) {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex items-start gap-3">
        <Lock className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[#0B1F3A]">
            Authorised Administrator Access Required
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Curriculum governance tools (adding/editing domain subtopics, mapping unmapped questions,
            and approving question-to-curriculum links) are restricted to verified administrators.
            Existing learner analytics and security rules remain enforced.
          </p>
        </div>
      </div>
    );
  }

  const handleAddSubtopic = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newSubTitle.trim();
    if (!title) return;
    const dom = mergedDomains.find((d) => d.id === selectedDomainId);
    if (!dom) return;

    const newSub: CurriculumSubtopicDefinition = {
      id: `sub_custom_${Date.now()}`,
      title,
      description: newSubDesc.trim() || `Administrator-added subtopic under ${dom.title}.`,
      keywords: newSubKeywords
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
      guidelineIds: dom.guidelineIds.slice(0, 2),
      caseIds: [],
      pathologyKeywords: [],
      isCustomAdminAdded: true,
    };

    const existingForDom = customSubtopicsByDomain[selectedDomainId] || [];
    const next = {
      ...customSubtopicsByDomain,
      [selectedDomainId]: [...existingForDom, newSub],
    };
    saveCustomCurriculumSubtopics(next);
    onCustomSubtopicsChange(next);
    setNewSubTitle('');
    setNewSubDesc('');
    setNewSubKeywords('');
    setSubFeedback(`Added custom subtopic "${title}" to ${dom.title} (stored in local browser workspace).`);
    setTimeout(() => setSubFeedback(null), 5000);
  };

  const handleRemoveCustomSubtopic = (domainId: string, subId: string) => {
    const existingForDom = customSubtopicsByDomain[domainId] || [];
    const next = {
      ...customSubtopicsByDomain,
      [domainId]: existingForDom.filter((s) => s.id !== subId),
    };
    saveCustomCurriculumSubtopics(next);
    onCustomSubtopicsChange(next);
  };

  const handleSaveQuestionMapping = async (
    q: Question,
    action: 'approve' | 'unmap'
  ) => {
    setMapError(null);
    setMapFeedback(null);
    setSavingQId(q.id);
    try {
      const m = questionMappings[q.id];
      const chosenDomId =
        action === 'unmap'
          ? null
          : draftDomainByQ[q.id] || m?.domainId || mergedDomains[0]?.id || null;
      const chosenDom = mergedDomains.find((d) => d.id === chosenDomId) || null;
      const chosenSubId =
        action === 'unmap'
          ? null
          : draftSubByQ[q.id] || m?.subtopicId || chosenDom?.subtopics[0]?.id || null;
      const chosenSub = chosenDom?.subtopics.find((s) => s.id === chosenSubId) || null;

      const updatedNotes = embedQuestionCurriculumTag(q.reviewNotes, {
        domainId: chosenDom?.id || null,
        subtopicId: chosenSub?.id || null,
        status: action === 'unmap' ? 'unmapped' : 'approved',
        reviewedBy: user.email || user.uid,
        reviewedAt: new Date().toISOString().slice(0, 10),
      });

      // Preserve approved answer key (correctIndex) and explanation untouched
      await saveCustomQuestion({
        ...q,
        subtopic: chosenSub?.title || q.subtopic || q.topic,
        reviewNotes: updatedNotes,
      });

      setMapFeedback(
        action === 'unmap'
          ? `Marked question ${q.id} as unmapped in Firestore without modifying its answer key or explanation.`
          : `Saved & approved mapping for ${q.id} -> ${chosenDom?.title}${
              chosenSub ? ` (${chosenSub.title})` : ''
            } in Firestore.`
      );
    } catch (err) {
      setMapError(err instanceof Error ? err.message : 'Failed to save question mapping to Firestore.');
    } finally {
      setSavingQId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Persistence & Safety Notice */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-[#0B1F3A]">
            Administrator Governance &amp; Non-Destructive Firestore Persistence
          </p>
          <p className="leading-relaxed">
            Question-to-curriculum mappings are saved directly to existing Firestore{' '}
            <code className="font-mono text-[11px] bg-white px-1 py-0.5 border border-slate-200 rounded">
              questions/&#123;questionId&#125;
            </code>{' '}
            documents without modifying approved answer keys or explanations, and without altering
            security rules. Custom domain subtopics added below persist in local browser storage
            until a dedicated curriculum collection schema is approved.
          </p>
        </div>
      </div>

      {/* Gap & Outdated Guideline Detection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Domains Lacking Questions ({domainsLackingQuestions.length})
            </h3>
            <span className="text-[11px] font-mono text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
              Content Gap Audit
            </span>
          </div>
          {domainsLackingQuestions.length === 0 ? (
            <p className="text-xs text-emerald-800">
              All 20 curriculum domains currently have at least one mapped question.
            </p>
          ) : (
            <ul className="space-y-2 text-xs">
              {domainsLackingQuestions.map((d) => (
                <li
                  key={d.id}
                  className="p-3 bg-amber-50/60 border border-amber-200 rounded-lg flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">
                      {d.number}. {d.title}
                    </p>
                    <p className="text-slate-600 mt-0.5">
                      {d.subtopics.length} subtopics defined · 0 mapped questions
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-amber-900 shrink-0">0 questions</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Outdated / Superseded Guideline Links ({domainsWithOutdatedGuidelines.length})
            </h3>
            <span className="text-[11px] font-mono text-rose-800 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded">
              Evidence Audit
            </span>
          </div>
          {domainsWithOutdatedGuidelines.length === 0 ? (
            <p className="text-xs text-emerald-800">
              No superseded or withdrawn guidelines are currently linked to curriculum domains.
            </p>
          ) : (
            <ul className="space-y-2 text-xs">
              {domainsWithOutdatedGuidelines.map((d) => (
                <li
                  key={d.id}
                  className="p-3 bg-rose-50/60 border border-rose-200 rounded-lg space-y-1"
                >
                  <p className="font-semibold text-[#0B1F3A]">
                    {d.number}. {d.title}
                  </p>
                  {d.outdatedGuidelines.map((g) => (
                    <p key={g.id} className="text-rose-900">
                      <span className="font-semibold">{g.status}:</span> {g.title} ({g.publicationYear})
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Add / Edit Custom Domain Subtopics */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-[#0B1F3A]">
            Review Domains &amp; Add Curriculum Subtopics
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Select a domain to inspect existing subtopics or add custom subtopics for mapping and tracking.
          </p>
        </div>

        {subFeedback && (
          <div className="p-3 bg-teal-50 border border-teal-200 rounded-lg text-xs text-teal-900">
            {subFeedback}
          </div>
        )}

        <form onSubmit={handleAddSubtopic} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-4 space-y-1">
            <label className="text-xs font-medium text-slate-700" htmlFor="admin-dom-select">
              Curriculum Domain
            </label>
            <select
              id="admin-dom-select"
              value={selectedDomainId}
              onChange={(e) => setSelectedDomainId(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
            >
              {mergedDomains.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.number}. {d.title}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-4 space-y-1">
            <label className="text-xs font-medium text-slate-700" htmlFor="admin-sub-title">
              New Subtopic Title
            </label>
            <input
              id="admin-sub-title"
              type="text"
              value={newSubTitle}
              onChange={(e) => setNewSubTitle(e.target.value)}
              placeholder="e.g. Renovascular Hypertension"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>
          <div className="md:col-span-4 space-y-1">
            <label className="text-xs font-medium text-slate-700" htmlFor="admin-sub-kw">
              Match Keywords (comma-separated)
            </label>
            <input
              id="admin-sub-kw"
              type="text"
              value={newSubKeywords}
              onChange={(e) => setNewSubKeywords(e.target.value)}
              placeholder="e.g. stenosis, doppler, angioplasty"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>
          <div className="md:col-span-9 space-y-1">
            <label className="text-xs font-medium text-slate-700" htmlFor="admin-sub-desc">
              Clinical Scope Description
            </label>
            <input
              id="admin-sub-desc"
              type="text"
              value={newSubDesc}
              onChange={(e) => setNewSubDesc(e.target.value)}
              placeholder="Key ESENeph competencies and guideline anchors for this subtopic..."
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
            />
          </div>
          <div className="md:col-span-3">
            <button
              type="submit"
              disabled={!newSubTitle.trim()}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Subtopic
            </button>
          </div>
        </form>

        {(customSubtopicsByDomain[selectedDomainId] || []).length > 0 && (
          <div className="pt-2 space-y-2">
            <p className="text-xs font-semibold text-slate-700">
              Custom Admin-Added Subtopics for Selected Domain:
            </p>
            <div className="space-y-1.5">
              {(customSubtopicsByDomain[selectedDomainId] || []).map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-3 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                >
                  <div>
                    <span className="font-semibold text-[#0B1F3A]">{s.title}</span>
                    <span className="text-slate-500 ml-2">— {s.description}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveCustomSubtopic(selectedDomainId, s.id)}
                    className="text-rose-700 hover:underline shrink-0"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Map Questions to Domains & Approve Mappings */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Map &amp; Approve Question-to-Curriculum Assignments
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              {unmappedQuestions.length} unmapped question(s) currently require review. Approving a
              mapping persists to Firestore without altering question answer keys or explanations.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['unmapped', `Unmapped (${unmappedQuestions.length})`],
                ['provisional', 'Provisional'],
                ['verified', 'Admin Approved'],
                ['all', `All (${questions.length})`],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setQFilter(k)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                  qFilter === k
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={qSearch}
            onChange={(e) => setQSearch(e.target.value)}
            placeholder="Filter questions by ID, topic, subtopic, or clinical vignette..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg"
          />
        </div>

        {mapFeedback && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900">
            {mapFeedback}
          </div>
        )}
        {mapError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-900">
            {mapError}
          </div>
        )}

        <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
          {filteredQuestions.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">
              No questions match this filter.
            </p>
          ) : (
            filteredQuestions.map((q) => {
              const m = questionMappings[q.id];
              const chosenDomId =
                draftDomainByQ[q.id] ?? m?.domainId ?? mergedDomains[0]?.id ?? '';
              const chosenDom =
                mergedDomains.find((d) => d.id === chosenDomId) || mergedDomains[0];
              const chosenSubId =
                draftSubByQ[q.id] ?? m?.subtopicId ?? chosenDom?.subtopics[0]?.id ?? '';

              return (
                <div
                  key={q.id}
                  className="p-4 border border-slate-200 rounded-lg space-y-3 bg-slate-50/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#0B1F3A]">{q.id}</span>
                      <span className="text-slate-500">·</span>
                      <span className="font-medium text-slate-700">{q.topic}</span>
                      {q.subtopic && (
                        <span className="text-slate-500">({q.subtopic})</span>
                      )}
                    </div>
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded border ${
                        m?.mappingStatus === 'admin_verified'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : m?.mappingStatus === 'provisional_topic_match'
                          ? 'bg-blue-50 text-blue-800 border-blue-200'
                          : 'bg-amber-50 text-amber-900 border-amber-300'
                      }`}
                    >
                      {m?.mappingStatus === 'admin_verified'
                        ? 'Admin Approved'
                        : m?.mappingStatus === 'provisional_topic_match'
                        ? 'Provisional Topic Match'
                        : 'Unmapped'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2">{q.stem}</p>
                  <p className="text-[11px] text-slate-500">{m?.reason}</p>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                    <div className="md:col-span-5">
                      <select
                        aria-label={`Curriculum domain for ${q.id}`}
                        value={chosenDomId}
                        onChange={(e) => {
                          const nextDomId = e.target.value;
                          const nextDom = mergedDomains.find((d) => d.id === nextDomId);
                          setDraftDomainByQ((prev) => ({ ...prev, [q.id]: nextDomId }));
                          setDraftSubByQ((prev) => ({
                            ...prev,
                            [q.id]: nextDom?.subtopics[0]?.id || '',
                          }));
                        }}
                        className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                      >
                        {mergedDomains.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.number}. {d.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-4">
                      <select
                        aria-label={`Curriculum subtopic for ${q.id}`}
                        value={chosenSubId}
                        onChange={(e) =>
                          setDraftSubByQ((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                      >
                        {(chosenDom?.subtopics || []).map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={savingQId === q.id}
                        onClick={() => handleSaveQuestionMapping(q, 'approve')}
                        className="flex-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40 whitespace-nowrap"
                      >
                        {savingQId === q.id ? 'Saving...' : 'Approve Mapping'}
                      </button>
                      {m?.mappingStatus !== 'unmapped' && (
                        <button
                          type="button"
                          disabled={savingQId === q.id}
                          onClick={() => handleSaveQuestionMapping(q, 'unmap')}
                          className="px-2.5 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-40 whitespace-nowrap"
                        >
                          Unmap
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export function CurriculumTrackerView() {
  const {
    user,
    isAdmin,
    allQuestionsForAdmin,
    analyticsQuestionPool,
    ensureFullQuestionBankLoaded,
    attempts,
    examSessions,
    smartFlashcards,
    flashcardReviewLogs,
    clinicalCases,
    caseAttempts,
    guidelines,
    revisionPlan,
    saveRevisionPlan,
    launchQBankWithFilter,
    launchCaseById,
    setActiveModule,
  } = useStudy();

  const [tab, setTab] = useState<CurriculumTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | CurriculumCompletionStatus>('ALL');
  const [expandedDomainIds, setExpandedDomainIds] = useState<Record<string, boolean>>({});
  const [customSubtopicsByDomain, setCustomSubtopicsByDomain] = useState<
    Record<string, CurriculumSubtopicDefinition[]>
  >(() => loadCustomCurriculumSubtopics());

  // Planner local + Firestore fields
  const [targetExamDate, setTargetExamDate] = useState(revisionPlan.targetExamDate || '');
  const [studyMinutesPerSession, setStudyMinutesPerSession] = useState(
    revisionPlan.dailyStudyMinutes || 60
  );
  const [studyDaysPerWeek, setStudyDaysPerWeek] = useState<number>(
    () => loadLocalPlannerPreferences(user?.uid || null).studyDaysPerWeek
  );
  const [plannerSavedMsg, setPlannerSavedMsg] = useState<string | null>(null);
  const [plannerSaving, setPlannerSaving] = useState(false);

  useEffect(() => {
    setTargetExamDate(revisionPlan.targetExamDate || '');
    setStudyMinutesPerSession(revisionPlan.dailyStudyMinutes || 60);
  }, [revisionPlan.dailyStudyMinutes, revisionPlan.targetExamDate]);

  useEffect(() => {
    setStudyDaysPerWeek(loadLocalPlannerPreferences(user?.uid || null).studyDaysPerWeek);
  }, [user?.uid]);

  useEffect(() => {
    if (tab === 'admin' && isAdmin) {
      void ensureFullQuestionBankLoaded({ includeDrafts: true });
    }
  }, [ensureFullQuestionBankLoaded, isAdmin, tab]);

  const report = useMemo(
    () =>
      computeCurriculumProgressReport({
        questions: analyticsQuestionPool,
        attempts,
        examSessions,
        flashcards: smartFlashcards,
        reviewLogs: flashcardReviewLogs,
        clinicalCases,
        caseAttempts,
        guidelines,
        customSubtopicsByDomain,
      }),
    [
      analyticsQuestionPool,
      attempts,
      caseAttempts,
      clinicalCases,
      customSubtopicsByDomain,
      examSessions,
      flashcardReviewLogs,
      guidelines,
      smartFlashcards,
    ]
  );

  const studyPlan = useMemo(
    () =>
      buildCurriculumStudyPlan({
        report,
        config: {
          targetExamDate,
          studyDaysPerWeek,
          studyMinutesPerSession,
        },
      }),
    [report, studyDaysPerWeek, studyMinutesPerSession, targetExamDate]
  );

  const filteredDomains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return report.domains.filter((d) => {
      if (statusFilter !== 'ALL' && d.completionStatus !== statusFilter) return false;
      if (q) {
        const hay = `${d.number}. ${d.title} ${d.summary} ${d.subtopics
          .map((s) => s.title)
          .join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [report.domains, searchQuery, statusFilter]);

  const toggleExpandDomain = (domId: string) => {
    setExpandedDomainIds((prev) => ({ ...prev, [domId]: !prev[domId] }));
  };

  const handleSavePlanner = async (e: React.FormEvent) => {
    e.preventDefault();
    setPlannerSaving(true);
    setPlannerSavedMsg(null);
    try {
      saveLocalPlannerPreferences(user?.uid || null, { studyDaysPerWeek });
      const recommendedTopics = report.domains
        .filter(
          (d) =>
            d.completionStatus === 'Needs revision' ||
            d.completionStatus === 'Not started'
        )
        .flatMap((d) => d.relatedESENephTopics)
        .filter((v, idx, arr) => arr.indexOf(v) === idx)
        .slice(0, 10);

      await saveRevisionPlan({
        targetExamDate,
        dailyStudyMinutes: studyMinutesPerSession,
        preferredTopics:
          recommendedTopics.length > 0 ? recommendedTopics : revisionPlan.preferredTopics,
      });

      setPlannerSavedMsg(
        user && user.emailVerified
          ? 'Exam date and session duration saved to Firestore (users/{uid}/revisionPlans/active); study days per week saved locally for your browser.'
          : 'Study plan saved in your local browser. Sign in to sync exam date and session duration to Firestore.'
      );
      setTimeout(() => setPlannerSavedMsg(null), 5000);
    } finally {
      setPlannerSaving(false);
    }
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-700">
            ESENeph Curriculum &amp; Examination Blueprint Tracker
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            ESENeph Curriculum Tracker
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            Connects your Question Bank, Mock Exams, Clinical Cases, Pathology Masterclass,
            Smart Flashcards, and Guidelines across a structured 20-domain nephrology curriculum.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {report.suggestedNextDomain && (
            <button
              type="button"
              onClick={() => {
                setTab('dashboard');
                setExpandedDomainIds((prev) => ({
                  ...prev,
                  [report.suggestedNextDomain!.id]: true,
                }));
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              Next: {report.suggestedNextDomain.number}. {report.suggestedNextDomain.title}
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveModule('weakness')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
          >
            <TrendingDown className="w-3.5 h-3.5" />
            Weakness Tracker
          </button>
        </div>
      </div>

      {/* Authoritative Source & Official Blueprint Verification Disclosure (Phase 1) */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-semibold text-[#0B1F3A]">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{CURRICULUM_BLUEPRINT_METADATA.frameworkTitle}</span>
          </div>
          <span className="px-2.5 py-0.5 text-[11px] font-medium bg-amber-50 text-amber-900 border border-amber-200 rounded">
            {CURRICULUM_BLUEPRINT_METADATA.verificationStatus}
          </span>
        </div>
        <p className="text-slate-600 leading-relaxed">
          {CURRICULUM_BLUEPRINT_METADATA.disclaimer}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[11px] text-slate-500 pt-1">
          <span>
            <strong className="text-slate-700">Authoritative Source:</strong>{' '}
            {CURRICULUM_BLUEPRINT_METADATA.authoritativeReference}
          </span>
          <span>
            <strong className="text-slate-700">Official Publication Date:</strong>{' '}
            {CURRICULUM_BLUEPRINT_METADATA.officialBlueprintPublicationDate}
          </span>
          <a
            href={CURRICULUM_BLUEPRINT_METADATA.referencePortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-teal-800 font-medium hover:underline"
          >
            Official ESENeph Portal
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Internal Section Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        {(
          [
            ['dashboard', 'Curriculum Dashboard'],
            ['mapping', 'Questions & Mock Exams'],
            ['cases_revision', 'Cases, Revision & Pathology'],
            ['planner', 'Exam Preparation Planner'],
            ['admin', `Admin Curriculum Governance${isAdmin ? '' : ' (Restricted)'}`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              tab === id
                ? 'bg-white text-[#0B1F3A] shadow-xs font-semibold'
                : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: CURRICULUM DASHBOARD & 20 INTERACTIVE DOMAINS */}
      {tab === 'dashboard' && (
        <div className="space-y-6">
          {/* Top KPI Strip (distinguishing content availability from learner completion) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
              <p className="text-xs text-slate-500">Domains Studied by You</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
                {report.domainsStartedCount} / {report.domains.length}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {report.domainsNotStartedCount} not started · {report.domainsReviewedCount} reviewed ·{' '}
                {report.domainsNeedsRevisionCount} needs revision
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
              <p className="text-xs text-slate-500">Question Bank Mapping</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-teal-700 mt-1">
                {report.mappedQuestionsCount} / {report.totalQuestionsCount}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {report.unmappedQuestions.length} unmapped · {report.domainsLackingQuestions.length}{' '}
                domain(s) lack questions
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
              <p className="text-xs text-slate-500">Spaced-Repetition Backlog</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
                {report.totalFlashcardsDue}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {report.totalFlashcardsOverdue} overdue · {report.bookmarkedQuestionIds.length}{' '}
                bookmarked Qs
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
              <p className="text-xs text-slate-500">Clinical &amp; Biopsy Cases</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
                {report.totalCasesCompleted} / {report.totalCasesAvailable}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Completed cases across mapped domains
              </p>
            </div>
          </div>

          {/* Weakest, Strongest (Adequate Data Only), Suggested Next & Recent Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[#0B1F3A]">
                  Priority Revision &amp; Weakest Topics
                </h2>
                <span className="text-[11px] text-slate-500">Based on graded answers &amp; lapses</span>
              </div>
              {report.weakestDomains.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No domains are currently flagged as weak or needing revision. Attempt questions or
                  mock exams to establish topic baselines.
                </p>
              ) : (
                <ul className="space-y-2">
                  {report.weakestDomains.map((d) => (
                    <li
                      key={d.id}
                      className="p-3 bg-amber-50/60 border border-amber-200 rounded-lg flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#0B1F3A] truncate">
                          {d.number}. {d.title}
                        </p>
                        <p className="text-slate-600">
                          {d.combinedAccuracy !== null
                            ? `${d.combinedAccuracy}% accuracy (${d.combinedGradedCount} graded)`
                            : 'Active revision flag'}{' '}
                          {!d.adequateData && '· Insufficient sample (<3)'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          launchQBankWithFilter({
                            topic: d.relatedESENephTopics[0] || 'ALL',
                            status: d.incorrectQuestionIds.length > 0 ? 'incorrect' : 'all',
                          })
                        }
                        className="px-2.5 py-1 text-[11px] font-semibold text-[#0B1F3A] bg-white border border-slate-300 rounded-md hover:bg-slate-50 shrink-0"
                      >
                        Practice
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-[#0B1F3A]">
                    Strongest Topics (Minimum ≥3 Graded Items Required)
                  </h3>
                </div>
                {report.strongestDomains.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No domains currently meet both the ≥3 graded-item threshold and ≥75% accuracy.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {report.strongestDomains.map((d) => (
                      <span
                        key={d.id}
                        className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded-md text-xs text-emerald-900 font-medium"
                      >
                        {d.number}. {d.title} · {d.combinedAccuracy}% ({d.combinedGradedCount}q)
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#0B1F3A]">
                Suggested Next Study Focus &amp; Recent Progress
              </h2>

              {report.suggestedNextDomain ? (
                <div className="p-4 bg-[#0B1F3A] text-white rounded-xl space-y-2.5">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-teal-300">
                    Suggested Next Topic
                  </p>
                  <p className="text-base font-semibold">
                    {report.suggestedNextDomain.number}. {report.suggestedNextDomain.title}
                  </p>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {report.suggestedNextReason}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {report.suggestedNextDomain.questionsAvailable > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          launchQBankWithFilter({
                            topic: report.suggestedNextDomain!.relatedESENephTopics[0] || 'ALL',
                            status: 'all',
                          })
                        }
                        className="px-3 py-1.5 text-xs font-semibold bg-teal-600 text-white rounded-lg hover:bg-teal-500"
                      >
                        Launch Q-Bank ({report.suggestedNextDomain.questionsAvailable})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedDomainIds((prev) => ({
                          ...prev,
                          [report.suggestedNextDomain!.id]: true,
                        }))
                      }
                      className="px-3 py-1.5 text-xs font-medium bg-white/10 text-white border border-white/25 rounded-lg hover:bg-white/20"
                    >
                      Inspect Subtopics
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  All currently available topics with questions have been studied. Use the Exam
                  Preparation Planner to schedule periodic spaced-repetition reviews.
                </p>
              )}

              <div className="space-y-2 pt-1">
                <p className="text-xs font-semibold text-[#0B1F3A]">Recent Study Activity</p>
                {report.recentDomains.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    No recorded study sessions yet. Progress updates automatically when you answer
                    questions, complete mock exams, review flashcards, or evaluate clinical cases.
                  </p>
                ) : (
                  <ul className="space-y-1.5 text-xs">
                    {report.recentDomains.map((d) => (
                      <li
                        key={d.id}
                        className="flex items-center justify-between gap-3 py-1.5 border-b border-slate-100 last:border-0"
                      >
                        <span className="font-medium text-[#0B1F3A] truncate">
                          {d.number}. {d.title}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 shrink-0">
                          {formatStudyDate(d.lastStudiedMs)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Search & Status Filters for 20 Curriculum Domains */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter 20 domains or subtopics..."
                className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'Not started', 'In progress', 'Reviewed', 'Needs revision'] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      statusFilter === st
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {st === 'ALL' ? 'All Domains (20)' : st}
                  </button>
                )
              )}
            </div>
          </div>

          {/* 20 Interactive Domain Cards */}
          <div className="space-y-3">
            {filteredDomains.map((dom) => {
              const isExpanded = Boolean(expandedDomainIds[dom.id]);
              return (
                <div
                  key={dom.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleExpandDomain(dom.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-teal-800">
                            DOMAIN {String(dom.number).padStart(2, '0')}
                          </span>
                          <h3 className="text-base font-semibold text-[#0B1F3A]">
                            {dom.title}
                          </h3>
                          <span
                            className={`text-[11px] font-medium px-2 py-0.5 rounded border ${
                              STATUS_STYLE[dom.completionStatus]
                            }`}
                          >
                            {dom.completionStatus}
                          </span>
                          {dom.lacksQuestions && (
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded border bg-slate-100 text-slate-600 border-slate-300">
                              0 Questions Mapped
                            </span>
                          )}
                          {dom.outdatedGuidelines.length > 0 && (
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded border bg-rose-50 text-rose-800 border-rose-200">
                              Outdated Guideline Link
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{dom.summary}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-5 shrink-0">
                        <div className="w-36 space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-slate-500">Q-Bank Completion</span>
                            <span className="font-mono font-semibold text-[#0B1F3A]">
                              {dom.questionsAttempted}/{dom.questionsAvailable}
                            </span>
                          </div>
                          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#0B1F3A]"
                              style={{ width: `${dom.coveragePct}%` }}
                            />
                          </div>
                        </div>

                        <div className="w-36 space-y-1">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-slate-500">Learner Accuracy</span>
                            <span className="font-mono font-semibold text-teal-800">
                              {dom.combinedAccuracy !== null ? `${dom.combinedAccuracy}%` : '—'}
                            </span>
                          </div>
                          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                dom.combinedAccuracy === null
                                  ? 'bg-slate-200'
                                  : dom.combinedAccuracy >= 75
                                  ? 'bg-emerald-600'
                                  : 'bg-amber-600'
                              }`}
                              style={{ width: `${dom.combinedAccuracy ?? 0}%` }}
                            />
                          </div>
                        </div>

                        <div className="text-right text-[11px] text-slate-500 hidden sm:block">
                          <p className="font-mono">
                            {dom.subtopicsReviewedCount}/{dom.subtopics.length} subtopics
                          </p>
                          <p>{dom.flashcardsDue} cards due</p>
                        </div>

                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-slate-200 bg-slate-50/40 p-5 space-y-5">
                      {/* Quick Domain Cross-Module Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-2 text-xs text-slate-600">
                          <span>
                            <strong className="text-[#0B1F3A]">Last studied:</strong>{' '}
                            {formatStudyDate(dom.lastStudiedMs)}
                          </span>
                          <span>·</span>
                          <span>
                            <strong className="text-[#0B1F3A]">Guidelines:</strong>{' '}
                            {dom.relatedGuidelines.length}
                          </span>
                          <span>·</span>
                          <span>
                            <strong className="text-[#0B1F3A]">Cases:</strong>{' '}
                            {dom.casesCompleted}/{dom.casesAvailable} completed
                          </span>
                          <span>·</span>
                          <span>
                            <strong className="text-[#0B1F3A]">Pathology resources:</strong>{' '}
                            {dom.pathologyRefs.length}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {dom.id === 'dom_13_path' || dom.pathologyRefs.length > 0 ? (
                            <button
                              type="button"
                              onClick={() => setActiveModule('renal-pathology')}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                            >
                              <Microscope className="w-3.5 h-3.5 text-teal-700" />
                              Renal Pathology Masterclass
                            </button>
                          ) : null}
                          {dom.questionsAvailable > 0 && dom.id !== 'dom_13_path' && (
                            <button
                              type="button"
                              onClick={() =>
                                launchQBankWithFilter({
                                  topic: dom.relatedESENephTopics[0] || 'ALL',
                                  status: 'all',
                                })
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              Practice Q-Bank ({dom.questionsAvailable})
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setActiveModule('revision')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                          >
                            <Layers className="w-3.5 h-3.5" />
                            Revision Centre ({dom.flashcardsDue} due)
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveModule('guidelines')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            Guidelines
                          </button>
                        </div>
                      </div>

                      {/* Subtopic Breakdown (Phase 2: all 10 metrics per subtopic) */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Subtopics &amp; Multi-Modal Progress
                        </h4>
                        <div className="grid grid-cols-1 gap-3">
                          {dom.subtopics.map((sub) => (
                            <div
                              key={sub.id}
                              className="bg-white border border-slate-200 rounded-lg p-4 space-y-2.5"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="space-y-0.5">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <p className="text-sm font-semibold text-[#0B1F3A]">
                                      {sub.title}
                                    </p>
                                    {sub.isCustomAdminAdded && (
                                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                                        Admin Added
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-600">{sub.description}</p>
                                </div>
                                <span
                                  className={`text-[11px] font-medium px-2 py-0.5 rounded border shrink-0 ${
                                    STATUS_STYLE[sub.completionStatus]
                                  }`}
                                >
                                  {sub.completionStatus}
                                </span>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-6 gap-2.5 pt-2 border-t border-slate-100 text-xs">
                                <div>
                                  <p className="text-[11px] text-slate-500">Questions Available</p>
                                  <p className="font-mono font-semibold text-[#0B1F3A]">
                                    {sub.questionsAvailable}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[11px] text-slate-500">Attempted / Correct</p>
                                  <p className="font-mono font-semibold text-[#0B1F3A]">
                                    {sub.questionsAttempted} / {sub.correctAnswers}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[11px] text-slate-500">Accuracy</p>
                                  <p className="font-mono font-semibold text-teal-800">
                                    {sub.accuracy !== null ? `${sub.accuracy}%` : '—'}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[11px] text-slate-500">Last Studied</p>
                                  <p className="font-mono text-slate-700">
                                    {formatStudyDate(sub.lastStudiedMs)}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[11px] text-slate-500">Flashcards Due</p>
                                  <p className="font-mono font-semibold text-[#0B1F3A]">
                                    {sub.flashcardsDue} due ({sub.flashcardsTotal} total)
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[11px] text-slate-500">Linked Resources</p>
                                  <p className="font-mono text-slate-700">
                                    {sub.relatedCases.length} case · {sub.relatedGuidelines.length}{' '}
                                    guide · {sub.relatedPathologyCount} path
                                  </p>
                                </div>
                              </div>

                              {sub.questionIds.length > 0 && dom.id !== 'dom_13_path' && (
                                <div className="pt-1 flex flex-wrap gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      launchQBankWithFilter({
                                        questionIds: sub.questionIds,
                                        status: 'all',
                                      })
                                    }
                                    className="text-[11px] font-semibold text-teal-800 hover:underline"
                                  >
                                    Practice {sub.questionIds.length} mapped question
                                    {sub.questionIds.length > 1 ? 's' : ''} →
                                  </button>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Linked Guidelines & Cases inside expanded domain */}
                      {(dom.relatedGuidelines.length > 0 || dom.relatedCases.length > 0) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                          {dom.relatedGuidelines.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                              <p className="text-xs font-semibold text-[#0B1F3A]">
                                Linked Guidelines
                              </p>
                              <ul className="space-y-1.5 text-xs">
                                {dom.relatedGuidelines.map((g) => (
                                  <li key={g.id} className="flex items-start justify-between gap-2">
                                    <span className="text-slate-700">
                                      {g.organization} · {g.title} ({g.publicationYear})
                                    </span>
                                    <span
                                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                                        g.status === 'Superseded' || g.status === 'Withdrawn'
                                          ? 'bg-rose-50 text-rose-800 border border-rose-200'
                                          : 'bg-slate-100 text-slate-700'
                                      }`}
                                    >
                                      {g.status}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {dom.relatedCases.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                              <p className="text-xs font-semibold text-[#0B1F3A]">
                                Related Clinical &amp; Biopsy Cases
                              </p>
                              <ul className="space-y-2 text-xs">
                                {dom.relatedCases.map((c) => (
                                  <li
                                    key={c.caseId}
                                    className="flex items-center justify-between gap-2"
                                  >
                                    <div>
                                      <p className="font-medium text-[#0B1F3A]">{c.title}</p>
                                      <p className="text-[11px] text-slate-500">
                                        {c.completedStages}/{c.totalStages} stages ·{' '}
                                        {c.overallScore !== null
                                          ? `Score ${c.overallScore}%`
                                          : c.status.replace('_', ' ')}
                                      </p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        c.source === 'pathology_case'
                                          ? setActiveModule('renal-pathology')
                                          : launchCaseById(c.caseId)
                                      }
                                      className="px-2.5 py-1 text-[11px] font-medium text-[#0B1F3A] border border-slate-300 rounded hover:bg-slate-50 shrink-0"
                                    >
                                      Open Case
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: QUESTION BANK MAPPING & MOCK EXAM INTEGRATION (PHASES 3 & 4) */}
      {tab === 'mapping' && (
        <div className="space-y-6">
          {/* Mapping Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Total Questions Indexed</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
                {report.totalQuestionsCount}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Includes general &amp; renal pathology SBAs
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Successfully Mapped</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-teal-700 mt-1">
                {report.mappedQuestionsCount}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {report.adminVerifiedMappingsCount} admin-verified ·{' '}
                {report.provisionalMappingsCount} topic metadata match
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Unmapped Questions</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-amber-700 mt-1">
                {report.unmappedQuestions.length}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Held unmapped for administrator review
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Mock Exam Graded Items Mapped</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
                {report.totalExamQuestionsMapped}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Across {examSessions.length} completed mock session(s)
              </p>
            </div>
          </div>

          {/* Unmapped Questions Queue (Phase 3) */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-[#0B1F3A]">
                  Unmapped Questions Requiring Review ({report.unmappedQuestions.length})
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Questions whose existing topic metadata does not match a single provisional
                  domain cleanly are never auto-verified. Approved answer keys and explanations are
                  never altered.
                </p>
              </div>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setTab('admin')}
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
                >
                  Open Admin Mapping Manager
                </button>
              )}
            </div>

            {report.unmappedQuestions.length === 0 ? (
              <p className="text-xs text-emerald-800">
                All currently published questions are mapped to a curriculum domain.
              </p>
            ) : (
              <div className="space-y-2.5">
                {report.unmappedQuestions.map((q) => {
                  const m = report.questionMappings[q.id];
                  return (
                    <div
                      key={q.id}
                      className="p-3.5 bg-amber-50/50 border border-amber-200 rounded-lg text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-[#0B1F3A]">
                          {q.id} · {q.topic}
                          {q.subtopic ? ` (${q.subtopic})` : ''}
                        </span>
                        <span className="px-2 py-0.5 bg-white border border-amber-300 text-amber-900 rounded text-[11px] font-medium">
                          Unmapped — Admin Review Needed
                        </span>
                      </div>
                      <p className="text-slate-700 line-clamp-2">{q.stem}</p>
                      <p className="text-[11px] text-amber-900">{m?.reason}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Mock Exam Domain Analytics (Phase 4) */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0B1F3A]">
                  Mock Examination Domain Performance
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Aggregates timed mock exam attempts mapped to the 20 curriculum domains.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModule('exam')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] self-start"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                Launch Mock Exam Simulator
              </button>
            </div>

            {/* Mandatory Non-Prediction Safeguard */}
            <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-lg flex items-start gap-2.5 text-xs text-amber-950">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Statistical Interpretation Safeguard:</strong> Performance derived from a
                small number of mock examination or Q-Bank questions does NOT accurately predict
                overall ESENeph examination success. Domains with fewer than 3 graded items remain
                marked as insufficient sample size.
              </p>
            </div>

            {report.totalExamQuestionsMapped === 0 ? (
              <p className="text-xs text-slate-500">
                No completed Mock Exam sessions recorded yet. Complete a timed mock block in Mock
                Exam Simulator to populate domain accuracy, repeatedly missed subtopics, and trend
                data.
              </p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[#0B1F3A]">
                        <th className="py-2.5 px-3 font-semibold">Curriculum Domain</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Attempted</th>
                        <th className="py-2.5 px-3 font-semibold text-right">Accuracy</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {report.domains
                        .filter((d) => d.examAttempted > 0)
                        .map((d) => (
                          <tr key={d.id}>
                            <td className="py-2 px-3 font-medium text-[#0B1F3A]">
                              {d.number}. {d.title}
                            </td>
                            <td className="py-2 px-3 text-right font-mono">{d.examAttempted}</td>
                            <td className="py-2 px-3 text-right font-mono font-semibold">
                              {d.examAccuracy}%{' '}
                              {d.examAttempted < 3 && (
                                <span className="text-[10px] text-amber-700 font-normal">
                                  (n&lt;3)
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-4">
                  <div className="border border-slate-200 rounded-lg p-4 space-y-2">
                    <h3 className="text-xs font-semibold text-[#0B1F3A]">
                      Repeatedly Missed Subtopics
                    </h3>
                    {report.repeatedlyMissedSubtopics.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        No repeatedly missed subtopics detected yet.
                      </p>
                    ) : (
                      <ul className="space-y-1.5 text-xs">
                        {report.repeatedlyMissedSubtopics.slice(0, 6).map((item) => (
                          <li
                            key={item.subtopicId}
                            className="flex items-center justify-between gap-2 py-1 border-b border-slate-100 last:border-0"
                          >
                            <div>
                              <p className="font-medium text-[#0B1F3A]">{item.subtopicTitle}</p>
                              <p className="text-[11px] text-slate-500">{item.domainTitle}</p>
                            </div>
                            <span className="font-mono text-rose-700 font-semibold shrink-0">
                              {item.missCount} misses
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="border border-slate-200 rounded-lg p-4 space-y-2">
                    <h3 className="text-xs font-semibold text-[#0B1F3A]">
                      Performance Over Time ({report.examSessionsTrend.length} sessions)
                    </h3>
                    <ul className="space-y-1.5 text-xs">
                      {report.examSessionsTrend.slice(-6).map((s) => (
                        <li
                          key={s.sessionId}
                          className="flex items-center justify-between gap-2 py-1 border-b border-slate-100 last:border-0"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-[#0B1F3A] truncate">{s.title}</p>
                            <p className="text-[11px] text-slate-500">
                              {formatStudyDate(s.createdAtMs)} · {s.totalQuestions} questions
                            </p>
                          </div>
                          <span className="font-mono font-semibold text-teal-800 shrink-0">
                            {s.percentage}%
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: CLINICAL CASES, REVISION CENTRE & PATHOLOGY INTEGRATION (PHASES 5 & 6) */}
      {tab === 'cases_revision' && (
        <div className="space-y-6">
          {/* Phase 5: Clinical & Biopsy Cases Integration */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0B1F3A]">
                  Clinical &amp; Biopsy Cases Mapped to Curriculum
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Tracks AI Clinical Case Discussion and Interactive Renal Pathology Biopsy cases
                  using live learner attempt records.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveModule('cases')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
                >
                  <MessageSquareText className="w-3.5 h-3.5" />
                  AI Case Discussion
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModule('renal-pathology')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  <Microscope className="w-3.5 h-3.5 text-teal-700" />
                  Pathology Masterclass
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {report.domains
                .filter((d) => d.relatedCases.length > 0)
                .map((d) => (
                  <div
                    key={d.id}
                    className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[#0B1F3A]">
                        {d.number}. {d.title}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-600">
                        {d.casesCompleted}/{d.casesAvailable} completed
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {d.relatedCases.map((c) => (
                        <div
                          key={c.caseId}
                          className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5 text-xs"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-semibold text-[#0B1F3A]">{c.title}</p>
                              <p className="text-[11px] text-slate-500">
                                Topic assessed: {c.topic} · Stages: {c.completedStages}/
                                {c.totalStages}
                                {c.overallScore !== null
                                  ? ` · Rubric Score: ${c.overallScore}%`
                                  : ''}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                c.source === 'pathology_case'
                                  ? setActiveModule('renal-pathology')
                                  : launchCaseById(c.caseId)
                              }
                              className="px-2.5 py-1 text-[11px] font-medium text-[#0B1F3A] border border-slate-300 rounded hover:bg-slate-50 shrink-0"
                            >
                              {c.status === 'not_started' ? 'Start Case' : 'Resume / Review'}
                            </button>
                          </div>
                          {c.latestFeedback && (
                            <p className="text-[11px] text-slate-600 bg-slate-50 border border-slate-100 rounded p-2 line-clamp-2">
                              <strong>Latest Feedback:</strong> {c.latestFeedback}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </section>

          {/* Phase 6: Revision Centre, Flashcards, Bookmarks & Incorrect Questions */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0B1F3A]">
                  Revision Centre, Spaced Repetition &amp; Weakness Integration
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Live FSRS flashcard schedules, bookmarked questions, and incorrect items aligned
                  by curriculum domain.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={report.incorrectQuestionIds.length === 0}
                  onClick={() =>
                    launchQBankWithFilter({
                      questionIds: report.incorrectQuestionIds,
                      status: 'incorrect',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Repeat Incorrect ({report.incorrectQuestionIds.length})
                </button>
                <button
                  type="button"
                  disabled={report.bookmarkedQuestionIds.length === 0}
                  onClick={() =>
                    launchQBankWithFilter({
                      status: 'bookmarked',
                      topic: 'ALL',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  Bookmarked ({report.bookmarkedQuestionIds.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModule('revision')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-teal-800 border border-teal-300 bg-teal-50/50 rounded-lg hover:bg-teal-50"
                >
                  <Layers className="w-3.5 h-3.5" />
                  Open Smart Flashcards ({report.totalFlashcardsDue} due)
                </button>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[#0B1F3A]">
                    <th className="py-2.5 px-3 font-semibold">Curriculum Domain</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Due / Overdue Cards</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Incorrect Qs</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Bookmarked Qs</th>
                    <th className="py-2.5 px-3 font-semibold">Recommended Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {report.domains
                    .filter(
                      (d) =>
                        d.flashcardsDue > 0 ||
                        d.incorrectQuestionIds.length > 0 ||
                        d.bookmarkedQuestionIds.length > 0 ||
                        d.completionStatus === 'Needs revision'
                    )
                    .map((d) => (
                      <tr key={d.id}>
                        <td className="py-2.5 px-3 font-medium text-[#0B1F3A]">
                          {d.number}. {d.title}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono">
                          {d.flashcardsDue} ({d.flashcardsOverdue} overdue)
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-rose-700">
                          {d.incorrectQuestionIds.length}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono">
                          {d.bookmarkedQuestionIds.length}
                        </td>
                        <td className="py-2.5 px-3">
                          {d.incorrectQuestionIds.length > 0 ? (
                            <button
                              type="button"
                              onClick={() =>
                                launchQBankWithFilter({
                                  questionIds: d.incorrectQuestionIds,
                                  status: 'incorrect',
                                })
                              }
                              className="text-teal-800 font-semibold hover:underline"
                            >
                              Repeat missed questions →
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setActiveModule('revision')}
                              className="text-teal-800 font-semibold hover:underline"
                            >
                              Review due flashcards →
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: PERSONALIZED EXAM PREPARATION PLANNER (PHASE 8) */}
      {tab === 'planner' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSavePlanner}
              className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4"
            >
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-[#0B1F3A]">
                  Exam Preparation Schedule Settings
                </h2>
                <p className="text-xs text-slate-600">
                  Local timezone detected: <strong className="font-mono">{studyPlan.localTimezone}</strong>
                </p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700" htmlFor="planner-exam-date">
                  Target Examination Date
                </label>
                <input
                  id="planner-exam-date"
                  type="date"
                  value={targetExamDate}
                  onChange={(e) => setTargetExamDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700" htmlFor="planner-days-week">
                    Study Days / Week
                  </label>
                  <select
                    id="planner-days-week"
                    value={studyDaysPerWeek}
                    onChange={(e) => setStudyDaysPerWeek(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                      <option key={d} value={d}>
                        {d} day{d > 1 ? 's' : ''} / week
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700" htmlFor="planner-session-min">
                    Minutes / Session
                  </label>
                  <input
                    id="planner-session-min"
                    type="number"
                    min={15}
                    max={240}
                    step={5}
                    value={studyMinutesPerSession}
                    onChange={(e) => setStudyMinutesPerSession(Number(e.target.value) || 45)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={plannerSaving}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
              >
                <Calendar className="w-3.5 h-3.5" />
                {plannerSaving ? 'Saving Plan...' : 'Save & Update Revision Plan'}
              </button>

              {plannerSavedMsg && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900">
                  {plannerSavedMsg}
                </div>
              )}

              <p className="text-[11px] text-slate-500 leading-relaxed">
                Exam date and session duration persist to Firestore{' '}
                <code className="font-mono">users/&#123;uid&#125;/revisionPlans/active</code>;
                study days per week persists per-user in browser storage without modifying
                existing Firestore security rules.
              </p>
            </form>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-semibold text-[#0B1F3A]">
                    Personalised Curriculum Revision Roadmap
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">{studyPlan.pacingSummary}</p>
                </div>
                {studyPlan.daysUntilExam !== null && (
                  <div className="text-right">
                    <p className="text-[11px] text-slate-500">Countdown</p>
                    <p className="text-xl font-bold font-mono text-teal-800">
                      {Math.max(0, studyPlan.daysUntilExam)}d
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <p className="text-slate-500">Uncovered Domains</p>
                  <p className="text-lg font-bold font-mono text-[#0B1F3A]">
                    {studyPlan.uncoveredDomainsCount}
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <p className="text-slate-500">Needs Revision</p>
                  <p className="text-lg font-bold font-mono text-amber-800">
                    {studyPlan.revisionDomainsCount}
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <p className="text-slate-500">Due Flashcards</p>
                  <p className="text-lg font-bold font-mono text-teal-800">
                    {studyPlan.dueFlashcardsCount}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                {studyPlan.upcomingSessions.map((sess) => (
                  <div
                    key={sess.sessionNumber}
                    className="p-3.5 border border-slate-200 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-semibold text-teal-800">
                          Week {sess.weekNumber} · Session {sess.sessionNumber}
                        </span>
                        <span className="font-semibold text-[#0B1F3A]">
                          {sess.focusDomainTitle}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200 rounded">
                          {sess.priorityTag}
                        </span>
                      </div>
                      <p className="text-slate-600">{sess.actionSummary}</p>
                      <p className="text-[11px] text-slate-500">
                        Target subtopics: {sess.subtopicsToTarget.join(' · ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                        <Clock className="w-3 h-3" />
                        {sess.estimatedMinutes}m
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: ADMIN CURRICULUM MANAGEMENT (PHASE 9) */}
      {tab === 'admin' && (
        <CurriculumAdminGovernancePanel
          questions={allQuestionsForAdmin}
          questionMappings={report.questionMappings}
          domains={report.domains}
          domainsLackingQuestions={report.domainsLackingQuestions}
          domainsWithOutdatedGuidelines={report.domainsWithOutdatedGuidelines}
          unmappedQuestions={report.unmappedQuestions}
          customSubtopicsByDomain={customSubtopicsByDomain}
          onCustomSubtopicsChange={setCustomSubtopicsByDomain}
        />
      )}
    </div>
  );
}

export function StandaloneCurriculumAdminGovernancePanel() {
  const {
    isAdmin,
    allQuestionsForAdmin,
    ensureFullQuestionBankLoaded,
    attempts,
    examSessions,
    smartFlashcards,
    flashcardReviewLogs,
    clinicalCases,
    caseAttempts,
    guidelines,
  } = useStudy();

  useEffect(() => {
    if (isAdmin) {
      void ensureFullQuestionBankLoaded({ includeDrafts: true });
    }
  }, [ensureFullQuestionBankLoaded, isAdmin]);

  const [customSubtopicsByDomain, setCustomSubtopicsByDomain] = useState<
    Record<string, CurriculumSubtopicDefinition[]>
  >(() => loadCustomCurriculumSubtopics());

  const report = useMemo(
    () =>
      computeCurriculumProgressReport({
        questions: allQuestionsForAdmin,
        attempts,
        examSessions,
        flashcards: smartFlashcards,
        reviewLogs: flashcardReviewLogs,
        clinicalCases,
        caseAttempts,
        guidelines,
        customSubtopicsByDomain,
      }),
    [
      allQuestionsForAdmin,
      attempts,
      caseAttempts,
      clinicalCases,
      customSubtopicsByDomain,
      examSessions,
      flashcardReviewLogs,
      guidelines,
      smartFlashcards,
    ]
  );

  return (
    <CurriculumAdminGovernancePanel
      questions={allQuestionsForAdmin}
      questionMappings={report.questionMappings}
      domains={report.domains}
      domainsLackingQuestions={report.domainsLackingQuestions}
      domainsWithOutdatedGuidelines={report.domainsWithOutdatedGuidelines}
      unmappedQuestions={report.unmappedQuestions}
      customSubtopicsByDomain={customSubtopicsByDomain}
      onCustomSubtopicsChange={setCustomSubtopicsByDomain}
    />
  );
}
