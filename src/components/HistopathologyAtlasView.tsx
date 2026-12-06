import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Info,
  Layers,
  Maximize2,
  Microscope,
  RotateCcw,
  ShieldCheck,
  Tag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  ATLAS_DISEASES,
  ATLAS_SIDE_BY_SIDE_COMPARISONS,
  findPlateById,
  IDENTIFY_PATHOLOGY_CASES,
  isVerifiedPathologyImageAvailable,
  type AtlasDiseaseId,
  type AtlasLearningPoint,
  type MicroscopyTechnique,
  type VerifiedPathologyImage,
} from '../data/pathologyAtlas';

type AtlasSubTab = 'atlas' | 'comparison' | 'identify';
type ComparisonModeType = 'disease_vs_disease' | 'same_disease_techniques';

interface VerifiedPathologyViewerProps {
  plate: VerifiedPathologyImage;
  compact?: boolean;
}

function VerifiedPathologyViewer({ plate, compact = false }: VerifiedPathologyViewerProps) {
  const [zoomPercent, setZoomPercent] = useState<number>(100);
  const [showAnnotations, setShowAnnotations] = useState<boolean>(true);
  const [showFindings, setShowFindings] = useState<boolean>(true);
  const [fullSizeOpen, setFullSizeOpen] = useState<boolean>(false);

  const hasVerifiedImage = isVerifiedPathologyImageAvailable(plate);

  const handleZoomIn = () => {
    setZoomPercent((prev) => Math.min(250, prev + 25));
  };

  const handleZoomOut = () => {
    setZoomPercent((prev) => Math.max(100, prev - 25));
  };

  const handleResetZoom = () => {
    setZoomPercent(100);
  };

  useEffect(() => {
    if (!fullSizeOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullSizeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullSizeOpen]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Viewer Header & Provenance Status */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-[#0B1F3A] text-white text-[11px] font-semibold">
            {plate.technique}
          </span>
          <span
            className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
              hasVerifiedImage
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-900 border-amber-200'
            }`}
          >
            {hasVerifiedImage ? 'Verified Image' : 'Image Verification: Pending'}
          </span>
        </div>

        {/* Viewer Controls (Zoom, Reset, Full Size, Annotations, Diagnostic Findings) */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={!hasVerifiedImage || zoomPercent <= 100}
            onClick={handleZoomOut}
            title={
              hasVerifiedImage
                ? 'Zoom out'
                : 'Zoom activates when a verified pathology image is available'
            }
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <ZoomOut className="w-3 h-3" />
          </button>
          <span className="text-[11px] font-mono text-slate-600 px-1">{zoomPercent}%</span>
          <button
            type="button"
            disabled={!hasVerifiedImage || zoomPercent >= 250}
            onClick={handleZoomIn}
            title={
              hasVerifiedImage
                ? 'Zoom in'
                : 'Zoom activates when a verified pathology image is available'
            }
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <ZoomIn className="w-3 h-3" />
          </button>
          <button
            type="button"
            disabled={!hasVerifiedImage || zoomPercent === 100}
            onClick={handleResetZoom}
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
          <button
            type="button"
            disabled={!hasVerifiedImage}
            onClick={() => setFullSizeOpen(true)}
            title={
              hasVerifiedImage
                ? 'View full size'
                : 'Full-size viewer activates when a verified pathology image is available'
            }
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <Maximize2 className="w-3 h-3" />
            Full Size
          </button>
          <button
            type="button"
            onClick={() => setShowAnnotations((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border transition-colors ${
              showAnnotations
                ? 'bg-teal-50 text-teal-800 border-teal-300'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Tag className="w-3 h-3" />
            {showAnnotations ? 'Hide Labels' : 'Show Labels'}
          </button>
          <button
            type="button"
            onClick={() => setShowFindings((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border transition-colors ${
              showFindings
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {showFindings ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            {showFindings ? 'Hide Findings' : 'Show Findings'}
          </button>
        </div>
      </div>

      {/* Specimen Image Viewport or Verified-Image Unavailable Gate */}
      <div className={`p-4 space-y-4 ${compact ? '' : 'sm:p-5'}`}>
        {hasVerifiedImage && plate.imageUrl ? (
          <div className="relative overflow-auto border border-slate-200 rounded-lg bg-slate-950 flex items-center justify-center max-h-[380px]">
            <img
              src={plate.imageUrl}
              alt={plate.caption}
              style={{
                transform: `scale(${zoomPercent / 100})`,
                transformOrigin: 'center center',
              }}
              className="max-w-full max-h-[360px] object-contain transition-transform duration-150 select-none"
            />
          </div>
        ) : (
          <div className="border border-dashed border-slate-300 bg-slate-50 rounded-lg p-5 text-center space-y-2">
            <div className="mx-auto w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500">
              <Microscope className="w-4 h-4" />
            </div>
            <p className="text-sm font-semibold text-[#0B1F3A]">
              Verified pathology image not yet available.
            </p>
            <p className="text-xs text-slate-600 max-w-xl mx-auto leading-relaxed">
              Only authentic renal biopsy micrographs with confirmed medical provenance and explicit
              reuse permission are displayed. Review the verified staining metadata, annotation
              labels, and diagnostic findings below.
            </p>
          </div>
        )}

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 border border-slate-200 rounded-lg p-3.5">
          <div>
            <span className="font-semibold text-[#0B1F3A]">Caption: </span>
            <span className="text-slate-700">{plate.caption}</span>
          </div>
          <div>
            <span className="font-semibold text-[#0B1F3A]">Staining Method: </span>
            <span className="text-slate-700">{plate.stainingMethod}</span>
          </div>
          <div>
            <span className="font-semibold text-[#0B1F3A]">Disease Association: </span>
            <span className="text-slate-700">{plate.diseaseAssociation}</span>
          </div>
          <div>
            <span className="font-semibold text-[#0B1F3A]">Source &amp; Licence: </span>
            <span className="text-slate-700">
              {plate.sourceAttribution && plate.licenseInfo
                ? `${plate.sourceAttribution} (${plate.licenseInfo})`
                : 'Awaiting verified pathology archive attribution and reuse permission'}
            </span>
          </div>
        </div>

        {/* Optional Annotation Labels */}
        {showAnnotations && plate.annotations.length > 0 && (
          <div className="border border-teal-200 bg-teal-50/40 rounded-lg p-3.5 space-y-2">
            <p className="text-[11px] font-bold text-teal-900 uppercase tracking-wide flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              Structural Annotation Labels ({plate.annotations.length})
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {plate.annotations.map((ann, idx) => (
                <div
                  key={ann.id}
                  className="bg-white border border-teal-200/80 rounded-lg p-2.5 text-xs space-y-0.5"
                >
                  <p className="font-semibold text-[#0B1F3A]">
                    [{idx + 1}] {ann.label}{' '}
                    <span className="font-normal text-teal-800">· {ann.region}</span>
                  </p>
                  <p className="text-slate-600 leading-relaxed">{ann.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Show/Hide Key Diagnostic Findings */}
        {showFindings ? (
          <div className="border border-slate-200 rounded-lg p-3.5 space-y-2">
            <p className="text-[11px] font-bold text-[#0B1F3A] uppercase tracking-wide">
              Key Morphological Findings
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {plate.keyMorphologicalFindings.map((finding) => (
                <li key={finding} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{finding}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="border border-slate-200 bg-slate-50 rounded-lg px-3.5 py-2.5 text-xs text-slate-600 flex items-center justify-between gap-2">
            <span>Diagnostic findings hidden for self-testing.</span>
            <button
              type="button"
              onClick={() => setShowFindings(true)}
              className="text-teal-800 font-semibold hover:underline"
            >
              Reveal Findings
            </button>
          </div>
        )}
      </div>

      {/* Full-Size Modal Viewer (active when a verified micrograph is present) */}
      {fullSizeOpen && hasVerifiedImage && plate.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={plate.caption}
          onClick={() => setFullSizeOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/85 flex flex-col p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col flex-1 min-h-0"
          >
          <div className="flex flex-wrap items-center justify-between gap-3 text-white pb-3 border-b border-slate-800">
            <div>
              <p className="text-sm font-bold">{plate.caption}</p>
              <p className="text-xs text-slate-300">
                {plate.stainingMethod} · {plate.sourceAttribution} ({plate.licenseInfo})
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoomPercent <= 100}
                className="px-2.5 py-1 text-xs bg-slate-800 rounded hover:bg-slate-700 disabled:opacity-40"
              >
                -
              </button>
              <span className="text-xs font-mono">{zoomPercent}%</span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoomPercent >= 250}
                className="px-2.5 py-1 text-xs bg-slate-800 rounded hover:bg-slate-700 disabled:opacity-40"
              >
                +
              </button>
              <button
                type="button"
                onClick={handleResetZoom}
                className="px-2.5 py-1 text-xs bg-slate-800 rounded hover:bg-slate-700"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setFullSizeOpen(false)}
                className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold bg-white text-[#0B1F3A] rounded hover:bg-slate-100"
              >
                <X className="w-3.5 h-3.5" />
                Close
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-auto flex items-center justify-center pt-4">
            <img
              src={plate.imageUrl}
              alt={plate.caption}
              style={{
                transform: `scale(${zoomPercent / 100})`,
                transformOrigin: 'center center',
              }}
              className="max-w-full max-h-full object-contain transition-transform duration-150"
            />
          </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function HistopathologyAtlasView() {
  const {
    guidelines,
    createCustomFlashcard,
    smartFlashcards,
    launchQBankWithFilter,
    setActiveModule,
  } = useStudy();

  const [subTab, setSubTab] = useState<AtlasSubTab>('atlas');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<AtlasDiseaseId>('membranous');
  const [selectedTechnique, setSelectedTechnique] =
    useState<MicroscopyTechnique>('Light Microscopy');

  // Comparison Mode state
  const [comparisonMode, setComparisonMode] =
    useState<ComparisonModeType>('disease_vs_disease');
  const [selectedComparisonId, setSelectedComparisonId] = useState<string>(
    ATLAS_SIDE_BY_SIDE_COMPARISONS[0].id
  );
  const [sameDiseaseCompareId, setSameDiseaseCompareId] =
    useState<AtlasDiseaseId>('membranous');
  const [leftTechnique, setLeftTechnique] =
    useState<MicroscopyTechnique>('Light Microscopy');
  const [rightTechnique, setRightTechnique] =
    useState<MicroscopyTechnique>('Electron Microscopy');

  // Identify the Pathology state
  const [selectedCaseId, setSelectedCaseId] = useState<string>(IDENTIFY_PATHOLOGY_CASES[0].id);
  const [learnerAnswersByCase, setLearnerAnswersByCase] = useState<
    Record<string, { finding: string; diagnosis: string; workup: string }>
  >({});
  const [revealedCases, setRevealedCases] = useState<Record<string, boolean>>({});
  const [identifyNotice, setIdentifyNotice] = useState<string | null>(null);

  // Flashcard save feedback state
  const [flashcardSaveNotice, setFlashcardSaveNotice] = useState<Record<string, string>>({});

  const selectedDisease =
    ATLAS_DISEASES.find((d) => d.id === selectedDiseaseId) ?? ATLAS_DISEASES[0];

  const selectedPlate =
    selectedDisease.specimenPlates.find((p) => p.technique === selectedTechnique) ??
    selectedDisease.specimenPlates[0];

  // Match verified, approved guidelines from the app's Evidence Library
  const linkedVerifiedGuidelines = useMemo(() => {
    return guidelines.filter(
      (g) =>
        g.medicalVerificationStatus === 'Verified & Approved' &&
        g.status === 'Final Published' &&
        (selectedDisease.guidelineIds.includes(g.id) ||
          g.domain.toLowerCase().includes(selectedDisease.qbankTopic.toLowerCase()))
    );
  }, [guidelines, selectedDisease]);

  const savedCardFronts = useMemo(
    () => new Set(smartFlashcards.map((c) => c.front.trim().toLowerCase())),
    [smartFlashcards]
  );

  const handleSaveLearningPointToFlashcards = async (
    point: AtlasLearningPoint,
    diseaseTitle: string,
    topic: typeof selectedDisease.qbankTopic
  ) => {
    const res = await createCustomFlashcard({
      topic,
      subtopic: `${diseaseTitle} · ${point.subtopic}`.slice(0, 140),
      difficulty: 'Intermediate',
      front: point.front,
      conciseAnswer: point.conciseAnswer,
      detailedExplanation: point.detailedExplanation,
      guidelineAnchor: point.guidelineAnchor,
    });
    setFlashcardSaveNotice((prev) => ({
      ...prev,
      [point.id]: res.duplicate
        ? 'Already saved in Revision Centre flashcards'
        : 'Saved to Revision Centre flashcards',
    }));
  };

  // Verified image count across the atlas
  const verifiedImageCount = useMemo(() => {
    let count = 0;
    for (const d of ATLAS_DISEASES) {
      for (const p of d.specimenPlates) {
        if (isVerifiedPathologyImageAvailable(p)) count += 1;
      }
    }
    return count;
  }, []);

  const totalPlateSlots = useMemo(
    () => ATLAS_DISEASES.reduce((acc, d) => acc + d.specimenPlates.length, 0),
    []
  );

  // Comparison selections
  const activeDiseaseComparison =
    ATLAS_SIDE_BY_SIDE_COMPARISONS.find((c) => c.id === selectedComparisonId) ??
    ATLAS_SIDE_BY_SIDE_COMPARISONS[0];
  const sameDiseaseObj =
    ATLAS_DISEASES.find((d) => d.id === sameDiseaseCompareId) ?? ATLAS_DISEASES[0];
  const sameDiseaseLeftPlate =
    sameDiseaseObj.specimenPlates.find((p) => p.technique === leftTechnique) ??
    sameDiseaseObj.specimenPlates[0];
  const sameDiseaseRightPlate =
    sameDiseaseObj.specimenPlates.find((p) => p.technique === rightTechnique) ??
    sameDiseaseObj.specimenPlates[2];

  // Identify the Pathology selection
  const activeIdentifyCase =
    IDENTIFY_PATHOLOGY_CASES.find((c) => c.id === selectedCaseId) ?? IDENTIFY_PATHOLOGY_CASES[0];
  const activeIdentifyPlate = findPlateById(activeIdentifyCase.linkedPlateId);
  const currentIdentifyInputs = learnerAnswersByCase[activeIdentifyCase.id] || {
    finding: '',
    diagnosis: '',
    workup: '',
  };
  const isCurrentCaseRevealed = Boolean(revealedCases[activeIdentifyCase.id]);

  const handleSubmitIdentifyChallenge = () => {
    const hasAnyResponse =
      currentIdentifyInputs.finding.trim().length > 0 ||
      currentIdentifyInputs.diagnosis.trim().length > 0 ||
      currentIdentifyInputs.workup.trim().length > 0;
    if (!hasAnyResponse) {
      setIdentifyNotice(
        'Enter your brief reasoning for at least one prompt below before revealing the medically reviewed answer.'
      );
      return;
    }
    setIdentifyNotice(null);
    setRevealedCases((prev) => ({ ...prev, [activeIdentifyCase.id]: true }));
  };

  return (
    <div className="space-y-6">
      {/* Atlas Header & Image Verification Summary */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-[#0B1F3A] text-white text-[11px] font-semibold tracking-wide">
              HISTOPATHOLOGY ATLAS
            </span>
            <span className="text-xs font-medium text-teal-800">
              {ATLAS_DISEASES.length} Core Diseases · LM / IF / EM
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
            Verified Biopsy Images Loaded: {verifiedImageCount} / {totalPlateSlots} plates
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Structured renal biopsy teaching atlas covering Membranous Nephropathy, Lupus Nephritis,
          and IgA Nephropathy. Authentic biopsy images are displayed strictly when source
          attribution and reuse licences have been verified.
        </p>

        {/* Sub-Navigation inside HISTOPATHOLOGY ATLAS */}
        <div className="pt-2 flex flex-wrap items-center gap-2 border-t border-slate-200/80">
          <button
            type="button"
            onClick={() => setSubTab('atlas')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
              subTab === 'atlas'
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Disease Atlas (3 Categories)
          </button>
          <button
            type="button"
            onClick={() => setSubTab('comparison')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
              subTab === 'comparison'
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Comparison Mode
          </button>
          <button
            type="button"
            onClick={() => setSubTab('identify')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
              subTab === 'identify'
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            IDENTIFY THE PATHOLOGY
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: DISEASE ATLAS */}
      {subTab === 'atlas' && (
        <div className="space-y-6">
          {/* 3 Disease Category Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {ATLAS_DISEASES.map((disease) => {
              const active = disease.id === selectedDisease.id;
              return (
                <button
                  key={disease.id}
                  type="button"
                  onClick={() => setSelectedDiseaseId(disease.id)}
                  className={`text-left p-4 rounded-xl border transition-colors space-y-1.5 ${
                    active
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-white text-[#0B1F3A] border-slate-200 hover:border-teal-600/60 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wide">{disease.title}</span>
                    <Microscope
                      className={`w-4 h-4 shrink-0 ${active ? 'text-teal-300' : 'text-teal-700'}`}
                    />
                  </div>
                  <p className={`text-xs leading-snug ${active ? 'text-slate-200' : 'text-slate-600'}`}>
                    {disease.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Disease Header + Subtype/Stage Variability Disclaimer */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#0B1F3A]">{selectedDisease.title}</h2>
              <span className="text-xs font-mono text-teal-800 font-medium">
                {selectedDisease.classificationSystem}
              </span>
            </div>

            <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3 flex items-start gap-2 text-xs text-amber-950">
              <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Stage &amp; Subtype Variability:</strong> {selectedDisease.stageVariabilityNote}
              </p>
            </div>

            <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              {selectedDisease.verificationNote}
            </p>
          </div>

          {/* Interactive Specimen Plate Viewer */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#0B1F3A] uppercase tracking-wide">
                Verified Specimen Viewer
              </h3>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['Light Microscopy', 'Immunofluorescence', 'Electron Microscopy'] as MicroscopyTechnique[]).map(
                  (tech) => (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => setSelectedTechnique(tech)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                        selectedTechnique === tech
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {tech}
                    </button>
                  )
                )}
              </div>
            </div>

            <VerifiedPathologyViewer key={selectedPlate.id} plate={selectedPlate} />
          </section>

          {/* Sections A, B, C: Light Microscopy, Immunofluorescence, Electron Microscopy */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {[
              selectedDisease.sections.lightMicroscopy,
              selectedDisease.sections.immunofluorescence,
              selectedDisease.sections.electronMicroscopy,
            ].map((sec) => (
              <section
                key={sec.heading}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
              >
                <h3 className="text-sm font-bold text-[#0B1F3A] border-b border-slate-100 pb-2">
                  {sec.heading}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{sec.summary}</p>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {sec.bullets.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <ChevronRight className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Sections D & E: Key Diagnostic Features & Differential Diagnoses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#0B1F3A] border-b border-slate-100 pb-2">
                D. Key Diagnostic Features
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {selectedDisease.sections.keyDiagnosticFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#0B1F3A] border-b border-slate-100 pb-2">
                E. Differential Diagnoses
              </h3>
              <div className="space-y-2.5">
                {selectedDisease.sections.differentialDiagnoses.map((ddx) => (
                  <div
                    key={ddx.entity}
                    className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1"
                  >
                    <p className="text-xs font-bold text-[#0B1F3A]">{ddx.entity}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {ddx.distinguishingFeatures}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Section F: Clinicopathological Correlation */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-[#0B1F3A] border-b border-slate-100 pb-2">
              F. Clinicopathological Correlation
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {selectedDisease.sections.clinicopathologicalCorrelation.summary}
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {selectedDisease.sections.clinicopathologicalCorrelation.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Evidence Library Links & Revision Centre Flashcard Integration */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <h3 className="text-sm font-bold text-[#0B1F3A] flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-teal-700" />
                  Approved Evidence Library References
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModule('guidelines')}
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Open Library
                </button>
              </div>
              {linkedVerifiedGuidelines.length > 0 ? (
                <div className="space-y-2.5">
                  {linkedVerifiedGuidelines.map((g) => (
                    <div
                      key={g.id}
                      className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-emerald-800">
                          {g.medicalVerificationStatus || 'Verified & Approved'} · {g.status}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          {g.organization} ({g.version || g.publicationYear})
                        </span>
                      </div>
                      <p className="text-xs font-bold text-[#0B1F3A]">{g.title}</p>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
                        {g.doiOrPmid && <span>{g.doiOrPmid}</span>}
                        {g.sourceUrl && (
                          <a
                            href={g.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-teal-700 font-medium hover:underline"
                          >
                            Official Source <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-600">
                  Classification systems referenced: {selectedDisease.classificationSystem}.
                </p>
              )}
            </section>

            {/* Phase 7: Revision Flashcard Saving */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                <h3 className="text-sm font-bold text-[#0B1F3A] flex items-center gap-1.5">
                  <BookmarkPlus className="w-4 h-4 text-teal-700" />
                  Save High-Yield Pathology Points to Revision Centre
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModule('revision')}
                  className="text-xs font-semibold text-teal-700 hover:underline"
                >
                  Open Revision Centre
                </button>
              </div>
              <div className="space-y-2.5">
                {selectedDisease.flashcardLearningPoints.map((pt) => {
                  const alreadySaved = savedCardFronts.has(pt.front.trim().toLowerCase());
                  const statusNote = flashcardSaveNotice[pt.id];
                  return (
                    <div
                      key={pt.id}
                      className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2"
                    >
                      <p className="text-xs font-semibold text-[#0B1F3A]">{pt.front}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{pt.conciseAnswer}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-500">{pt.guidelineAnchor}</span>
                        <button
                          type="button"
                          onClick={() =>
                            void handleSaveLearningPointToFlashcards(
                              pt,
                              selectedDisease.title,
                              selectedDisease.qbankTopic
                            )
                          }
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-colors ${
                            alreadySaved
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {alreadySaved ? (
                            <>
                              <BookmarkCheck className="w-3.5 h-3.5" />
                              Saved in Flashcards
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-3.5 h-3.5 text-teal-700" />
                              Save to Flashcards
                            </>
                          )}
                        </button>
                      </div>
                      {statusNote && (
                        <p className="text-[11px] font-medium text-teal-800">{statusNote}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                launchQBankWithFilter({ topic: selectedDisease.qbankTopic, status: 'all' })
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Practise {selectedDisease.qbankTopic} Questions
            </button>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: SIDE-BY-SIDE COMPARISON MODE */}
      {subTab === 'comparison' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h2 className="text-base font-bold text-[#0B1F3A]">
                  Side-by-Side Histopathology Comparison
                </h2>
                <p className="text-xs text-slate-600">
                  Compare key entities directly or compare different microscopy modalities within the
                  same glomerular disease.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setComparisonMode('disease_vs_disease')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                    comparisonMode === 'disease_vs_disease'
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  Disease vs Disease
                </button>
                <button
                  type="button"
                  onClick={() => setComparisonMode('same_disease_techniques')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                    comparisonMode === 'same_disease_techniques'
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  Techniques Within Same Disease
                </button>
              </div>
            </div>

            {comparisonMode === 'disease_vs_disease' ? (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {ATLAS_SIDE_BY_SIDE_COMPARISONS.map((cmp) => (
                    <button
                      key={cmp.id}
                      type="button"
                      onClick={() => setSelectedComparisonId(cmp.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                        activeDiseaseComparison.id === cmp.id
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-slate-50 text-[#0B1F3A] border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {cmp.title}
                    </button>
                  ))}
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-[#0B1F3A]">
                    {activeDiseaseComparison.title}
                  </h3>
                  <p className="text-xs text-slate-600">{activeDiseaseComparison.subtitle}</p>
                </div>

                {/* Comparison Image Slots (verified images if available; text/unavailable state otherwise) */}
                {(activeDiseaseComparison.leftPlateId || activeDiseaseComparison.rightPlateId) && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-bold text-[#0B1F3A] mb-2">
                        {activeDiseaseComparison.leftLabel}
                      </p>
                      {findPlateById(activeDiseaseComparison.leftPlateId) ? (
                        <VerifiedPathologyViewer
                          key={activeDiseaseComparison.leftPlateId ?? 'left'}
                          plate={findPlateById(activeDiseaseComparison.leftPlateId)!}
                          compact
                        />
                      ) : (
                        <div className="border border-dashed border-slate-300 bg-slate-50 rounded-xl p-5 text-xs text-slate-600">
                          Verified pathology image not yet available. Use the structured matrix below
                          to compare findings.
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0B1F3A] mb-2">
                        {activeDiseaseComparison.rightLabel}
                      </p>
                      {findPlateById(activeDiseaseComparison.rightPlateId) ? (
                        <VerifiedPathologyViewer
                          key={activeDiseaseComparison.rightPlateId ?? 'right'}
                          plate={findPlateById(activeDiseaseComparison.rightPlateId)!}
                          compact
                        />
                      ) : (
                        <div className="border border-dashed border-slate-300 bg-slate-50 rounded-xl p-5 text-xs text-slate-600">
                          Verified pathology image not yet available for {activeDiseaseComparison.rightLabel}. See
                          structured LM/IF/EM differences below.
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Structured Side-by-Side Table */}
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-[#0B1F3A]">
                      <tr>
                        <th className="px-4 py-2.5 font-bold w-40">Modality / Feature</th>
                        <th className="px-4 py-2.5 font-bold">
                          {activeDiseaseComparison.leftLabel}
                        </th>
                        <th className="px-4 py-2.5 font-bold">
                          {activeDiseaseComparison.rightLabel}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeDiseaseComparison.rows.map((row) => (
                        <tr key={row.domain} className="align-top">
                          <td className="px-4 py-3 font-semibold text-[#0B1F3A] bg-slate-50/60">
                            {row.domain}
                          </td>
                          <td className="px-4 py-3 text-slate-700 leading-relaxed">
                            {row.leftFinding}
                          </td>
                          <td className="px-4 py-3 text-slate-700 leading-relaxed">
                            {row.rightFinding}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-teal-50/60 border border-teal-200 rounded-lg p-3.5 text-xs text-[#0B1F3A]">
                  <strong>Key Exam Pearl:</strong> {activeDiseaseComparison.clinicalTakeaway}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Disease Category
                    </label>
                    <select
                      value={sameDiseaseCompareId}
                      onChange={(e) => setSameDiseaseCompareId(e.target.value as AtlasDiseaseId)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-[#0B1F3A]"
                    >
                      {ATLAS_DISEASES.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Left Panel Technique
                    </label>
                    <select
                      value={leftTechnique}
                      onChange={(e) => setLeftTechnique(e.target.value as MicroscopyTechnique)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-[#0B1F3A]"
                    >
                      <option value="Light Microscopy">Light Microscopy</option>
                      <option value="Immunofluorescence">Immunofluorescence</option>
                      <option value="Electron Microscopy">Electron Microscopy</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Right Panel Technique
                    </label>
                    <select
                      value={rightTechnique}
                      onChange={(e) => setRightTechnique(e.target.value as MicroscopyTechnique)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-[#0B1F3A]"
                    >
                      <option value="Light Microscopy">Light Microscopy</option>
                      <option value="Immunofluorescence">Immunofluorescence</option>
                      <option value="Electron Microscopy">Electron Microscopy</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <VerifiedPathologyViewer
                    key={`left-${sameDiseaseLeftPlate.id}`}
                    plate={sameDiseaseLeftPlate}
                    compact
                  />
                  <VerifiedPathologyViewer
                    key={`right-${sameDiseaseRightPlate.id}`}
                    plate={sameDiseaseRightPlate}
                    compact
                  />
                </div>

                <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3 text-xs text-amber-950">
                  <strong>Integration Principle ({sameDiseaseObj.title}):</strong>{' '}
                  {sameDiseaseObj.stageVariabilityNote}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-VIEW 3: IDENTIFY THE PATHOLOGY (Prewritten Medically Reviewed Learning) */}
      {subTab === 'identify' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {IDENTIFY_PATHOLOGY_CASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedCaseId(item.id);
                  setIdentifyNotice(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                  activeIdentifyCase.id === item.id
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span>Challenge {idx + 1}</span>
                {revealedCases[item.id] && <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />}
              </button>
            ))}
          </div>

          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold text-teal-700 uppercase tracking-wide">
                  IDENTIFY THE PATHOLOGY · {activeIdentifyCase.difficulty}
                </p>
                <h2 className="text-base sm:text-lg font-bold text-[#0B1F3A]">
                  {activeIdentifyCase.title}
                </h2>
              </div>
              <span className="text-[11px] font-medium text-slate-500">
                {activeIdentifyCase.reviewedAnswer.reviewStatus}
              </span>
            </div>

            <div className="space-y-3">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                <p className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                  Clinical Presentation
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeIdentifyCase.clinicalStem}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                <p className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                  Histopathology Description ({activeIdentifyCase.technique})
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeIdentifyCase.histopathologyDescription}
                </p>
                {activeIdentifyPlate &&
                  !isVerifiedPathologyImageAvailable(activeIdentifyPlate) && (
                    <p className="text-[11px] text-amber-800 pt-1">
                      Verified pathology image not yet available — evaluate using the medically
                      reviewed biopsy description above.
                    </p>
                  )}
              </div>

              {activeIdentifyPlate && isVerifiedPathologyImageAvailable(activeIdentifyPlate) && (
                <VerifiedPathologyViewer plate={activeIdentifyPlate} compact />
              )}
            </div>

            {/* 3 Structured Learner Prompts */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  {activeIdentifyCase.questions.morphologicalFindingPrompt}
                </label>
                <textarea
                  rows={2}
                  value={currentIdentifyInputs.finding}
                  onChange={(e) =>
                    setLearnerAnswersByCase((prev) => ({
                      ...prev,
                      [activeIdentifyCase.id]: {
                        ...currentIdentifyInputs,
                        finding: e.target.value,
                      },
                    }))
                  }
                  placeholder="Describe the defining microscopic/immunofluorescence/EM finding..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-[#0B1F3A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  {activeIdentifyCase.questions.mostLikelyDiagnosisPrompt}
                </label>
                <textarea
                  rows={2}
                  value={currentIdentifyInputs.diagnosis}
                  onChange={(e) =>
                    setLearnerAnswersByCase((prev) => ({
                      ...prev,
                      [activeIdentifyCase.id]: {
                        ...currentIdentifyInputs,
                        diagnosis: e.target.value,
                      },
                    }))
                  }
                  placeholder="State the most likely glomerular diagnosis and class/stage..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-[#0B1F3A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1F3A] mb-1">
                  {activeIdentifyCase.questions.additionalWorkupPrompt}
                </label>
                <textarea
                  rows={2}
                  value={currentIdentifyInputs.workup}
                  onChange={(e) =>
                    setLearnerAnswersByCase((prev) => ({
                      ...prev,
                      [activeIdentifyCase.id]: {
                        ...currentIdentifyInputs,
                        workup: e.target.value,
                      },
                    }))
                  }
                  placeholder="List confirmatory stains (IF/EM), scoring indices, or targeted serology..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-[#0B1F3A]"
                />
              </div>
            </div>

            {identifyNotice && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5 flex items-center gap-2 text-xs text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{identifyNotice}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSubmitIdentifyChallenge}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-300" />
                Submit &amp; Reveal Reviewed Answer
              </button>

              {isCurrentCaseRevealed && (
                <button
                  type="button"
                  onClick={() =>
                    setRevealedCases((prev) => ({ ...prev, [activeIdentifyCase.id]: false }))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Hide Answer &amp; Retry
                </button>
              )}
            </div>

            {isCurrentCaseRevealed && (
              <div className="bg-teal-50/50 border border-teal-200 rounded-xl p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-200/70 pb-2">
                  <p className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                    Medically Reviewed Explanation
                  </p>
                  <span className="text-[11px] font-medium text-teal-800">
                    {activeIdentifyCase.reviewedAnswer.guidelineReference}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm text-slate-800">
                  <div>
                    <p className="font-bold text-[#0B1F3A]">Key Morphological Finding:</p>
                    <p className="leading-relaxed">
                      {activeIdentifyCase.reviewedAnswer.keyMorphologicalFinding}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#0B1F3A]">Most Likely Diagnosis:</p>
                    <p className="leading-relaxed">
                      {activeIdentifyCase.reviewedAnswer.mostLikelyDiagnosis}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#0B1F3A]">
                      Additional Staining &amp; Investigations:
                    </p>
                    <p className="leading-relaxed">
                      {activeIdentifyCase.reviewedAnswer.additionalStainingOrInvestigation}
                    </p>
                  </div>
                  <div className="bg-white border border-teal-200 rounded-lg p-3 space-y-1 text-xs">
                    <p>
                      <strong>Pathology Pearl:</strong>{' '}
                      {activeIdentifyCase.reviewedAnswer.pathophysiologyAndPearl}
                    </p>
                    <p className="text-amber-900">
                      <strong>Stage / Subtype Caveat:</strong>{' '}
                      {activeIdentifyCase.reviewedAnswer.caveat}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
