import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  FileVideo,
  History,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import {
  ECHO_ANNOTATION_CATEGORIES,
  ECHO_MODALITY_LABELS,
  ECHO_STANDARD_VIEWS,
  type CardiologyEchoCaseRecord,
  type EchoAnnotation,
  type EchoAnnotationCategory,
  type EchoCalibrationMetadata,
  type EchoDatasetRegistryEntry,
  type EchoImagingModality,
  type EchoImportHistoryEntry,
  type EchoMediaAsset,
  type EchoSegmentationContour,
  type EchoSpecialistChecklist,
  type EchoStandardView,
  type EchoSupportedMimeType,
} from '../../types/echo';
import {
  fetchAdminEchoCasesFromFirestore,
  saveAdminEchoCaseToFirestore,
} from '../../utils/echoCasesFirestore';
import { validateEchoCaseForPublication } from '../../utils/echoGovernance';
import {
  ECHO_MEASUREMENT_TOLERANCES,
  reconcileEchoCaseReadiness,
} from '../../utils/echoMeasurementValidation';
import { mergeEchoCasesWithFirestoreAuthority } from '../../utils/echoTechnicalQc';
import type { EchoChallengeParameterKey } from '../../types/echoMeasurements';
import { InteractiveEchoViewer } from './InteractiveEchoViewer';

const DEFAULT_CHECKLIST: EchoSpecialistChecklist = {
  mediaPlaybackVerified: false,
  viewLabelsVerified: false,
  calibrationVerifiedOrMarkedUnavailable: false,
  deIdentificationVerified: false,
  licenceAttributionVerified: false,
  clinicalInterpretationVerified: false,
  guidelineAlignmentVerified: false,
  examSuitabilityConfirmed: false,
};

