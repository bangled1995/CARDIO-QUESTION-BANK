import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Edit3,
  ExternalLink,
  Layers,
  RefreshCw,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  CURRICULUM_BLUEPRINT_METADATA,
  CURRICULUM_DOMAINS,
} from '../data/curriculumBlueprint';
import {
  ESENEPH_TOPICS,
  QUESTION_TYPE_OPTIONS,
  getQuestionVerificationLabel,
  isQuestionExamEligible,
  type ESENephTopic,
  type EvidenceSourceRecord,
  type Question,
  type QuestionDifficulty,
  type QuestionType,
  type QuestionVerificationStatus,
} from '../types/nephrology';
import {
  EVIDENCE_SOURCE_OPTIONS,
  type EvidenceSourceFilter,
} from '../utils/evidenceRetriever';
import {
  analyzeCurriculumQuestionGaps,
  embedQuestionCurriculumTag,
  loadCustomCurriculumSubtopics,
  mergeDomainsWithCustomSubtopics,
  parseQuestionCurriculumTag,
  stripQuestionCurriculumTag,
  type CurriculumGapItem,
} from '../utils/curriculumEngine';
import {
  detectQuestionDuplicates,
  runClinicalQualityChecks,
} from '../utils/questionQualityControl';

interface AiQuestionGeneratorPanelProps {
  onOpenInFullEditor: (q: Question) => void;
  onRequestDelete: (q: Question) => void;
  onStatusMessage: (msg: string | null) => void;
  onErrorMessage: (msg: string | null) => void;
}

const STATUS_BADGE: Record<QuestionVerificationStatus, string> = {
  'Verified & Approved': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Requires Guideline Review': 'bg-rose-50 text-rose-900 border-rose-200',
  'Pending Medical Verification': 'bg-orange-50 text-orange-900 border-orange-200',
  'AI-Generated Draft': 'bg-violet-50 text-violet-900 border-violet-200',
  'Needs Expert Review': 'bg-amber-50 text-amber-800 border-amber-200',
  'Draft / Unverified': 'bg-slate-100 text-slate-700 border-slate-300',
};

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

interface InlineDraftEdits {
  stem: string;
  subtopic: string;
  learningObjective: string;
  options: [string, string, string, string, string];
  optionBreakdowns: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctRationale: string;
  kdigoRecommendation: string;
  takeHomeMessage: string;
  reviewNotes: string;
}

interface UnsavedDraftRecoveryItem {
  draft: Question;
  error: string;
  failedAtIso: string;
  retrying?: boolean;
}

function formatAdminError(err: unknown, fallback: string): string {
  const raw = err instanceof Error ? err.message : fallback;
  try {
    const parsed = JSON.parse(raw) as {
      error?: string;
      operationType?: string;
      path?: string;
    };
    if (parsed?.error) {
      return `${parsed.error} (${parsed.operationType ?? 'operation'} on ${parsed.path ?? 'firestore'})`;
    }
  } catch {
    // plain message
  }
  return raw;
}

function buildPubMedLookupUrl(doiOrPmid: string, citation: string): string {
  const clean = doiOrPmid.trim();
  const pmidMatch =
    clean.match(/PMID:\s*(\d+)/i) || (/^\d{6,9}$/.test(clean) ? [clean, clean] : null);
  if (pmidMatch?.[1]) {
    return `https://pubmed.ncbi.nlm.nih.gov/${pmidMatch[1]}/`;
  }
  const term = clean || citation.trim() || 'nephrology KDIGO';
  return `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(term)}`;
}

