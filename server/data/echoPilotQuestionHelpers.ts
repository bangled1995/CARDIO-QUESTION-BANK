import fs from 'fs';
import path from 'path';
import { CARDIOLOGY_GUIDELINE_BY_ID } from '../../src/data/cardiologyGuidelinesRegistry.ts';
import type {
  CardiologyGuidelineFramework,
  CardiologyInvestigationValue,
  CardiologyQuestionDifficulty,
  CardiologyQuestionReference,
  CardiologyQuestionType,
  CardiologyTopic,
} from '../../src/types/cardiology.ts';
import type { EchoImagingModality, EchoStandardView } from '../../src/types/echo.ts';
import {
  ECHO_AUTHENTIC_VIDEO_SCENARIO_DISCLOSURE,
  ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE,
  ECHO_GUIDELINE_REASONING_SCENARIO_DISCLOSURE,
  type CardiologyEchoQuestionRecord,
  type EchoCurriculumCategory200,
  type EchoQuestionCalculationSpec,
  type EchoQuestionDomain,
  type EchoQuestionDraftCompleteness,
} from '../../src/types/echoQuestions.ts';

export const PHASE4D_EVIDENCE_VERIFICATION_DATE = '2026-11-30';

export interface EchoPilotManifestAsset {
  assetId: string;
  view: EchoStandardView;
  modality: EchoImagingModality;
  calibration?: {
    verificationStatus?: 'verified' | 'unavailable';
  };
}

export interface EchoPilotManifestCase {
  id: string;
  caseId?: string;
  caseCode: string;
  diagnosticTitle: string;
  learnerSafeTitle: string;
  category: string;
  difficulty: CardiologyQuestionDifficulty;
  modalities: EchoImagingModality[];
  viewsIncluded: EchoStandardView[];
  mediaAssets: EchoPilotManifestAsset[];
  provenance: {
    originalSource: string;
    datasetName: string;
    licence: string;
    attributionText: string;
    deIdentificationStatus: string;
    specialistValidationStatus: string;
  };
}

let cachedManifestById: Record<string, EchoPilotManifestCase> | null = null;

export function getEchoPilotManifestCasesById(): Record<string, EchoPilotManifestCase> {
  if (cachedManifestById) return cachedManifestById;
  const manifestPath = path.resolve(
    process.cwd(),
    'server',
    'private-echo-assets',
    'echo_pilot_manifest.json'
  );
  const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as {
    cases?: EchoPilotManifestCase[];
  };
  const map: Record<string, EchoPilotManifestCase> = {};
  for (const c of raw.cases || []) {
    const cid = c.id || c.caseId;
    if (cid) {
      map[cid] = { ...c, id: cid };
    }
  }
  cachedManifestById = map;
  return map;
}

export function buildVerifiedRefs(guidelineIds: string[]): CardiologyQuestionReference[] {
  return guidelineIds.map((gid) => {
    const g = CARDIOLOGY_GUIDELINE_BY_ID[gid];
    if (!g) {
      throw new Error(`Unverified guideline ID "${gid}" referenced in Phase 4D pilot authoring.`);
    }
    if (g.superseded) {
      throw new Error(`Superseded guideline ID "${gid}" must not be cited in Phase 4D pilot authoring.`);
    }
    return {
      id: g.id,
      title: g.title,
      organization: g.organization,
      year: String(g.publicationYear),
      url: g.officialUrl,
      doi: g.doi,
      recommendationClass: g.recommendationClass,
      levelOfEvidence: g.levelOfEvidence,
      documentType: g.documentType,
      verificationStatus: 'verified',
      verifiedDate: g.dateLastVerified,
    };
  });
}

const DIAGNOSTIC_ATTRIBUTION_KEYWORDS = [
  'hypertrophic cardiomyopathy',
  'endocarditis',
  'carcinoid',
  'tricuspid regurgitation',
  'hiatal hernia',
  'myocardial infarction',
  'hypothermia',
  'thromboembolic pulmonary hypertension',
  'systemic sclerosis',
  'aneurysm',
  'accessory mitral',
  'bioprosthes',
  'intraventricular gradient',
  'mitral regurgitation',
  'heart failure',
  'systolic anterior motion',
  'infarct',
];

