import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileUp,
  FlaskConical,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import firebaseConfig from '../../firebase-applet-config.json';
import { useStudy } from '../context/StudyContext';
import { INITIAL_QUESTIONS } from '../data/questions';
import { EVIDENCE_LAST_REVIEWED } from '../data/guidelines';
import {
  ESENEPH_TOPICS,
  getQuestionVerificationLabel,
  isQuestionExamEligible,
  type ApprovalHistoryEntry,
  type ClinicalTrial,
  type ESENephTopic,
  type EvidenceReference,
  type GuidelineItem,
  type LabValue,
  type Question,
  type QuestionDifficulty,
  type QuestionVerificationStatus,
} from '../types/nephrology';
import {
  exportQuestionsToCsv,
  normalizeImportedQuestion,
  parseQuestionsFromCsv,
} from '../utils/questionCsvJson';
import { runClinicalQualityChecks } from '../utils/questionQualityControl';
import { AutomaticEvidenceUpdatesPanel } from './AutomaticEvidenceUpdatesPanel';
import { AiQuestionGeneratorPanel } from './AiQuestionGeneratorPanel';
import { QuestionExpansionDashboard } from './QuestionExpansionDashboard';
import { StandaloneCurriculumAdminGovernancePanel } from './CurriculumTrackerView';
import { FirestoreBackupSection } from './FirestoreBackupSection';
import { FirestoreMigrationSection } from './FirestoreMigrationSection';
import type { SpecialistReviewDecision } from '../utils/specialistApprovalPersistence';
import {
  embedQuestionCurriculumTag,
  parseQuestionCurriculumTag,
  stripQuestionCurriculumTag,
} from '../utils/curriculumEngine';

type AdminTab =
  | 'expansion-1000'
  | 'questions'
  | 'firestore-migration'
  | 'auto-updates'
  | 'ai-generator'
  | 'curriculum'
  | 'import'
  | 'evidence'
  | 'uploads'
  | 'reviewers'
  | 'guide';

const BASELINE_IDS = new Set(INITIAL_QUESTIONS.map((q) => q.id));

const STATUS_BADGE: Record<QuestionVerificationStatus, string> = {
  'Verified & Approved': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Requires Guideline Review': 'bg-rose-50 text-rose-900 border-rose-200',
  'Pending Medical Verification': 'bg-orange-50 text-orange-900 border-orange-200',
  'AI-Generated Draft': 'bg-violet-50 text-violet-900 border-violet-200',
  'Needs Expert Review': 'bg-amber-50 text-amber-800 border-amber-200',
  'Draft / Unverified': 'bg-slate-100 text-slate-700 border-slate-300',
};

function buildPubMedLookupUrl(doiOrPmid: string, citation: string): string {
  const clean = doiOrPmid.trim();
  const pmidMatch = clean.match(/PMID:\s*(\d+)/i) || (/^\d{6,9}$/.test(clean) ? [clean, clean] : null);
  if (pmidMatch?.[1]) {
    return `https://pubmed.ncbi.nlm.nih.gov/${pmidMatch[1]}/`;
  }
  const term = clean || citation.trim() || 'nephrology KDIGO';
  return `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(term)}`;
}

function downloadTextFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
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

