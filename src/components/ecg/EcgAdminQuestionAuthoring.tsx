import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FilePlus2,
  Loader2,
  MapPin,
  RefreshCw,
  Ruler,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../../data/cardiologyGuidelinesRegistry';
import {
  CARDIOLOGY_DIFFICULTIES,
  type CardiologyQuestionDifficulty,
} from '../../types/cardiology';
import {
  ECG_ANNOTATION_CATEGORY_LABELS,
  ECG_QUESTION_DOMAIN_LABELS,
  ECG_SIMULATED_SCENARIO_DISCLOSURE,
  STANDARD_ECG_LEADS,
  type CardiologyEcgCaseRecord,
  type CardiologyEcgQuestionRecord,
  type EcgAdminCatalogRecord,
  type EcgAnnotation,
  type EcgAnnotationCategory,
  type EcgCaliperResult,
  type EcgDraftCompletenessStatus,
  type EcgLeadName,
  type EcgQuestionDomain,
  type EcgWaveformPayload,
} from '../../types/ecg';
import { ECG_MEASUREMENT_PARAMETER_POLICIES } from '../../utils/ecgMeasurementChallenge';
import {
  applyEcgQuestionGovernanceTransition,
  ensureEcgCaseExistsInFirestore,
  fetchAllAdminEcgCasesFromFirestore,
  fetchAllAdminEcgQuestionsFromFirestore,
  saveEcgQuestionDraftToFirestore,
  updateEcgCaseAnnotationsAndWorkflow,
  type EcgQuestionGovernanceAction,
} from '../../utils/ecgQuestionBankFirestore';
import {
  mergeAuthoritativeFirestoreEcgState,
  validateEcgQuestionForPublication,
  type LinkedEcgCasePublishContext,
} from '../../utils/ecgQuestionGovernance';
import { loadExternalEcgWaveform } from '../../utils/ecgWaveformLoader';
import { EcgAdminExamReadinessPanel } from './EcgAdminExamReadinessPanel';
import { InteractiveEcgViewer } from './InteractiveEcgViewer';

type StudioSubTab = 'readiness' | 'catalog' | 'annotations' | 'measurements' | 'authoring';

const ANNOTATION_CATEGORIES = Object.keys(
  ECG_ANNOTATION_CATEGORY_LABELS
) as EcgAnnotationCategory[];