export function EchoAdminMediaManager() {
  const { user, isAdmin } = useCardiology();

  const [idToken, setIdToken] = useState<string>('');
  const [cases, setCases] = useState<CardiologyEchoCaseRecord[]>([]);
  const [datasets, setDatasets] = useState<EchoDatasetRegistryEntry[]>([]);
  const [importHistory, setImportHistory] = useState<EchoImportHistoryEntry[]>([]);
  const [pilotStorageBytes, setPilotStorageBytes] = useState<number>(0);
  const [pilotStorageBudgetBytes, setPilotStorageBudgetBytes] = useState<number>(50 * 1024 * 1024);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [maxUploadMb, setMaxUploadMb] = useState<number>(25);

  // Upload & Draft Case Form state
  const [uploading, setUploading] = useState(false);
  const [stagedAssets, setStagedAssets] = useState<EchoMediaAsset[]>([]);
  const [uploadDatasetId, setUploadDatasetId] = useState<string>('custom_owner_licensed');
  const [uploadView, setUploadView] = useState<EchoStandardView>('Apical 4-chamber (A4C)');
  const [uploadModality, setUploadModality] = useState<EchoImagingModality>('2D_TTE');
  const [uploadHasBurnedInLabel, setUploadHasBurnedInLabel] = useState(false);

  const [caseCode, setCaseCode] = useState('ECHO-CASE-020');
  const [diagnosticTitle, setDiagnosticTitle] = useState('');
  const [learnerSafeTitle, setLearnerSafeTitle] = useState('');
  const [category, setCategory] = useState('Preserved LV function and standard views');
  const [difficulty, setDifficulty] = useState<CardiologyEchoCaseRecord['difficulty']>('Advanced');
  const [clinicalVignette, setClinicalVignette] = useState('');
  const [originalSource, setOriginalSource] = useState('');
  const [datasetName, setDatasetName] = useState('');
  const [licence, setLicence] = useState('');
  const [attributionText, setAttributionText] = useState('');
  const [deIdentificationStatus, setDeIdentificationStatus] = useState<
    'Pending Verification' | 'Verified De-Identified'
  >('Pending Verification');
  const [originalRecordId, setOriginalRecordId] = useState('');
  const [linkedQuestionIdsText, setLinkedQuestionIdsText] = useState('');

  // Quick annotation draft + Phase 4B CSV & Segmentation Importers for selected case
  const [annTitle, setAnnTitle] = useState('');
  const [annDesc, setAnnDesc] = useState('');
  const [annCategory, setAnnCategory] = useState<EchoAnnotationCategory>('Valvular lesion');
  const [annRevealsAnswer, setAnnRevealsAnswer] = useState(true);
  const [annPersistence, setAnnPersistence] = useState<'persistent' | 'frame_range'>('persistent');
  const [annStartTimeMs, setAnnStartTimeMs] = useState(0);
  const [annEndTimeMs, setAnnEndTimeMs] = useState(1000);
  const [reviewNotes, setReviewNotes] = useState('');
  const [csvImportText, setCsvImportText] = useState('');
  const [contourJsonText, setContourJsonText] = useState('');

  // Phase 4C Section 23 Specialist Measurement Validation & Reference Frame Editor state
  const [refParamKey, setRefParamKey] = useState<EchoChallengeParameterKey>('lvidd_mm');
  const [refMeasureValue, setRefMeasureValue] = useState('');
  const [refMethodDoc, setRefMethodDoc] = useState('');
  const [refCustomTol, setRefCustomTol] = useState('');
  const [refEdFrameIdx, setRefEdFrameIdx] = useState('0');
  const [refEsFrameIdx, setRefEsFrameIdx] = useState('12');

  const getBearerToken = useCallback(async () => {
    if (!user) return '';
    const token = await user.getIdToken();
    setIdToken(token);
    return token;
  }, [user]);

  const loadAdminCatalog = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    setErrorMessage(null);
    try {
      const token = await getBearerToken();
      const [res, firestoreCases] = await Promise.all([
        fetch('/api/cardiology/admin/echo-cases', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetchAdminEchoCasesFromFirestore().catch(() => []),
      ]);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to load admin echo media catalog.');
      }
      const serverCases: CardiologyEchoCaseRecord[] = Array.isArray(data.cases) ? data.cases : [];
      // Firestore authority overrides local seed metadata (withdrawn/rejected never restored)
      const mergedCases = mergeEchoCasesWithFirestoreAuthority(serverCases, firestoreCases);
      setCases(mergedCases);
      setDatasets(Array.isArray(data.datasets) ? data.datasets : []);
      setImportHistory(Array.isArray(data.importHistory) ? data.importHistory : []);
      if (typeof data.maxUploadMb === 'number') setMaxUploadMb(data.maxUploadMb);
      if (typeof data.pilotStorageBytes === 'number') setPilotStorageBytes(data.pilotStorageBytes);
      if (typeof data.pilotStorageBudgetBytes === 'number') {
        setPilotStorageBudgetBytes(data.pilotStorageBudgetBytes);
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to load echo catalog.');
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin, getBearerToken]);

  useEffect(() => {
    loadAdminCatalog();
  }, [loadAdminCatalog]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setUploading(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const token = await getBearerToken();
      const formData = new FormData();
      formData.append('file', file);
      formData.append('datasetId', uploadDatasetId);

      const res = await fetch('/api/cardiology/admin/echo-upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Upload rejected by media validation.');
      }

      const mime = data.mimeType as EchoSupportedMimeType;
      const isVideo = mime.startsWith('video/');

      const defaultCalibration: EchoCalibrationMetadata = {
        verificationStatus: 'unavailable',
        regions: [],
        calibrationSource: 'Pending specialist calibration verification',
        notes:
          'Quantitative clinical measurements remain locked until verified region calibration is supplied.',
      };

      const stagedAsset: EchoMediaAsset = {
        assetId: data.assetId,
        opaqueFilename: data.opaqueFilename,
        neutralLabel: `Clip ${stagedAssets.length + 1} · ${uploadView}`,
        mediaKind: isVideo ? 'cine_video' : 'static_image',
        mimeType: mime,
        mediaUrl: data.mediaUrl,
        view: uploadView,
        modality: uploadModality,
        widthPx: data.widthPx || 800,
        heightPx: data.heightPx || 500,
        durationSec: data.durationSec || 0,
        frameTimingMode: isVideo ? 'approximate_video_seek' : 'static_image',
        verifiedFrameCount: data.verifiedFrameCount,
        variableFrameRatePossible: isVideo,
        fileSizeBytes: data.fileSizeBytes,
        checksumSha256: data.checksumSha256,
        sourceChecksumSha256: data.sourceChecksumSha256,
        convertedChecksumSha256: data.checksumSha256,
        codec: data.codec,
        pixelFormat: data.pixelFormat,
        nominalFps: data.nominalFps,
        frameMappingVerified: data.frameMappingVerified,
        hasBlankFramesDetected: data.hasBlankFramesDetected,
        decodeErrorCount: data.decodeErrorCount,
        estimatedBitrateKbps: data.estimatedBitrateKbps,
        calibration: defaultCalibration,
        hasBurnedInDiagnosticLabel: uploadHasBurnedInLabel,
        physiologicallySynchronized: false,
        ecgTimingReferenceAvailable: false,
      };

      setStagedAssets((prev) => [...prev, stagedAsset]);
      setStatusMessage(
        `Uploaded & verified (${mime}${data.convertedViaFfmpeg ? ' via FFmpeg H.264 conversion' : ''}, ${stagedAsset.widthPx}×${stagedAsset.heightPx}px, ${(data.fileSizeBytes / 1024).toFixed(1)} KB) as opaque asset ${data.assetId}. SHA-256: ${String(data.checksumSha256 || '').slice(0, 14)}…`
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleCreateCase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || stagedAssets.length === 0) {
      setErrorMessage('Upload at least one verified MP4, WebM, AVI, OGV, PNG, or JPEG file first.');
      return;
    }

    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const token = await getBearerToken();
      const res = await fetch('/api/cardiology/admin/echo-cases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          caseCode,
          diagnosticTitle,
          learnerSafeTitle,
          category,
          difficulty,
          modalities: Array.from(new Set(stagedAssets.map((a) => a.modality))),
          viewsIncluded: Array.from(new Set(stagedAssets.map((a) => a.view))),
          clinicalVignette,
          mediaAssets: stagedAssets,
          originalRecordId: originalRecordId.trim() || undefined,
          linkedQuestionIds: linkedQuestionIdsText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          provenance: {
            originalSource: originalSource.trim() || 'Pending Source Verification',
            datasetId: uploadDatasetId,
            datasetName: datasetName.trim() || 'Owner-Licensed Institutional Media',
            licence: licence.trim() || 'Pending Licence Verification',
            attributionText: attributionText.trim() || 'Pending Attribution',
            deIdentificationStatus,
            specialistValidationStatus: 'Pending Specialist Validation',
          },
          specialistChecklist: DEFAULT_CHECKLIST,
          suitableForExamination: false,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create echocardiography case.');
      }

      // Mirror authoritative metadata to isolated cardio_echo_cases Firestore collection
      if (data.record) {
        await saveAdminEchoCaseToFirestore(data.record, true).catch(() => {
          // Non-fatal if offline; server copy remains recorded
        });
      }

      setStagedAssets([]);
      setDiagnosticTitle('');
      setLearnerSafeTitle('');
      setClinicalVignette('');
      setSelectedCaseId(data.record?.id || null);
      setStatusMessage(
        `Created unpublished Echo Case ${data.record?.caseCode} (status: Imported). Complete specialist review checklist before publishing.`
      );
      await loadAdminCatalog();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to create echo case.');
    }
  };

  const selectedCase = cases.find((c) => c.id === selectedCaseId) || cases[0] || null;
  const pubValidation = selectedCase ? validateEchoCaseForPublication(selectedCase) : null;

  const runCaseUpdate = async (
    targetCase: CardiologyEchoCaseRecord,
    action:
      | 'technical_validate'
      | 'submit_for_review'
      | 'approve'
      | 'publish'
      | 'return'
      | 'reject'
      | 'withdraw'
      | 'flag'
      | 'update_metadata',
    patch?: Record<string, unknown>
  ) => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const token = await getBearerToken();
      const res = await fetch(
        `/api/cardiology/admin/echo-cases/${encodeURIComponent(targetCase.id)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            action,
            reviewNotes: reviewNotes.trim() || undefined,
            patch,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Workflow update rejected.');
      }

      // Synchronise authoritative workflow/publication/withdrawal status to Firestore cardio_echo_cases
      if (data.record) {
        await saveAdminEchoCaseToFirestore(data.record, false).catch(() => {
          // Non-fatal if Firestore offline; server catalog remains updated
        });
      }

      setStatusMessage(
        `Updated ${data.record.caseCode} → ${data.record.workflowStatus} (v${data.record.version}) and synchronised Firestore authority.`
      );
      await loadAdminCatalog();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to update echo case.');
    }
  };

  const handleImportCsvMetadata = async (targetCase: CardiologyEchoCaseRecord) => {
    if (!csvImportText.trim()) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const token = await getBearerToken();
      const res = await fetch('/api/cardiology/admin/echo-import-csv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          caseId: targetCase.id,
          csvText: csvImportText,
          sourceDatasetName: targetCase.provenance.datasetName,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'CSV metadata import failed.');
      setCsvImportText('');
      setStatusMessage(
        `Imported ${data.detectedSchema} reference metadata (${data.matchedRecordId || 'row 1'}) onto ${targetCase.caseCode}.`
      );
      await loadAdminCatalog();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'CSV import failed.');
    }
  };

  const handleImportContours = async (targetCase: CardiologyEchoCaseRecord) => {
    if (!contourJsonText.trim()) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const parsed = JSON.parse(contourJsonText) as EchoSegmentationContour | EchoSegmentationContour[];
      const contours = Array.isArray(parsed) ? parsed : [parsed];
      const token = await getBearerToken();
      const res = await fetch('/api/cardiology/admin/echo-import-contours', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          caseId: targetCase.id,
          contours,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Segmentation contour import failed.');
      setContourJsonText('');
      setStatusMessage(
        `Imported ${data.acceptedCount} aligned segmentation contour(s) onto ${targetCase.caseCode} (shown post-submission / specialist review only).`
      );
      await loadAdminCatalog();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Invalid segmentation contour JSON.');
    }
  };

  const handleToggleChecklist = async (
    targetCase: CardiologyEchoCaseRecord,
    key: keyof EchoSpecialistChecklist
  ) => {
    const nextChecklist: EchoSpecialistChecklist = {
      ...targetCase.specialistChecklist,
      [key]: !targetCase.specialistChecklist[key],
    };
    await runCaseUpdate(targetCase, 'update_metadata', {
      specialistChecklist: nextChecklist,
      suitableForExamination: nextChecklist.examSuitabilityConfirmed,
    });
  };

  const handleAddAnnotation = async (targetCase: CardiologyEchoCaseRecord) => {
    if (!annTitle.trim() || !targetCase.mediaAssets[0]) return;
    const firstAsset = targetCase.mediaAssets[0];
    const nextAnnotation: EchoAnnotation = {
      id: `ann_${Date.now()}`,
      assetId: firstAsset.assetId,
      view: firstAsset.view,
      category: annCategory,
      title: annTitle.trim(),
      description: annDesc.trim(),
      anchor: { x: Math.round(firstAsset.widthPx / 2), y: Math.round(firstAsset.heightPx / 2) },
      shapeType: 'pin',
      persistence: annPersistence,
      ...(annPersistence === 'frame_range'
        ? { startTimeMs: annStartTimeMs, endTimeMs: annEndTimeMs }
        : {}),
      revealsAnswer: annRevealsAnswer,
    };
    await runCaseUpdate(targetCase, 'update_metadata', {
      annotations: [...targetCase.annotations, nextAnnotation],
    });
    setAnnTitle('');
    setAnnDesc('');
  };

  const handleSaveSpecialistReferenceMeasurement = async (targetCase: CardiologyEchoCaseRecord) => {
    const val = Number(refMeasureValue);
    if (!Number.isFinite(val) || !refMethodDoc.trim() || !targetCase.mediaAssets[0]) {
      setErrorMessage(
        'Enter a finite numeric reference measurement and explicit method documentation before saving.'
      );
      return;
    }
    const tolSpec = ECHO_MEASUREMENT_TOLERANCES[refParamKey];
    const appliedTol =
      refCustomTol.trim() && Number.isFinite(Number(refCustomTol)) && Number(refCustomTol) > 0
        ? Number(refCustomTol)
        : tolSpec.absoluteTolerance;
    const firstAsset = targetCase.mediaAssets[0];
    const newRefOverlay = {
      id: `spref_${Date.now()}`,
      assetId: firstAsset.assetId,
      tool: 'distance' as const,
      label: `[Specialist Ref · ${tolSpec.label}] ±${appliedTol} ${tolSpec.unit} — Method: ${refMethodDoc.trim()}`,
      points: [
        { x: Math.round(firstAsset.widthPx * 0.25), y: Math.round(firstAsset.heightPx * 0.5) },
        { x: Math.round(firstAsset.widthPx * 0.75), y: Math.round(firstAsset.heightPx * 0.5) },
      ],
      computed: {
        calibrated: firstAsset.calibration.verificationStatus === 'verified',
        distanceMm: tolSpec.unit === 'mm' ? val : undefined,
        areaCm2: tolSpec.unit === 'cm²' ? val : undefined,
        peakVelocityMs: tolSpec.unit === 'm/s' ? val : undefined,
        vtiCm: tolSpec.unit === 'cm' ? val : undefined,
        meanGradientMmHg: tolSpec.unit === 'mmHg' ? val : undefined,
        displayLabel: `${val} ${tolSpec.unit} (Tol ±${appliedTol} ${tolSpec.unit})`,
      },
      authorRole: 'specialist' as const,
      revealsAnswer: true,
      createdAtIso: new Date().toISOString(),
    };
    await runCaseUpdate(targetCase, 'update_metadata', {
      referenceMeasurements: [...(targetCase.referenceMeasurements || []), newRefOverlay],
    });
    setRefMeasureValue('');
    setRefMethodDoc('');
    setRefCustomTol('');
  };

  const handleSaveReferenceCycleFrames = async (targetCase: CardiologyEchoCaseRecord) => {
    const edIdx = Number(refEdFrameIdx);
    const esIdx = Number(refEsFrameIdx);
    const firstAsset = targetCase.mediaAssets[0];
    if (!firstAsset || !Number.isFinite(edIdx) || !Number.isFinite(esIdx) || edIdx < 0 || esIdx < 0) {
      setErrorMessage('Enter valid non-negative ED and ES frame indices.');
      return;
    }
    const fps = firstAsset.nominalFps || 30;
    const markers = [
      ...(targetCase.referenceCycleMarkers || []).filter(
        (m) => m.assetId !== firstAsset.assetId || m.authorRole !== 'specialist'
      ),
      {
        id: `ref_ed_${Date.now()}`,
        assetId: firstAsset.assetId,
        phase: 'end_diastole' as const,
        label: `Specialist Verified ED Frame (${edIdx})`,
        frameIndex: Math.round(edIdx),
        timestampMs: Math.round((edIdx / fps) * 1000),
        authorRole: 'specialist' as const,
        revealsAnswer: true,
      },
      {
        id: `ref_es_${Date.now() + 1}`,
        assetId: firstAsset.assetId,
        phase: 'end_systole' as const,
        label: `Specialist Verified ES Frame (${esIdx})`,
        frameIndex: Math.round(esIdx),
        timestampMs: Math.round((esIdx / fps) * 1000),
        authorRole: 'specialist' as const,
        revealsAnswer: true,
      },
    ];
    await runCaseUpdate(targetCase, 'update_metadata', {
      referenceCycleMarkers: markers,
    });
  };

  if (!isAdmin) {
    return (
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-6 text-sm text-slate-600 dark:text-slate-300">
        Verified Specialist Administrator authentication is required to access the Admin Echo Dataset
        &amp; Media Manager.
      </div>
    );
  }

  const totalCineCount = cases.reduce(
    (sum, c) => sum + c.mediaAssets.filter((a) => a.mediaKind === 'cine_video').length,
    0
  );
  const totalStaticCount = cases.reduce(
    (sum, c) => sum + c.mediaAssets.filter((a) => a.mediaKind === 'static_image').length,
    0
  );
  const storagePct = Math.min(100, Math.round((pilotStorageBytes / pilotStorageBudgetBytes) * 100));

  // Section 23 Live Calibration & Measurement Readiness Reconciliation
  const reconciliationEntries = cases.map((c) => reconcileEchoCaseReadiness(c));
  const spatialReadyCount = reconciliationEntries.filter((e) => e.hasVerifiedSpatialCalibration).length;
  const temporalReadyCount = reconciliationEntries.filter((e) => e.hasVerifiedTemporalCalibration).length;
  const dopplerReadyCount = reconciliationEntries.filter((e) => e.hasVerifiedDopplerCalibration).length;
  const samePatientMultiViewCount = reconciliationEntries.filter(
    (e) => e.isMultiView && e.samePatientLinkageConfirmed
  ).length;
  const specialistValidatedRefCount = reconciliationEntries.filter(
    (e) => e.hasSpecialistConfirmedMeasurements
  ).length;
  const scoredEligibleCount = reconciliationEntries.filter(
    (e) => e.suitableForScoredMeasurementExam
  ).length;

  return (
    <div className="space-y-6">
      {/* Architecture, Pilot Budget & Security Header */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#0B1F3A] dark:text-white flex items-center gap-2">
              <FileVideo className="w-5 h-5 text-[#9F1239] dark:text-rose-400" />
              <span>Admin Echo Dataset, Media &amp; Specialist Measurement Manager (Phase 4C)</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Authentic Cases: <span className="font-mono font-semibold">{cases.length}</span> ·
              Cine Loops: <span className="font-mono font-semibold">{totalCineCount}</span> ·
              Static Images: <span className="font-mono font-semibold">{totalStaticCount}</span> ·
              Private Storage:{' '}
              <span className="font-mono font-semibold">
                {(pilotStorageBytes / (1024 * 1024)).toFixed(2)} /{' '}
                {(pilotStorageBudgetBytes / (1024 * 1024)).toFixed(0)} MB ({storagePct}%)
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={loadAdminCatalog}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Catalog ({cases.length})</span>
          </button>
        </div>

        <div className="p-3 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
          <div className="space-y-1">
            <p>
              <strong>Storage Persistence &amp; Format Policy:</strong> Curated Phase 4B pilot H.264
              MP4 clips reside in private repository-backed server storage (
              <code>server/private-echo-assets/</code>, <code>repository_backed</code>) — never inside{' '}
              <code>public/</code>. New admin runtime uploads reside on{' '}
              <code>ephemeral_runtime_disk</code>. AVI/OGV uploads are automatically converted to
              H.264 MP4 via FFmpeg; native <code>.dcm</code>, <code>.mhd/.raw</code>, and{' '}
              <code>.nii/.nii.gz</code> files are safely rejected with offline conversion instructions.
            </p>
            <p>
              <strong>Zero Auto-Publishing &amp; Firestore Authority:</strong> All imported clinical
              cases start unpublished. Firestore <code>cardio_echo_cases</code> governs publication,
              withdrawal, and rejection authority over local seed metadata.
            </p>
          </div>
        </div>

        {statusMessage && (
          <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-900 dark:text-emerald-200">
            {statusMessage}
          </div>
        )}
        {errorMessage && (
          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200">
            {errorMessage}
          </div>
        )}
      </div>

      {/* SECTION 23: SPECIALIST MEASUREMENT VALIDATION & CALIBRATION READINESS DASHBOARD */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Phase 4C Calibration Readiness &amp; Specialist Measurement Validation Backlog
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Live audit reconciled directly from stored case metadata. Source dataset labels are never auto-validated as specialist reference measurements.
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            Guideline Baseline: 2025 ASE Diastolic/RH · 2025 ESC VHD · 2024 ASE Prosthetic · 2017/2015 ASE
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-xs">
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[10px] text-slate-500">Spatial Calibrated</p>
            <p className="font-mono font-bold text-[#0B1F3A] dark:text-white">{spatialReadyCount}/{cases.length}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[10px] text-slate-500">Temporal Calibrated</p>
            <p className="font-mono font-bold text-[#0B1F3A] dark:text-white">{temporalReadyCount}/{cases.length}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[10px] text-slate-500">Doppler Calibrated</p>
            <p className="font-mono font-bold text-[#0B1F3A] dark:text-white">{dopplerReadyCount}/{cases.length}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[10px] text-slate-500">Same-Pt Multi-View</p>
            <p className="font-mono font-bold text-[#0B1F3A] dark:text-white">{samePatientMultiViewCount}/{cases.length}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[10px] text-slate-500">Specialist Refs</p>
            <p className="font-mono font-bold text-[#0B1F3A] dark:text-white">{specialistValidatedRefCount}/{cases.length}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[10px] text-slate-500">Scored Exam Ready</p>
            <p className="font-mono font-bold text-[#9F1239] dark:text-rose-400">{scoredEligibleCount}/{cases.length}</p>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[10px] text-slate-500">Validation Backlog</p>
            <p className="font-mono font-bold text-amber-700 dark:text-amber-400">{cases.length - scoredEligibleCount}/{cases.length}</p>
          </div>
        </div>
      </div>

      {/* SECTION A: VERIFIED ECHO DATASET REGISTRY (LICENCE & REDISTRIBUTION AUDIT) */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
              <span>Verified Echocardiography Dataset Registry ({datasets.length} Evaluated)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Explicitly separates code licence, metadata licence, clinical media licence, and
              weights licence. Restricted / DUA / NC / ND datasets are blocked from automatic import.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-3">Dataset</th>
                <th className="py-2 pr-3">Status</th>
                <th className="py-2 pr-3">Clinical Media Licence (vs Code)</th>
                <th className="py-2 pr-3">Formats &amp; Views</th>
                <th className="py-2">Calibration &amp; Constraints</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {datasets.map((ds) => {
                const eligible = ds.verificationStatus === 'Verified and eligible';
                return (
                  <tr key={ds.datasetId} className="align-top">
                    <td className="py-2.5 pr-3 max-w-[240px]">
                      <p className="font-semibold text-[#0B1F3A] dark:text-white">
                        {ds.datasetName}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {ds.sourceInstitution}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                        DOI: {ds.doi}
                      </p>
                    </td>
                    <td className="py-2.5 pr-3 whitespace-nowrap">
                      <span
                        className={`font-semibold ${
                          eligible
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {eligible ? '● ' : '■ '}
                        {ds.verificationStatus}
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Verified {ds.verificationDate}
                      </p>
                    </td>
                    <td className="py-2.5 pr-3 max-w-[260px] space-y-0.5">
                      <p className="text-slate-800 dark:text-slate-200">
                        <strong>Media:</strong> {ds.licenceBreakdown.clinicalMediaLicence}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        <strong>Code:</strong> {ds.licenceBreakdown.codeLicence}
                        {ds.licenceBreakdown.modelWeightsLicence
                          ? ` · Weights: ${ds.licenceBreakdown.modelWeightsLicence}`
                          : ''}
                      </p>
                    </td>
                    <td className="py-2.5 pr-3 max-w-[200px]">
                      <p className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                        {ds.fileFormats.join(', ')}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {ds.approxRecordingCount}
                      </p>
                    </td>
                    <td className="py-2.5 max-w-[280px] space-y-1">
                      <p className="text-[11px] text-slate-700 dark:text-slate-300">
                        {ds.calibrationAvailability}
                      </p>
                      {ds.manualOwnerAcquisitionGuide && (
                        <p className="text-[11px] text-amber-800 dark:text-amber-300">
                          <strong>Owner Path:</strong> {ds.manualOwnerAcquisitionGuide}
                        </p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION B: CONTROLLED LOCAL MEDIA UPLOADER & FFmpeg CONVERTER */}
      <form
        onSubmit={handleCreateCase}
        className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
      >
        <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-2">
          <Upload className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
          <span>1. Upload Authentic Local Media (MP4 / WebM / AVI→MP4 / OGV→MP4 / PNG / JPEG)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 p-3.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
          <label className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
            <span className="font-medium">Dataset Licence Gate</span>
            <select
              value={uploadDatasetId}
              onChange={(e) => setUploadDatasetId(e.target.value)}
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs"
            >
              <option value="custom_owner_licensed">Owner-Licensed Institutional Media</option>
              {datasets.map((ds) => (
                <option key={ds.datasetId} value={ds.datasetId}>
                  {ds.datasetName.slice(0, 42)} ({ds.verificationStatus})
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
            <span className="font-medium">Imaging View</span>
            <select
              value={uploadView}
              onChange={(e) => setUploadView(e.target.value as EchoStandardView)}
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs"
            >
              {ECHO_STANDARD_VIEWS.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
            <span className="font-medium">Imaging Modality</span>
            <select
              value={uploadModality}
              onChange={(e) => setUploadModality(e.target.value as EchoImagingModality)}
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs"
            >
              {(Object.keys(ECHO_MODALITY_LABELS) as EchoImagingModality[]).map((mod) => (
                <option key={mod} value={mod}>
                  {ECHO_MODALITY_LABELS[mod]}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={uploadHasBurnedInLabel}
                onChange={(e) => setUploadHasBurnedInLabel(e.target.checked)}
                className="accent-[#9F1239]"
              />
              <span>Burned-in diagnostic label</span>
            </label>
            <label className="inline-flex items-center justify-center gap-2 px-3 min-h-[40px] rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer hover:bg-[#132E54] dark:hover:bg-[#BE123C]">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? 'Probing & Converting...' : `Upload (<= ${maxUploadMb} MB)`}</span>
              <input
                type="file"
                accept="video/mp4,video/webm,video/x-msvideo,video/ogg,image/png,image/jpeg,.avi,.ogv"
                onChange={handleFileUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {stagedAssets.length > 0 && (
          <div className="p-3 rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-1.5">
            <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-300">
              Staged Verified Media Assets ({stagedAssets.length})
            </p>
            {stagedAssets.map((a) => (
              <p key={a.assetId} className="text-xs font-mono text-slate-700 dark:text-slate-300">
                {a.assetId} · {a.mimeType} · {a.widthPx}×{a.heightPx}px · {a.view} · SHA256:{' '}
                {a.checksumSha256?.slice(0, 12)}… · Calibration: {a.calibration.verificationStatus}
              </p>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">Neutral Case Code</span>
            <input
              type="text"
              required
              value={caseCode}
              onChange={(e) => setCaseCode(e.target.value)}
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs"
            />
          </label>
          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Learner-Safe Neutral Title (No Diagnosis)
            </span>
            <input
              type="text"
              required
              value={learnerSafeTitle}
              onChange={(e) => setLearnerSafeTitle(e.target.value)}
              placeholder="e.g., Apical 4-Chamber Systolic Function Study"
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
            />
          </label>
          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Protected Diagnostic Title (Admin Only)
            </span>
            <input
              type="text"
              required
              value={diagnosticTitle}
              onChange={(e) => setDiagnosticTitle(e.target.value)}
              placeholder="Never exposed pre-submission"
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
            />
          </label>

          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">Clinical Category</span>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
            />
          </label>
          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">Difficulty</span>
            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value as CardiologyEchoCaseRecord['difficulty'])
              }
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
            >
              <option value="Foundation">Foundation</option>
              <option value="Advanced">Advanced</option>
              <option value="Specialist / Board Examination">Specialist / Board Examination</option>
            </select>
          </label>
          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              De-Identification Status
            </span>
            <select
              value={deIdentificationStatus}
              onChange={(e) =>
                setDeIdentificationStatus(
                  e.target.value as 'Pending Verification' | 'Verified De-Identified'
                )
              }
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
            >
              <option value="Pending Verification">Pending Verification</option>
              <option value="Verified De-Identified">Verified De-Identified</option>
            </select>
          </label>

          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">Dataset Name</span>
            <input
              type="text"
              value={datasetName}
              onChange={(e) => setDatasetName(e.target.value)}
              placeholder="e.g., Open-Access Cardiology Archive"
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
            />
          </label>
          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">Licence</span>
            <input
              type="text"
              value={licence}
              onChange={(e) => setLicence(e.target.value)}
              placeholder="e.g., CC BY 4.0"
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
            />
          </label>
          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Original Source / Record ID (Protected)
            </span>
            <input
              type="text"
              value={originalRecordId}
              onChange={(e) => setOriginalRecordId(e.target.value)}
              placeholder="Admin-only provenance identifier"
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Attribution Text &amp; Source URL
            </span>
            <input
              type="text"
              value={attributionText}
              onChange={(e) => setAttributionText(e.target.value)}
              placeholder="Full mandatory citation & licence URL"
              className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
            />
          </label>
          <label className="text-xs space-y-1">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Original Source URL &amp; Linked Question IDs
            </span>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={originalSource}
                onChange={(e) => setOriginalSource(e.target.value)}
                placeholder="https://..."
                className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
              />
              <input
                type="text"
                value={linkedQuestionIdsText}
                onChange={(e) => setLinkedQuestionIdsText(e.target.value)}
                placeholder="ECHO-Q-001, ECHO-Q-002"
                className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs"
              />
            </div>
          </label>
        </div>

        <label className="block text-xs space-y-1">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            Clinical Vignette (Learner-Safe)
          </span>
          <textarea
            rows={2}
            value={clinicalVignette}
            onChange={(e) => setClinicalVignette(e.target.value)}
            placeholder="De-identified clinical presentation without revealing the final diagnosis..."
            className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
          />
        </label>

        <button
          type="submit"
          disabled={stagedAssets.length === 0}
          className="inline-flex items-center gap-2 px-4 min-h-[40px] rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold hover:bg-[#132E54] dark:hover:bg-[#BE123C] disabled:opacity-40 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create Unpublished Echo Case</span>
        </button>
      </form>

      {/* SECTION C: AUTHENTIC CLINICAL CASES, TECHNICAL QC, CSV/CONTOUR IMPORT & SPECIALIST REVIEW */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
          <span>2. Clinical Echo Catalog, Technical QC &amp; Specialist Approval ({cases.length})</span>
        </h3>

        {cases.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            No authentic echocardiography cases imported yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="space-y-2 max-h-[760px] overflow-y-auto pr-1">
              {cases.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCaseId(c.id)}
                  className={`w-full text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                    selectedCase?.id === c.id
                      ? 'border-[#9F1239] bg-rose-50/40 dark:bg-rose-950/20'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-[#0B1F3A] dark:text-white">
                      {c.caseCode}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {c.workflowStatus}
                    </span>
                  </div>
                  <p className="font-medium text-slate-800 dark:text-slate-200 mt-1 line-clamp-2">
                    {c.diagnosticTitle}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {c.category} · {c.mediaAssets.length} clip(s) · {c.storagePersistence}
                  </p>
                </button>
              ))}
            </div>

            {selectedCase && (
              <div className="lg:col-span-2 space-y-4">
                {/* Admin-Authorised Live HTTP Range Video Preview */}
                <InteractiveEchoViewer
                  assets={selectedCase.mediaAssets}
                  annotations={selectedCase.annotations}
                  referenceMeasurements={selectedCase.referenceMeasurements}
                  referenceCycleMarkers={selectedCase.referenceCycleMarkers}
                  datasetReferenceMeasurements={selectedCase.datasetReferenceMeasurements}
                  segmentationContours={selectedCase.segmentationContours}
                  learnerMode={false}
                  answerSubmitted={true}
                  authToken={idToken}
                  caseIdForCacheScope={selectedCase.id}
                />

                {/* Protected Provenance & Checksum Inspector */}
                <div className="p-4 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 text-xs space-y-1.5">
                  <p className="font-semibold text-[#0B1F3A] dark:text-white">
                    Protected Provenance, Codec &amp; Checksum Manifest ({selectedCase.caseCode})
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    <strong>Diagnostic Title (Protected):</strong> {selectedCase.diagnosticTitle}
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    <strong>Source Record ID (Protected):</strong>{' '}
                    <span className="font-mono">{selectedCase.originalRecordId || 'N/A'}</span>
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    <strong>Licence &amp; Attribution:</strong> {selectedCase.provenance.licence} ·{' '}
                    {selectedCase.provenance.attributionText}
                  </p>
                  {selectedCase.mediaAssets.map((a) => (
                    <div
                      key={a.assetId}
                      className="pt-1.5 border-t border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-600 dark:text-slate-400 space-y-0.5"
                    >
                      <p>
                        {a.opaqueFilename} · {a.widthPx}×{a.heightPx}px · {a.durationSec}s ·{' '}
                        {a.verifiedFrameCount ?? '?'} frames @ {a.nominalFps ?? '?'} fps ·{' '}
                        {a.codec || a.mimeType} ({a.pixelFormat || 'n/a'}) ·{' '}
                        {((a.fileSizeBytes || 0) / 1024).toFixed(1)} KB
                      </p>
                      <p>
                        Converted SHA-256: {a.convertedChecksumSha256 || a.checksumSha256 || 'n/a'}
                        {a.sourceChecksumSha256
                          ? ` | Source SHA-256: ${a.sourceChecksumSha256.slice(0, 16)}…`
                          : ''}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Automated Technical QC Report (Explicitly separated from Specialist Validation) */}
                {selectedCase.technicalQcReport && (
                  <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <span>
                          Automated Technical QC Report (
                          {selectedCase.technicalQcReport.passed ? 'Technical Pass' : 'Failed'})
                        </span>
                      </p>
                      <span className="text-[11px] font-mono text-amber-800 dark:text-amber-300">
                        NOT Specialist Clinical Validation
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                      {selectedCase.technicalQcReport.checks.map((chk) => (
                        <div
                          key={chk.code}
                          className="p-2 rounded bg-slate-50 dark:bg-[#091426] border border-slate-200/70 dark:border-slate-800"
                        >
                          <span
                            className={`font-semibold ${
                              chk.status === 'pass'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : chk.status === 'warning'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-rose-700 dark:text-rose-400'
                            }`}
                          >
                            [{chk.status.toUpperCase()}] {chk.label}:
                          </span>{' '}
                          <span className="text-slate-600 dark:text-slate-400">{chk.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Phase 4B Dataset Metadata CSV & Segmentation Contour Importers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
                    <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
                      <FileSpreadsheet className="w-3.5 h-3.5 text-[#9F1239]" />
                      <span>Import Dataset Reference CSV</span>
                    </p>
                    <textarea
                      rows={3}
                      value={csvImportText}
                      onChange={(e) => setCsvImportText(e.target.value)}
                      placeholder="Paste FileList.csv, MeasurementsList.csv, or sourceRecordId,lvefPercent,edvMl,esvMl..."
                      className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-[11px]"
                    />
                    <button
                      type="button"
                      disabled={!csvImportText.trim()}
                      onClick={() => handleImportCsvMetadata(selectedCase)}
                      className="px-3 min-h-[34px] text-xs font-semibold rounded-lg bg-[#0B1F3A] text-white disabled:opacity-40 cursor-pointer"
                    >
                      Import CSV Reference Values
                    </button>
                  </div>

                  <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
                    <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                      Import Segmentation Contours (JSON, Alignment-Checked)
                    </p>
                    <textarea
                      rows={3}
                      value={contourJsonText}
                      onChange={(e) => setContourJsonText(e.target.value)}
                      placeholder='[{"id":"c1","assetId":"...","view":"...","structure":"lv_endocardium","phase":"end_diastole","frameIndex":0,"expectedWidthPx":800,"expectedHeightPx":564,"points":[{"x":100,"y":100},{"x":200,"y":100},{"x":150,"y":200}],"provenance":"specialist_verified","sourceLabel":"Manual"}]'
                      className="w-full p-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-[11px]"
                    />
                    <button
                      type="button"
                      disabled={!contourJsonText.trim()}
                      onClick={() => handleImportContours(selectedCase)}
                      className="px-3 min-h-[34px] text-xs font-semibold rounded-lg bg-[#0B1F3A] text-white disabled:opacity-40 cursor-pointer"
                    >
                      Validate &amp; Attach Contours
                    </button>
                  </div>
                </div>

                {/* Specialist Review Checklist */}
                <div className="p-4 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                      Specialist Governance Checklist — {selectedCase.caseCode} (Status:{' '}
                      {selectedCase.workflowStatus})
                    </p>
                    <span className="text-[11px] font-mono text-slate-500">
                      v{selectedCase.version} · {selectedCase.storagePersistence}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(
                      [
                        ['mediaPlaybackVerified', 'Media playback verified'],
                        ['viewLabelsVerified', 'Imaging view labels verified'],
                        [
                          'calibrationVerifiedOrMarkedUnavailable',
                          'Calibration verified or marked unavailable',
                        ],
                        ['deIdentificationVerified', 'Visual PHI / de-identification verified'],
                        ['licenceAttributionVerified', 'Source licence & attribution verified'],
                        ['clinicalInterpretationVerified', 'Clinical interpretation verified'],
                        [
                          'guidelineAlignmentVerified',
                          'ESC / ACC-AHA / EACVI guideline alignment verified',
                        ],
                        [
                          'examSuitabilityConfirmed',
                          'Suitable for examination delivery (no burned-in spoilers)',
                        ],
                      ] as [keyof EchoSpecialistChecklist, string][]
                    ).map(([key, label]) => (
                      <label
                        key={key}
                        className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCase.specialistChecklist[key]}
                          onChange={() => handleToggleChecklist(selectedCase, key)}
                          className="accent-[#9F1239]"
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>

                  {pubValidation && pubValidation.blockers.length > 0 && (
                    <div className="text-xs text-rose-700 dark:text-rose-300 space-y-0.5 pt-1">
                      <p className="font-semibold">Publication blockers:</p>
                      {pubValidation.blockers.map((b, i) => (
                        <p key={i}>• {b}</p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Annotation Authoring */}
                <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-3">
                  <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                    Add Persistent or Frame-Range Annotation ({selectedCase.annotations.length}{' '}
                    existing)
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={annTitle}
                      onChange={(e) => setAnnTitle(e.target.value)}
                      placeholder="Annotation title"
                      className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426]"
                    />
                    <select
                      value={annCategory}
                      onChange={(e) => setAnnCategory(e.target.value as EchoAnnotationCategory)}
                      className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426]"
                    >
                      {ECHO_ANNOTATION_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <select
                      value={annPersistence}
                      onChange={(e) =>
                        setAnnPersistence(e.target.value as 'persistent' | 'frame_range')
                      }
                      className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426]"
                    >
                      <option value="persistent">Persistent across clip</option>
                      <option value="frame_range">Specific time range (ms)</option>
                    </select>
                  </div>
                  {annPersistence === 'frame_range' && (
                    <div className="flex items-center gap-3 text-xs">
                      <label className="flex items-center gap-1.5">
                        <span>Start ms:</span>
                        <input
                          type="number"
                          value={annStartTimeMs}
                          onChange={(e) => setAnnStartTimeMs(Number(e.target.value))}
                          className="w-24 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono"
                        />
                      </label>
                      <label className="flex items-center gap-1.5">
                        <span>End ms:</span>
                        <input
                          type="number"
                          value={annEndTimeMs}
                          onChange={(e) => setAnnEndTimeMs(Number(e.target.value))}
                          className="w-24 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono"
                        />
                      </label>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="text"
                      value={annDesc}
                      onChange={(e) => setAnnDesc(e.target.value)}
                      placeholder="Educational explanation for post-submission review..."
                      className="flex-1 min-w-[200px] min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426]"
                    />
                    <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={annRevealsAnswer}
                        onChange={(e) => setAnnRevealsAnswer(e.target.checked)}
                        className="accent-[#9F1239]"
                      />
                      <span>Reveals answer (hidden pre-submit)</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => handleAddAnnotation(selectedCase)}
                      disabled={!annTitle.trim()}
                      className="px-3 min-h-[36px] text-xs font-semibold rounded-lg bg-[#0B1F3A] text-white disabled:opacity-40 cursor-pointer"
                    >
                      Save Annotation
                    </button>
                  </div>
                </div>

                {/* Phase 4C Section 23: Specialist Reference Measurements, Tolerances & ED/ES Frame Validation */}
                <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#091426] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                      Specialist Measurement Reference &amp; ED/ES Frame Validation ({selectedCase.referenceMeasurements?.length ?? 0} refs · {selectedCase.referenceCycleMarkers?.length ?? 0} cycle markers)
                    </p>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {reconcileEchoCaseReadiness(selectedCase).suitableForScoredMeasurementExam
                        ? 'Scored Exam Eligible'
                        : 'Scoring Blocked (Calibration / Specialist Ref Required)'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-xs">
                    <select
                      value={refParamKey}
                      onChange={(e) => setRefParamKey(e.target.value as EchoChallengeParameterKey)}
                      className="min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
                    >
                      {Object.values(ECHO_MEASUREMENT_TOLERANCES).map((t) => (
                        <option key={t.parameterKey} value={t.parameterKey}>
                          {t.label} (±{t.absoluteTolerance} {t.unit})
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      step="0.1"
                      value={refMeasureValue}
                      onChange={(e) => setRefMeasureValue(e.target.value)}
                      placeholder={`Ref value (${ECHO_MEASUREMENT_TOLERANCES[refParamKey].unit})`}
                      className="min-h-[36px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] font-mono"
                    />
                    <input
                      type="number"
                      step="0.1"
                      value={refCustomTol}
                      onChange={(e) => setRefCustomTol(e.target.value)}
                      placeholder={`Custom ±tol (default ${ECHO_MEASUREMENT_TOLERANCES[refParamKey].absoluteTolerance})`}
                      className="min-h-[36px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveSpecialistReferenceMeasurement(selectedCase)}
                      disabled={!refMeasureValue.trim() || !refMethodDoc.trim()}
                      className="px-3 min-h-[36px] rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white font-semibold disabled:opacity-40 cursor-pointer"
                    >
                      Save Specialist Ref
                    </button>
                  </div>
                  <input
                    type="text"
                    value={refMethodDoc}
                    onChange={(e) => setRefMethodDoc(e.target.value)}
                    placeholder="Required measurement method documentation (e.g., 2D inner-edge mid-systolic PLAX at aortic leaflet insertion)..."
                    className="w-full min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30]"
                  />

                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      Reference Frame ED/ES:
                    </span>
                    <input
                      type="number"
                      min={0}
                      value={refEdFrameIdx}
                      onChange={(e) => setRefEdFrameIdx(e.target.value)}
                      placeholder="ED frame"
                      className="w-24 min-h-[34px] px-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] font-mono"
                    />
                    <input
                      type="number"
                      min={0}
                      value={refEsFrameIdx}
                      onChange={(e) => setRefEsFrameIdx(e.target.value)}
                      placeholder="ES frame"
                      className="w-24 min-h-[34px] px-2 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveReferenceCycleFrames(selectedCase)}
                      className="px-3 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] font-semibold text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Validate ED / ES Frames
                    </button>
                  </div>
                </div>

                {/* Workflow Transitions */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    placeholder="Specialist audit / review notes..."
                    className="flex-1 min-w-[220px] min-h-[38px] px-3 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426]"
                  />
                  {(
                    [
                      ['technical_validate', 'Technical Validation'],
                      ['submit_for_review', 'Submit for Review'],
                      ['approve', 'Approve'],
                      ['publish', 'Publish'],
                      ['return', 'Return'],
                      ['withdraw', 'Withdraw'],
                      ['flag', 'Flag'],
                      ['reject', 'Reject'],
                    ] as const
                  ).map(([action, label]) => (
                    <button
                      key={action}
                      type="button"
                      onClick={() => runCaseUpdate(selectedCase, action)}
                      className={`inline-flex items-center gap-1 px-3 min-h-[38px] text-xs font-semibold rounded-lg border cursor-pointer ${
                        action === 'publish'
                          ? 'bg-emerald-700 text-white border-emerald-700 hover:bg-emerald-800'
                          : action === 'reject' || action === 'withdraw'
                          ? 'border-rose-300 text-rose-700 dark:border-rose-800 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40'
                          : 'border-slate-300 dark:border-slate-700 text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {action === 'publish' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* SECTION D: IMPORT AUDIT HISTORY LOG */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-2">
          <History className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
          <span>Echo Media Import Audit History ({importHistory.length})</span>
        </h3>
        {importHistory.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">No import events recorded yet.</p>
        ) : (
          <div className="space-y-2">
            {importHistory.slice(0, 12).map((entry) => (
              <div
                key={entry.importId}
                className="p-3 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 text-xs flex flex-wrap items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <p className="font-semibold text-[#0B1F3A] dark:text-white">
                    {entry.mode} · <span className="font-mono">{entry.datasetId}</span>
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">{entry.notes}</p>
                </div>
                <div className="text-right font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <p>
                    Imported: {entry.importedCount} · FFmpeg: {entry.convertedViaFfmpegCount} ·
                    Rejected: {entry.rejectedCount}
                  </p>
                  <p>{entry.timestampIso.slice(0, 19).replace('T', ' ')} UTC</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