export function AdminPortalView() {
  const {
    user,
    isAdmin,
    isBootstrappedAdmin,
    adminRecords,
    signInWithGoogle,
    qbankSourceMode,
    questionBankError,
    retryQuestionBankLoad,
    allQuestionsForAdmin,
    ensureFullQuestionBankLoaded,
    loadingFullBank,
    firestoreQuestionIds,
    firestoreSyncReady,
    firestoreSyncError,
    guidelines,
    trials,
    saveCustomQuestion,
    commitSpecialistQuestionReview,
    seedBaselineQuestionsToFirestore,
    deleteCustomQuestion,
    addAdminReviewer,
    removeAdminReviewer,
    saveCustomGuideline,
    saveCustomTrial,
    uploadedDocuments,
    saveUploadedDocument,
    deleteUploadedDocument,
  } = useStudy();

  useEffect(() => {
    if (isAdmin) {
      void ensureFullQuestionBankLoaded({ includeDrafts: true });
    }
  }, [ensureFullQuestionBankLoaded, isAdmin]);

  const [seedingBaseline, setSeedingBaseline] = useState(false);

  const editorTopRef = useRef<HTMLFormElement | null>(null);

  const [tab, setTab] = useState<AdminTab>('questions');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Filter state for Question Directory
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTopic, setFilterTopic] = useState<ESENephTopic | 'ALL'>('ALL');
  const [filterStatus, setFilterStatus] = useState<
    'ALL' | QuestionVerificationStatus | 'UNPUBLISHED'
  >('ALL');

  // Delete Confirmation Modal state
  const [deleteTarget, setDeleteTarget] = useState<Question | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Question Editor State (11-Part + Governance)
  const [editingId, setEditingId] = useState('');
  const [qTopic, setQTopic] = useState<ESENephTopic>(ESENEPH_TOPICS[0]);
  const [qSubtopic, setQSubtopic] = useState('');
  const [qDifficulty, setQDifficulty] = useState<QuestionDifficulty>('Advanced');
  const [qVerificationStatus, setQVerificationStatus] =
    useState<QuestionVerificationStatus>('Needs Expert Review');
  const [qPublished, setQPublished] = useState(true);
  const [qLastReviewedDate, setQLastReviewedDate] = useState(
    () => new Date().toISOString().slice(0, 10)
  );
  const [qReviewedBy, setQReviewedBy] = useState('');
  const [qReviewNotes, setQReviewNotes] = useState('');

  const [qStem, setQStem] = useState('');
  const [qLabs, setQLabs] = useState<LabValue[]>([]);
  const [options, setOptions] = useState<[string, string, string, string, string]>([
    '',
    '',
    '',
    '',
    '',
  ]);
  const [optionBreakdowns, setOptionBreakdowns] = useState<
    [string, string, string, string, string]
  >(['', '', '', '', '']);
  const [correctIdx, setCorrectIdx] = useState<0 | 1 | 2 | 3 | 4>(0);

  const [rationale, setRationale] = useState('');
  const [pathophys, setPathophys] = useState('');
  const [clinicalReasoning, setClinicalReasoning] = useState('');
  const [kdigoRec, setKdigoRec] = useState('');
  const [euroAmGuidelines, setEuroAmGuidelines] = useState('');
  const [supportingTrials, setSupportingTrials] = useState('');
  const [examPearlsText, setExamPearlsText] = useState('');
  const [takeHome, setTakeHome] = useState('');
  const [guidelineRefsText, setGuidelineRefsText] = useState('');
  const [trialRefsText, setTrialRefsText] = useState('');
  const [references, setReferences] = useState<EvidenceReference[]>([
    { citation: '', year: '2025', doiOrPmid: '', url: '' },
  ]);
  const [editingBaseQuestion, setEditingBaseQuestion] = useState<Question | null>(null);
  const [savingQuestion, setSavingQuestion] = useState(false);

  // Batch Import (JSON / CSV) State
  const [importFormat, setImportFormat] = useState<'auto' | 'json' | 'csv'>('auto');
  const [importText, setImportText] = useState('');
  const [importDefaultStatus, setImportDefaultStatus] =
    useState<QuestionVerificationStatus>('Needs Expert Review');
  const [importHoldAsDraft, setImportHoldAsDraft] = useState(true);
  const [importPreview, setImportPreview] = useState<Question[] | null>(null);
  const [importing, setImporting] = useState(false);

  // Reviewer Access Management State
  const [reviewerUid, setReviewerUid] = useState('');
  const [reviewerEmail, setReviewerEmail] = useState('');

  // Guideline / Trial Form State
  const [gTitle, setGTitle] = useState('');
  const [gOrg, setGOrg] = useState('KDIGO');
  const [gRegion, setGRegion] = useState<'International' | 'European' | 'American'>('International');
  const [gDomain, setGDomain] = useState('Glomerular Diseases');
  const [gYear, setGYear] = useState('2025');
  const [gStatus, setGStatus] = useState<'Final Published' | 'Draft / Consultation'>(
    'Final Published'
  );
  const [gSummary, setGSummary] = useState('');
  const [gUrl, setGUrl] = useState('');

  const [tName, setTName] = useState('');
  const [tYear, setTYear] = useState('2025');
  const [tJournal, setTJournal] = useState('New England Journal of Medicine');
  const [tDomain, setTDomain] = useState('CKD Progression');
  const [tStatus, setTStatus] = useState<'Peer-Reviewed Published' | 'Conference Abstract / Ongoing'>(
    'Peer-Reviewed Published'
  );
  const [tSummary, setTSummary] = useState('');
  const [tDoi, setTDoi] = useState('');
  const [tUrl, setTUrl] = useState('');

  // PDF Document Upload State
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState<
    'Guideline PDF' | 'Research Paper' | 'Consensus Statement'
  >('Guideline PDF');
  const [docOrg, setDocOrg] = useState('KDIGO');
  const [docPubDate, setDocPubDate] = useState('2025-01');
  const [docNotes, setDocNotes] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const firestoreIdSet = useMemo(() => new Set(firestoreQuestionIds), [firestoreQuestionIds]);

  const bankMetrics = useMemo(() => {
    const total = allQuestionsForAdmin.length;
    const examEligible = allQuestionsForAdmin.filter((q) => isQuestionExamEligible(q)).length;
    const aiDrafts = allQuestionsForAdmin.filter(
      (q) =>
        q.verificationStatus === 'AI-Generated Draft' ||
        (q.isAiGenerated === true && !isQuestionExamEligible(q))
    ).length;
    const needsReview = allQuestionsForAdmin.filter(
      (q) => q.verificationStatus === 'Needs Expert Review'
    ).length;
    const drafts = allQuestionsForAdmin.filter(
      (q) =>
        q.verificationStatus === 'Draft / Unverified' ||
        q.verificationStatus === 'AI-Generated Draft' ||
        q.published === false
    ).length;
    const inFirestore = firestoreQuestionIds.length;
    const unsyncedBaseline = INITIAL_QUESTIONS.filter((q) => !firestoreIdSet.has(q.id)).length;
    return { total, examEligible, aiDrafts, needsReview, drafts, inFirestore, unsyncedBaseline };
  }, [allQuestionsForAdmin, firestoreIdSet, firestoreQuestionIds.length]);

  const filteredQuestions = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return allQuestionsForAdmin.filter((q) => {
      if (filterTopic !== 'ALL' && q.topic !== filterTopic) return false;
      if (filterStatus === 'UNPUBLISHED') {
        if (q.published !== false) return false;
      } else if (filterStatus !== 'ALL') {
        if ((q.verificationStatus || 'Needs Expert Review') !== filterStatus) return false;
      }
      if (qLower) {
        const match =
          q.id.toLowerCase().includes(qLower) ||
          q.topic.toLowerCase().includes(qLower) ||
          (q.subtopic || '').toLowerCase().includes(qLower) ||
          q.stem.toLowerCase().includes(qLower) ||
          (q.reviewNotes || '').toLowerCase().includes(qLower);
        if (!match) return false;
      }
      return true;
    });
  }, [allQuestionsForAdmin, filterStatus, filterTopic, searchQuery]);

  const resetEditor = () => {
    setEditingId('');
    setEditingBaseQuestion(null);
    setQTopic(ESENEPH_TOPICS[0]);
    setQSubtopic('');
    setQDifficulty('Advanced');
    setQVerificationStatus('Needs Expert Review');
    setQPublished(true);
    setQLastReviewedDate(new Date().toISOString().slice(0, 10));
    setQReviewedBy(user?.email || '');
    setQReviewNotes('');
    setQStem('');
    setQLabs([]);
    setOptions(['', '', '', '', '']);
    setOptionBreakdowns(['', '', '', '', '']);
    setCorrectIdx(0);
    setRationale('');
    setPathophys('');
    setClinicalReasoning('');
    setKdigoRec('');
    setEuroAmGuidelines('');
    setSupportingTrials('');
    setExamPearlsText('');
    setTakeHome('');
    setGuidelineRefsText('');
    setTrialRefsText('');
    setReferences([{ citation: '', year: '2025', doiOrPmid: '', url: '' }]);
  };

  const loadQuestionIntoEditor = (q: Question) => {
    setEditingId(q.id);
    setEditingBaseQuestion(q);
    setQTopic(q.topic);
    setQSubtopic(q.subtopic || q.topic);
    setQDifficulty(q.difficulty);
    setQVerificationStatus(q.verificationStatus || 'Needs Expert Review');
    setQPublished(q.published !== false);
    setQLastReviewedDate(q.lastReviewedDate || new Date().toISOString().slice(0, 10));
    setQReviewedBy(q.reviewedBy || (q.isAiGenerated ? '' : user?.email || ''));
    setQReviewNotes(stripQuestionCurriculumTag(q.reviewNotes));
    setQStem(q.stem);
    setQLabs(q.labs ? q.labs.map((l) => ({ ...l })) : []);
    setOptions([...q.options] as [string, string, string, string, string]);
    setOptionBreakdowns(
      q.explanation.optionBreakdowns?.length === 5
        ? ([...q.explanation.optionBreakdowns] as [string, string, string, string, string])
        : ['', '', '', '', '']
    );
    setCorrectIdx(q.correctIndex);
    setRationale(q.explanation.correctRationale);
    setPathophys(q.explanation.pathophysiology);
    setClinicalReasoning(q.explanation.clinicalReasoning);
    setKdigoRec(q.explanation.kdigoRecommendation);
    setEuroAmGuidelines(q.explanation.europeanAndAmericanGuidelines);
    setSupportingTrials(q.explanation.supportingTrials);
    setExamPearlsText((q.explanation.examPearls || []).join('\n'));
    setTakeHome(q.explanation.takeHomeMessage);
    setGuidelineRefsText((q.guidelineReferences || []).join('\n'));
    setTrialRefsText((q.clinicalTrialReferences || []).join('\n'));
    setReferences(
      q.explanation.references.length > 0
        ? q.explanation.references.map((r) => ({ ...r }))
        : [{ citation: '', year: '2025', doiOrPmid: '', url: '' }]
    );
    setTab('questions');
    setStatusMsg(`Loaded "${q.id}" into the 11-part editor.`);
    setErrorMsg(null);
    setTimeout(() => {
      editorTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const loadSampleAuditQuestion = () => {
    const today = new Date().toISOString().slice(0, 10);
    setEditingId('q_sample_admin_verify_01');
    setQTopic('AKI and acute kidney disease');
    setQSubtopic('SAMPLE AUDIT ITEM — Contrast-Associated AKI Prevention');
    setQDifficulty('Intermediate');
    setQVerificationStatus('Verified & Approved');
    setQPublished(true);
    setQLastReviewedDate(today);
    setQReviewedBy(user?.email || 'bangled1995@gmail.com');
    setQReviewNotes('Sample verification item for live admin CRUD, persistence, and export testing.');
    setQStem(
      '[SAMPLE AUDIT QUESTION] A 68-year-old man with CKD G3b (eGFR 34 mL/min/1.73m2) requires urgent coronary angiography for NSTEMI. Which peri-procedural strategy has the strongest published guideline support to reduce contrast-associated AKI?'
    );
    setQLabs([
      {
        parameter: 'Baseline eGFR',
        value: '34 mL/min/1.73m2',
        referenceRange: '>90',
        flag: 'Low',
      },
    ]);
    setOptions([
      'Administer isotonic 0.9% sodium chloride volume expansion before and after contrast with minimal contrast volume',
      'Give routine oral N-acetylcysteine 600 mg twice daily without intravenous hydration',
      'Perform prophylactic post-procedure haemodialysis to clear iodinated contrast',
      'Administer routine intravenous sodium bicarbonate over normal saline as mandatory superiority therapy',
      'Withhold urgent angiography indefinitely because eGFR is below 45 mL/min/1.73m2',
    ]);
    setOptionBreakdowns([
      'Option A is correct: Targeted isotonic crystalloid hydration plus minimising iso- or low-osmolar contrast volume is the evidence-based KDIGO/PRESERVE standard.',
      'Option B is incorrect: PRESERVE showed no benefit of oral N-acetylcysteine over placebo.',
      'Option C is incorrect: Prophylactic haemodialysis does not prevent contrast-associated AKI and adds vascular/bleeding risk.',
      'Option D is incorrect: PRESERVE demonstrated no superiority of IV sodium bicarbonate over isotonic saline.',
      'Option E is incorrect: Urgent NSTEMI revascularisation should not be withheld solely for CKD G3b.',
    ]);
    setCorrectIdx(0);
    setRationale(
      'Isotonic crystalloid volume expansion and minimising contrast volume are the core evidence-based measures for preventing contrast-associated AKI in high-risk CKD (KDIGO AKI Guideline; PRESERVE trial).'
    );
    setPathophys(
      'Iodinated contrast triggers renal medullary vasoconstriction and direct tubular epithelial toxicity; intravascular volume expansion preserves medullary perfusion and tubular flow.'
    );
    setClinicalReasoning(
      'In urgent NSTEMI with eGFR <45 mL/min/1.73m2, proceed with angiography using targeted peri-procedural isotonic saline and minimal contrast volume rather than delaying care or using ineffective adjuncts.'
    );
    setKdigoRec('KDIGO AKI Guideline recommends IV volume expansion with isotonic sodium chloride or sodium bicarbonate and using the lowest possible contrast volume.');
    setEuroAmGuidelines('ESUR and ACC/AHA guidance align with isotonic saline hydration over N-acetylcysteine.');
    setSupportingTrials('PRESERVE (Weisbord et al., NEJM 2018): No benefit of IV sodium bicarbonate over 0.9% saline or oral N-acetylcysteine over placebo.');
    setExamPearlsText('Isotonic crystalloid + minimal contrast volume are the cornerstone.\nDo not delay urgent coronary intervention solely for CKD.');
    setTakeHome('Use targeted isotonic saline and minimal contrast volume; avoid routine N-acetylcysteine or prophylactic dialysis.');
    setGuidelineRefsText('KDIGO Clinical Practice Guideline for Acute Kidney Injury');
    setTrialRefsText('PRESERVE Trial (NEJM 2018)');
    setReferences([
      {
        citation: 'Weisbord SD, et al. Outcomes after Angiography with Sodium Bicarbonate and Acetylcysteine (PRESERVE). N Engl J Med. 2018;378(7):603-614.',
        year: '2018',
        doiOrPmid: 'PMID: 29130810',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29130810/',
      },
    ]);
    setStatusMsg('Loaded clearly labelled sample question "q_sample_admin_verify_01" into editor. Click "Save to Question Bank" to test live Firestore persistence.');
    setErrorMsg(null);
  };

  const handleSeedBaseline = async () => {
    setSeedingBaseline(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const { seeded, skipped } = await seedBaselineQuestionsToFirestore();
      setStatusMsg(
        `Seeded ${seeded} baseline question(s) permanently to Cloud Firestore /questions (${skipped} existing Firestore document(s) preserved unchanged).`
      );
    } catch (err) {
      setErrorMsg(formatAdminError(err, 'Failed to seed baseline questions to Firestore.'));
    } finally {
      setSeedingBaseline(false);
    }
  };

  const buildQuestionFromEditor = (overrideGovernance?: {
    verificationStatus: QuestionVerificationStatus;
    published: boolean;
  }): Question => {
    const id = editingId.trim() || `custom_q_${Date.now()}`;
    const trimmedOpts = options.map((o) => o.trim()) as [string, string, string, string, string];
    const letters = ['A', 'B', 'C', 'D', 'E'] as const;
    const trimmedBreakdowns = optionBreakdowns.map(
      (b, i) => b.trim() || `Option ${letters[i]}: ${trimmedOpts[i]}`
    ) as [string, string, string, string, string];

    const cleanRefs = references
      .filter((r) => r.citation.trim() || r.doiOrPmid.trim())
      .map((r) => ({
        citation: r.citation.trim(),
        year: r.year.trim() || '2025',
        doiOrPmid: r.doiOrPmid.trim() || 'Verify DOI/PMID',
        url: r.url.trim(),
      }));

    const finalStatus = overrideGovernance?.verificationStatus ?? qVerificationStatus;
    const isAi = editingBaseQuestion?.isAiGenerated === true;
    const finalPublished =
      overrideGovernance?.published ??
      (isAi && finalStatus !== 'Verified & Approved' ? false : qPublished);

    const baseDraft: Question = {
      id,
      topic: qTopic,
      subtopic: qSubtopic.trim() || qTopic,
      difficulty: qDifficulty,
      stem: qStem.trim(),
      ...(qLabs.some((l) => l.parameter.trim()) ? { labs: qLabs.filter((l) => l.parameter.trim()) } : {}),
      options: trimmedOpts,
      correctIndex: correctIdx,
      isCustom: true,
      isAiGenerated: isAi,
      verificationStatus: finalStatus,
      published: finalPublished,
      lastReviewedDate: qLastReviewedDate.trim() || new Date().toISOString().slice(0, 10),
      reviewedBy:
        finalStatus === 'Verified & Approved'
          ? qReviewedBy.trim() || user?.email || 'Administrator'
          : isAi
            ? ''
            : qReviewedBy.trim() || user?.email || 'Administrator',
      reviewNotes: (() => {
        const existingMap = parseQuestionCurriculumTag(editingBaseQuestion?.reviewNotes);
        const cleanBody = qReviewNotes.trim();
        if (!existingMap) return cleanBody;
        return embedQuestionCurriculumTag(cleanBody, {
          domainId: existingMap.domainId,
          subtopicId: existingMap.subtopicId,
          status: existingMap.status,
          reviewedBy: existingMap.reviewedBy || user?.email || 'Administrator',
          reviewedAt: existingMap.reviewedAt || new Date().toISOString().slice(0, 10),
        });
      })(),
      guidelineReferences: guidelineRefsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      clinicalTrialReferences: trialRefsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      explanation: {
        correctRationale: rationale.trim(),
        optionBreakdowns: trimmedBreakdowns,
        pathophysiology: pathophys.trim() || 'See clinical rationale.',
        clinicalReasoning: clinicalReasoning.trim() || rationale.trim(),
        kdigoRecommendation: kdigoRec.trim() || 'Aligned with latest final published KDIGO standards.',
        europeanAndAmericanGuidelines:
          euroAmGuidelines.trim() || 'Refer to Guideline Library comparison.',
        supportingTrials: supportingTrials.trim() || 'Refer to Clinical Trial Database.',
        examPearls: examPearlsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        takeHomeMessage: takeHome.trim(),
        references: cleanRefs,
      },
      ...(editingBaseQuestion?.evidenceVersion
        ? { evidenceVersion: editingBaseQuestion.evidenceVersion }
        : {}),
      ...(editingBaseQuestion?.generationMetadata
        ? { generationMetadata: editingBaseQuestion.generationMetadata }
        : {}),
      ...(editingBaseQuestion?.evidenceProvenance
        ? { evidenceProvenance: editingBaseQuestion.evidenceProvenance }
        : {}),
    };

    if (editingBaseQuestion?.evidenceProvenance || editingBaseQuestion?.qualityReport || isAi) {
      const updatedQc = runClinicalQualityChecks(baseDraft, {
        existingQuestions: allQuestionsForAdmin,
        verifiedEvidencePool: editingBaseQuestion?.evidenceProvenance || [],
      });
      baseDraft.qualityReport = updatedQc;
      const historyAction: ApprovalHistoryEntry['action'] =
        finalStatus === 'Verified & Approved' && finalPublished
          ? 'Approved & Published'
          : 'Edited';
      const newEntry: ApprovalHistoryEntry = {
        action: historyAction,
        actorEmail: user?.email || 'Administrator',
        actorUid: user?.uid || 'admin',
        timestampIso: new Date().toISOString(),
        evidenceVersion:
          editingBaseQuestion?.evidenceVersion || new Date().toISOString().slice(0, 10),
        notes:
          historyAction === 'Approved & Published'
            ? `Human reviewer verified accuracy and published (${updatedQc.passedCount}/${updatedQc.totalChecks} automated QC checks passing).`
            : `Specialist reviewer edited item (${updatedQc.passedCount}/${updatedQc.totalChecks} automated QC checks passing).`,
      };
      baseDraft.approvalHistory = [
        ...(editingBaseQuestion?.approvalHistory || []),
        newEntry,
      ];
    }

    return baseDraft;
  };

  const handleSaveQuestion = async (
    e: React.FormEvent,
    explicitDecision?: SpecialistReviewDecision
  ) => {
    e.preventDefault();
    setStatusMsg(null);
    setErrorMsg(null);
    setSavingQuestion(true);
    try {
      const overrideGov =
        explicitDecision === 'approve'
          ? { verificationStatus: 'Verified & Approved' as const, published: true }
          : explicitDecision === 'return_for_revision'
            ? { verificationStatus: 'Needs Expert Review' as const, published: false }
            : explicitDecision === 'reject'
              ? { verificationStatus: 'Draft / Unverified' as const, published: false }
              : explicitDecision === 'unpublish'
                ? { verificationStatus: qVerificationStatus, published: false }
                : undefined;

      const q = buildQuestionFromEditor(overrideGov);
      if (q.stem.length < 10) {
        throw new Error('Clinical vignette stem must be at least 10 characters.');
      }
      if (q.options.some((o) => !o)) {
        throw new Error('All five answer options (A–E) must be completed.');
      }

      const decision: SpecialistReviewDecision =
        explicitDecision ||
        (q.verificationStatus === 'Verified & Approved' && q.published === true
          ? 'approve'
          : 'save_edits');

      const result = await commitSpecialistQuestionReview({
        question: q,
        decision,
        notes: qReviewNotes.trim() || undefined,
        expectedApprovalHistoryLength: Array.isArray(editingBaseQuestion?.approvalHistory)
          ? editingBaseQuestion.approvalHistory.length
          : undefined,
      });

      const saved = result.savedQuestion;
      setEditingBaseQuestion(saved);
      setQVerificationStatus(saved.verificationStatus || 'Needs Expert Review');
      setQPublished(saved.published !== false);
      setQReviewedBy(saved.reviewedBy || user?.email || '');
      setStatusMsg(
        `Committed "${saved.id}" to Firestore (${getQuestionVerificationLabel(saved)} · ${
          saved.published ? 'Published' : 'Unpublished Draft'
        } · Reviewer: ${saved.reviewedBy || user?.email || user?.uid}) and verified from server.`
      );
      if (!editingId) resetEditor();
    } catch (err) {
      setErrorMsg(formatAdminError(err, 'Failed to save question.'));
    } finally {
      setSavingQuestion(false);
    }
  };

  const handleQuickApproveAndPublish = async (q: Question) => {
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const today = new Date().toISOString().slice(0, 10);
      const updatedQc = runClinicalQualityChecks(q, {
        existingQuestions: allQuestionsForAdmin,
        verifiedEvidencePool: q.evidenceProvenance || [],
      });
      const existingTag = parseQuestionCurriculumTag(q.reviewNotes);
      const targetDomainId = existingTag?.domainId || q.generationMetadata?.curriculumDomainId || null;
      const resolvedReviewNotes = targetDomainId
        ? embedQuestionCurriculumTag(stripQuestionCurriculumTag(q.reviewNotes), {
            domainId: targetDomainId,
            subtopicId: existingTag?.subtopicId || null,
            status: 'approved',
            reviewedBy: user?.email || user?.uid || 'Verified Specialist',
            reviewedAt: today,
          })
        : q.reviewNotes;
      const result = await commitSpecialistQuestionReview({
        question: {
          ...q,
          reviewNotes: resolvedReviewNotes,
          qualityReport: updatedQc,
        },
        decision: 'approve',
        notes: `Human specialist verified accuracy and published to trainees/mock exams (QC ${updatedQc.passedCount}/${updatedQc.totalChecks}).`,
        expectedApprovalHistoryLength: Array.isArray(q.approvalHistory)
          ? q.approvalHistory.length
          : undefined,
      });
      setStatusMsg(
        `Transactionally verified & published "${result.savedQuestion.id}" (Reviewer: ${result.stampedReviewerEmail}). It is now eligible for timed mock examinations.`
      );
    } catch (err) {
      setErrorMsg(formatAdminError(err, 'Failed to approve question.'));
    }
  };

  const handleTogglePublished = async (q: Question) => {
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const nextPublished = q.published === false;
      if (nextPublished && q.verificationStatus !== 'Verified & Approved') {
        throw new Error(
          'Explicit specialist medical approval is required before publishing this question to learners.'
        );
      }
      const result = await commitSpecialistQuestionReview({
        question: q,
        decision: nextPublished ? 'approve' : 'unpublish',
        notes: nextPublished
          ? 'Re-published to learners after specialist verification.'
          : 'Unpublished from learners and mock exams by administrator.',
        expectedApprovalHistoryLength: Array.isArray(q.approvalHistory)
          ? q.approvalHistory.length
          : undefined,
      });
      setStatusMsg(
        `"${result.savedQuestion.id}" is now ${
          result.savedQuestion.published ? 'Published' : 'Hidden as Unpublished Draft'
        } (verified in Firestore).`
      );
    } catch (err) {
      setErrorMsg(formatAdminError(err, 'Failed to toggle publication state.'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      await deleteCustomQuestion(deleteTarget.id);
      const hadBaseline = BASELINE_IDS.has(deleteTarget.id);
      if (editingId === deleteTarget.id) resetEditor();
      setStatusMsg(
        hadBaseline
          ? `Removed Firestore override for "${deleteTarget.id}". The curated baseline version remains active unless hidden via Unpublish.`
          : `Deleted "${deleteTarget.id}" from Firestore permanently.`
      );
      setDeleteTarget(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete question.');
    } finally {
      setDeleting(false);
    }
  };

  const handleUnpublishInsteadOfDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      await commitSpecialistQuestionReview({
        question: deleteTarget,
        decision: 'unpublish',
        notes: 'Archived as unpublished (hidden from trainees & mock exams).',
        expectedApprovalHistoryLength: Array.isArray(deleteTarget.approvalHistory)
          ? deleteTarget.approvalHistory.length
          : undefined,
      });
      setStatusMsg(`Archived "${deleteTarget.id}" as unpublished (hidden from trainees & mock exams).`);
      setDeleteTarget(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to archive question.');
    } finally {
      setDeleting(false);
    }
  };

  // Batch Import handlers
  const handlePreviewImport = () => {
    setStatusMsg(null);
    setErrorMsg(null);
    setImportPreview(null);
    const trimmed = importText.trim();
    if (!trimmed) {
      setErrorMsg('Paste CSV or JSON content or choose a file to preview.');
      return;
    }

    try {
      const detected =
        importFormat === 'auto'
          ? trimmed.startsWith('[') || trimmed.startsWith('{')
            ? 'json'
            : 'csv'
          : importFormat;

      const governanceOpts = {
        defaultStatus: importDefaultStatus,
        defaultPublished: !importHoldAsDraft,
      };

      if (detected === 'json') {
        const raw = JSON.parse(trimmed);
        const list = Array.isArray(raw) ? raw : [raw];
        if (list.length === 0) throw new Error('JSON array cannot be empty.');
        const normalized = list.map((item) => {
          const base = normalizeImportedQuestion(item, governanceOpts);
          return importHoldAsDraft ? { ...base, published: false } : base;
        });
        setImportPreview(normalized);
        setStatusMsg(`Validated ${normalized.length} JSON question(s). Review below before committing.`);
      } else {
        const parsed = parseQuestionsFromCsv(trimmed, governanceOpts).map((q) =>
          importHoldAsDraft ? { ...q, published: false } : q
        );
        setImportPreview(parsed);
        setStatusMsg(`Validated ${parsed.length} CSV question(s). Review below before committing.`);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to parse import file.');
    }
  };

  const handleCommitImport = async () => {
    if (!importPreview || importPreview.length === 0) return;
    setImporting(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      let savedCount = 0;
      for (const q of importPreview) {
        await saveCustomQuestion(q);
        savedCount++;
      }
      setStatusMsg(
        `Successfully imported ${savedCount} question(s) to Firestore (${importHoldAsDraft ? 'held as Unpublished Drafts' : 'active according to file status'}).`
      );
      setImportPreview(null);
      setImportText('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Batch import failed.');
    } finally {
      setImporting(false);
    }
  };

  const handleImportFileSelected = async (file: File | null) => {
    if (!file) return;
    const text = await file.text();
    setImportText(text);
    if (file.name.toLowerCase().endsWith('.json')) {
      setImportFormat('json');
    } else if (file.name.toLowerCase().endsWith('.csv')) {
      setImportFormat('csv');
    } else {
      setImportFormat('auto');
    }
    setImportPreview(null);
  };

  const handleSaveGuideline = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const item: GuidelineItem = {
        id: `custom_g_${Date.now()}`,
        title: gTitle.trim(),
        organization: gOrg.trim(),
        region: gRegion,
        domain: gDomain.trim(),
        publicationYear: gYear.trim(),
        latestUpdate: gYear.trim(),
        status: gStatus,
        evidenceLastReviewed: EVIDENCE_LAST_REVIEWED,
        keyRecommendations: [{ recommendation: gSummary.trim(), grade: 'Published' }],
        changesFromPrevious: [],
        sourceUrl: gUrl.trim(),
      };
      await saveCustomGuideline(item);
      setStatusMsg('Guideline entry published to Firestore Guideline Library.');
      setGTitle('');
      setGSummary('');
      setGUrl('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save guideline.');
    }
  };

  const handleSaveTrial = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const item: ClinicalTrial = {
        id: `custom_t_${Date.now()}`,
        name: tName.trim(),
        year: tYear.trim(),
        journal: tJournal.trim(),
        domain: tDomain.trim(),
        evidenceStatus: tStatus,
        studyDesign: 'Published Clinical Study',
        inclusionCriteria: 'See publication',
        exclusionCriteria: 'See publication',
        participants: 'See publication',
        intervention: 'See summary',
        controlGroup: 'See summary',
        primaryEndpoint: 'See summary',
        secondaryEndpoints: 'See summary',
        mainResults: tSummary.trim(),
        effectMeasure: 'See publication',
        adverseEffects: 'See publication',
        limitations: 'See publication',
        clinicalImplications: tSummary.trim(),
        practiceChange: 'Added to Clinical Trial Database',
        doiOrPmid: tDoi.trim(),
        sourceUrl: tUrl.trim(),
      };
      await saveCustomTrial(item);
      setStatusMsg('Clinical trial published to Firestore Trial Database.');
      setTName('');
      setTSummary('');
      setTDoi('');
      setTUrl('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save clinical trial.');
    }
  };

  const handleUploadDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) {
      setErrorMsg('Authorized administrator sign-in required to upload evidence documents.');
      return;
    }
    if (!selectedFile) {
      setErrorMsg('Select a PDF, TXT, MD, CSV, or JSON document to upload.');
      return;
    }
    setStatusMsg(null);
    setErrorMsg(null);
    setUploading(true);
    try {
      const idToken = await user.getIdToken();
      const formData = new FormData();
      formData.append('file', selectedFile);

      const uploadRes = await fetch('/api/documents/upload', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
        body: formData,
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) {
        throw new Error(uploadData.error || 'Document upload failed.');
      }

      await saveUploadedDocument({
        id: `doc_${Date.now()}`,
        title: docTitle.trim() || uploadData.fileName,
        category: docCategory,
        organization: docOrg.trim(),
        publicationDate: docPubDate.trim(),
        fileName: uploadData.fileName,
        fileUrl: uploadData.fileUrl,
        fileSizeBytes: uploadData.fileSizeBytes,
        notes: docNotes.trim(),
      });

      setStatusMsg(`Uploaded "${uploadData.fileName}" and linked it in Guideline Library.`);
      setDocTitle('');
      setDocNotes('');
      setSelectedFile(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleAddReviewer = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      await addAdminReviewer(reviewerUid, reviewerEmail);
      setStatusMsg(`Granted reviewer & admin permissions to ${reviewerEmail.trim()}.`);
      setReviewerUid('');
      setReviewerEmail('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to grant reviewer access.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Exports */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-700">
            Administration, Medical Verification &amp; Evidence Governance
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            ESENeph Question Management &amp; Clinical Review Portal
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Author 11-part clinical vignettes, audit guideline citations against PubMed, gate mock examinations to verified items, and export or batch-import CSV/JSON backups.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              downloadTextFile(
                JSON.stringify(allQuestionsForAdmin, null, 2),
                `nephrology_masterclass_questions_${new Date().toISOString().slice(0, 10)}.json`,
                'application/json'
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() =>
              downloadTextFile(
                exportQuestionsToCsv(allQuestionsForAdmin),
                `nephrology_masterclass_questions_${new Date().toISOString().slice(0, 10)}.csv`,
                'text/csv;charset=utf-8'
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Live Bank Governance Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Total Questions in Bank</p>
          <p className="text-2xl font-bold text-[#0B1F3A] tabular-nums mt-1">{bankMetrics.total}</p>
        </div>
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
          <p className="text-xs text-emerald-800 font-medium">Human Verified &amp; Published</p>
          <p className="text-2xl font-bold text-emerald-900 tabular-nums mt-1">
            {bankMetrics.examEligible}
          </p>
        </div>
        <div className="bg-violet-50/70 border border-violet-200 rounded-xl p-4">
          <p className="text-xs text-violet-900 font-medium">Pending AI Drafts</p>
          <p className="text-2xl font-bold text-violet-950 tabular-nums mt-1">
            {bankMetrics.aiDrafts}
          </p>
        </div>
        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4">
          <p className="text-xs text-amber-800 font-medium">Needs Expert Review</p>
          <p className="text-2xl font-bold text-amber-900 tabular-nums mt-1">
            {bankMetrics.needsReview}
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 col-span-2 lg:col-span-1">
          <p className="text-xs text-slate-600 font-medium">Draft / Unpublished</p>
          <p className="text-2xl font-bold text-slate-800 tabular-nums mt-1">{bankMetrics.drafts}</p>
        </div>
      </div>

      {/* Role & Access Control Gate + Live Persistence Diagnostic */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#0B1F3A] font-semibold">
            <Database className="w-4 h-4 text-teal-700 shrink-0" />
            <span>Firebase Auth &amp; Firestore Persistence Status</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
            <span>Project: {firebaseConfig.projectId}</span>
            <span>·</span>
            <span>DB: {firebaseConfig.firestoreDatabaseId}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-[11px] text-slate-500">Authentication State</p>
            <p className="font-semibold text-[#0B1F3A] mt-0.5">
              {!user
                ? 'Signed Out (Read-Only Guest Fallback)'
                : isBootstrappedAdmin
                  ? `Bootstrapped Admin (${user.email})`
                  : isAdmin
                    ? `Delegated Admin (${user.email})`
                    : `Trainee (${user.email}) — Write Restricted`}
            </p>
            {user && (
              <p className="font-mono text-[10px] text-slate-500 mt-0.5 truncate">
                UID: {user.uid} · Verified: {String(user.emailVerified)}
              </p>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-[11px] text-slate-500">Cloud Firestore `/questions` Docs</p>
            <p className="font-semibold text-[#0B1F3A] mt-0.5">
              {!user
                ? 'Sign in to query live Firestore'
                : questionBankError || firestoreSyncError
                  ? 'Firestore Read Error'
                  : firestoreSyncReady
                    ? `${bankMetrics.inFirestore} document(s) authoritative in Firestore`
                    : 'Connecting to Firestore...'}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Source Mode:{' '}
              <strong>
                {qbankSourceMode === 'firestore'
                  ? 'Cloud Firestore Authoritative'
                  : 'Legacy Rollback Mode'}
              </strong>
              {bankMetrics.unsyncedBaseline > 0
                ? ` · ${bankMetrics.unsyncedBaseline} baseline record(s) unsynced`
                : ' · All baseline records synced'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between gap-2">
            <div>
              <p className="text-[11px] text-slate-500">Seed Baseline to Cloud Firestore</p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Archival safety check only — existing Firestore questions and approvals are never overwritten.
              </p>
            </div>
            <button
              type="button"
              disabled={!isAdmin || seedingBaseline || bankMetrics.unsyncedBaseline === 0}
              onClick={handleSeedBaseline}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-40 w-fit"
            >
              {seedingBaseline
                ? 'Seeding Baseline...'
                : bankMetrics.unsyncedBaseline === 0 && user
                  ? 'All Baseline Records Synced'
                  : `Seed ${bankMetrics.unsyncedBaseline} Baseline Question(s)`}
            </button>
          </div>
        </div>

        {(questionBankError || firestoreSyncError) && (
          <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 flex flex-wrap items-center justify-between gap-2">
            <span>Firestore error: {questionBankError || firestoreSyncError}</span>
            <button
              type="button"
              onClick={() => void retryQuestionBankLoad()}
              className="px-2.5 py-1 text-xs font-semibold text-white bg-red-700 rounded hover:bg-red-800"
            >
              Retry Load
            </button>
          </div>
        )}
      </div>

      {!user ? (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#0B1F3A]">
              Administrator Sign-In Required for Editing &amp; Publishing
            </p>
            <p className="text-xs text-slate-600">
              Sign in with a verified administrator or specialist reviewer account to create, edit, approve, import, or delete questions in Firestore. Exports remain available read-only.
            </p>
          </div>
          <button
            type="button"
            onClick={signInWithGoogle}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] whitespace-nowrap"
          >
            Sign In with Google
          </button>
        </div>
      ) : !isAdmin ? (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
          <div>
            Signed in as <strong>{user.email}</strong> (Trainee Role · UID:{' '}
            <code className="font-mono text-[11px]">{user.uid}</code>). Read/export and documentation tools are enabled; Firestore write, approval, import, and deletion actions are blocked by both UI controls and Firestore security rules.
          </div>
        </div>
      ) : (
        <div className="bg-teal-50/70 border border-teal-200 rounded-xl px-4 py-3 text-xs text-teal-900 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0" />
            <span>
              <strong>
                {isBootstrappedAdmin ? 'Primary Bootstrapped Administrator' : 'Specialist Reviewer / Admin'}
              </strong>{' '}
              ({user.email}) — Full clinical verification, publication gating, and Firestore write permissions active.
            </span>
          </div>
          {!isBootstrappedAdmin && (
            <span className="text-[11px] text-teal-800">
              Note: Unpublished drafts created by other reviewers require the primary admin account to list globally.
            </span>
          )}
        </div>
      )}

      {isBootstrappedAdmin && user?.emailVerified && <FirestoreBackupSection />}

      {isAdmin && loadingFullBank && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 flex items-center gap-2">
          <RefreshCw className="w-3.5 h-3.5 text-teal-700 animate-spin shrink-0" />
          <span>Loading full server &amp; draft question directory on demand for administration...</span>
        </div>
      )}

      {statusMsg && (
        <div className="p-3.5 bg-teal-50 border border-teal-200 rounded-lg text-xs text-teal-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
          {errorMsg}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        {(
          [
            ['expansion-1000', '1,000-Question Expansion & QA'],
            ['questions', 'Question Authoring & Audit'],
            ['firestore-migration', 'Firestore Transfer & Reconciliation'],
            ['auto-updates', 'Automatic Evidence Updates'],
            ['ai-generator', 'AI Question Generator'],
            ['curriculum', 'Curriculum Governance'],
            ['import', 'Batch Import / Export (CSV & JSON)'],
            ['evidence', 'Add Guideline / Trial'],
            ['uploads', 'Upload Guideline PDFs'],
            ['reviewers', 'Reviewer Access'],
            ['guide', 'Database & Verification Guide'],
          ] as const
        ).map(([id, label]) => {
          const flaggedQuestionsCount = allQuestionsForAdmin.filter(
            (q) => q.verificationStatus === 'Requires Guideline Review'
          ).length;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                tab === id ? 'bg-white text-[#0B1F3A] shadow-xs' : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {id === 'firestore-migration' && <Database className="w-3.5 h-3.5 text-[#0B1F3A]" />}
              {id === 'auto-updates' && <RefreshCw className="w-3.5 h-3.5 text-teal-700" />}
              {id === 'ai-generator' && <Sparkles className="w-3.5 h-3.5 text-violet-700" />}
              {label}
              {id === 'auto-updates' && flaggedQuestionsCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-rose-100 text-rose-900 tabular-nums">
                  {flaggedQuestionsCount}
                </span>
              )}
              {id === 'ai-generator' && bankMetrics.aiDrafts > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-violet-100 text-violet-900 tabular-nums">
                  {bankMetrics.aiDrafts}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB -1: 1,000-QUESTION EXPANSION DASHBOARD & SPECIALIST APPROVAL QUEUE */}
      {tab === 'expansion-1000' && (
        <QuestionExpansionDashboard
          onOpenQuestionInEditor={(q) => {
            loadQuestionIntoEditor(q);
            setTab('questions');
          }}
        />
      )}

      {tab === 'firestore-migration' && <FirestoreMigrationSection />}

      {/* TAB 0: AUTOMATIC EVIDENCE UPDATES & SURVEILLANCE ENGINE */}
      {tab === 'auto-updates' && (
        <AutomaticEvidenceUpdatesPanel
          onOpenQuestionInEditor={(q) => {
            loadQuestionIntoEditor(q);
            setTab('questions');
          }}
        />
      )}

      {tab === 'curriculum' && <StandaloneCurriculumAdminGovernancePanel />}

      {/* TAB 1: QUESTION AUTHORING, REVIEW & DIRECTORY */}
      {tab === 'questions' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* 11-Part Authoring & Audit Form */}
          <form
            ref={editorTopRef}
            onSubmit={(e) => handleSaveQuestion(e)}
            className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-semibold text-[#0B1F3A]">
                  {editingId
                    ? `Editing Question (${editingId})`
                    : 'Author New 11-Part Best-of-Five Question'}
                </h2>
                <p className="text-xs text-slate-500">
                  Only questions marked <strong>Verified &amp; Approved</strong> and <strong>Published</strong> enter formal timed mock examinations.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={loadSampleAuditQuestion}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  Load Sample Audit Question
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetEditor}
                    className="px-2.5 py-1.5 text-xs font-medium text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-50"
                  >
                    New Question
                  </button>
                )}
              </div>
            </div>

            {/* Governance Metadata */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
              <p className="text-xs font-semibold text-[#0B1F3A]">
                Taxonomy &amp; Clinical Governance
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="font-medium text-slate-700">Question ID (Optional)</span>
                  <input
                    type="text"
                    value={editingId}
                    onChange={(e) => setEditingId(e.target.value)}
                    placeholder="Auto-generated if blank (e.g., q_aki_03)"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="font-medium text-slate-700">Subtopic</span>
                  <input
                    type="text"
                    value={qSubtopic}
                    onChange={(e) => setQSubtopic(e.target.value)}
                    placeholder="e.g., Hepatorenal syndrome-AKI (2024 ADQI-ICA)"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="font-medium text-slate-700">ESENeph Topic</span>
                  <select
                    value={qTopic}
                    onChange={(e) => setQTopic(e.target.value as ESENephTopic)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  >
                    {ESENEPH_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 text-xs">
                  <span className="font-medium text-slate-700">Difficulty</span>
                  <select
                    value={qDifficulty}
                    onChange={(e) => setQDifficulty(e.target.value as QuestionDifficulty)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  >
                    <option value="Basic">Basic</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert / Consultant">Expert / Consultant</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs">
                  <span className="font-medium text-slate-700">Verification Status</span>
                  <select
                    value={qVerificationStatus}
                    onChange={(e) =>
                      setQVerificationStatus(e.target.value as QuestionVerificationStatus)
                    }
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  >
                    <option value="Verified & Approved">Human Verified &amp; Approved</option>
                    <option value="Requires Guideline Review">Requires Guideline Review</option>
                    <option value="Pending Medical Verification">Pending Medical Verification</option>
                    <option value="AI-Generated Draft">AI-Generated Draft</option>
                    <option value="Needs Expert Review">Needs Expert Review</option>
                    <option value="Draft / Unverified">Draft / Unverified</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                <label className="space-y-1 text-xs">
                  <span className="font-medium text-slate-700">Last Reviewed Date</span>
                  <input
                    type="date"
                    value={qLastReviewedDate}
                    onChange={(e) => setQLastReviewedDate(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                  />
                </label>
                <label className="space-y-1 text-xs">
                  <span className="font-medium text-slate-700">
                    Reviewed By (Verified Auth Identity)
                  </span>
                  <input
                    type="text"
                    readOnly
                    value={user?.email || user?.uid || qReviewedBy || 'Authenticated session required'}
                    title="Reviewer identity is stamped automatically from your verified Firebase Authentication account."
                    className="w-full px-3 py-1.5 bg-slate-100 border border-slate-300 rounded-lg text-xs text-slate-700 font-mono cursor-not-allowed"
                  />
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-[#0B1F3A] py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={qPublished}
                    onChange={(e) => setQPublished(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  Published to Learners
                </label>
              </div>

              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700">Audit / Verification Notes</span>
                <input
                  type="text"
                  value={qReviewNotes}
                  onChange={(e) => setQReviewNotes(e.target.value)}
                  placeholder="Flag unresolved citations, trial uncertainty, or guideline update notes..."
                  className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </label>
            </div>

            {/* 1. Clinical Vignette */}
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-slate-700">1. Clinical Vignette Stem</span>
              <textarea
                required
                rows={4}
                value={qStem}
                onChange={(e) => setQStem(e.target.value)}
                placeholder="Enter age, clinical presentation, comorbidities, examination, investigations, and single-best-answer lead-in..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </label>

            {/* Structured Labs Table */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700">
                  Structured Laboratory Results (Optional)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQLabs((prev) => [
                      ...prev,
                      { parameter: '', value: '', referenceRange: '', flag: 'Normal' },
                    ])
                  }
                  className="text-xs font-medium text-teal-700 hover:underline inline-flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Lab Row
                </button>
              </div>
              {qLabs.map((lab, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={lab.parameter}
                    onChange={(e) => {
                      const next = [...qLabs];
                      next[idx] = { ...next[idx], parameter: e.target.value };
                      setQLabs(next);
                    }}
                    placeholder="Parameter"
                    className="col-span-4 px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                  <input
                    type="text"
                    value={lab.value}
                    onChange={(e) => {
                      const next = [...qLabs];
                      next[idx] = { ...next[idx], value: e.target.value };
                      setQLabs(next);
                    }}
                    placeholder="Value"
                    className="col-span-3 px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs font-mono"
                  />
                  <input
                    type="text"
                    value={lab.referenceRange}
                    onChange={(e) => {
                      const next = [...qLabs];
                      next[idx] = { ...next[idx], referenceRange: e.target.value };
                      setQLabs(next);
                    }}
                    placeholder="Reference"
                    className="col-span-3 px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs"
                  />
                  <div className="col-span-2 flex items-center gap-1">
                    <select
                      value={lab.flag || 'Normal'}
                      onChange={(e) => {
                        const next = [...qLabs];
                        next[idx] = {
                          ...next[idx],
                          flag: e.target.value as LabValue['flag'],
                        };
                        setQLabs(next);
                      }}
                      className="w-full px-1.5 py-1.5 border border-slate-300 rounded-lg text-[11px]"
                    >
                      <option value="Normal">Normal</option>
                      <option value="High">High</option>
                      <option value="Low">Low</option>
                      <option value="Critical">Critical</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => setQLabs((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label="Remove lab row"
                      className="text-slate-400 hover:text-red-600 p-1"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 2 & 3 & 5. Five Options + Correct Index + Option-by-Option Breakdowns */}
            <div className="space-y-3">
              <span className="block text-xs font-medium text-slate-700">
                2–5. Five Options (A–E), Single Best Answer &amp; Explanation of Every Option
              </span>
              {(['A', 'B', 'C', 'D', 'E'] as const).map((letter, idx) => (
                <div key={letter} className="p-3 bg-slate-50/70 border border-slate-200 rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correctIdx"
                      checked={correctIdx === idx}
                      onChange={() => setCorrectIdx(idx as 0 | 1 | 2 | 3 | 4)}
                      aria-label={`Mark option ${letter} as correct`}
                    />
                    <span className="font-mono text-xs font-semibold text-[#0B1F3A] w-5">
                      {letter}.
                    </span>
                    <input
                      required
                      type="text"
                      value={options[idx]}
                      onChange={(e) => {
                        const next = [...options] as [string, string, string, string, string];
                        next[idx] = e.target.value;
                        setOptions(next);
                      }}
                      placeholder={`Option ${letter} text${correctIdx === idx ? ' (Correct Answer)' : ''}`}
                      className="flex-1 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={optionBreakdowns[idx]}
                    onChange={(e) => {
                      const next = [...optionBreakdowns] as [
                        string,
                        string,
                        string,
                        string,
                        string,
                      ];
                      next[idx] = e.target.value;
                      setOptionBreakdowns(next);
                    }}
                    placeholder={`Why Option ${letter} is ${correctIdx === idx ? 'correct' : 'incorrect'}...`}
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700"
                  />
                </div>
              ))}
            </div>

            {/* 4, 6, 7. Detailed Rationale, Pathophysiology, Clinical Reasoning */}
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-slate-700">4. Detailed Explanation / Correct Rationale</span>
              <textarea
                required
                rows={3}
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700">6. Relevant Pathophysiology</span>
                <textarea
                  rows={3}
                  value={pathophys}
                  onChange={(e) => setPathophys(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700">7. Clinical Reasoning</span>
                <textarea
                  rows={3}
                  value={clinicalReasoning}
                  onChange={(e) => setClinicalReasoning(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </label>
            </div>

            {/* 8 & 9. Guideline Recommendations & Supporting Trials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700">8a. KDIGO Recommendation (Final Published)</span>
                <textarea
                  rows={2}
                  value={kdigoRec}
                  onChange={(e) => setKdigoRec(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700">8b. European &amp; American Guidelines</span>
                <textarea
                  rows={2}
                  value={euroAmGuidelines}
                  onChange={(e) => setEuroAmGuidelines(e.target.value)}
                  placeholder="ERA, ERBP, UKKA, EASL, KDOQI, ACC/AHA..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs">
              <span className="font-medium text-slate-700">9. Supporting Clinical Trials</span>
              <textarea
                rows={2}
                value={supportingTrials}
                onChange={(e) => setSupportingTrials(e.target.value)}
                placeholder="Key peer-reviewed RCTs / consensus evidence supporting this decision..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
            </label>

            {/* Indexed Guideline & Trial Reference Arrays */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700">
                  Indexed Guideline Citations (One per line)
                </span>
                <textarea
                  rows={2}
                  value={guidelineRefsText}
                  onChange={(e) => setGuidelineRefsText(e.target.value)}
                  placeholder="KDIGO 2024 CKD Evaluation & Management&#10;EASL-ADQI-ICA 2024 AKI/HRS Consensus"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700">
                  Indexed Clinical Trial Citations (One per line)
                </span>
                <textarea
                  rows={2}
                  value={trialRefsText}
                  onChange={(e) => setTrialRefsText(e.target.value)}
                  placeholder="CONFIRM (NEJM 2021)&#10;DAPA-CKD (NEJM 2020)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </label>
            </div>

            {/* 10. Exam Pearls & Take-Home */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700">10a. Examination Pearls (One per line)</span>
                <textarea
                  rows={2}
                  value={examPearlsText}
                  onChange={(e) => setExamPearlsText(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700">10b. Take-Home Message</span>
                <textarea
                  required
                  rows={2}
                  value={takeHome}
                  onChange={(e) => setTakeHome(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
                />
              </label>
            </div>

            {/* 11. Verifiable References + PubMed Lookup */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700">
                  11. Verifiable References (PubMed PMID / DOI)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setReferences((prev) => [
                      ...prev,
                      { citation: '', year: '2025', doiOrPmid: '', url: '' },
                    ])
                  }
                  className="text-xs font-medium text-teal-700 hover:underline inline-flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Reference
                </button>
              </div>
              {references.map((ref, idx) => (
                <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                    <input
                      type="text"
                      value={ref.citation}
                      onChange={(e) => {
                        const next = [...references];
                        next[idx] = { ...next[idx], citation: e.target.value };
                        setReferences(next);
                      }}
                      placeholder="Author/Society, Journal, Year"
                      className="sm:col-span-3 px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                    <input
                      type="text"
                      value={ref.year}
                      onChange={(e) => {
                        const next = [...references];
                        next[idx] = { ...next[idx], year: e.target.value };
                        setReferences(next);
                      }}
                      placeholder="Year"
                      className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      value={ref.doiOrPmid}
                      onChange={(e) => {
                        const next = [...references];
                        next[idx] = { ...next[idx], doiOrPmid: e.target.value };
                        setReferences(next);
                      }}
                      placeholder="PMID: 12345678 or DOI"
                      className="sm:col-span-5 px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                    />
                    <input
                      type="url"
                      value={ref.url}
                      onChange={(e) => {
                        const next = [...references];
                        next[idx] = { ...next[idx], url: e.target.value };
                        setReferences(next);
                      }}
                      placeholder="https://pubmed.ncbi.nlm.nih.gov/..."
                      className="sm:col-span-4 px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                    <div className="sm:col-span-3 flex items-center justify-end gap-2">
                      <a
                        href={buildPubMedLookupUrl(ref.doiOrPmid, ref.citation)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-700 hover:underline whitespace-nowrap"
                      >
                        Verify PubMed <ExternalLink className="w-3 h-3" />
                      </a>
                      {references.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setReferences((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label="Remove reference"
                          className="text-slate-400 hover:text-red-600 p-1"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {editingBaseQuestion?.approvalHistory && editingBaseQuestion.approvalHistory.length > 0 && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1.5 text-[11px]">
                <p className="font-semibold text-[#0B1F3A]">
                  Specialist Review &amp; Approval History ({editingBaseQuestion.approvalHistory.length})
                </p>
                <ul className="space-y-1 max-h-36 overflow-y-auto">
                  {editingBaseQuestion.approvalHistory.map((h, hIdx) => (
                    <li key={hIdx} className="text-slate-700">
                      <strong>{h.action}</strong> by <span className="font-mono">{h.actorEmail}</span>{' '}
                      · <span className="font-mono">{h.timestampIso.slice(0, 16).replace('T', ' ')}</span>{' '}
                      — {h.notes}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="submit"
                disabled={!isAdmin || savingQuestion}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
              >
                <Plus className="w-3.5 h-3.5" />
                {savingQuestion ? 'Saving...' : 'Save Edits (Transaction)'}
              </button>
              <button
                type="button"
                disabled={!isAdmin || savingQuestion}
                onClick={(e) => handleSaveQuestion(e, 'approve')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-40"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Verify Accuracy &amp; Approve for Exams
              </button>
              <button
                type="button"
                disabled={!isAdmin || savingQuestion}
                onClick={(e) => handleSaveQuestion(e, 'return_for_revision')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-300 rounded-lg hover:bg-amber-100 disabled:opacity-40"
              >
                Return for Revision
              </button>
              <button
                type="button"
                disabled={!isAdmin || savingQuestion}
                onClick={(e) => handleSaveQuestion(e, 'reject')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 disabled:opacity-40"
              >
                <X className="w-3.5 h-3.5" />
                Reject &amp; Hold
              </button>
            </div>
          </form>

          {/* Searchable, Filterable Question Directory */}
          <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#0B1F3A]">
                  Question Bank Directory ({filteredQuestions.length} / {allQuestionsForAdmin.length})
                </h3>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by ID, subtopic, clinical vignette, or review notes..."
                  className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) =>
                    setFilterStatus(
                      e.target.value as 'ALL' | QuestionVerificationStatus | 'UNPUBLISHED'
                    )
                  }
                  className="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs"
                >
                  <option value="ALL">All Verification States</option>
                  <option value="Verified & Approved">Human Verified &amp; Approved</option>
                  <option value="Requires Guideline Review">Requires Guideline Review</option>
                  <option value="Pending Medical Verification">Pending Medical Verification</option>
                  <option value="AI-Generated Draft">AI-Generated Draft</option>
                  <option value="Needs Expert Review">Needs Expert Review</option>
                  <option value="Draft / Unverified">Draft / Unverified</option>
                  <option value="UNPUBLISHED">Unpublished / Hidden</option>
                </select>

                <select
                  value={filterTopic}
                  onChange={(e) => setFilterTopic(e.target.value as ESENephTopic | 'ALL')}
                  className="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs"
                >
                  <option value="ALL">All 26 ESENeph Topics</option>
                  {ESENEPH_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="divide-y divide-slate-100 max-h-[820px] overflow-y-auto pr-1">
              {filteredQuestions.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">
                  No questions match the selected governance or topic filters.
                </p>
              ) : (
                filteredQuestions.map((q) => {
                  const status = q.verificationStatus || 'Needs Expert Review';
                  const displayLabel = getQuestionVerificationLabel(q);
                  const isPublished = q.published !== false;
                  const examOk = isQuestionExamEligible(q);
                  return (
                    <div key={q.id} className="py-3 space-y-2 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] text-slate-500">{q.id}</span>
                            <span
                              className={`px-2 py-0.5 text-[10px] font-semibold rounded border ${STATUS_BADGE[status]}`}
                            >
                              {displayLabel}
                            </span>
                            {q.isAiGenerated && (
                              <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-violet-100 text-violet-900">
                                AI Drafted
                              </span>
                            )}
                            {q.qualityReport && (
                              <span
                                className={`px-1.5 py-0.5 text-[10px] font-medium rounded border ${
                                  q.qualityReport.errors.length > 0
                                    ? 'bg-red-50 text-red-800 border-red-200'
                                    : q.qualityReport.warnings.length > 0
                                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                                      : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                }`}
                              >
                                QC {q.qualityReport.passedCount}/{q.qualityReport.totalChecks}
                              </span>
                            )}
                            {!isPublished && (
                              <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-100 text-rose-900 border border-rose-200">
                                DRAFT — NOT MEDICALLY VERIFIED
                              </span>
                            )}
                            {examOk && (
                              <span className="px-1.5 py-0.5 text-[10px] font-medium text-teal-800 bg-teal-50 rounded">
                                Exam Eligible
                              </span>
                            )}
                            <span
                              className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${
                                firestoreIdSet.has(q.id)
                                  ? 'bg-sky-50 text-sky-800 border border-sky-200'
                                  : 'bg-slate-100 text-slate-600 border border-slate-200'
                              }`}
                            >
                              {firestoreIdSet.has(q.id) ? 'In Firestore' : 'Code Baseline Only'}
                            </span>
                          </div>
                          <p className="font-semibold text-[#0B1F3A] line-clamp-1">
                            {q.topic}
                            {q.subtopic && q.subtopic !== q.topic ? ` · ${q.subtopic}` : ''}
                          </p>
                          <p className="text-slate-600 line-clamp-2">{q.stem}</p>
                          {stripQuestionCurriculumTag(q.reviewNotes) && (
                            <p className="text-[11px] text-amber-800 bg-amber-50/70 px-2 py-1 rounded">
                              Review Note: {stripQuestionCurriculumTag(q.reviewNotes)}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="text-[11px] text-slate-400">
                          Reviewed: {q.lastReviewedDate || 'Unspecified'}
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => loadQuestionIntoEditor(q)}
                            className="text-teal-700 hover:underline font-medium"
                          >
                            Edit
                          </button>
                          {isAdmin && status !== 'Verified & Approved' && (
                            <button
                              type="button"
                              onClick={() => handleQuickApproveAndPublish(q)}
                              className="text-emerald-700 hover:underline font-medium"
                            >
                              Verify &amp; Approve
                            </button>
                          )}
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => handleTogglePublished(q)}
                              title={isPublished ? 'Hide from learners' : 'Publish to learners'}
                              className="text-slate-600 hover:text-[#0B1F3A] inline-flex items-center gap-1"
                            >
                              {isPublished ? (
                                <>
                                  <EyeOff className="w-3 h-3" /> Unpublish
                                </>
                              ) : (
                                <>
                                  <Eye className="w-3 h-3" /> Publish
                                </>
                              )}
                            </button>
                          )}
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(q)}
                              aria-label={`Delete ${q.id}`}
                              className="text-red-600 hover:text-red-800 inline-flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" /> Delete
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
      )}

      {/* TAB 1B: AI QUESTION GENERATOR & HUMAN REVIEW QUEUE */}
      {tab === 'ai-generator' && (
        <AiQuestionGeneratorPanel
          onOpenInFullEditor={loadQuestionIntoEditor}
          onRequestDelete={(q) => setDeleteTarget(q)}
          onStatusMessage={setStatusMsg}
          onErrorMessage={setErrorMsg}
        />
      )}

      {/* TAB 2: BATCH IMPORT / EXPORT / BACKUP (CSV & JSON) */}
      {tab === 'import' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              Batch Import Questions (CSV or JSON)
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upload a <code>.csv</code> or <code>.json</code> file or paste structured rows below. Imported questions are validated against the ESENeph schema and defaulted to unverified/draft governance until specialist review is completed.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-slate-700">Input Format</span>
                <select
                  value={importFormat}
                  onChange={(e) => setImportFormat(e.target.value as 'auto' | 'json' | 'csv')}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                >
                  <option value="auto">Auto-detect (JSON / CSV)</option>
                  <option value="csv">CSV</option>
                  <option value="json">JSON Array</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">Default Verification Status</span>
                <select
                  value={importDefaultStatus}
                  onChange={(e) =>
                    setImportDefaultStatus(e.target.value as QuestionVerificationStatus)
                  }
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                >
                  <option value="Needs Expert Review">Needs Expert Review</option>
                  <option value="Draft / Unverified">Draft / Unverified</option>
                  <option value="Verified & Approved">Verified &amp; Approved</option>
                </select>
              </label>

              <label className="inline-flex items-center gap-2 font-medium text-[#0B1F3A] self-end py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={importHoldAsDraft}
                  onChange={(e) => setImportHoldAsDraft(e.target.checked)}
                  className="rounded border-slate-300"
                />
                Hold as Unpublished Drafts
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer">
                <FileUp className="w-3.5 h-3.5 text-teal-700" />
                Choose .CSV or .JSON File
                <input
                  type="file"
                  accept=".csv,.json"
                  onChange={(e) => handleImportFileSelected(e.target.files?.[0] ?? null)}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    exportQuestionsToCsv(allQuestionsForAdmin.slice(0, 1)),
                    'eseph_question_import_template.csv',
                    'text/csv;charset=utf-8'
                  )
                }
                className="text-xs font-medium text-teal-700 hover:underline"
              >
                Download Sample CSV Template
              </button>
            </div>

            <textarea
              rows={9}
              value={importText}
              onChange={(e) => {
                setImportText(e.target.value);
                setImportPreview(null);
              }}
              placeholder="Paste CSV rows (starting with header row id,topic,subtopic,...,stem,optionA,...,optionE,correctOption) OR a JSON array..."
              className="w-full p-3 border border-slate-300 rounded-lg font-mono text-xs"
            />

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!importText.trim()}
                onClick={handlePreviewImport}
                className="px-4 py-2 text-xs font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
              >
                Validate &amp; Preview Import
              </button>
              {importPreview && importPreview.length > 0 && (
                <button
                  type="button"
                  disabled={!isAdmin || importing}
                  onClick={handleCommitImport}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
                >
                  {importing
                    ? 'Committing to Firestore...'
                    : `Commit ${importPreview.length} Question(s) to Firestore`}
                </button>
              )}
            </div>

            {importPreview && (
              <div className="border border-slate-200 rounded-lg p-4 space-y-2 max-h-64 overflow-y-auto bg-slate-50/60">
                <p className="text-xs font-semibold text-[#0B1F3A]">
                  Validated Preview ({importPreview.length} items)
                </p>
                <div className="divide-y divide-slate-200">
                  {importPreview.map((item) => (
                    <div key={item.id} className="py-2 text-xs flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-mono text-slate-500 mr-2">{item.id}</span>
                        <span className="font-medium text-[#0B1F3A]">{item.topic}</span>
                        <p className="text-slate-600 line-clamp-1">{item.stem}</p>
                      </div>
                      <span className="text-[11px] font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded shrink-0">
                        {item.verificationStatus} · {item.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">Full Bank Backup &amp; Export</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Export all {allQuestionsForAdmin.length} questions (including Firestore additions, verified edits, and unpublished drafts) for offline clinical committee review or archival.
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    JSON.stringify(allQuestionsForAdmin, null, 2),
                    `nephrology_masterclass_backup_${new Date().toISOString().slice(0, 10)}.json`,
                    'application/json'
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
              >
                <Download className="w-3.5 h-3.5" />
                Download Full JSON Backup
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    exportQuestionsToCsv(allQuestionsForAdmin),
                    `nephrology_masterclass_backup_${new Date().toISOString().slice(0, 10)}.csv`,
                    'text/csv;charset=utf-8'
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                <Download className="w-3.5 h-3.5" />
                Download Full CSV Spreadsheet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ADD GUIDELINE OR TRIAL */}
      {tab === 'evidence' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={handleSaveGuideline}
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
          >
            <h2 className="text-base font-semibold text-[#0B1F3A]">Add Clinical Guideline</h2>
            <input
              required
              type="text"
              value={gTitle}
              onChange={(e) => setGTitle(e.target.value)}
              placeholder="Guideline full title"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                type="text"
                value={gOrg}
                onChange={(e) => setGOrg(e.target.value)}
                placeholder="Organization (KDIGO, ERA, UKKA...)"
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <select
                value={gRegion}
                onChange={(e) =>
                  setGRegion(e.target.value as 'International' | 'European' | 'American')
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              >
                <option value="International">International</option>
                <option value="European">European</option>
                <option value="American">American</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input
                required
                type="text"
                value={gDomain}
                onChange={(e) => setGDomain(e.target.value)}
                placeholder="Domain"
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <input
                required
                type="text"
                value={gYear}
                onChange={(e) => setGYear(e.target.value)}
                placeholder="Year"
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
              />
              <select
                value={gStatus}
                onChange={(e) =>
                  setGStatus(e.target.value as 'Final Published' | 'Draft / Consultation')
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              >
                <option value="Final Published">Final Published</option>
                <option value="Draft / Consultation">Draft / Consultation</option>
              </select>
            </div>
            <textarea
              required
              rows={3}
              value={gSummary}
              onChange={(e) => setGSummary(e.target.value)}
              placeholder="Key verified recommendations & grades..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <input
              type="url"
              value={gUrl}
              onChange={(e) => setGUrl(e.target.value)}
              placeholder="Official source URL"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <button
              type="submit"
              disabled={!isAdmin}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
            >
              Publish Guideline
            </button>
          </form>

          <form
            onSubmit={handleSaveTrial}
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
          >
            <h2 className="text-base font-semibold text-[#0B1F3A]">Add Clinical Trial</h2>
            <div className="grid grid-cols-3 gap-2">
              <input
                required
                type="text"
                value={tName}
                onChange={(e) => setTName(e.target.value)}
                placeholder="Study Acronym"
                className="col-span-2 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <input
                required
                type="text"
                value={tYear}
                onChange={(e) => setTYear(e.target.value)}
                placeholder="Year"
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                type="text"
                value={tJournal}
                onChange={(e) => setTJournal(e.target.value)}
                placeholder="Journal"
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <select
                value={tStatus}
                onChange={(e) =>
                  setTStatus(
                    e.target.value as 'Peer-Reviewed Published' | 'Conference Abstract / Ongoing'
                  )
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              >
                <option value="Peer-Reviewed Published">Peer-Reviewed Published</option>
                <option value="Conference Abstract / Ongoing">Conference Abstract / Ongoing</option>
              </select>
            </div>
            <input
              required
              type="text"
              value={tDomain}
              onChange={(e) => setTDomain(e.target.value)}
              placeholder="Clinical Domain"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <textarea
              required
              rows={3}
              value={tSummary}
              onChange={(e) => setTSummary(e.target.value)}
              placeholder="Design, primary results, HR/CI, and clinical practice impact..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={tDoi}
                onChange={(e) => setTDoi(e.target.value)}
                placeholder="DOI or PMID"
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono"
              />
              <input
                type="url"
                value={tUrl}
                onChange={(e) => setTUrl(e.target.value)}
                placeholder="PubMed / DOI URL"
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={!isAdmin}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
            >
              Publish Clinical Trial
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: UPLOAD GUIDELINE PDFs */}
      {tab === 'uploads' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleUploadDocument}
            className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
          >
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              Upload Guideline PDF or Research Document
            </h2>
            <p className="text-xs text-slate-600">
              Upload verified KDIGO, ERA, UKKA, or peer-reviewed PDFs (up to 25 MB) so trainees can open them directly within the Evidence Library.
            </p>
            <input
              required
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              placeholder="Document Title (e.g., KDIGO 2025 ADPKD Guideline Full PDF)"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <div className="grid grid-cols-3 gap-2">
              <select
                value={docCategory}
                onChange={(e) =>
                  setDocCategory(
                    e.target.value as 'Guideline PDF' | 'Research Paper' | 'Consensus Statement'
                  )
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-xs"
              >
                <option value="Guideline PDF">Guideline PDF</option>
                <option value="Research Paper">Research Paper</option>
                <option value="Consensus Statement">Consensus Statement</option>
              </select>
              <input
                required
                type="text"
                value={docOrg}
                onChange={(e) => setDocOrg(e.target.value)}
                placeholder="Organization"
                className="px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
              <input
                required
                type="text"
                value={docPubDate}
                onChange={(e) => setDocPubDate(e.target.value)}
                placeholder="YYYY-MM"
                className="px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono"
              />
            </div>
            <textarea
              rows={2}
              value={docNotes}
              onChange={(e) => setDocNotes(e.target.value)}
              placeholder="Revision notes or DOI/PMID reference..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <label className="block border border-dashed border-slate-300 rounded-lg p-4 text-center cursor-pointer hover:bg-slate-50">
              <FileUp className="w-5 h-5 text-teal-700 mx-auto mb-1" />
              <span className="text-xs font-medium text-[#0B1F3A]">
                {selectedFile ? selectedFile.name : 'Choose PDF, TXT, MD, CSV, or JSON file'}
              </span>
              <input
                type="file"
                accept=".pdf,.txt,.md,.csv,.json"
                onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
                className="hidden"
              />
            </label>
            <button
              type="submit"
              disabled={!isAdmin || uploading}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
            >
              {uploading ? 'Uploading...' : 'Upload & Publish Document'}
            </button>
          </form>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Published Evidence Documents ({uploadedDocuments.length})
            </h3>
            {uploadedDocuments.length === 0 ? (
              <p className="text-xs text-slate-500">No documents uploaded yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {uploadedDocuments.map((d) => (
                  <div key={d.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <p className="font-semibold text-[#0B1F3A] truncate">{d.title}</p>
                      <p className="text-slate-500">
                        {d.category} · {d.organization} · {d.publicationDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <a
                        href={d.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-700 hover:underline font-medium"
                      >
                        Open
                      </a>
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => deleteUploadedDocument(d.id)}
                          aria-label="Delete document"
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: REVIEWER ACCESS CONTROL (/admins) */}
      {tab === 'reviewers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddReviewer}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
          >
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              Delegate Consultant Reviewer Access
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Only the primary bootstrapped administrator can add or revoke delegated specialist reviewers in Firestore <code>/admins/{'{uid}'}</code>. Delegated admins can verify questions, edit items, and manage guidelines.
            </p>
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-slate-700">Firebase User UID</span>
              <input
                required
                type="text"
                value={reviewerUid}
                onChange={(e) => setReviewerUid(e.target.value)}
                placeholder="Paste user Firebase UID"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-mono"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-medium text-slate-700">Reviewer Email</span>
              <input
                required
                type="email"
                value={reviewerEmail}
                onChange={(e) => setReviewerEmail(e.target.value)}
                placeholder="consultant@hospital.org"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
            </label>
            <button
              type="submit"
              disabled={!isBootstrappedAdmin}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Grant Reviewer Access
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Authorized Specialist Reviewers ({adminRecords.length})
            </h3>
            {!isBootstrappedAdmin ? (
              <p className="text-xs text-slate-500">
                Sign in with the primary administrator account to view and manage delegated reviewer records.
              </p>
            ) : adminRecords.length === 0 ? (
              <p className="text-xs text-slate-500">
                No delegated reviewers configured yet. Only the primary administrator currently holds write privileges.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {adminRecords.map((rec) => (
                  <div key={rec.uid} className="py-3 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-semibold text-[#0B1F3A]">{rec.email}</p>
                      <p className="font-mono text-[11px] text-slate-500">UID: {rec.uid}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAdminReviewer(rec.uid)}
                      className="text-red-600 hover:underline font-medium"
                    >
                      Revoke
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 6: DATABASE ARCHITECTURE & VERIFICATION GUIDE */}
      {tab === 'guide' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-base font-semibold text-[#0B1F3A]">
            Database Architecture, Persistence &amp; Clinical Verification Workflow
          </h2>
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              1. Persistence Architecture (Firestore vs Static Baseline &amp; Browser LocalStorage)
            </h3>
            <p>
              Browser <code>localStorage</code> and static TypeScript files alone cannot provide shared multi-device authoring, role-based review governance, or live question publication. In this architecture, the 30 curated baseline ESENeph questions serve as an audited fallback, while all administrator-authored items, edits, verification status updates, guidelines, trials, and uploaded document metadata persist centrally in Cloud Firestore (<code>/questions</code>, <code>/admins</code>, <code>/guidelines</code>, <code>/trials</code>, <code>/uploadedDocuments</code>). Guest trainee attempts fall back to <code>localStorage</code> until Google sign-in syncs progress to <code>/users/{'{uid}'}/attempts</code> and <code>/users/{'{uid}'}/examSessions</code>.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              2. Verification Gating for Timed Mock Examinations
            </h3>
            <p>
              Only questions with <code>verificationStatus === &quot;Verified &amp; Approved&quot;</code> and <code>published !== false</code> are eligible to populate formal ESENeph timed mock examinations. Any question with unresolved guideline ambiguity or unverified trial citations is flagged <code>Needs Expert Review</code> (for example, <code>q_mbd_01</code> and <code>q_glom_02</code> in the current bank) and remains excluded from formal mocks until approved.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              3. Exporting, Batch Importing &amp; Publishing
            </h3>
            <p>
              Use <strong>Batch Import / Export (CSV &amp; JSON)</strong> to prepare external peer-review spreadsheets or restore backups. Imported questions default to <code>Needs Expert Review</code> and <code>published: false</code> until audited against PubMed and official KDIGO/ERA/UKKA/KDOQI documents.
            </p>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-red-50 text-red-700 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 id="delete-modal-title" className="text-sm font-bold text-[#0B1F3A]">
                  Confirm Question Deletion ({deleteTarget.id})
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {BASELINE_IDS.has(deleteTarget.id)
                    ? 'This question belongs to the curated 30-item baseline. Deleting its Firestore document removes any custom edits/overrides and reverts to the baseline entry. To hide it from learners and mock exams instead, choose Archive / Unpublish.'
                    : 'This will permanently delete this custom question from Cloud Firestore. This action cannot be undone.'}
                </p>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-700 line-clamp-3">
              {deleteTarget.stem}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                Cancel
              </button>
              {BASELINE_IDS.has(deleteTarget.id) && (
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleUnpublishInsteadOfDelete}
                  className="px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-100 rounded-lg hover:bg-amber-200"
                >
                  Unpublish Instead
                </button>
              )}
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {deleting
                  ? 'Deleting...'
                  : BASELINE_IDS.has(deleteTarget.id)
                    ? 'Remove Firestore Override'
                    : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