export function doesAttributionRevealDiagnosis(attributionText: string): boolean {
  const lower = (attributionText || '').toLowerCase();
  return DIAGNOSTIC_ATTRIBUTION_KEYWORDS.some((kw) => lower.includes(kw));
}

export interface EchoPilotDraftSeedInput {
  id: string;
  learnerSafeCode: string;
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: EchoCurriculumCategory200;
  title: string;
  linkedEchoCaseId?: string;
  requiresVisualFrameVerification?: boolean;
  visualVerificationNotes?: string;
  draftCompletenessStatus: EchoQuestionDraftCompleteness;
  category: CardiologyTopic;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyQuestionType;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  investigations: CardiologyInvestigationValue[];
  clinicalVignette: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  optionExplanations: [string, string, string, string, string];
  correctAnswerExplanation: string;
  pathophysiology: string;
  diagnosticReasoningPathway: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineComparisonNotes: string;
  limitationsOfSingleViewOrData: string;
  guidelineIds: string[];
  guidelineComparisonId?: string;
  trialReferenceIds?: string[];
  calculationSpec?: EchoQuestionCalculationSpec;
}

export function buildEchoPilotQuestionRecord(
  input: EchoPilotDraftSeedInput
): CardiologyEchoQuestionRecord {
  const manifestMap = getEchoPilotManifestCasesById();
  const linkedCase = input.linkedEchoCaseId ? manifestMap[input.linkedEchoCaseId] : undefined;

  if (input.echoDomain === 'authentic_video_interpretation' && !linkedCase) {
    throw new Error(`Missing pilot manifest case "${input.linkedEchoCaseId}" for ${input.id}`);
  }

  const isVideo = input.echoDomain === 'authentic_video_interpretation' && Boolean(linkedCase);
  const attribution = linkedCase?.provenance.attributionText || '';
  const licence = linkedCase?.provenance.licence || '';
  const shareAlike = /by-sa|sharealike/i.test(licence);
  const attrReveals = isVideo ? doesAttributionRevealDiagnosis(attribution) : false;

  const scenarioDisclosure =
    input.echoDomain === 'authentic_video_interpretation'
      ? ECHO_AUTHENTIC_VIDEO_SCENARIO_DISCLOSURE
      : input.echoDomain === 'constructed_haemodynamic_calculation'
        ? ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE
        : ECHO_GUIDELINE_REASONING_SCENARIO_DISCLOSURE;

  const incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string> = {
    '0': input.optionExplanations[0],
    '1': input.optionExplanations[1],
    '2': input.optionExplanations[2],
    '3': input.optionExplanations[3],
    '4': input.optionExplanations[4],
  };

  const requiresVisual = Boolean(input.requiresVisualFrameVerification ?? isVideo);

  const examinationSuitability: CardiologyEchoQuestionRecord['examinationSuitability'] =
    input.draftCompletenessStatus === 'incomplete_template'
      ? 'blocked_visual_verification_required'
      : attrReveals
        ? 'teaching_only_attribution_reveals_diagnosis'
        : 'eligible_after_specialist_approval';

  const specialistReviewStatus: CardiologyEchoQuestionRecord['specialistReviewStatus'] =
    input.draftCompletenessStatus === 'incomplete_template'
      ? 'specialist_visual_verification_required'
      : 'specialist_review_required';

  const nowIso = '2026-11-30T12:00:00.000Z';

  return {
    id: input.id,
    modality: 'echo',
    echoDomain: input.echoDomain,
    echoCurriculumCategory: input.echoCurriculumCategory,
    title: input.title,
    learnerSafeCode: input.learnerSafeCode,
    linkedEchoCaseId: linkedCase?.id ?? null,
    linkedEchoCaseCode: linkedCase?.caseCode ?? null,
    linkedAssetIds: linkedCase ? linkedCase.mediaAssets.map((a) => a.assetId) : [],
    imagingModality: linkedCase ? linkedCase.modalities[0] : 'Media-Free Numerical / Guideline',
    imagingViews: linkedCase ? [...linkedCase.viewsIncluded] : [],
    mediaCalibrationStatus: linkedCase
      ? linkedCase.mediaAssets.some((a) => a.calibration?.verificationStatus === 'verified')
        ? 'verified'
        : 'uncalibrated_qualitative_only'
      : 'not_applicable',
    mediaBasedQuestion: isVideo,
    requiresVisualFrameVerification: requiresVisual,
    visualVerificationNotes: input.visualVerificationNotes,
    specialistVisualVerified: false,
    isUncalibratedMeasurementQuestion: false,
    recommendedFrameIndex: null,
    recommendedTimestampSec: null,
    clinicalVignette: input.clinicalVignette,
    scenarioDisclosure,
    simulatedScenarioDisclosed: true,
    patientDemographics: input.patientDemographics,
    medicalHistory: input.medicalHistory,
    clinicalExamination: input.clinicalExamination,
    investigations: input.investigations,
    options: input.options,
    correctIndex: input.correctIndex,
    correctAnswerExplanation: input.correctAnswerExplanation,
    incorrectOptionExplanations,
    optionExplanations: input.optionExplanations,
    pathophysiology: input.pathophysiology,
    diagnosticReasoningPathway: input.diagnosticReasoningPathway,
    clinicalManagementImplications: input.clinicalManagementImplications,
    examinationPearl: input.examinationPearl,
    commonExaminationTrap: input.commonExaminationTrap,
    guidelineComparisonNotes: input.guidelineComparisonNotes,
    limitationsOfSingleViewOrData: input.limitationsOfSingleViewOrData,
    postSubmissionAnnotations: [],
    calculationSpec: input.calculationSpec,
    category: input.category,
    subcategory: input.subcategory,
    difficulty: input.difficulty,
    questionType: input.questionType,
    guidelineFramework: input.guidelineFramework,
    estimatedTimeSec: input.estimatedTimeSec,
    guidelineReferences: buildVerifiedRefs(input.guidelineIds),
    guidelineComparisonId: input.guidelineComparisonId,
    trialReferenceIds: input.trialReferenceIds || [],
    dateOfEvidenceVerification: PHASE4D_EVIDENCE_VERIFICATION_DATE,
    provenance: {
      mediaOrigin: isVideo
        ? 'authentic_clinical_pilot'
        : input.echoDomain === 'constructed_haemodynamic_calculation'
          ? 'constructed_educational_numerical'
          : 'constructed_guideline_vignette',
      sourceDatasetName: linkedCase?.provenance.datasetName,
      sourceAttribution: isVideo ? attribution : undefined,
      licenceReference: isVideo ? licence : undefined,
      shareAlikeRequired: shareAlike,
      attributionRevealsDiagnosis: attrReveals,
      attributionHandlingNote: isVideo
        ? attrReveals
          ? 'Source publication title discloses diagnostic terminology; display neutral licence badge pre-submission and full mandatory attribution post-submission (or classify teaching-only for high-stakes exams).'
          : 'Standard attribution preserved without diagnostic disclosure.'
        : 'Original constructed educational scenario; no external clinical media attached.',
      deIdentificationStatus: isVideo
        ? 'Verified De-Identified'
        : 'Not Applicable (Media-Free Constructed Scenario)',
    },
    draftCompletenessStatus: input.draftCompletenessStatus,
    specialistReviewStatus,
    examinationSuitability,
    workflowStatus: 'Draft',
    published: false,
    isAiGenerated: false,
    version: 1,
    approvalHistory: [
      {
        action: 'created',
        fromStatus: 'Draft',
        toStatus: 'Draft',
        actorEmail: 'pilot_authoring_pipeline@cardiology-masterclass.local',
        actorUid: 'system_pilot_author',
        timestampIso: nowIso,
        notes:
          input.draftCompletenessStatus === 'incomplete_template'
            ? 'Phase 4D pilot visual-frame-dependent template created; awaiting specialist frame inspection and clinical review.'
            : 'Phase 4D pilot complete draft created; awaiting specialist evidence verification and medical sign-off.',
      },
    ],
    createdBy: 'system_pilot_author',
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };
}
