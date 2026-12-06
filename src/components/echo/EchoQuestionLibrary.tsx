import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  Eye,
  Film,
  Filter,
  Flag,
  Lock,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { ECHO_200_QUESTION_CURRICULUM } from '../../data/echoCurriculum';
import { useCardiology } from '../../context/CardiologyContext';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import type {
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
} from '../../types/cardiology';
import type {
  CardiologyEchoQuestionRecord,
  EchoCurriculumCategory200,
  EchoQuestionDomain,
  SanitizedPreSubmissionEchoQuestion,
} from '../../types/echoQuestions';
import { EchoQuestionWorkspace } from './EchoQuestionWorkspace';

interface BookmarkState {
  bookmarkedIds: string[];
  flaggedIds: string[];
  attemptedIds: string[];
  incorrectIds: string[];
}

function loadLocalBookmarkState(): BookmarkState {
  try {
    const raw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.echoQuestionBookmarks);
    if (!raw) return { bookmarkedIds: [], flaggedIds: [], attemptedIds: [], incorrectIds: [] };
    const parsed = JSON.parse(raw) as Partial<BookmarkState>;
    return {
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      attemptedIds: Array.isArray(parsed.attemptedIds) ? parsed.attemptedIds : [],
      incorrectIds: Array.isArray(parsed.incorrectIds) ? parsed.incorrectIds : [],
    };
  } catch {
    return { bookmarkedIds: [], flaggedIds: [], attemptedIds: [], incorrectIds: [] };
  }
}

function saveLocalBookmarkState(state: BookmarkState) {
  try {
    window.localStorage.setItem(
      CARDIOLOGY_STORAGE_KEYS.echoQuestionBookmarks,
      JSON.stringify(state)
    );
  } catch {
    // Ignore storage quota errors
  }
}

const DOMAIN_LABELS: Record<EchoQuestionDomain, string> = {
  authentic_video_interpretation: 'Domain A: Authentic Video',
  constructed_haemodynamic_calculation: 'Domain B: Haemodynamic Calc',
  guideline_clinical_reasoning: 'Domain C: Guideline Reasoning',
};