export const EcgAdminQuestionAuthoring: React.FC = () => {
  const { user, theme } = useCardiology();
  const isDark = theme === 'dark';
  const [subTab, setSubTab] = useState<StudioSubTab>('readiness');

  // Authoritative Firestore + server-authenticated admin drafts catalog state
  const [serverCatalogCases, setServerCatalogCases] = useState<EcgAdminCatalogRecord[]>([]);
  const [adminDrafts, setAdminDrafts] = useState<CardiologyEcgQuestionRecord[]>([]);
  const [draftCatalogTotal, setDraftCatalogTotal] = useState<number>(60);
  const [firestoreCases, setFirestoreCases] = useState<CardiologyEcgCaseRecord[]>([]);
  const [firestoreQuestions, setFirestoreQuestions] = useState<CardiologyEcgQuestionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [seedingBusy, setSeedingBusy] = useState(false);

  // Catalog filters & selected question
  const [domainFilter, setDomainFilter] = useState<EcgQuestionDomain | 'ALL'>('ALL');
  const [completenessFilter, setCompletenessFilter] = useState<EcgDraftCompletenessStatus | 'ALL'>('ALL');
  const [caseFilter, setCaseFilter] = useState<string>('ALL');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>('');
  const [reviewNotes, setReviewNotes] = useState('');
  const [actionBusy, setActionBusy] = useState(false);

  // Annotation Editor state
  const [selectedAnnotationCaseId, setSelectedAnnotationCaseId] = useState<string>(
    'cardio_ecg_pilot_001'
  );
  const [viewerWaveform, setViewerWaveform] = useState<EcgWaveformPayload | null>(null);
  const [loadingWaveform, setLoadingWaveform] = useState(false);
  const [latestCaliper, setLatestCaliper] = useState<EcgCaliperResult | null>(null);
  const [annCategory, setAnnCategory] = useState<EcgAnnotationCategory>('st_elevation');
  const [annLead, setAnnLead] = useState<EcgLeadName | 'ALL'>('II');
  const [annStartSec, setAnnStartSec] = useState('1.20');
  const [annEndSec, setAnnEndSec] = useState('');
  const [annLabel, setAnnLabel] = useState('');
  const [annNote, setAnnNote] = useState('');
  const [annRevealsAnswer, setAnnRevealsAnswer] = useState(true);

  // Measurement validator state
  const [selectedMeasQuestionId, setSelectedMeasQuestionId] = useState<string>('');
  const [measRefInput, setMeasRefInput] = useState('');
  const [measTolInput, setMeasTolInput] = useState('');

  // Manual Authoring state
  const [manualCaseId, setManualCaseId] = useState('cardio_ecg_pilot_001');
  const [manualDomain, setManualDomain] = useState<EcgQuestionDomain>('diagnosis');
  const [manualDifficulty, setManualDifficulty] = useState<CardiologyQuestionDifficulty>('Advanced');
  const [manualTitle, setManualTitle] = useState('');
  const [manualVignette, setManualVignette] = useState('');
  const [manualOptions, setManualOptions] = useState<[string, string, string, string, string]>([
    '',
    '',
    '',
    '',
    '',
  ]);
  const [manualCorrectIndex, setManualCorrectIndex] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [manualExplanation, setManualExplanation] = useState('');
  const [manualGuidelineId, setManualGuidelineId] = useState(
    CARDIOLOGY_GUIDELINES_REGISTRY[0]?.id || 'esc-2023-acs'
  );

  // Optional AI Draft Generator state (zero API key input UI)
  const [aiCaseId, setAiCaseId] = useState('cardio_ecg_pilot_001');
  const [aiDomain, setAiDomain] = useState<EcgQuestionDomain>('management');
  const [aiDifficulty, setAiDifficulty] = useState<CardiologyQuestionDifficulty>('Advanced');
  const [aiCount, setAiCount] = useState(5);
  const [aiWaveformNotes, setAiWaveformNotes] = useState('');
  const [aiClinicalFocus, setAiClinicalFocus] = useState('');
  const [aiBusy, setAiBusy] = useState(false);

  const loadData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setErrorMessage(null);
    try {
      const token = await user.getIdToken();
      const [catalogRes, draftsRes, fsCases, fsQuestions] = await Promise.all([
        fetch('/api/cardiology/admin/ecg-cases', {
          headers: { Authorization: `Bearer ${token}` },
        }).then((r) => r.json() as Promise<{ cases?: EcgAdminCatalogRecord[] }>),
        fetch('/api/cardiology/admin/ecg-drafts', {
          headers: { Authorization: `Bearer ${token}` },
        }).then(
          (r) =>
            r.json() as Promise<{
              drafts?: CardiologyEcgQuestionRecord[];
              summary?: { totalQuestions?: number };
            }>
        ),
        fetchAllAdminEcgCasesFromFirestore(100).catch(() => []),
        fetchAllAdminEcgQuestionsFromFirestore(150).catch(() => []),
      ]);
      const loadedDrafts = draftsRes.drafts || [];
      setServerCatalogCases(catalogRes.cases || []);
      setAdminDrafts(loadedDrafts);
      setDraftCatalogTotal(draftsRes.summary?.totalQuestions || loadedDrafts.length || 60);
      setFirestoreCases(fsCases);
      setFirestoreQuestions(fsQuestions);
      setSelectedQuestionId((prev) => prev || loadedDrafts[0]?.id || '');
      setSelectedMeasQuestionId(
        (prev) => prev || loadedDrafts.find((q) => q.ecgDomain === 'measurement')?.id || ''
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to load ECG Question Studio.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  // Merge local seed catalog with authoritative Firestore case statuses (Firestore ALWAYS wins)
  const mergedCases = useMemo(
    () => mergeAuthoritativeFirestoreEcgState(serverCatalogCases, firestoreCases),
    [serverCatalogCases, firestoreCases]
  );

  const firestoreCasesById = useMemo(
    () => Object.fromEntries(firestoreCases.map((c) => [c.id, c])),
    [firestoreCases]
  );

  const firestoreQuestionsById = useMemo(
    () => Object.fromEntries(firestoreQuestions.map((q) => [q.id, q])),
    [firestoreQuestions]
  );

  // Unified list of 60 server-fetched admin drafts + any additional Firestore ECG questions (Firestore overrides static)
  const combinedQuestions = useMemo(() => {
    const map = new Map<string, CardiologyEcgQuestionRecord>();
    for (const q of adminDrafts) {
      map.set(q.id, firestoreQuestionsById[q.id] || q);
    }
    for (const q of firestoreQuestions) {
      if (!map.has(q.id)) map.set(q.id, q);
    }
    return Array.from(map.values()).sort((a, b) => a.id.localeCompare(b.id));
  }, [adminDrafts, firestoreQuestions, firestoreQuestionsById]);

  const filteredQuestions = useMemo(() => {
    return combinedQuestions.filter((q) => {
      if (domainFilter !== 'ALL' && q.ecgDomain !== domainFilter) return false;
      if (completenessFilter !== 'ALL' && q.draftCompletenessStatus !== completenessFilter)
        return false;
      if (caseFilter !== 'ALL' && q.linkedEcgCaseId !== caseFilter) return false;
      return true;
    });
  }, [combinedQuestions, domainFilter, completenessFilter, caseFilter]);

  const selectedQuestion = useMemo(
    () => combinedQuestions.find((q) => q.id === selectedQuestionId) || filteredQuestions[0] || null,
    [combinedQuestions, selectedQuestionId, filteredQuestions]
  );

  const selectedQuestionPublishCheck = useMemo(() => {
    if (!selectedQuestion) return null;
    const fsCase = firestoreCasesById[selectedQuestion.linkedEcgCaseId];
    const linkedCase: LinkedEcgCasePublishContext | null = fsCase
      ? {
          caseId: fsCase.id,
          opaqueAssetId: fsCase.opaqueAssetId || '',
          workflowStatus: fsCase.workflowStatus,
          published: Boolean(fsCase.published),
          qcPassed: fsCase.signalQuality?.status !== 'failed',
          licenceVerified: Boolean(fsCase.provenance?.licence),
          deIdentificationStatus: fsCase.provenance?.deIdentificationStatus || 'Pending Verification',
          specialistValidationStatus:
            fsCase.provenance?.specialistValidationStatus || 'Pending Specialist Validation',
        }
      : null;
    return validateEcgQuestionForPublication({
      question: selectedQuestion,
      linkedCase,
    });
  }, [selectedQuestion, firestoreCasesById]);

  const measurementQuestions = useMemo(
    () => combinedQuestions.filter((q) => q.ecgDomain === 'measurement' && q.measurementChallenge),
    [combinedQuestions]
  );

  const selectedMeasQuestion = useMemo(
    () =>
      measurementQuestions.find((q) => q.id === selectedMeasQuestionId) ||
      measurementQuestions[0] ||
      null,
    [measurementQuestions, selectedMeasQuestionId]
  );

  // Determine which ECG waveform to display when in Annotations or Measurements sub-tab
  const activeViewerCaseId =
    subTab === 'annotations'
      ? selectedAnnotationCaseId
      : subTab === 'measurements'
      ? selectedMeasQuestion?.linkedEcgCaseId || ''
      : '';

  const activeViewerCase = useMemo(
    () => mergedCases.find((c) => c.caseId === activeViewerCaseId) || null,
    [mergedCases, activeViewerCaseId]
  );

  useEffect(() => {
    if (!activeViewerCase || !user) {
      setViewerWaveform(null);
      return;
    }
    const controller = new AbortController();
    setLoadingWaveform(true);
    const run = async () => {
      try {
        const token = await user.getIdToken();
        const wf = await loadExternalEcgWaveform(
          activeViewerCase.waveformAssetRef,
          controller.signal,
          { authToken: token }
        );
        if (!controller.signal.aborted) setViewerWaveform(wf);
      } catch {
        if (!controller.signal.aborted) setViewerWaveform(null);
      } finally {
        if (!controller.signal.aborted) setLoadingWaveform(false);
      }
    };
    void run();
    return () => controller.abort();
  }, [activeViewerCase, user]);

  useEffect(() => {
    if (selectedMeasQuestion?.measurementChallenge) {
      setMeasRefInput(
        selectedMeasQuestion.measurementChallenge.referenceValue !== null
          ? String(selectedMeasQuestion.measurementChallenge.referenceValue)
          : ''
      );
      setMeasTolInput(String(selectedMeasQuestion.measurementChallenge.toleranceAbs));
    }
  }, [selectedMeasQuestion]);

  // Seed all 20 pilot ECG cases + 60 drafts to Firestore without ever overwriting existing docs
  const handleSeedAllToFirestore = async () => {
    if (adminDrafts.length === 0) {
      setErrorMessage('Admin draft catalog has not loaded yet. Click Refresh and retry.');
      return;
    }
    setSeedingBusy(true);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      let seededCases = 0;
      for (const c of serverCatalogCases) {
        const linkedIds = adminDrafts
          .filter((q) => q.linkedEcgCaseId === c.caseId)
          .map((q) => q.id);
        await ensureEcgCaseExistsInFirestore(c, linkedIds);
        seededCases += 1;
      }

      let createdDrafts = 0;
      let skippedDrafts = 0;
      for (const draft of adminDrafts) {
        const res = await saveEcgQuestionDraftToFirestore(draft, { skipIfExists: true });
        if (res.skipped) skippedDrafts += 1;
        else createdDrafts += 1;
      }

      setStatusMessage(
        `Firestore seed complete: verified ${seededCases} ECG case records in cardio_ecg_cases, created ${createdDrafts} new unpublished drafts in cardio_questions (${skippedDrafts} existing Firestore documents preserved untouched).`
      );
      await loadData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Seeding pilot drafts to Firestore failed.');
    } finally {
      setSeedingBusy(false);
    }
  };

  const handleQuestionAction = async (action: EcgQuestionGovernanceAction) => {
    if (!selectedQuestion) return;
    setActionBusy(true);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      // Ensure doc exists in Firestore first if not yet seeded
      if (!firestoreQuestionsById[selectedQuestion.id]) {
        await saveEcgQuestionDraftToFirestore(selectedQuestion, { skipIfExists: true });
      }
      const updated = await applyEcgQuestionGovernanceTransition({
        questionId: selectedQuestion.id,
        action,
        expectedVersion: firestoreQuestionsById[selectedQuestion.id]?.version || 1,
        reviewNotes: reviewNotes.trim() || undefined,
      });
      setStatusMessage(
        `Verified server readback: ${updated.id} is now "${updated.workflowStatus}" (published: ${String(
          updated.published
        )}, v${updated.version}).`
      );
      await loadData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Governance transition failed.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleAddAnnotation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeViewerCase || !annLabel.trim()) return;
    setActionBusy(true);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      let fsCase = firestoreCasesById[activeViewerCase.caseId];
      if (!fsCase) {
        fsCase = await ensureEcgCaseExistsInFirestore(activeViewerCase);
      }
      const startSec = Number(annStartSec);
      const endSec = annEndSec.trim() ? Number(annEndSec) : undefined;
      const nextAnn: EcgAnnotation = {
        id: `ann_${Date.now().toString(36)}`,
        category: annCategory,
        lead: annLead,
        startTimeSec: Number.isFinite(startSec) ? startSec : 0,
        ...(endSec !== undefined && Number.isFinite(endSec) ? { endTimeSec: endSec } : {}),
        label: annLabel.trim().slice(0, 120),
        ...(annNote.trim() ? { teachingNote: annNote.trim().slice(0, 400) } : {}),
        revealsAnswer: annRevealsAnswer,
      };
      const updatedAnnotations = [...(fsCase.diagnosticAnnotations || []), nextAnn];
      await updateEcgCaseAnnotationsAndWorkflow({
        caseId: activeViewerCase.caseId,
        diagnosticAnnotations: updatedAnnotations,
        workflowAction: 'save_annotations',
        reviewNotes: `Added specialist annotation "${nextAnn.label}" (${nextAnn.category}).`,
      });
      setAnnLabel('');
      setAnnNote('');
      setStatusMessage(
        `Saved specialist annotation "${nextAnn.label}" to Firestore cardio_ecg_cases/${activeViewerCase.caseId}.`
      );
      await loadData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save annotation.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleDeleteAnnotation = async (annId: string) => {
    if (!activeViewerCase) return;
    const fsCase = firestoreCasesById[activeViewerCase.caseId];
    if (!fsCase) return;
    setActionBusy(true);
    try {
      const filtered = (fsCase.diagnosticAnnotations || []).filter((a) => a.id !== annId);
      await updateEcgCaseAnnotationsAndWorkflow({
        caseId: activeViewerCase.caseId,
        diagnosticAnnotations: filtered,
        workflowAction: 'save_annotations',
        reviewNotes: `Removed annotation ${annId}.`,
      });
      setStatusMessage(`Removed annotation ${annId} from ${activeViewerCase.caseCode}.`);
      await loadData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to delete annotation.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleValidateMeasurement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMeasQuestion?.measurementChallenge) return;
    const refVal = Number(measRefInput);
    const tolVal = Number(measTolInput);
    if (!Number.isFinite(refVal) || !Number.isFinite(tolVal) || tolVal <= 0) {
      setErrorMessage('Enter a finite specialist-measured reference value and positive tolerance.');
      return;
    }
    setActionBusy(true);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      if (!firestoreQuestionsById[selectedMeasQuestion.id]) {
        await saveEcgQuestionDraftToFirestore(selectedMeasQuestion, { skipIfExists: true });
      }
      const updated = await applyEcgQuestionGovernanceTransition({
        questionId: selectedMeasQuestion.id,
        action: 'validate_measurement',
        expectedVersion: firestoreQuestionsById[selectedMeasQuestion.id]?.version || 1,
        validatedMeasurement: { referenceValue: refVal, toleranceAbs: tolVal },
        reviewNotes: `Specialist validated ${selectedMeasQuestion.measurementChallenge.parameter} = ${refVal} ± ${tolVal} ${selectedMeasQuestion.measurementChallenge.unit} directly on calibrated trace.`,
      });
      setStatusMessage(
        `Validated measurement reference on ${updated.id} (${refVal} ± ${tolVal} ${selectedMeasQuestion.measurementChallenge.unit}). Promoted to complete_draft (remains unpublished until specialist approval & publishing).`
      );
      await loadData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Measurement validation failed.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleCreateManualDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    const linked = mergedCases.find((c) => c.caseId === manualCaseId);
    const reg = CARDIOLOGY_GUIDELINES_REGISTRY.find((g) => g.id === manualGuidelineId);
    if (!linked || !reg || !manualTitle.trim() || !manualVignette.trim()) {
      setErrorMessage('Complete all required fields and choose a linked authentic ECG recording.');
      return;
    }
    if (manualOptions.some((o) => o.trim().length < 3)) {
      setErrorMessage('All 5 Best-of-Five answer options must be completed.');
      return;
    }
    setActionBusy(true);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const nowIso = new Date().toISOString();
      const id = `cardio_ecg_man_${Date.now().toString(36)}`;
      const vignetteWithDisclosure = manualVignette.includes(ECG_SIMULATED_SCENARIO_DISCLOSURE)
        ? manualVignette.trim()
        : `${ECG_SIMULATED_SCENARIO_DISCLOSURE}\n\n${manualVignette.trim()}`;
      const expObj: Record<'0' | '1' | '2' | '3' | '4', string> = {
        '0': manualCorrectIndex === 0 ? manualExplanation.trim() : 'Incorrect option — complete rationale before specialist review.',
        '1': manualCorrectIndex === 1 ? manualExplanation.trim() : 'Incorrect option — complete rationale before specialist review.',
        '2': manualCorrectIndex === 2 ? manualExplanation.trim() : 'Incorrect option — complete rationale before specialist review.',
        '3': manualCorrectIndex === 3 ? manualExplanation.trim() : 'Incorrect option — complete rationale before specialist review.',
        '4': manualCorrectIndex === 4 ? manualExplanation.trim() : 'Incorrect option — complete rationale before specialist review.',
      };
      const draft: CardiologyEcgQuestionRecord = {
        id,
        modality: 'ecg',
        linkedEcgCaseId: linked.caseId,
        opaqueWaveformAssetId: linked.opaqueAssetId,
        waveformAssetRef: linked.waveformAssetRef,
        ecgCaseCode: linked.caseCode,
        ecgDomain: manualDomain,
        ecgCategory: linked.pilotCategory,
        title: manualTitle.trim(),
        clinicalVignette: vignetteWithDisclosure,
        simulatedScenarioDisclosed: true,
        patientDemographics: 'Simulated educational scenario linked to authentic PTB-XL trace',
        medicalHistory: 'See clinical vignette.',
        clinicalExamination: 'See clinical vignette.',
        investigations: [],
        options: manualOptions.map((o) => o.trim()) as [string, string, string, string, string],
        correctIndex: manualCorrectIndex,
        correctAnswerExplanation: manualExplanation.trim(),
        incorrectOptionExplanations: expObj,
        pathophysiology: 'Specialist-authored manual ECG draft.',
        clinicalManagementImplications: 'Aligned with verified ESC / ACC-AHA clinical practice guidelines.',
        examinationPearl: 'Correlate 12-lead ECG morphology with bedside clinical status.',
        commonExaminationTrap: 'Avoid interpreting isolated ECG patterns without full clinical context.',
        category: linked.category,
        subcategory: linked.pilotCategory,
        difficulty: manualDifficulty,
        questionType: manualDomain === 'management' ? 'Most appropriate definitive treatment' : 'ECG interpretation',
        guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
        estimatedTimeSec: 120,
        guidelineReferences: [
          {
            id: reg.id,
            organization: reg.organization,
            year: String(reg.publicationYear),
            title: reg.title,
            ...(reg.doi ? { doi: reg.doi } : {}),
            url: reg.officialUrl,
            documentType: reg.documentType,
            verificationStatus: 'verified',
            verifiedDate: reg.dateLastVerified,
          },
        ],
        trialReferenceIds: [],
        structuredEcgInterpretation: {
          recordingQuality: `Authentic 12-lead recording (${linked.samplingFrequencyHz} Hz, ${linked.durationSec} s).`,
          heartRate: 'Requires specialist measurement',
          rhythm: 'Requires specialist review',
          cardiacAxis: 'Requires specialist measurement',
          pWaveMorphology: 'Requires specialist review',
          prInterval: 'Requires specialist measurement',
          qrsDuration: 'Requires specialist measurement',
          qrsMorphology: 'Requires specialist review',
          rWaveProgression: 'Requires specialist review',
          qtInterval: 'Requires specialist measurement',
          qtAndQtc: 'Requires specialist measurement',
          stSegmentAbnormalities: 'Requires specialist review',
          tWaveAbnormalities: 'Requires specialist review',
          finalInterpretation: manualTitle.trim(),
          differentialDiagnoses: 'Pending specialist differential audit.',
          clinicalSignificance: manualExplanation.trim().slice(0, 400),
          nextManagementStep: 'Refer to verified guideline reference.',
        },
        draftCompletenessStatus: manualDomain === 'measurement' ? 'incomplete_template' : 'complete_draft',
        specialistMeasurementValidated: false,
        dateOfEvidenceVerification: nowIso.slice(0, 10),
        workflowStatus: 'Draft',
        published: false,
        isAiGenerated: false,
        version: 1,
        approvalHistory: [],
        createdBy: user?.uid || 'admin',
        createdAtIso: nowIso,
        updatedAtIso: nowIso,
      };
      await saveEcgQuestionDraftToFirestore(draft);
      setManualTitle('');
      setManualVignette('');
      setManualOptions(['', '', '', '', '']);
      setManualExplanation('');
      setStatusMessage(`Saved manual unpublished ECG draft "${id}" to Firestore cardio_questions.`);
      await loadData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to save manual ECG draft.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleGenerateAiEcgBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setAiBusy(true);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const token = await user.getIdToken();
      const resp = await fetch('/api/cardiology/generate-ecg-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          caseId: aiCaseId,
          domain: aiDomain,
          difficulty: aiDifficulty,
          count: Math.min(10, Math.max(1, aiCount)),
          specialistWaveformNotes: aiWaveformNotes.trim() || undefined,
          clinicalFocus: aiClinicalFocus.trim() || undefined,
        }),
      });
      const json = (await resp.json()) as {
        drafts?: CardiologyEcgQuestionRecord[];
        skippedDuplicates?: number;
        disclaimer?: string;
        error?: string;
      };
      if (!resp.ok) {
        throw new Error(json.error || `AI ECG generator returned HTTP ${resp.status}.`);
      }
      const drafts = json.drafts || [];
      for (const d of drafts) {
        await saveEcgQuestionDraftToFirestore(d);
      }
      setStatusMessage(
        `Generated and saved ${drafts.length} unpublished AI ECG draft(s) (${json.skippedDuplicates || 0} duplicates skipped). ${json.disclaimer || ''}`
      );
      await loadData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'AI ECG draft generation failed.');
    } finally {
      setAiBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Summary Header */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
              Phase 3C · Specialist ECG Question Bank Studio
            </p>
            <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0B1F3A] dark:text-white">
              60-Item Clinical ECG Question Bank, Specialist Annotation Editor &amp; Caliper Validator
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 max-w-3xl">
              Firestore (<code className="font-mono">cardio_ecg_cases</code> +{' '}
              <code className="font-mono">cardio_questions</code>) is the authoritative durable
              store. Every pilot ECG and question starts strictly unpublished; publishing requires
              both the linked ECG recording and question to pass specialist approval.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={seedingBusy}
              onClick={() => void handleSeedAllToFirestore()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 cursor-pointer"
            >
              {seedingBusy ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Database className="h-3.5 w-3.5" />
              )}
              <span>Seed 20 Cases &amp; 60 Drafts to Firestore</span>
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void loadData()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Honest Status Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs font-mono">
          <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
            <div className="text-slate-500">Total ECG Drafts</div>
            <div className="mt-0.5 text-lg font-bold text-[#0B1F3A] dark:text-white">
              {combinedQuestions.length}
            </div>
          </div>
          <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
            <div className="text-slate-500">Complete Drafts</div>
            <div className="mt-0.5 text-lg font-bold text-emerald-700 dark:text-emerald-400">
              {combinedQuestions.filter((q) => q.draftCompletenessStatus === 'complete_draft').length}
            </div>
          </div>
          <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
            <div className="text-slate-500">Meas. Templates</div>
            <div className="mt-0.5 text-lg font-bold text-amber-700 dark:text-amber-400">
              {combinedQuestions.filter((q) => q.draftCompletenessStatus === 'incomplete_template').length}
            </div>
          </div>
          <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
            <div className="text-slate-500">Published</div>
            <div className="mt-0.5 text-lg font-bold text-[#9F1239] dark:text-rose-400">
              {combinedQuestions.filter((q) => q.published && q.workflowStatus === 'Published').length}
            </div>
          </div>
          <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
            <div className="text-slate-500">Synced in Firestore</div>
            <div className="mt-0.5 text-lg font-bold text-[#0B1F3A] dark:text-white">
              {firestoreQuestions.length} / {draftCatalogTotal}
            </div>
          </div>
        </div>

        {statusMessage && (
          <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 px-4 py-2.5 text-xs text-emerald-950 dark:text-emerald-200 flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700 dark:text-emerald-400" />
            <span>{statusMessage}</span>
          </div>
        )}
        {errorMessage && (
          <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 px-4 py-2.5 text-xs text-rose-950 dark:text-rose-200 flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#9F1239] dark:text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Sub-Tabs */}
        <div className="flex flex-wrap gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
          {(
            [
              { id: 'readiness', label: 'Examination Readiness (Phase 3D)', icon: ClipboardCheck },
              { id: 'catalog', label: '60-Draft Catalog & Publishing Gate', icon: ShieldCheck },
              { id: 'annotations', label: 'Specialist Annotation Editor (15+ Types)', icon: MapPin },
              { id: 'measurements', label: 'Measurement Reference Validator (20)', icon: Ruler },
              { id: 'authoring', label: 'Manual Composer & Optional AI Drafts', icon: FilePlus2 },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  subTab === t.id
                    ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                    : 'border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* SUB-TAB 0: PHASE 3D EXAMINATION READINESS MONITOR */}
      {subTab === 'readiness' && (
        <EcgAdminExamReadinessPanel
          cases={mergedCases}
          questions={combinedQuestions}
          onOpenQuestionStudio={() => setSubTab('catalog')}
          onOpenMeasurementValidator={() => setSubTab('measurements')}
        />
      )}

      {/* SUB-TAB 1: 60-QUESTION CATALOG & 8-RULE PUBLISHING GATE */}
      {subTab === 'catalog' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-3 lg:col-span-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <select
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value as EcgQuestionDomain | 'ALL')}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5"
              >
                <option value="ALL">All Domains (60)</option>
                <option value="diagnosis">Domain A: Diagnosis</option>
                <option value="measurement">Domain B: Measurement</option>
                <option value="management">Domain C: Management</option>
              </select>
              <select
                value={completenessFilter}
                onChange={(e) =>
                  setCompletenessFilter(e.target.value as EcgDraftCompletenessStatus | 'ALL')
                }
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5"
              >
                <option value="ALL">All Completeness</option>
                <option value="complete_draft">Complete Draft (40)</option>
                <option value="incomplete_template">Incomplete Template (20)</option>
              </select>
              <select
                value={caseFilter}
                onChange={(e) => setCaseFilter(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5"
              >
                <option value="ALL">All 20 ECG Cases</option>
                {mergedCases.map((c) => (
                  <option key={c.caseId} value={c.caseId}>
                    {c.caseCode}
                  </option>
                ))}
              </select>
            </div>

            <div className="max-h-[560px] overflow-y-auto space-y-2 pr-1">
              {filteredQuestions.map((q) => {
                const inFs = Boolean(firestoreQuestionsById[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setSelectedQuestionId(q.id)}
                    className={`w-full rounded-lg border p-3 text-left text-xs transition-colors cursor-pointer ${
                      selectedQuestion?.id === q.id
                        ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="font-semibold text-[#9F1239] dark:text-rose-400">
                        {q.ecgCaseCode} · {q.ecgDomain.toUpperCase()} · {q.workflowStatus}
                      </span>
                      <span className="text-slate-400">
                        {inFs ? 'Firestore' : 'Seed Catalog'}
                      </span>
                    </div>
                    <div className="mt-1 font-semibold text-[#0B1F3A] dark:text-slate-100 line-clamp-1">
                      {q.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {q.difficulty} · {q.draftCompletenessStatus}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4 lg:col-span-7">
            {!selectedQuestion ? (
              <p className="text-xs text-slate-500">Select an ECG question draft to inspect.</p>
            ) : (
              <>
                <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="font-mono text-[11px] font-semibold text-[#9F1239] dark:text-rose-400">
                    {selectedQuestion.id} · Linked Case: {selectedQuestion.ecgCaseCode} (
                    {selectedQuestion.opaqueWaveformAssetId})
                  </div>
                  <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                    {selectedQuestion.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {ECG_QUESTION_DOMAIN_LABELS[selectedQuestion.ecgDomain]} ·{' '}
                    {selectedQuestion.ecgCategory} · {selectedQuestion.difficulty}
                  </p>
                </div>

                {/* 8-Rule Publication Gate Check */}
                {selectedQuestionPublishCheck && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-3.5 text-xs space-y-2">
                    <div className="flex items-center justify-between font-semibold">
                      <span className="text-[#0B1F3A] dark:text-white">
                        8-Rule ECG Publishing Gate ({selectedQuestionPublishCheck.verifiedReferenceCount}{' '}
                        verified guideline refs)
                      </span>
                      <span
                        className={`font-mono ${
                          selectedQuestionPublishCheck.passed
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-[#9F1239] dark:text-rose-400'
                        }`}
                      >
                        {selectedQuestionPublishCheck.passed ? 'ELIGIBLE TO PUBLISH' : 'BLOCKED'}
                      </span>
                    </div>
                    {selectedQuestionPublishCheck.blockingReasons.length > 0 && (
                      <ul className="space-y-1 text-[11px] text-[#9F1239] dark:text-rose-300">
                        {selectedQuestionPublishCheck.blockingReasons.map((r, i) => (
                          <li key={i}>• {r}</li>
                        ))}
                      </ul>
                    )}
                    {selectedQuestionPublishCheck.warnings.length > 0 && (
                      <ul className="space-y-1 text-[11px] text-amber-700 dark:text-amber-300">
                        {selectedQuestionPublishCheck.warnings.map((w, i) => (
                          <li key={i}>⚠ {w}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <p className="whitespace-pre-line">{selectedQuestion.clinicalVignette}</p>
                  <div className="space-y-1 pt-2">
                    {selectedQuestion.options.map((opt, idx) => (
                      <div
                        key={idx}
                        className={`rounded px-2.5 py-1.5 ${
                          idx === selectedQuestion.correctIndex
                            ? 'bg-emerald-50 dark:bg-emerald-950/30 font-semibold text-emerald-900 dark:text-emerald-200'
                            : 'bg-slate-50 dark:bg-slate-900/40'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}. {opt}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                  <input
                    type="text"
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    placeholder="Specialist audit note (logged to immutable approvalHistory)..."
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                  />
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ['move_evidence_verification', 'Evidence Verification'],
                        ['move_specialist_review', 'Specialist Review'],
                        ['approve', 'Approve'],
                        ['publish', 'Publish to Learners'],
                        ['return_for_revision', 'Return for Revision'],
                        ['unpublish', 'Unpublish'],
                        ['withdraw', 'Withdraw'],
                        ['reject', 'Reject'],
                      ] as [EcgQuestionGovernanceAction, string][]
                    ).map(([act, label]) => (
                      <button
                        key={act}
                        type="button"
                        disabled={
                          actionBusy ||
                          (act === 'publish' && !selectedQuestionPublishCheck?.passed)
                        }
                        onClick={() => void handleQuestionAction(act)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer disabled:opacity-40 ${
                          act === 'publish'
                            ? 'bg-[#0B1F3A] text-white dark:bg-[#9F1239]'
                            : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {/* SUB-TAB 2: SPECIALIST ANNOTATION EDITOR (ALL 15+ SECTION 10 CATEGORIES) */}
      {subTab === 'annotations' && (
        <div className="space-y-4">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <label className="font-semibold text-[#0B1F3A] dark:text-white">
                Authentic Recording:
              </label>
              <select
                value={selectedAnnotationCaseId}
                onChange={(e) => setSelectedAnnotationCaseId(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5"
              >
                {mergedCases.map((c) => (
                  <option key={c.caseId} value={c.caseId}>
                    {c.caseCode} — {c.pilotCategory} ({c.workflowStatus})
                  </option>
                ))}
              </select>
            </div>
            {latestCaliper && (
              <button
                type="button"
                onClick={() => {
                  setAnnLead(latestCaliper.lead);
                  setAnnStartSec(latestCaliper.startTimeSec.toFixed(2));
                  setAnnEndSec(latestCaliper.endTimeSec.toFixed(2));
                }}
                className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-medium text-[#0B1F3A] dark:text-slate-200 cursor-pointer"
              >
                Copy Caliper Coordinates ({latestCaliper.lead} · {latestCaliper.startTimeSec.toFixed(2)}s)
              </button>
            )}
          </section>

          <InteractiveEcgViewer
            waveform={viewerWaveform}
            loading={loadingWaveform}
            annotations={firestoreCasesById[selectedAnnotationCaseId]?.diagnosticAnnotations || []}
            learnerMode={false}
            answerSubmitted={true}
            isDarkTheme={isDark}
            onCaliperMeasured={setLatestCaliper}
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <form
              onSubmit={(e) => void handleAddAnnotation(e)}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3 text-xs lg:col-span-6"
            >
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                Add Specialist ECG Annotation
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-medium">Category (Section 10)</span>
                  <select
                    value={annCategory}
                    onChange={(e) => setAnnCategory(e.target.value as EcgAnnotationCategory)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
                  >
                    {ANNOTATION_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {ECG_ANNOTATION_CATEGORY_LABELS[cat]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-medium">Target Lead</span>
                  <select
                    value={annLead}
                    onChange={(e) => setAnnLead(e.target.value as EcgLeadName | 'ALL')}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
                  >
                    <option value="ALL">All Leads</option>
                    {STANDARD_ECG_LEADS.map((l) => (
                      <option key={l} value={l}>
                        Lead {l}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-medium">Start Time (sec)</span>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={annStartSec}
                    onChange={(e) => setAnnStartSec(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 font-mono"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-medium">End Time (sec, optional)</span>
                  <input
                    type="number"
                    step="0.01"
                    value={annEndSec}
                    onChange={(e) => setAnnEndSec(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 font-mono"
                  />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="font-medium">Annotation Label</span>
                <input
                  type="text"
                  required
                  value={annLabel}
                  onChange={(e) => setAnnLabel(e.target.value)}
                  placeholder="e.g., ST-elevation J-point in V2, Sawtooth flutter wave, Dissociated P wave"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-medium">Teaching Note (shown post-submission)</span>
                <textarea
                  rows={2}
                  value={annNote}
                  onChange={(e) => setAnnNote(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                />
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={annRevealsAnswer}
                  onChange={(e) => setAnnRevealsAnswer(e.target.checked)}
                />
                <span>
                  Hide prior to learner submission (<code>revealsAnswer: true</code>)
                </span>
              </label>
              <div>
                <button
                  type="submit"
                  disabled={actionBusy}
                  className="rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 font-semibold text-white cursor-pointer disabled:opacity-50"
                >
                  Save Annotation to Firestore
                </button>
              </div>
            </form>

            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3 text-xs lg:col-span-6">
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                Saved Firestore Annotations (
                {(firestoreCasesById[selectedAnnotationCaseId]?.diagnosticAnnotations || []).length})
              </h3>
              {(firestoreCasesById[selectedAnnotationCaseId]?.diagnosticAnnotations || []).length ===
              0 ? (
                <p className="text-slate-500">
                  No specialist waveform annotations saved yet for this recording. Annotations are
                  never fabricated automatically — add verified markers directly from the calibrated
                  ECG above.
                </p>
              ) : (
                <ul className="space-y-2">
                  {(firestoreCasesById[selectedAnnotationCaseId]?.diagnosticAnnotations || []).map(
                    (a) => (
                      <li
                        key={a.id}
                        className="flex items-start justify-between gap-2 rounded-lg border border-slate-100 dark:border-slate-800 p-2.5"
                      >
                        <div>
                          <div className="font-semibold text-[#0B1F3A] dark:text-white">
                            {a.label} · Lead {a.lead} ({a.startTimeSec}s
                            {a.endTimeSec ? `–${a.endTimeSec}s` : ''})
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {ECG_ANNOTATION_CATEGORY_LABELS[a.category]} ·{' '}
                            {a.revealsAnswer ? 'Hidden pre-submit' : 'Non-spoiler'}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDeleteAnnotation(a.id)}
                          className="text-slate-400 hover:text-[#9F1239] cursor-pointer"
                          aria-label="Delete annotation"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    )
                  )}
                </ul>
              )}
            </section>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: MEASUREMENT REFERENCE VALIDATOR */}
      {subTab === 'measurements' && (
        <div className="space-y-4">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <label className="font-semibold text-[#0B1F3A] dark:text-white">
                  Domain B Measurement Template:
                </label>
                <select
                  value={selectedMeasQuestion?.id || ''}
                  onChange={(e) => setSelectedMeasQuestionId(e.target.value)}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5"
                >
                  {measurementQuestions.map((q) => (
                    <option key={q.id} value={q.id}>
                      {q.ecgCaseCode} — {q.measurementChallenge?.parameter} (
                      {q.specialistMeasurementValidated ? 'Validated' : 'Pending'})
                    </option>
                  ))}
                </select>
              </div>
              {latestCaliper && selectedMeasQuestion?.measurementChallenge && (
                <button
                  type="button"
                  onClick={() => {
                    const p = selectedMeasQuestion.measurementChallenge!.parameter;
                    if (p === 'heart_rate' && latestCaliper.calculatedHeartRateBpm !== null) {
                      setMeasRefInput(latestCaliper.calculatedHeartRateBpm.toFixed(1));
                    } else if (p === 'st_deviation' || p === 'wave_amplitude') {
                      setMeasRefInput(latestCaliper.signedVoltageMv.toFixed(2));
                    } else {
                      setMeasRefInput(latestCaliper.deltaTimeMs.toFixed(1));
                    }
                  }}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-medium cursor-pointer"
                >
                  Copy Active Caliper Value
                </button>
              )}
            </div>

            {selectedMeasQuestion?.measurementChallenge && (
              <form
                onSubmit={(e) => void handleValidateMeasurement(e)}
                className="flex flex-wrap items-end gap-3 border-t border-slate-100 dark:border-slate-800 pt-3"
              >
                <label className="space-y-1">
                  <span className="font-medium">
                    Specialist Reference ({selectedMeasQuestion.measurementChallenge.unit})
                  </span>
                  <input
                    type="number"
                    step="any"
                    required
                    value={measRefInput}
                    onChange={(e) => setMeasRefInput(e.target.value)}
                    className="block w-40 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-mono"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-medium">
                    Tolerance (± {selectedMeasQuestion.measurementChallenge.unit})
                  </span>
                  <input
                    type="number"
                    step="any"
                    required
                    value={measTolInput}
                    onChange={(e) => setMeasTolInput(e.target.value)}
                    className="block w-32 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-mono"
                  />
                </label>
                <button
                  type="submit"
                  disabled={actionBusy}
                  className="rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 font-semibold text-white cursor-pointer disabled:opacity-50"
                >
                  Confirm Specialist Reference &amp; Promote to Complete Draft
                </button>
                <span className="text-[11px] text-slate-500">
                  Policy default: ±
                  {
                    ECG_MEASUREMENT_PARAMETER_POLICIES[
                      selectedMeasQuestion.measurementChallenge.parameter
                    ].defaultToleranceAbs
                  }{' '}
                  {selectedMeasQuestion.measurementChallenge.unit}
                </span>
              </form>
            )}
          </section>

          <InteractiveEcgViewer
            waveform={viewerWaveform}
            loading={loadingWaveform}
            learnerMode={false}
            answerSubmitted={true}
            isDarkTheme={isDark}
            onCaliperMeasured={setLatestCaliper}
            defaultToolbarCollapsedOnMobile={false}
          />
        </div>
      )}

      {/* SUB-TAB 4: MANUAL COMPOSER & OPTIONAL AI GENERATOR */}
      {subTab === 'authoring' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <form
            onSubmit={(e) => void handleCreateManualDraft(e)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3 text-xs lg:col-span-7"
          >
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Manual Specialist ECG Question Composer (Unpublished Draft)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <select
                value={manualCaseId}
                onChange={(e) => setManualCaseId(e.target.value)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                {mergedCases.map((c) => (
                  <option key={c.caseId} value={c.caseId}>
                    {c.caseCode} ({c.pilotCategory})
                  </option>
                ))}
              </select>
              <select
                value={manualDomain}
                onChange={(e) => setManualDomain(e.target.value as EcgQuestionDomain)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="diagnosis">Domain A: Diagnosis</option>
                <option value="measurement">Domain B: Measurement</option>
                <option value="management">Domain C: Management</option>
              </select>
              <select
                value={manualDifficulty}
                onChange={(e) => setManualDifficulty(e.target.value as CardiologyQuestionDifficulty)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                {CARDIOLOGY_DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              required
              value={manualTitle}
              onChange={(e) => setManualTitle(e.target.value)}
              placeholder="Administrative diagnostic title (stripped prior to learner submission)"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            />
            <textarea
              rows={3}
              required
              value={manualVignette}
              onChange={(e) => setManualVignette(e.target.value)}
              placeholder="Simulated clinical vignette (verbatim simulated-scenario disclosure is prepended automatically)..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            />
            <div className="space-y-2">
              {manualOptions.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="manual_correct_idx"
                    checked={manualCorrectIndex === idx}
                    onChange={() => setManualCorrectIndex(idx as 0 | 1 | 2 | 3 | 4)}
                  />
                  <input
                    type="text"
                    required
                    value={opt}
                    onChange={(e) => {
                      const next = [...manualOptions] as [string, string, string, string, string];
                      next[idx] = e.target.value;
                      setManualOptions(next);
                    }}
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5"
                  />
                </div>
              ))}
            </div>
            <textarea
              rows={2}
              required
              value={manualExplanation}
              onChange={(e) => setManualExplanation(e.target.value)}
              placeholder="Correct answer clinical explanation..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            />
            <select
              value={manualGuidelineId}
              onChange={(e) => setManualGuidelineId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
            >
              {CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => !g.superseded).map((g) => (
                <option key={g.id} value={g.id}>
                  {g.organization} ({g.publicationYear}) — {g.title}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={actionBusy}
              className="rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 font-semibold text-white cursor-pointer disabled:opacity-50"
            >
              Save Manual Unpublished Draft
            </button>
          </form>

          <form
            onSubmit={(e) => void handleGenerateAiEcgBatch(e)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3 text-xs lg:col-span-5"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                Optional AI-Assisted ECG Draft Generator
              </h3>
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Server-side only (<code>/api/cardiology/generate-ecg-questions</code>, default 5 / max
              10). Not required for Phase 3C — returns a clean notice if server{' '}
              <code>GEMINI_API_KEY</code> is unconfigured. AI never claims to inspect raw ECG
              waveforms directly.
            </p>
            <select
              value={aiCaseId}
              onChange={(e) => setAiCaseId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
            >
              {mergedCases.map((c) => (
                <option key={c.caseId} value={c.caseId}>
                  {c.caseCode} — {c.pilotCategory}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={aiDomain}
                onChange={(e) => setAiDomain(e.target.value as EcgQuestionDomain)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5"
              >
                <option value="diagnosis">Diagnosis</option>
                <option value="measurement">Measurement</option>
                <option value="management">Management</option>
              </select>
              <select
                value={aiDifficulty}
                onChange={(e) => setAiDifficulty(e.target.value as CardiologyQuestionDifficulty)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5"
              >
                {CARDIOLOGY_DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                max={10}
                value={aiCount}
                onChange={(e) => setAiCount(Number(e.target.value))}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5 font-mono"
              />
            </div>
            <textarea
              rows={2}
              value={aiWaveformNotes}
              onChange={(e) => setAiWaveformNotes(e.target.value)}
              placeholder="Optional specialist-verified waveform observations (if omitted, AI leaves all measurements unmeasured)..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            />
            <input
              type="text"
              value={aiClinicalFocus}
              onChange={(e) => setAiClinicalFocus(e.target.value)}
              placeholder="Optional clinical focus (e.g., ESC vs ACC/AHA anticoagulation nuances)"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            />
            <button
              type="submit"
              disabled={aiBusy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B1F3A] dark:border-rose-500 px-4 py-2 font-semibold text-[#0B1F3A] dark:text-rose-300 cursor-pointer disabled:opacity-50"
            >
              {aiBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>Generate Unpublished AI Draft Batch</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