export function AiQuestionGeneratorPanel({
  onOpenInFullEditor,
  onRequestDelete,
  onStatusMessage,
  onErrorMessage,
}: AiQuestionGeneratorPanelProps) {
  const {
    user,
    isAdmin,
    allQuestionsForAdmin,
    ensureFullQuestionBankLoaded,
    guidelines,
    trials,
    uploadedDocuments,
    commitSpecialistQuestionReview,
    persistNewAiQuestionDraft,
  } = useStudy();

  useEffect(() => {
    if (isAdmin) {
      void ensureFullQuestionBankLoaded({ includeDrafts: true });
    }
  }, [ensureFullQuestionBankLoaded, isAdmin]);

  const mergedDomains = useMemo(
    () => mergeDomainsWithCustomSubtopics(loadCustomCurriculumSubtopics()),
    []
  );

  // Curriculum Domain Gap Analysis
  const curriculumGaps = useMemo(
    () => analyzeCurriculumQuestionGaps(allQuestionsForAdmin, loadCustomCurriculumSubtopics()),
    [allQuestionsForAdmin]
  );
  const [showAllGaps, setShowAllGaps] = useState(false);

  // Generator Inputs (Phase 1)
  const defaultDomain =
    mergedDomains.find((d) => d.id === 'dom_01_phys_anat') || CURRICULUM_DOMAINS[0];
  const [genDomainId, setGenDomainId] = useState<string>(defaultDomain.id);
  const selectedDomain = useMemo(
    () => mergedDomains.find((d) => d.id === genDomainId) || mergedDomains[0],
    [genDomainId, mergedDomains]
  );

  const [genTopic, setGenTopic] = useState<ESENephTopic>(
    defaultDomain.relatedESENephTopics[0] || 'Lupus nephritis'
  );
  const [genSubtopic, setGenSubtopic] = useState(defaultDomain.subtopics[0]?.title || '');
  const [genDifficulty, setGenDifficulty] = useState<QuestionDifficulty>('Advanced');
  const [genQuestionType, setGenQuestionType] = useState<QuestionType>('Clinical vignette');
  const [genCount, setGenCount] = useState<5 | 10 | 20>(5);
  const [genEvidenceSource, setGenEvidenceSource] =
    useState<EvidenceSourceFilter>('All verified sources');
  const [genClinicalFocus, setGenClinicalFocus] = useState('');
  const [genLiveSearch, setGenLiveSearch] = useState(true);

  const [previewingEvidence, setPreviewingEvidence] = useState(false);
  const [evidencePreview, setEvidencePreview] = useState<EvidenceSourceRecord[] | null>(null);
  const [evidencePreviewNotes, setEvidencePreviewNotes] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [generationStage, setGenerationStage] = useState('');
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [lastGeneratedIds, setLastGeneratedIds] = useState<string[]>([]);
  const [unsavedDrafts, setUnsavedDrafts] = useState<UnsavedDraftRecoveryItem[]>([]);
  const [copiedDraftId, setCopiedDraftId] = useState<string | null>(null);
  const [queueFilter, setQueueFilter] = useState<'pending' | 'all-ai'>('pending');
  const lastGenerateSubmitRef = useRef<number>(0);

  // Inline Review & Edit State (Phase 6)
  const [expandedDraftId, setExpandedDraftId] = useState<string | null>(null);
  const [inlineEdits, setInlineEdits] = useState<InlineDraftEdits | null>(null);
  const [busyActionId, setBusyActionId] = useState<string | null>(null);

  const gapStats = useMemo(() => {
    const noQ = curriculumGaps.filter((g) => g.gapTypes.includes('no_questions')).length;
    const lowCov = curriculumGaps.filter((g) => g.gapTypes.includes('low_coverage')).length;
    const lowAdv = curriculumGaps.filter((g) =>
      g.gapTypes.includes('insufficient_advanced_expert')
    ).length;
    const highSim = curriculumGaps.filter((g) => g.gapTypes.includes('high_similarity')).length;
    return { noQ, lowCov, lowAdv, highSim };
  }, [curriculumGaps]);

  const aiQueueQuestions = useMemo(() => {
    const aiRelated = allQuestionsForAdmin.filter(
      (q) =>
        q.isAiGenerated === true ||
        q.verificationStatus === 'AI-Generated Draft' ||
        q.verificationStatus === 'Needs Expert Review' ||
        (q.verificationStatus === 'Draft / Unverified' &&
          (q.approvalHistory || []).some((h) => h.action === 'Rejected / Held' || h.action === 'Generated'))
    );
    const list =
      queueFilter === 'pending'
        ? aiRelated.filter((q) => !isQuestionExamEligible(q))
        : aiRelated;
    return [...list].sort((a, b) => {
      const aTime = a.generationMetadata?.generatedAtIso || a.lastReviewedDate || '';
      const bTime = b.generationMetadata?.generatedAtIso || b.lastReviewedDate || '';
      return bTime.localeCompare(aTime);
    });
  }, [allQuestionsForAdmin, queueFilter]);

  const pendingDraftCount = useMemo(
    () =>
      allQuestionsForAdmin.filter(
        (q) =>
          (q.isAiGenerated === true ||
            q.verificationStatus === 'AI-Generated Draft' ||
            q.verificationStatus === 'Needs Expert Review') &&
          !isQuestionExamEligible(q)
      ).length,
    [allQuestionsForAdmin]
  );

  const handleSelectDomain = (domainId: string) => {
    setGenDomainId(domainId);
    const dom = mergedDomains.find((d) => d.id === domainId);
    if (dom) {
      setGenTopic(dom.relatedESENephTopics[0] || ESENEPH_TOPICS[0]);
      setGenSubtopic(dom.subtopics[0]?.title || dom.title);
    }
    setEvidencePreview(null);
  };

  const handleApplyGapTarget = (gap: CurriculumGapItem) => {
    setGenDomainId(gap.domainId);
    setGenTopic(gap.suggestedTopic);
    setGenSubtopic(gap.suggestedSubtopic);
    setGenDifficulty(gap.recommendedDifficulty);
    setGenQuestionType(gap.recommendedQuestionType);
    setGenClinicalFocus(
      `Target curriculum gap in "${gap.domainTitle}" (${gap.summary}). Emphasise ${gap.suggestedSubtopic}.`
    );
    setEvidencePreview(null);
    setGenerationError(null);
    onStatusMessage(
      `Generator configured for Domain ${gap.domainNumber}: ${gap.domainTitle} (${gap.suggestedSubtopic}).`
    );
  };

  const handlePreviewEvidence = async () => {
    if (!user || !isAdmin) {
      setGenerationError('Authorized administrator sign-in required to retrieve evidence.');
      return;
    }
    setPreviewingEvidence(true);
    setGenerationError(null);
    onStatusMessage(null);
    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/questions/evidence-preview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          topic: genTopic,
          subtopic: genSubtopic,
          evidenceSource: genEvidenceSource,
          clinicalFocus: genClinicalFocus,
          useLiveSearch: genLiveSearch,
          uploadedDocs: uploadedDocuments,
          customGuidelines: guidelines,
          customTrials: trials,
        }),
      });
      const data = (await res.json()) as {
        evidence?: EvidenceSourceRecord[];
        retrievalNotes?: string[];
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || `Evidence preview failed (HTTP ${res.status}).`);
      }
      setEvidencePreview(data.evidence || []);
      setEvidencePreviewNotes(data.retrievalNotes || []);
    } catch (err) {
      setGenerationError(formatAdminError(err, 'Unable to preview verified evidence sources.'));
    } finally {
      setPreviewingEvidence(false);
    }
  };

  const handleGenerateQuestions = async () => {
    if (!user || !isAdmin) {
      setGenerationError('Authorized administrator sign-in required.');
      return;
    }
    if (generating) return;
    if (Date.now() - lastGenerateSubmitRef.current < 4500) {
      setGenerationError('Please wait a few seconds before submitting another generation request.');
      return;
    }
    if (genCount > 5) {
      setGenerationError(
        'Initial rollout enforces a maximum of 5 questions per generation request for cost control and specialist review.'
      );
      return;
    }

    lastGenerateSubmitRef.current = Date.now();
    setGenerating(true);
    setGenerationError(null);
    onStatusMessage(null);
    onErrorMessage(null);
    setLastGeneratedIds([]);
    const requestKey = `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    try {
      setGenerationStage(
        'Step 1/4: Retrieving verified uploaded documents, curated guidelines, and live PubMed/Crossref records...'
      );
      const idToken = await user.getIdToken();

      setGenerationStage(
        'Step 2/4: Authoring ESENeph Best-of-Five candidates via server-side Gemini with structural validation...'
      );
      const res = await fetch('/api/questions/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          topic: genTopic,
          subtopic: genSubtopic,
          curriculumDomainId: selectedDomain.id,
          curriculumDomainTitle: selectedDomain.title,
          questionType: genQuestionType,
          difficulty: genDifficulty,
          count: genCount,
          evidenceSource: genEvidenceSource,
          clinicalFocus: genClinicalFocus,
          useLiveSearch: genLiveSearch,
          requestKey,
          uploadedDocs: uploadedDocuments,
          customGuidelines: guidelines,
          customTrials: trials,
          existingQuestions: allQuestionsForAdmin.map((q) => ({
            id: q.id,
            topic: q.topic,
            subtopic: q.subtopic,
            stem: q.stem,
            options: q.options,
            explanation: {
              takeHomeMessage: q.explanation.takeHomeMessage,
            },
            generationMetadata: q.generationMetadata,
            published: q.published,
          })),
        }),
      });

      const data = (await res.json()) as {
        questions?: Question[];
        rejectedCount?: number;
        evidenceUsed?: EvidenceSourceRecord[];
        retrievalNotes?: string[];
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error || `Generation failed (HTTP ${res.status}).`);
      }

      const generatedList = Array.isArray(data.questions) ? data.questions : [];
      if (generatedList.length === 0) {
        throw new Error('Generator returned 0 structurally valid candidate questions.');
      }

      if (data.evidenceUsed) {
        setEvidencePreview(data.evidenceUsed);
        setEvidencePreviewNotes(data.retrievalNotes || []);
      }

      setGenerationStage(
        `Step 3/4 & 4/4: Persisting ${generatedList.length} unverified AI draft(s) atomically to Cloud Firestore with server read-back verification...`
      );

      const savedIds: string[] = [];
      const failedItems: UnsavedDraftRecoveryItem[] = [];

      for (const draft of generatedList) {
        const pendingVerificationStatus: QuestionVerificationStatus =
          draft.verificationStatus === 'AI-Generated Draft'
            ? 'AI-Generated Draft'
            : 'Needs Expert Review';
        const preparedDraft: Question = {
          ...draft,
          isAiGenerated: true,
          published: false,
          reviewedBy: undefined,
          verificationStatus: pendingVerificationStatus,
        };

        try {
          const persisted = await persistNewAiQuestionDraft(preparedDraft);
          savedIds.push(persisted.id);
        } catch (persistErr) {
          failedItems.push({
            draft: preparedDraft,
            error: formatAdminError(
              persistErr,
              'Failed to persist AI question draft to Cloud Firestore.'
            ),
            failedAtIso: new Date().toISOString(),
          });
        }
      }

      if (savedIds.length > 0) {
        setLastGeneratedIds(savedIds);
        setQueueFilter('pending');
      }

      if (failedItems.length > 0) {
        setUnsavedDrafts((prev) => {
          const byId = new Map(prev.map((item) => [item.draft.id, item]));
          for (const item of failedItems) {
            byId.set(item.draft.id, item);
          }
          return Array.from(byId.values());
        });
        setGenerationError(
          `${failedItems.length} draft(s) could not be verified as saved in Cloud Firestore (${savedIds.length} saved). Unsaved drafts remain below for manual retry or JSON export.`
        );
      }

      if (savedIds.length > 0) {
        onStatusMessage(
          `Saved to Firestore (${savedIds.length} unverified draft(s) verified via server read-back: ${savedIds.join(', ')})${
            data.rejectedCount
              ? ` (${data.rejectedCount} malformed candidate(s) rejected before persistence)`
              : ''
          }${
            failedItems.length > 0
              ? `. ${failedItems.length} draft(s) failed persistence and remain in Manual Recovery.`
              : '. All saved items are held as DRAFT — NOT MEDICALLY VERIFIED until human approval.'
          }`
        );
      }
    } catch (err) {
      setGenerationError(formatAdminError(err, 'Failed to generate ESENeph draft questions.'));
    } finally {
      setGenerating(false);
      setGenerationStage('');
    }
  };

  const handleRetryUnsavedDraft = async (draftId: string) => {
    const target = unsavedDrafts.find((item) => item.draft.id === draftId);
    if (!target || target.retrying) return;
    setUnsavedDrafts((prev) =>
      prev.map((item) => (item.draft.id === draftId ? { ...item, retrying: true } : item))
    );
    try {
      const persisted = await persistNewAiQuestionDraft(target.draft);
      setUnsavedDrafts((prev) => prev.filter((item) => item.draft.id !== draftId));
      setLastGeneratedIds((prev) =>
        prev.includes(persisted.id) ? prev : [...prev, persisted.id]
      );
      setQueueFilter('pending');
      setGenerationError(null);
      onStatusMessage(
        `Saved to Firestore: Draft "${persisted.id}" passed atomic create-if-absent and server read-back verification (published: false).`
      );
    } catch (err) {
      const msg = formatAdminError(
        err,
        'Retry failed: draft was not persisted to Cloud Firestore.'
      );
      setUnsavedDrafts((prev) =>
        prev.map((item) =>
          item.draft.id === draftId ? { ...item, retrying: false, error: msg } : item
        )
      );
      setGenerationError(msg);
    }
  };

  const handleCopyUnsavedDraftJson = async (draft: Question) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(draft, null, 2));
      setCopiedDraftId(draft.id);
      window.setTimeout(() => {
        setCopiedDraftId((cur) => (cur === draft.id ? null : cur));
      }, 2500);
    } catch {
      setGenerationError('Unable to access clipboard automatically. Please check browser permissions.');
    }
  };

  const handleDiscardUnsavedDraft = (draftId: string) => {
    setUnsavedDrafts((prev) => prev.filter((item) => item.draft.id !== draftId));
  };

  const openInlineEditor = (q: Question) => {
    if (expandedDraftId === q.id) {
      setExpandedDraftId(null);
      setInlineEdits(null);
      return;
    }
    setExpandedDraftId(q.id);
    setInlineEdits({
      stem: q.stem,
      subtopic: q.subtopic || q.topic,
      learningObjective: q.generationMetadata?.learningObjective || q.subtopic || '',
      options: [...q.options] as [string, string, string, string, string],
      optionBreakdowns:
        q.explanation.optionBreakdowns?.length === 5
          ? ([...q.explanation.optionBreakdowns] as [string, string, string, string, string])
          : ['', '', '', '', ''],
      correctIndex: q.correctIndex,
      correctRationale: q.explanation.correctRationale,
      kdigoRecommendation: q.explanation.kdigoRecommendation,
      takeHomeMessage: q.explanation.takeHomeMessage,
      reviewNotes: stripQuestionCurriculumTag(q.reviewNotes),
    });
  };

  const applyInlineEditsToQuestion = (q: Question, edits: InlineDraftEdits | null): Question => {
    if (!edits) return q;
    const cleanOptions = edits.options.map((o) => o.trim()) as [
      string,
      string,
      string,
      string,
      string,
    ];
    const cleanBreakdowns = edits.optionBreakdowns.map(
      (b, idx) => b.trim() || `Option ${LETTERS[idx]}: ${cleanOptions[idx]}`
    ) as [string, string, string, string, string];

    return {
      ...q,
      subtopic: edits.subtopic.trim() || q.subtopic || q.topic,
      stem: edits.stem.trim(),
      options: cleanOptions,
      correctIndex: edits.correctIndex,
      explanation: {
        ...q.explanation,
        correctRationale: edits.correctRationale.trim(),
        optionBreakdowns: cleanBreakdowns,
        kdigoRecommendation: edits.kdigoRecommendation.trim(),
        takeHomeMessage: edits.takeHomeMessage.trim(),
      },
      generationMetadata: q.generationMetadata
        ? {
            ...q.generationMetadata,
            learningObjective: edits.learningObjective.trim(),
          }
        : undefined,
    };
  };

  const resolveCurriculumTagForApproval = (q: Question, cleanReviewNotes: string): string => {
    const existingTag = parseQuestionCurriculumTag(q.reviewNotes);
    const domainId =
      existingTag?.domainId || q.generationMetadata?.curriculumDomainId || selectedDomain.id;
    const domObj = mergedDomains.find((d) => d.id === domainId);
    const subtopicId =
      existingTag?.subtopicId ||
      domObj?.subtopics.find(
        (s) => s.title.toLowerCase() === (q.subtopic || '').toLowerCase()
      )?.id ||
      domObj?.subtopics[0]?.id ||
      null;

    if (!domainId) return cleanReviewNotes;
    return embedQuestionCurriculumTag(cleanReviewNotes, {
      domainId,
      subtopicId,
      status: 'approved',
      reviewedBy: user?.email || 'Administrator',
      reviewedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const handleApproveAndPublish = async (q: Question) => {
    if (!user || !isAdmin) return;
    setBusyActionId(q.id);
    onStatusMessage(null);
    onErrorMessage(null);
    try {
      const isEditingThis = expandedDraftId === q.id && inlineEdits !== null;
      const merged = applyInlineEditsToQuestion(q, isEditingThis ? inlineEdits : null);
      if (merged.stem.length < 10 || merged.options.some((o) => !o)) {
        throw new Error('Ensure the clinical stem and all 5 options (A–E) are completed before publishing.');
      }

      const updatedQc = runClinicalQualityChecks(merged, {
        existingQuestions: allQuestionsForAdmin,
        verifiedEvidencePool: merged.evidenceProvenance || [],
      });
      const cleanNotes = isEditingThis
        ? inlineEdits!.reviewNotes.trim()
        : stripQuestionCurriculumTag(q.reviewNotes);

      const result = await commitSpecialistQuestionReview({
        question: {
          ...merged,
          reviewNotes: resolveCurriculumTagForApproval(merged, cleanNotes),
          qualityReport: updatedQc,
        },
        decision: 'approve',
        notes: `Medical reviewer verified accuracy and published to learner Q-Bank & Mock Exams (QC ${updatedQc.passedCount}/${updatedQc.totalChecks}).`,
        expectedApprovalHistoryLength: Array.isArray(q.approvalHistory)
          ? q.approvalHistory.length
          : undefined,
      });

      if (isEditingThis) {
        setExpandedDraftId(null);
        setInlineEdits(null);
      }
      onStatusMessage(
        `Transactionally verified & published "${result.savedQuestion.id}" (Reviewer: ${result.stampedReviewerEmail}). It is now live in the Learner Question Bank and ESENeph Mock Exam Simulator.`
      );
    } catch (err) {
      onErrorMessage(formatAdminError(err, 'Failed to approve & publish question.'));
    } finally {
      setBusyActionId(null);
    }
  };

  const handleSaveDraftOnly = async (q: Question) => {
    if (!user || !isAdmin) return;
    setBusyActionId(q.id);
    onStatusMessage(null);
    onErrorMessage(null);
    try {
      const isEditingThis = expandedDraftId === q.id && inlineEdits !== null;
      const merged = applyInlineEditsToQuestion(q, isEditingThis ? inlineEdits : null);
      const updatedQc = runClinicalQualityChecks(merged, {
        existingQuestions: allQuestionsForAdmin,
        verifiedEvidencePool: merged.evidenceProvenance || [],
      });
      const cleanNotes = isEditingThis
        ? inlineEdits!.reviewNotes.trim()
        : stripQuestionCurriculumTag(q.reviewNotes);

      const result = await commitSpecialistQuestionReview({
        question: {
          ...merged,
          isAiGenerated: true,
          verificationStatus:
            updatedQc.passed && updatedQc.warnings.length === 0
              ? 'AI-Generated Draft'
              : 'Needs Expert Review',
          reviewNotes: cleanNotes,
          qualityReport: updatedQc,
        },
        decision: 'save_edits',
        notes: `Draft edited & saved unpublished (QC ${updatedQc.passedCount}/${updatedQc.totalChecks}).`,
        expectedApprovalHistoryLength: Array.isArray(q.approvalHistory)
          ? q.approvalHistory.length
          : undefined,
      });
      onStatusMessage(
        `Saved draft "${result.savedQuestion.id}" to Firestore cleanly (published: false · DRAFT — NOT MEDICALLY VERIFIED).`
      );
    } catch (err) {
      onErrorMessage(formatAdminError(err, 'Failed to save draft edits.'));
    } finally {
      setBusyActionId(null);
    }
  };

  const handleReturnForRevision = async (q: Question) => {
    if (!user || !isAdmin) return;
    setBusyActionId(q.id);
    onStatusMessage(null);
    onErrorMessage(null);
    try {
      const isEditingThis = expandedDraftId === q.id && inlineEdits !== null;
      const merged = applyInlineEditsToQuestion(q, isEditingThis ? inlineEdits : null);
      const cleanNotes = isEditingThis
        ? inlineEdits!.reviewNotes.trim()
        : stripQuestionCurriculumTag(q.reviewNotes);

      const result = await commitSpecialistQuestionReview({
        question: {
          ...merged,
          isAiGenerated: true,
          reviewNotes:
            cleanNotes || 'Returned for specialist clinical revision prior to learner publication.',
        },
        decision: 'return_for_revision',
        notes:
          cleanNotes || 'Returned for specialist clinical revision prior to learner publication.',
        expectedApprovalHistoryLength: Array.isArray(q.approvalHistory)
          ? q.approvalHistory.length
          : undefined,
      });
      if (isEditingThis) {
        setExpandedDraftId(null);
        setInlineEdits(null);
      }
      onStatusMessage(
        `Returned "${result.savedQuestion.id}" for revision in Firestore (held unpublished; Reviewer: ${result.stampedReviewerEmail}).`
      );
    } catch (err) {
      onErrorMessage(formatAdminError(err, 'Failed to return question for revision.'));
    } finally {
      setBusyActionId(null);
    }
  };

  const handleRejectAndHold = async (q: Question) => {
    if (!user || !isAdmin) return;
    setBusyActionId(q.id);
    onStatusMessage(null);
    onErrorMessage(null);
    try {
      const isEditingThis = expandedDraftId === q.id && inlineEdits !== null;
      const cleanNotes = isEditingThis
        ? inlineEdits!.reviewNotes.trim()
        : stripQuestionCurriculumTag(q.reviewNotes);

      const result = await commitSpecialistQuestionReview({
        question: {
          ...q,
          isAiGenerated: true,
          reviewNotes: cleanNotes || 'Rejected by reviewer during medical verification.',
        },
        decision: 'reject',
        notes: cleanNotes || 'Rejected by specialist reviewer; held unpublished.',
        expectedApprovalHistoryLength: Array.isArray(q.approvalHistory)
          ? q.approvalHistory.length
          : undefined,
      });
      if (isEditingThis) {
        setExpandedDraftId(null);
        setInlineEdits(null);
      }
      onStatusMessage(
        `Rejected "${result.savedQuestion.id}" in Firestore and recorded audit trail (held unpublished & excluded from learners).`
      );
    } catch (err) {
      onErrorMessage(formatAdminError(err, 'Failed to reject question.'));
    } finally {
      setBusyActionId(null);
    }
  };

  const displayedGaps = showAllGaps ? curriculumGaps : curriculumGaps.slice(0, 6);

  return (
    <div className="space-y-6">
      {!isAdmin && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">
              Authorised Administrator / Medical Reviewer Access Required
            </p>
            <p className="text-amber-900">
              AI question generation, curriculum gap targeting, server-side PubMed/Crossref evidence retrieval, and medical approval are strictly restricted to authorised administrators via Firebase ID token verification and Firestore security rules.
            </p>
          </div>
        </div>
      )}

      {/* PHASE 7: CURRICULUM COVERAGE GAP ANALYSIS */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-[#0B1F3A] flex items-center gap-2">
              <Target className="w-4 h-4 text-teal-700" />
              Curriculum Coverage Gap Analysis (20-Domain Provisional Taxonomy)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Identifies curriculum domains with zero questions, low coverage, scarce Advanced/Expert difficulty items, or high stem overlap. Click <strong>Target Gap</strong> to prefill the generator.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className="px-2.5 py-1 rounded bg-rose-50 text-rose-900 border border-rose-200 tabular-nums">
              {gapStats.noQ} Zero-Question Domain(s)
            </span>
            <span className="px-2.5 py-1 rounded bg-amber-50 text-amber-900 border border-amber-200 tabular-nums">
              {gapStats.lowCov} Low Coverage (1–2 Qs)
            </span>
            <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 border border-slate-200 tabular-nums">
              {gapStats.lowAdv} Need Advanced/Expert
            </span>
            {gapStats.highSim > 0 && (
              <span className="px-2.5 py-1 rounded bg-violet-50 text-violet-900 border border-violet-200 tabular-nums">
                {gapStats.highSim} Similarity Flagged
              </span>
            )}
          </div>
        </div>

        <p className="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
          <strong>Blueprint Transparency:</strong> {CURRICULUM_BLUEPRINT_METADATA.disclaimer}
        </p>

        {curriculumGaps.length === 0 ? (
          <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            All 20 curriculum domains currently have at least 3 distinct questions including Advanced/Expert coverage.
          </p>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {displayedGaps.map((gap) => (
                <div
                  key={gap.domainId}
                  className={`p-3.5 rounded-lg border text-xs flex flex-col justify-between gap-2.5 ${
                    gap.severity === 'critical'
                      ? 'bg-rose-50/40 border-rose-200'
                      : gap.severity === 'moderate'
                        ? 'bg-amber-50/40 border-amber-200'
                        : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#0B1F3A]">
                        {gap.domainNumber}. {gap.domainTitle}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 text-[10px] font-bold rounded shrink-0 ${
                          gap.severity === 'critical'
                            ? 'bg-rose-100 text-rose-900'
                            : gap.severity === 'moderate'
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {gap.totalQuestions} Q ({gap.verifiedQuestions} Verified)
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-700">{gap.summary}</p>
                    <p className="text-[11px] text-slate-500">
                      Suggested focus: <strong>{gap.suggestedSubtopic}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!isAdmin || generating}
                    onClick={() => handleApplyGapTarget(gap)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-[#0B1F3A] bg-white border border-slate-300 rounded-md hover:bg-slate-100 disabled:opacity-40 w-fit"
                  >
                    <Target className="w-3 h-3 text-teal-700" />
                    Target Gap in Generator
                  </button>
                </div>
              ))}
            </div>
            {curriculumGaps.length > 6 && (
              <button
                type="button"
                onClick={() => setShowAllGaps((prev) => !prev)}
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                {showAllGaps
                  ? 'Show Top 6 Priority Gaps'
                  : `Show All ${curriculumGaps.length} Curriculum Gaps`}
              </button>
            )}
          </div>
        )}
      </div>

      {/* PHASE 1 & 2: GENERATOR CONTROLS + VERIFIED EVIDENCE PACKET */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-semibold text-[#0B1F3A] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-700" />
                AI QUESTION GENERATOR
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Generates candidate Best-of-Five ESENeph items held strictly as{' '}
                <strong>DRAFT — NOT MEDICALLY VERIFIED</strong> until human specialist approval.
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="font-medium text-slate-700 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-teal-700" />
                Curriculum Domain
              </span>
              <select
                value={genDomainId}
                disabled={!isAdmin || generating}
                onChange={(e) => handleSelectDomain(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:bg-slate-50"
              >
                {mergedDomains.map((dom) => (
                  <option key={dom.id} value={dom.id}>
                    {dom.number}. {dom.title}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-medium text-slate-700">Domain Subtopic Suggestion</span>
                <select
                  value={
                    selectedDomain.subtopics.some((s) => s.title === genSubtopic)
                      ? genSubtopic
                      : '__custom__'
                  }
                  disabled={!isAdmin || generating}
                  onChange={(e) => {
                    if (e.target.value !== '__custom__') {
                      setGenSubtopic(e.target.value);
                      setEvidencePreview(null);
                    }
                  }}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:bg-slate-50"
                >
                  {selectedDomain.subtopics.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="__custom__">Custom subtopic focus below</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-medium text-slate-700">ESENeph Topic Tag</span>
                <select
                  value={genTopic}
                  disabled={!isAdmin || generating}
                  onChange={(e) => {
                    setGenTopic(e.target.value as ESENephTopic);
                    setEvidencePreview(null);
                  }}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:bg-slate-50"
                >
                  {ESENEPH_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-1">
              <span className="font-medium text-slate-700">Subtopic Refinement (Optional)</span>
              <input
                type="text"
                disabled={!isAdmin || generating}
                value={genSubtopic}
                onChange={(e) => {
                  setGenSubtopic(e.target.value);
                  setEvidencePreview(null);
                }}
                placeholder="e.g., Tubuloglomerular feedback or acute urinary tract decompression"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs disabled:bg-slate-50"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-medium text-slate-700">Question Type</span>
                <select
                  value={genQuestionType}
                  disabled={!isAdmin || generating}
                  onChange={(e) => setGenQuestionType(e.target.value as QuestionType)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:bg-slate-50"
                >
                  {QUESTION_TYPE_OPTIONS.map((qt) => (
                    <option key={qt} value={qt}>
                      {qt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-medium text-slate-700">Difficulty Level</span>
                <select
                  value={genDifficulty}
                  disabled={!isAdmin || generating}
                  onChange={(e) => setGenDifficulty(e.target.value as QuestionDifficulty)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:bg-slate-50"
                >
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert / Consultant">Expert / Consultant</option>
                </select>
              </label>
            </div>

            <div className="space-y-1">
              <span className="font-medium text-slate-700 block">Number of Questions</span>
              <div className="grid grid-cols-3 gap-1.5">
                {([5, 10, 20] as const).map((n) => {
                  const disabledOption = n > 5;
                  const active = genCount === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      disabled={!isAdmin || generating || disabledOption}
                      onClick={() => setGenCount(n)}
                      title={
                        disabledOption
                          ? 'Initial rollout caps generation at 5 questions/batch for cost control & specialist review'
                          : `Generate ${n} candidate questions`
                      }
                      className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                          : disabledOption
                            ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {n} Qs
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500">
                Initial rollout enforces a safe batch cap of 5 questions/request for cost control and specialist verification.
              </p>
            </div>

            <label className="block space-y-1">
              <span className="font-medium text-slate-700">Evidence Source Priority</span>
              <select
                value={genEvidenceSource}
                disabled={!isAdmin || generating}
                onChange={(e) => {
                  setGenEvidenceSource(e.target.value as EvidenceSourceFilter);
                  setEvidencePreview(null);
                }}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:bg-slate-50"
              >
                {EVIDENCE_SOURCE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="font-medium text-slate-700">
                Optional Clinical Focus / Learning Objective
              </span>
              <textarea
                rows={2}
                disabled={!isAdmin || generating}
                value={genClinicalFocus}
                onChange={(e) => setGenClinicalFocus(e.target.value)}
                placeholder="e.g., Focus on differentiating physiological vs pathological post-obstructive diuresis and electrolyte replacement thresholds..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs disabled:bg-slate-50"
              />
            </label>

            <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer pt-1">
              <input
                type="checkbox"
                disabled={!isAdmin || generating}
                checked={genLiveSearch}
                onChange={(e) => {
                  setGenLiveSearch(e.target.checked);
                  setEvidencePreview(null);
                }}
                className="rounded border-slate-300"
              />
              <span>
                Verify live peer-reviewed literature via server-side PubMed &amp; Crossref lookup
              </span>
            </label>
          </div>

          {generationError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900 space-y-2">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{generationError}</p>
              </div>
              <button
                type="button"
                disabled={!isAdmin || generating}
                onClick={handleGenerateQuestions}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-900 bg-white border border-red-300 rounded-md hover:bg-red-100"
              >
                <RefreshCw className="w-3 h-3" />
                Retry Generation
              </button>
            </div>
          )}

          {generating && generationStage && (
            <div className="p-3 bg-violet-50 border border-violet-200 rounded-lg text-xs text-violet-950 flex items-start gap-2.5">
              <RefreshCw className="w-4 h-4 text-violet-700 shrink-0 mt-0.5 animate-spin" />
              <div className="space-y-0.5">
                <p className="font-semibold">Generating &amp; Verifying Candidate Drafts</p>
                <p className="text-violet-900">{generationStage}</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              disabled={!isAdmin || previewingEvidence || generating}
              onClick={handlePreviewEvidence}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
            >
              <BookOpen className="w-3.5 h-3.5 text-teal-700" />
              {previewingEvidence ? 'Retrieving Evidence...' : 'Preview Verified Evidence'}
            </button>
            <button
              type="button"
              disabled={!isAdmin || generating}
              onClick={handleGenerateQuestions}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {generating ? 'Generating Drafts...' : `Generate ${genCount} Draft Questions`}
            </button>
          </div>
        </div>

        {/* Retrieved Verified Evidence Packet */}
        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">
                Retrieved Verified Evidence Grounding Packet
              </h3>
              <p className="text-xs text-slate-500">
                Prioritises uploaded documents ({uploadedDocuments.length}), verified final guidelines, landmark RCTs, and live PubMed/Crossref records.
              </p>
            </div>
            {evidencePreview && (
              <span className="px-2 py-1 text-[11px] font-semibold rounded bg-teal-50 text-teal-900 border border-teal-200 tabular-nums">
                {evidencePreview.length} Source(s) Matched
              </span>
            )}
          </div>

          {evidencePreviewNotes.length > 0 && (
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] text-slate-700 space-y-1">
              {evidencePreviewNotes.map((note, idx) => (
                <p key={idx}>• {note}</p>
              ))}
            </div>
          )}

          {!evidencePreview ? (
            <div className="py-10 text-center space-y-2">
              <BookOpen className="w-7 h-7 text-slate-300 mx-auto" />
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Click <strong>Preview Verified Evidence</strong> to inspect the KDIGO, European, American, trial, and uploaded document records that will ground Gemini before generation.
              </p>
            </div>
          ) : evidencePreview.length === 0 ? (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">
              Zero verified published sources matched this topic + evidence filter. Upload a verified PDF/text document, broaden the evidence source to <strong>All verified sources</strong>, or enable live PubMed/Crossref retrieval.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 max-h-[460px] overflow-y-auto pr-1">
              {evidencePreview.map((ev) => {
                const isPreliminary =
                  ev.publicationStatus === 'Draft / Consultation' ||
                  ev.publicationStatus === 'Conference Abstract / Ongoing';
                return (
                  <div key={ev.id} className="py-3 space-y-1.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-100 text-[#0B1F3A] border border-slate-200">
                          {ev.sourceType}
                        </span>
                        <span
                          className={`px-2 py-0.5 text-[10px] font-semibold rounded border ${
                            isPreliminary
                              ? 'bg-amber-50 text-amber-900 border-amber-200'
                              : 'bg-emerald-50 text-emerald-900 border-emerald-200'
                          }`}
                        >
                          {ev.publicationStatus}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">{ev.year}</span>
                      </div>
                      {ev.url && (
                        <a
                          href={ev.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-700 hover:underline shrink-0"
                        >
                          Inspect Source <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <p className="font-semibold text-[#0B1F3A]">{ev.title}</p>
                    <p className="text-[11px] text-slate-500">
                      {ev.publisher} · <span className="font-mono">{ev.doiOrPmid}</span> · Reviewed{' '}
                      {ev.lastReviewedDate}
                    </p>
                    {ev.excerpt && (
                      <p className="text-[11px] text-slate-600 line-clamp-2">{ev.excerpt}</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {unsavedDrafts.length > 0 && (
        <div
          data-testid="unsaved-draft-recovery-panel"
          className="bg-rose-50/70 border border-rose-300 rounded-xl p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-rose-200">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-rose-950">
                  Unsaved AI Drafts Requiring Manual Recovery ({unsavedDrafts.length})
                </h3>
                <p className="text-xs text-rose-900">
                  These candidates failed Cloud Firestore persistence or server read-back verification and are{' '}
                  <strong>NOT saved</strong>. Retry saving or copy JSON before leaving this page.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {unsavedDrafts.map(({ draft, error, failedAtIso, retrying }) => (
              <div
                key={draft.id}
                className="bg-white border border-rose-200 rounded-lg p-4 space-y-2.5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-slate-700">
                      {draft.id}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-100 text-rose-900 border border-rose-300">
                      NOT SAVED TO FIRESTORE
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-100 text-slate-700">
                      {draft.topic} · {draft.difficulty}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Failed {new Date(failedAtIso).toLocaleTimeString()}
                  </span>
                </div>

                <p className="text-slate-800 leading-relaxed line-clamp-3">{draft.stem}</p>

                <div className="p-2.5 bg-rose-50 border border-rose-200 rounded text-[11px] text-rose-900">
                  <strong>Persistence error:</strong> {error}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={!isAdmin || Boolean(retrying)}
                    onClick={() => void handleRetryUnsavedDraft(draft.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#14335c] disabled:opacity-40"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${retrying ? 'animate-spin' : ''}`} />
                    {retrying ? 'Retrying Save...' : 'Retry Save to Firestore'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopyUnsavedDraftJson(draft)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-300 rounded-md hover:bg-slate-50"
                  >
                    {copiedDraftId === draft.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        Copied JSON
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-600" />
                        Copy Draft JSON
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(retrying)}
                    onClick={() => handleDiscardUnsavedDraft(draft.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-800 bg-white border border-rose-200 rounded-md hover:bg-rose-50 disabled:opacity-40"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Discard Draft
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHASE 4, 5, 6, 8: MEDICAL REVIEW, INLINE EDITOR & APPROVAL QUEUE */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-semibold text-[#0B1F3A]">
              Medical Verification &amp; Review Queue ({aiQueueQuestions.length})
            </h3>
            <p className="text-xs text-slate-600">
              Every newly generated question enters as <strong>DRAFT — NOT MEDICALLY VERIFIED</strong> (<code>published: false</code>) and is hidden from trainees and mock exams until approved. Automated checks are editorial aids and do not replace independent clinical review.
            </p>
          </div>
          <div className="inline-flex p-1 bg-slate-100 rounded-lg text-xs shrink-0">
            <button
              type="button"
              onClick={() => setQueueFilter('pending')}
              className={`px-3 py-1.5 rounded-md font-medium ${
                queueFilter === 'pending'
                  ? 'bg-white text-[#0B1F3A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              Pending Review ({pendingDraftCount})
            </button>
            <button
              type="button"
              onClick={() => setQueueFilter('all-ai')}
              className={`px-3 py-1.5 rounded-md font-medium ${
                queueFilter === 'all-ai'
                  ? 'bg-white text-[#0B1F3A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              Include Human-Approved
            </button>
          </div>
        </div>

        {aiQueueQuestions.length === 0 ? (
          <p className="text-xs text-slate-500 py-6 text-center">
            No AI-generated or flagged questions awaiting review in this view.
          </p>
        ) : (
          <div className="space-y-4">
            {aiQueueQuestions.map((q) => {
              const status = q.verificationStatus || 'Needs Expert Review';
              const displayLabel = getQuestionVerificationLabel(q);
              const examOk = isQuestionExamEligible(q);
              const justGenerated = lastGeneratedIds.includes(q.id);
              const isInlineOpen = expandedDraftId === q.id && inlineEdits !== null;
              const liveDraft = isInlineOpen ? applyInlineEditsToQuestion(q, inlineEdits) : q;
              const dupAnalysis = detectQuestionDuplicates(liveDraft, allQuestionsForAdmin);
              const targetDomain = mergedDomains.find(
                (d) =>
                  d.id ===
                  (parseQuestionCurriculumTag(q.reviewNotes)?.domainId ||
                    q.generationMetadata?.curriculumDomainId)
              );
              const isBusy = busyActionId === q.id;

              return (
                <div
                  key={q.id}
                  className={`border rounded-xl p-5 space-y-4 text-xs ${
                    justGenerated
                      ? 'border-violet-300 bg-violet-50/20'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {/* Top Header & Actions */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[11px] text-slate-500">{q.id}</span>
                        {!examOk && (
                          <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-100 text-rose-900 border border-rose-300">
                            DRAFT — NOT MEDICALLY VERIFIED
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 text-[10px] font-semibold rounded border ${STATUS_BADGE[status]}`}
                        >
                          {displayLabel}
                        </span>
                        {q.generationMetadata?.questionType && (
                          <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-100 text-slate-800 border border-slate-200">
                            {q.generationMetadata.questionType}
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 text-[10px] font-semibold rounded ${
                            examOk
                              ? 'bg-emerald-100 text-emerald-900'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {examOk
                            ? 'Published · Active in Q-Bank & Exams'
                            : 'Unpublished Draft · Hidden from Learners'}
                        </span>
                        {justGenerated && (
                          <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-teal-100 text-teal-900">
                            Newly Generated
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        {targetDomain ? `${targetDomain.number}. ${targetDomain.title} · ` : ''}
                        {liveDraft.subtopic || liveDraft.topic} ({q.difficulty})
                      </p>

                      {liveDraft.generationMetadata?.learningObjective && (
                        <p className="text-[11px] text-slate-600">
                          <strong>Learning Objective:</strong>{' '}
                          {liveDraft.generationMetadata.learningObjective}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={!isAdmin || isBusy}
                        onClick={() => openInlineEditor(q)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        {isInlineOpen ? 'Close Inline Editor' : 'Review & Edit Inline'}
                      </button>
                      <button
                        type="button"
                        disabled={!isAdmin || isBusy}
                        onClick={() => onOpenInFullEditor(q)}
                        className="px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
                      >
                        Full 11-Part Editor
                      </button>
                      {!examOk && (
                        <button
                          type="button"
                          disabled={!isAdmin || isBusy}
                          onClick={() => handleApproveAndPublish(q)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-40"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Approve &amp; Publish
                        </button>
                      )}
                      {!examOk && (
                        <button
                          type="button"
                          disabled={!isAdmin || isBusy}
                          onClick={() => handleRejectAndHold(q)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-lg hover:bg-amber-100 disabled:opacity-40"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={!isAdmin || isBusy}
                        onClick={() => onRequestDelete(q)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-red-700 border border-red-200 rounded-lg hover:bg-red-50 disabled:opacity-40"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>

                  {/* Preview Stem + Options when Inline Editor is Closed */}
                  {!isInlineOpen ? (
                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2.5">
                      <p className="text-xs text-[#0B1F3A] leading-relaxed">{q.stem}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 pt-1">
                        {q.options.map((opt, idx) => (
                          <div
                            key={idx}
                            className={`px-2.5 py-1.5 rounded border text-[11px] ${
                              idx === q.correctIndex
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                                : 'bg-white border-slate-200 text-slate-700'
                            }`}
                          >
                            {LETTERS[idx]}. {opt}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* INLINE REVIEW & EDIT FORM (Phase 6) */
                    <div className="p-4 bg-slate-50 border border-slate-300 rounded-xl space-y-4">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                        <span className="font-semibold text-[#0B1F3A]">
                          Inline Medical Review &amp; Verification Editor
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Saving as draft preserves <code>published: false</code> until Approve &amp; Publish is clicked.
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <label className="block space-y-1">
                          <span className="font-medium text-slate-700">Subtopic</span>
                          <input
                            type="text"
                            value={inlineEdits.subtopic}
                            onChange={(e) =>
                              setInlineEdits({ ...inlineEdits, subtopic: e.target.value })
                            }
                            className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                          />
                        </label>
                        <label className="block space-y-1">
                          <span className="font-medium text-slate-700">Learning Objective</span>
                          <input
                            type="text"
                            value={inlineEdits.learningObjective}
                            onChange={(e) =>
                              setInlineEdits({
                                ...inlineEdits,
                                learningObjective: e.target.value,
                              })
                            }
                            className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                          />
                        </label>
                      </div>

                      <label className="block space-y-1">
                        <span className="font-medium text-slate-700">Clinical Stem</span>
                        <textarea
                          rows={4}
                          value={inlineEdits.stem}
                          onChange={(e) => setInlineEdits({ ...inlineEdits, stem: e.target.value })}
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                        />
                      </label>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium text-slate-700">
                            Answer Options (A–E) &amp; Single Best Answer
                          </span>
                          <label className="inline-flex items-center gap-2 font-semibold text-[#0B1F3A]">
                            <span>Proposed Correct Answer:</span>
                            <select
                              value={inlineEdits.correctIndex}
                              onChange={(e) =>
                                setInlineEdits({
                                  ...inlineEdits,
                                  correctIndex: Number(e.target.value) as 0 | 1 | 2 | 3 | 4,
                                })
                              }
                              className="px-2 py-1 bg-white border border-slate-300 rounded text-xs"
                            >
                              {LETTERS.map((ltr, idx) => (
                                <option key={ltr} value={idx}>
                                  Option {ltr}
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>

                        <div className="space-y-2">
                          {LETTERS.map((ltr, idx) => (
                            <div
                              key={ltr}
                              className={`p-2.5 rounded-lg border space-y-1.5 ${
                                inlineEdits.correctIndex === idx
                                  ? 'bg-emerald-50/70 border-emerald-300'
                                  : 'bg-white border-slate-200'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-[#0B1F3A] w-5">{ltr}.</span>
                                <input
                                  type="text"
                                  value={inlineEdits.options[idx]}
                                  onChange={(e) => {
                                    const nextOpts = [...inlineEdits.options] as [
                                      string,
                                      string,
                                      string,
                                      string,
                                      string,
                                    ];
                                    nextOpts[idx] = e.target.value;
                                    setInlineEdits({ ...inlineEdits, options: nextOpts });
                                  }}
                                  className="flex-1 px-2.5 py-1 border border-slate-300 rounded text-xs bg-white"
                                />
                              </div>
                              <input
                                type="text"
                                placeholder={`Reasoning for Option ${ltr}...`}
                                value={inlineEdits.optionBreakdowns[idx]}
                                onChange={(e) => {
                                  const nextBk = [...inlineEdits.optionBreakdowns] as [
                                    string,
                                    string,
                                    string,
                                    string,
                                    string,
                                  ];
                                  nextBk[idx] = e.target.value;
                                  setInlineEdits({ ...inlineEdits, optionBreakdowns: nextBk });
                                }}
                                className="w-full px-2.5 py-1 border border-slate-200 rounded text-[11px] bg-white text-slate-700"
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <label className="block space-y-1">
                          <span className="font-medium text-slate-700">Correct Rationale</span>
                          <textarea
                            rows={3}
                            value={inlineEdits.correctRationale}
                            onChange={(e) =>
                              setInlineEdits({ ...inlineEdits, correctRationale: e.target.value })
                            }
                            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                          />
                        </label>
                        <label className="block space-y-1">
                          <span className="font-medium text-slate-700">
                            KDIGO / Guideline Alignment &amp; Learning Summary
                          </span>
                          <textarea
                            rows={3}
                            value={inlineEdits.kdigoRecommendation}
                            onChange={(e) =>
                              setInlineEdits({
                                ...inlineEdits,
                                kdigoRecommendation: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <label className="block space-y-1">
                          <span className="font-medium text-slate-700">Take-Home Message</span>
                          <input
                            type="text"
                            value={inlineEdits.takeHomeMessage}
                            onChange={(e) =>
                              setInlineEdits({ ...inlineEdits, takeHomeMessage: e.target.value })
                            }
                            className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                          />
                        </label>
                        <label className="block space-y-1">
                          <span className="font-medium text-slate-700">
                            Medical Reviewer Notes / Rejection Reason
                          </span>
                          <input
                            type="text"
                            value={inlineEdits.reviewNotes}
                            onChange={(e) =>
                              setInlineEdits({ ...inlineEdits, reviewNotes: e.target.value })
                            }
                            placeholder="Optional clinical audit notes..."
                            className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                          />
                        </label>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
                        <button
                          type="button"
                          disabled={!isAdmin || isBusy}
                          onClick={() => handleApproveAndPublish(q)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-40"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve &amp; Publish
                        </button>
                        <button
                          type="button"
                          disabled={!isAdmin || isBusy}
                          onClick={() => handleSaveDraftOnly(q)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-40"
                        >
                          <Save className="w-3.5 h-3.5" />
                          Save Draft (Keep Unpublished)
                        </button>
                        <button
                          type="button"
                          disabled={!isAdmin || isBusy}
                          onClick={() => handleReturnForRevision(q)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-lg hover:bg-amber-100 disabled:opacity-40"
                        >
                          Return for Revision
                        </button>
                        <button
                          type="button"
                          disabled={!isAdmin || isBusy}
                          onClick={() => handleRejectAndHold(q)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-300 rounded-lg hover:bg-rose-100 disabled:opacity-40"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject &amp; Hold Unpublished
                        </button>
                      </div>
                    </div>
                  )}

                  {/* PHASE 5: MULTI-DIMENSIONAL DUPLICATE WARNINGS */}
                  {(dupAnalysis.hasHighRisk || dupAnalysis.hasModerateRisk) && (
                    <div
                      className={`p-3 rounded-lg border text-[11px] space-y-1.5 ${
                        dupAnalysis.hasHighRisk
                          ? 'bg-red-50 border-red-200 text-red-950'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      <p className="font-semibold flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        Duplicate Check Warning: {dupAnalysis.summaryMessage}
                      </p>
                      <div className="flex flex-wrap gap-3 font-mono text-[10px]">
                        <span>Stem: {Math.round(dupAnalysis.maxStemSimilarity * 100)}%</span>
                        <span>
                          Learning Obj: {Math.round(dupAnalysis.maxObjectiveSimilarity * 100)}%
                        </span>
                        <span>
                          Scenario: {Math.round(dupAnalysis.maxScenarioSimilarity * 100)}%
                        </span>
                        <span>
                          Answer Options: {Math.round(dupAnalysis.maxOptionsSimilarity * 100)}%
                        </span>
                      </div>
                    </div>
                  )}

                  {/* PHASE 4: AUTOMATED CLINICAL ACCURACY VALIDATION + DISCLAIMER */}
                  {q.qualityReport && (
                    <div className="border border-slate-200 rounded-lg p-3.5 space-y-2.5 bg-white">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#0B1F3A]">
                          Automated Clinical Quality Control ({q.qualityReport.passedCount}/
                          {q.qualityReport.totalChecks} Passed)
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Composite Similarity Score:{' '}
                          <span className="font-mono font-semibold">
                            {Math.round(q.qualityReport.duplicateScore * 100)}%
                          </span>
                          {q.qualityReport.nearestExistingId
                            ? ` vs ${q.qualityReport.nearestExistingId}`
                            : ''}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Automated validation is an editorial screening aid only and does not constitute independent medical verification.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {q.qualityReport.checks.map((chk, idx) => (
                          <div
                            key={idx}
                            className={`p-2 rounded border text-[11px] flex items-start gap-2 ${
                              chk.status === 'fail'
                                ? 'bg-red-50/70 border-red-200 text-red-900'
                                : chk.status === 'warn'
                                  ? 'bg-amber-50/70 border-amber-200 text-amber-900'
                                  : 'bg-emerald-50/50 border-emerald-200 text-emerald-900'
                            }`}
                          >
                            {chk.status === 'fail' ? (
                              <XCircle className="w-3.5 h-3.5 text-red-700 shrink-0 mt-0.5" />
                            ) : chk.status === 'warn' ? (
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                            ) : (
                              <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                            )}
                            <div>
                              <p className="font-semibold">{chk.name}</p>
                              <p className="opacity-90">{chk.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Reference Verification Links + Audit Trail */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-[11px]">
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                      <p className="font-semibold text-[#0B1F3A]">
                        Reference Verification &amp; Evidence Grounding
                      </p>
                      {q.generationMetadata && (
                        <p className="text-slate-600">
                          Model: <span className="font-mono">{q.generationMetadata.model}</span> ·{' '}
                          Filter: {q.generationMetadata.evidenceFilter} · Evidence:{' '}
                          <span className="font-mono">{q.evidenceVersion || 'Current'}</span>
                        </p>
                      )}
                      {(q.evidenceProvenance || []).length > 0 ? (
                        <ul className="space-y-1 pt-1">
                          {q.evidenceProvenance!.map((ev) => (
                            <li key={ev.id} className="flex items-start justify-between gap-2">
                              <span className="text-slate-700">
                                • <strong>{ev.sourceType}</strong> ({ev.publicationStatus}):{' '}
                                {ev.title}
                              </span>
                              {ev.url && (
                                <a
                                  href={ev.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-teal-700 hover:underline shrink-0"
                                >
                                  Verify
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="space-y-1 pt-1">
                          {(q.explanation.references || []).map((r, i) => (
                            <li key={i} className="flex items-start justify-between gap-2">
                              <span className="text-slate-700">
                                • {r.citation} ({r.doiOrPmid})
                              </span>
                              <a
                                href={r.url || buildPubMedLookupUrl(r.doiOrPmid, r.citation)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-teal-700 hover:underline shrink-0"
                              >
                                Lookup
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                      <p className="font-semibold text-[#0B1F3A] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        Approval &amp; Audit History
                      </p>
                      {(q.approvalHistory || []).length > 0 ? (
                        <ul className="space-y-1">
                          {q.approvalHistory!.map((h, i) => (
                            <li key={i} className="text-slate-700">
                              <strong>{h.action}</strong> by {h.actorEmail} ·{' '}
                              <span className="font-mono">
                                {h.timestampIso.slice(0, 16).replace('T', ' ')}
                              </span>{' '}
                              (Evidence {h.evidenceVersion}) — {h.notes}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-slate-600">
                          Last reviewed: {q.lastReviewedDate || 'Unspecified'} · Reviewer:{' '}
                          {q.reviewedBy || 'Pending human specialist sign-off'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