export function EchoQuestionLibrary() {
  const { user, isAdmin } = useCardiology();
  const [idToken, setIdToken] = useState<string>('');
  const [adminPreview, setAdminPreview] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [questions, setQuestions] = useState<SanitizedPreSubmissionEchoQuestion[]>([]);
  const [adminMetaMap, setAdminMetaMap] = useState<Map<string, CardiologyEchoQuestionRecord>>(
    new Map()
  );
  const [publishedCaseIds, setPublishedCaseIds] = useState<Set<string>>(new Set());
  const [publishedCount, setPublishedCount] = useState<number>(0);
  const [totalAuthoredCount, setTotalAuthoredCount] = useState<number>(60);

  const [selectedQuestion, setSelectedQuestion] =
    useState<SanitizedPreSubmissionEchoQuestion | null>(null);
  const [localState, setLocalState] = useState<BookmarkState>(() => loadLocalBookmarkState());

  // 12 Learner Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [domainFilter, setDomainFilter] = useState<EchoQuestionDomain | 'ALL'>('ALL');
  const [curriculumFilter, setCurriculumFilter] = useState<EchoCurriculumCategory200 | 'ALL'>(
    'ALL'
  );
  const [difficultyFilter, setDifficultyFilter] = useState<CardiologyQuestionDifficulty | 'ALL'>(
    'ALL'
  );
  const [modalityFilter, setModalityFilter] = useState<string>('ALL');
  const [viewFilter, setViewFilter] = useState<string>('ALL');
  const [guidelineFrameworkFilter, setGuidelineFrameworkFilter] = useState<
    CardiologyGuidelineFramework | 'ALL'
  >('ALL');
  const [calibrationFilter, setCalibrationFilter] = useState<string>('ALL');
  const [focusFilter, setFocusFilter] = useState<'ALL' | 'video' | 'calculation' | 'guideline'>(
    'ALL'
  );
  const [viewMultiplicityFilter, setViewMultiplicityFilter] = useState<
    'ALL' | 'single' | 'multi' | 'media_free'
  >('ALL');
  const [attemptFilter, setAttemptFilter] = useState<'ALL' | 'unseen' | 'attempted' | 'incorrect'>(
    'ALL'
  );
  const [bookmarkFilter, setBookmarkFilter] = useState<'ALL' | 'bookmarked' | 'flagged'>('ALL');

  // 8 Admin-Only Filters (active when adminPreview == true)
  const [completenessFilter, setCompletenessFilter] = useState<
    'ALL' | 'complete_draft' | 'incomplete_template'
  >('ALL');
  const [workflowFilter, setWorkflowFilter] = useState<string>('ALL');
  const [visualVerifyFilter, setVisualVerifyFilter] = useState<'ALL' | 'pending' | 'verified'>(
    'ALL'
  );
  const [linkedCaseStatusFilter, setLinkedCaseStatusFilter] = useState<
    'ALL' | 'published' | 'unpublished'
  >('ALL');
  const [spoilerAttrFilter, setSpoilerAttrFilter] = useState<'ALL' | 'reveals' | 'safe'>('ALL');
  const [shareAlikeFilter, setShareAlikeFilter] = useState<'ALL' | 'required' | 'not_required'>(
    'ALL'
  );
  const [qcFilter, setQcFilter] = useState<'ALL' | 'passed' | 'warnings'>('ALL');
  const [suitabilityFilter, setSuitabilityFilter] = useState<string>('ALL');

  const fetchQuestions = async (usePreview: boolean) => {
    setLoading(true);
    setError(null);
    try {
      let token = '';
      if (user) {
        token = await user.getIdToken();
        setIdToken(token);
      }

      const url =
        usePreview && isAdmin
          ? '/api/cardiology/echo-questions?includeUnpublished=true'
          : '/api/cardiology/echo-questions';
      const res = await fetch(url, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Unable to load echocardiography questions.');
      }
      const data = await res.json();
      setQuestions(Array.isArray(data.questions) ? data.questions : []);
      setPublishedCount(Number(data.publishedCount || 0));
      setTotalAuthoredCount(Number(data.totalAuthoredCount || 60));

      if (usePreview && isAdmin && token) {
        const adminRes = await fetch('/api/cardiology/admin/echo-questions', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (adminRes.ok) {
          const adminData = await adminRes.json();
          const map = new Map<string, CardiologyEchoQuestionRecord>();
          for (const q of (adminData.questions || []) as CardiologyEchoQuestionRecord[]) {
            map.set(q.id, q);
          }
          setAdminMetaMap(map);
          setPublishedCaseIds(new Set<string>(adminData.publishedCaseIds || []));
        }
      } else {
        setAdminMetaMap(new Map());
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load echocardiography questions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchQuestions(adminPreview);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminPreview, isAdmin, user?.uid]);

  const availableModalities = useMemo(() => {
    const s = new Set<string>();
    questions.forEach((q) => s.add(q.imagingModality));
    return Array.from(s).sort();
  }, [questions]);

  const availableViews = useMemo(() => {
    const s = new Set<string>();
    questions.forEach((q) => (q.imagingViews || []).forEach((v) => s.add(v)));
    return Array.from(s).sort();
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    const qLower = searchTerm.trim().toLowerCase();
    return questions.filter((item) => {
      if (domainFilter !== 'ALL' && item.echoDomain !== domainFilter) return false;
      if (curriculumFilter !== 'ALL' && item.echoCurriculumCategory !== curriculumFilter)
        return false;
      if (difficultyFilter !== 'ALL' && item.difficulty !== difficultyFilter) return false;
      if (modalityFilter !== 'ALL' && item.imagingModality !== modalityFilter) return false;
      if (viewFilter !== 'ALL' && !(item.imagingViews || []).includes(viewFilter as never))
        return false;
      if (
        guidelineFrameworkFilter !== 'ALL' &&
        item.guidelineFramework !== guidelineFrameworkFilter
      )
        return false;
      if (calibrationFilter !== 'ALL' && item.mediaCalibrationStatus !== calibrationFilter)
        return false;

      if (focusFilter === 'video' && !item.mediaBasedQuestion) return false;
      if (
        focusFilter === 'calculation' &&
        item.echoDomain !== 'constructed_haemodynamic_calculation'
      )
        return false;
      if (focusFilter === 'guideline' && item.echoDomain !== 'guideline_clinical_reasoning')
        return false;

      if (viewMultiplicityFilter === 'single' && item.linkedMediaAssets.length !== 1) return false;
      if (viewMultiplicityFilter === 'multi' && item.linkedMediaAssets.length < 2) return false;
      if (viewMultiplicityFilter === 'media_free' && item.mediaBasedQuestion) return false;

      if (attemptFilter === 'unseen' && localState.attemptedIds.includes(item.id)) return false;
      if (attemptFilter === 'attempted' && !localState.attemptedIds.includes(item.id))
        return false;
      if (attemptFilter === 'incorrect' && !localState.incorrectIds.includes(item.id))
        return false;

      if (bookmarkFilter === 'bookmarked' && !localState.bookmarkedIds.includes(item.id))
        return false;
      if (bookmarkFilter === 'flagged' && !localState.flaggedIds.includes(item.id)) return false;

      if (qLower) {
        const hay =
          `${item.learnerSafeCode} ${item.echoCurriculumCategory} ${item.category} ${item.subcategory} ${item.clinicalVignette} ${item.linkedEchoCaseCode || ''}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }

      if (adminPreview && isAdmin) {
        const meta = adminMetaMap.get(item.id);
        if (completenessFilter !== 'ALL' && item.draftCompletenessStatus !== completenessFilter)
          return false;
        if (workflowFilter !== 'ALL' && item.workflowStatus !== workflowFilter) return false;
        if (visualVerifyFilter === 'pending') {
          if (!meta?.requiresVisualFrameVerification || meta.specialistVisualVerified) return false;
        }
        if (visualVerifyFilter === 'verified') {
          if (!meta?.specialistVisualVerified) return false;
        }
        if (linkedCaseStatusFilter === 'published') {
          if (!item.linkedEchoCaseId || !publishedCaseIds.has(item.linkedEchoCaseId)) return false;
        }
        if (linkedCaseStatusFilter === 'unpublished') {
          if (!item.linkedEchoCaseId || publishedCaseIds.has(item.linkedEchoCaseId)) return false;
        }
        if (spoilerAttrFilter === 'reveals' && !item.attributionRevealsDiagnosis) return false;
        if (spoilerAttrFilter === 'safe' && item.attributionRevealsDiagnosis) return false;
        if (shareAlikeFilter === 'required' && !meta?.provenance.shareAlikeRequired) return false;
        if (shareAlikeFilter === 'not_required' && meta?.provenance.shareAlikeRequired)
          return false;
        if (qcFilter === 'passed' && (!meta?.qualityReport?.passed || meta.qualityReport.warningCount > 0))
          return false;
        if (qcFilter === 'warnings' && (!meta?.qualityReport || (meta.qualityReport.warningCount === 0 && meta.qualityReport.errorCount === 0)))
          return false;
        if (suitabilityFilter !== 'ALL' && item.examinationSuitability !== suitabilityFilter)
          return false;
      }

      return true;
    });
  }, [
    questions,
    domainFilter,
    curriculumFilter,
    difficultyFilter,
    modalityFilter,
    viewFilter,
    guidelineFrameworkFilter,
    calibrationFilter,
    focusFilter,
    viewMultiplicityFilter,
    attemptFilter,
    bookmarkFilter,
    searchTerm,
    localState,
    adminPreview,
    isAdmin,
    adminMetaMap,
    completenessFilter,
    workflowFilter,
    visualVerifyFilter,
    linkedCaseStatusFilter,
    publishedCaseIds,
    spoilerAttrFilter,
    shareAlikeFilter,
    qcFilter,
    suitabilityFilter,
  ]);

  const toggleBookmark = (id: string) => {
    setLocalState((prev) => {
      const next: BookmarkState = {
        ...prev,
        bookmarkedIds: prev.bookmarkedIds.includes(id)
          ? prev.bookmarkedIds.filter((x) => x !== id)
          : [...prev.bookmarkedIds, id],
      };
      saveLocalBookmarkState(next);
      return next;
    });
  };

  const toggleFlag = (id: string) => {
    setLocalState((prev) => {
      const next: BookmarkState = {
        ...prev,
        flaggedIds: prev.flaggedIds.includes(id)
          ? prev.flaggedIds.filter((x) => x !== id)
          : [...prev.flaggedIds, id],
      };
      saveLocalBookmarkState(next);
      return next;
    });
  };

  const handleRecordAttemptLocal = (questionId: string, isCorrect: boolean) => {
    setLocalState((prev) => {
      const attemptedIds = prev.attemptedIds.includes(questionId)
        ? prev.attemptedIds
        : [...prev.attemptedIds, questionId];
      const incorrectIds = isCorrect
        ? prev.incorrectIds.filter((x) => x !== questionId)
        : prev.incorrectIds.includes(questionId)
          ? prev.incorrectIds
          : [...prev.incorrectIds, questionId];
      const next = { ...prev, attemptedIds, incorrectIds };
      saveLocalBookmarkState(next);
      return next;
    });
  };

  const resetFilters = () => {
    setSearchTerm('');
    setDomainFilter('ALL');
    setCurriculumFilter('ALL');
    setDifficultyFilter('ALL');
    setModalityFilter('ALL');
    setViewFilter('ALL');
    setGuidelineFrameworkFilter('ALL');
    setCalibrationFilter('ALL');
    setFocusFilter('ALL');
    setViewMultiplicityFilter('ALL');
    setAttemptFilter('ALL');
    setBookmarkFilter('ALL');
    setCompletenessFilter('ALL');
    setWorkflowFilter('ALL');
    setVisualVerifyFilter('ALL');
    setLinkedCaseStatusFilter('ALL');
    setSpoilerAttrFilter('ALL');
    setShareAlikeFilter('ALL');
    setQcFilter('ALL');
    setSuitabilityFilter('ALL');
  };

  if (selectedQuestion) {
    const idx = filteredQuestions.findIndex((q) => q.id === selectedQuestion.id);
    return (
      <EchoQuestionWorkspace
        question={selectedQuestion}
        authToken={idToken}
        isAdminPreview={adminPreview && isAdmin}
        isBookmarked={localState.bookmarkedIds.includes(selectedQuestion.id)}
        isFlagged={localState.flaggedIds.includes(selectedQuestion.id)}
        onToggleBookmark={() => toggleBookmark(selectedQuestion.id)}
        onToggleFlag={() => toggleFlag(selectedQuestion.id)}
        onAttemptRecorded={handleRecordAttemptLocal}
        onBack={() => setSelectedQuestion(null)}
        onNext={
          idx >= 0 && idx < filteredQuestions.length - 1
            ? () => setSelectedQuestion(filteredQuestions[idx + 1])
            : undefined
        }
        onPrevious={idx > 0 ? () => setSelectedQuestion(filteredQuestions[idx - 1]) : undefined}
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & Governance Summary */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
              Phase 4D · Echocardiography Interpretation Question Bank
            </p>
            <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
              Specialist Echocardiography Question Library
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              EECC, EACVI, and board-level Best-of-Five items integrating authentic clinical cine
              loops, constructed haemodynamic calculations, and ESC/ACC/AHA/ASE/EACVI guideline
              reasoning. Eventual curriculum target: 200 specialist-validated items.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <label className="inline-flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3 py-2 text-xs font-medium text-amber-900 dark:text-amber-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={adminPreview}
                  onChange={(e) => setAdminPreview(e.target.checked)}
                  className="accent-[#9F1239]"
                />
                <Eye className="w-3.5 h-3.5" />
                <span>Admin Preview ({totalAuthoredCount} Unpublished Pilot Drafts)</span>
              </label>
            )}
            <button
              type="button"
              onClick={() => void fetchQuestions(adminPreview)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Honest Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Published to Learners</div>
            <div className="mt-1 font-mono text-lg font-bold text-[#0B1F3A] dark:text-white">
              {publishedCount}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Phase 4D Pilot Drafts</div>
            <div className="mt-1 font-mono text-lg font-bold text-[#9F1239] dark:text-rose-400">
              {totalAuthoredCount} / 200
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Matching Filters</div>
            <div className="mt-1 font-mono text-lg font-bold text-[#0B1F3A] dark:text-white">
              {filteredQuestions.length}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Bookmarked / Flagged</div>
            <div className="mt-1 font-mono text-lg font-bold text-[#0B1F3A] dark:text-white">
              {localState.bookmarkedIds.length} / {localState.flaggedIds.length}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Panel (12 Learner Filters + 8 Admin-Only Filters) */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1F3A] dark:text-white">
            <Filter className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
            <span>Question Bank Filters</span>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-medium text-[#9F1239] dark:text-rose-400 hover:underline cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search code, vignette, category..."
              className="w-full pl-8 pr-2.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100"
            />
          </div>

          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value as EchoQuestionDomain | 'ALL')}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">All 3 Question Domains</option>
            <option value="authentic_video_interpretation">Domain A: Authentic Video</option>
            <option value="constructed_haemodynamic_calculation">Domain B: Haemodynamic Calc</option>
            <option value="guideline_clinical_reasoning">Domain C: Guideline Reasoning</option>
          </select>

          <select
            value={curriculumFilter}
            onChange={(e) =>
              setCurriculumFilter(e.target.value as EchoCurriculumCategory200 | 'ALL')
            }
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">All 10 Curriculum Categories</option>
            {ECHO_200_QUESTION_CURRICULUM.map((c) => (
              <option key={c.category} value={c.category}>
                {c.category} (Target {c.targetCount})
              </option>
            ))}
          </select>

          <select
            value={difficultyFilter}
            onChange={(e) =>
              setDifficultyFilter(e.target.value as CardiologyQuestionDifficulty | 'ALL')
            }
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">All Difficulties</option>
            <option value="Foundation">Foundation</option>
            <option value="Advanced">Advanced</option>
            <option value="Specialist / Board Examination">Specialist / Board Examination</option>
          </select>

          <select
            value={modalityFilter}
            onChange={(e) => setModalityFilter(e.target.value)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">All Imaging Modalities</option>
            {availableModalities.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <select
            value={viewFilter}
            onChange={(e) => setViewFilter(e.target.value)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">All Echo Views</option>
            {availableViews.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>

          <select
            value={guidelineFrameworkFilter}
            onChange={(e) =>
              setGuidelineFrameworkFilter(e.target.value as CardiologyGuidelineFramework | 'ALL')
            }
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">All Guideline Frameworks</option>
            <option value="Comparative (ESC vs ACC/AHA)">Comparative (ESC vs ACC/AHA)</option>
            <option value="ESC">ESC</option>
            <option value="ACC/AHA">ACC/AHA</option>
            <option value="International / General">International / General</option>
          </select>

          <select
            value={calibrationFilter}
            onChange={(e) => setCalibrationFilter(e.target.value)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">All Calibration States</option>
            <option value="verified">Calibrated Media</option>
            <option value="uncalibrated_qualitative_only">Qualitative Only (Uncalibrated)</option>
            <option value="not_applicable">Media-Free Numerical / Guideline</option>
          </select>

          <select
            value={focusFilter}
            onChange={(e) => setFocusFilter(e.target.value as typeof focusFilter)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">Video / Calculation / Guideline</option>
            <option value="video">Video-Linked Only</option>
            <option value="calculation">Calculation-Based Only</option>
            <option value="guideline">Guideline-Reasoning Only</option>
          </select>

          <select
            value={viewMultiplicityFilter}
            onChange={(e) =>
              setViewMultiplicityFilter(e.target.value as typeof viewMultiplicityFilter)
            }
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">Single vs Multi-View</option>
            <option value="single">Single Clip</option>
            <option value="multi">Multi-View Clips</option>
            <option value="media_free">Media-Free</option>
          </select>

          <select
            value={attemptFilter}
            onChange={(e) => setAttemptFilter(e.target.value as typeof attemptFilter)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">All Attempt States</option>
            <option value="unseen">Unseen</option>
            <option value="attempted">Attempted</option>
            <option value="incorrect">Previously Incorrect</option>
          </select>

          <select
            value={bookmarkFilter}
            onChange={(e) => setBookmarkFilter(e.target.value as typeof bookmarkFilter)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">Bookmarks &amp; Flags</option>
            <option value="bookmarked">Bookmarked Only</option>
            <option value="flagged">Flagged Only</option>
          </select>
        </div>

        {/* 8 Admin-Only Governance Filters */}
        {adminPreview && isAdmin && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
              Admin Preview Governance Filters (8 Controls)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              <select
                value={completenessFilter}
                onChange={(e) =>
                  setCompletenessFilter(e.target.value as typeof completenessFilter)
                }
                className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="ALL">All Completeness States</option>
                <option value="complete_draft">Complete Drafts Only</option>
                <option value="incomplete_template">Incomplete Visual Templates Only</option>
              </select>

              <select
                value={workflowFilter}
                onChange={(e) => setWorkflowFilter(e.target.value)}
                className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="ALL">All Workflow Stages</option>
                <option value="Draft">Draft</option>
                <option value="Evidence Verification">Evidence Verification</option>
                <option value="Specialist Review">Specialist Review</option>
                <option value="Approved">Approved</option>
                <option value="Published">Published</option>
                <option value="Returned for Revision">Returned for Revision</option>
                <option value="Rejected">Rejected</option>
                <option value="Withdrawn">Withdrawn</option>
              </select>

              <select
                value={visualVerifyFilter}
                onChange={(e) => setVisualVerifyFilter(e.target.value as typeof visualVerifyFilter)}
                className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="ALL">Visual Verification Status</option>
                <option value="pending">Visual Verification Pending</option>
                <option value="verified">Specialist Visually Verified</option>
              </select>

              <select
                value={linkedCaseStatusFilter}
                onChange={(e) =>
                  setLinkedCaseStatusFilter(e.target.value as typeof linkedCaseStatusFilter)
                }
                className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="ALL">Linked Case Publication</option>
                <option value="published">Linked Case Published</option>
                <option value="unpublished">Linked Case Unpublished</option>
              </select>

              <select
                value={spoilerAttrFilter}
                onChange={(e) => setSpoilerAttrFilter(e.target.value as typeof spoilerAttrFilter)}
                className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="ALL">Attribution Spoiler Status</option>
                <option value="reveals">Attribution Reveals Diagnosis</option>
                <option value="safe">Non-Spoiler Attribution</option>
              </select>

              <select
                value={shareAlikeFilter}
                onChange={(e) => setShareAlikeFilter(e.target.value as typeof shareAlikeFilter)}
                className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="ALL">ShareAlike Licence</option>
                <option value="required">ShareAlike Required (CC BY-SA)</option>
                <option value="not_required">No ShareAlike Obligation</option>
              </select>

              <select
                value={qcFilter}
                onChange={(e) => setQcFilter(e.target.value as typeof qcFilter)}
                className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="ALL">Automated QC Status</option>
                <option value="passed">QC Passed (Zero Warnings)</option>
                <option value="warnings">QC Warnings / Blockers</option>
              </select>

              <select
                value={suitabilityFilter}
                onChange={(e) => setSuitabilityFilter(e.target.value)}
                className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="ALL">Examination Suitability</option>
                <option value="eligible_after_specialist_approval">
                  Eligible After Approval
                </option>
                <option value="not_suitable_incomplete_template">
                  Not Suitable (Incomplete Template)
                </option>
                <option value="not_suitable_uncalibrated_measurement">
                  Blocked (Uncalibrated Measurement)
                </option>
              </select>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/30 p-4 text-xs text-rose-900 dark:text-rose-200">
          {error}
        </div>
      )}

      {/* Results / Honest Empty State */}
      {loading ? (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center text-xs text-slate-500">
          Loading echocardiography question catalog...
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div className="bg-white dark:bg-[#0D1B30] border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-10 text-center space-y-3">
          <Lock className="w-8 h-8 mx-auto text-slate-400" />
          <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
            {publishedCount === 0 && !adminPreview
              ? 'No Published Echocardiography Questions Available Yet'
              : 'No Questions Match the Selected Filters'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            {publishedCount === 0 && !adminPreview
              ? `${totalAuthoredCount} original Phase 4D echocardiography pilot drafts (38 authentic video-linked, 14 constructed haemodynamic calculations, and 8 guideline reasoning items) have been authored and remain strictly unpublished pending specialist medical verification and dual-publication sign-off.${isAdmin ? ' Enable "Admin Preview" above or open the Admin Echo Question Studio to inspect and review them.' : ''}`
              : 'Adjust or clear one or more filters above to display matching items.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredQuestions.map((q) => {
            const isBookmarked = localState.bookmarkedIds.includes(q.id);
            const isFlagged = localState.flaggedIds.includes(q.id);
            const isAttempted = localState.attemptedIds.includes(q.id);
            const DomainIcon =
              q.echoDomain === 'authentic_video_interpretation'
                ? Film
                : q.echoDomain === 'constructed_haemodynamic_calculation'
                  ? Calculator
                  : BookOpen;

            return (
              <div
                key={q.id}
                className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3 hover:border-[#0B1F3A] dark:hover:border-rose-500 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-bold text-[#9F1239] dark:text-rose-400 inline-flex items-center gap-1.5">
                      <DomainIcon className="w-3.5 h-3.5" />
                      <span>{q.learnerSafeCode}</span>
                      {q.linkedEchoCaseCode && <span>· {q.linkedEchoCaseCode}</span>}
                    </span>
                    <div className="flex items-center gap-2">
                      {!q.published && (
                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300">
                          {q.draftCompletenessStatus === 'incomplete_template'
                            ? 'INCOMPLETE TEMPLATE'
                            : q.workflowStatus.toUpperCase()}
                        </span>
                      )}
                      {isAttempted && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      )}
                      <button
                        type="button"
                        onClick={() => toggleBookmark(q.id)}
                        aria-label="Toggle bookmark"
                        className="text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#9F1239] text-[#9F1239]' : ''}`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFlag(q.id)}
                        aria-label="Toggle flag"
                        className="text-slate-400 hover:text-amber-600 cursor-pointer"
                      >
                        <Flag
                          className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-500 text-amber-500' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                    {q.echoCurriculumCategory}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                    {q.clinicalVignette}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px]">
                  <div className="text-slate-500 dark:text-slate-400 space-x-1.5">
                    <span>{DOMAIN_LABELS[q.echoDomain]}</span>
                    <span>·</span>
                    <span>{q.difficulty}</span>
                    {q.mediaBasedQuestion && (
                      <>
                        <span>·</span>
                        <span>
                          {q.mediaCalibrationStatus === 'verified'
                            ? 'Calibrated'
                            : 'Qualitative Only'}
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedQuestion(q)}
                    className="px-3 py-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white font-semibold hover:opacity-90 cursor-pointer shrink-0"
                  >
                    Open Question
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {adminPreview && isAdmin && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/20 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <strong>Admin Preview Mode Active:</strong> Preview attempts are strictly excluded from
            learner analytics. Non-admin learners continue to see 0 published items until specialist
            approval and publication are explicitly completed.
          </div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3.5 text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
        <span>
          Answer Security Active: Pre-submission payloads never transmit correct answer indices,
          diagnostic titles, explanations, calculation solution steps, or diagnosis-revealing source
          citations. Grading occurs server-side upon authenticated submission.
        </span>
      </div>
    </div>
  );
}
