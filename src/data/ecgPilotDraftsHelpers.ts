import { CARDIOLOGY_GUIDELINES_REGISTRY } from './cardiologyGuidelinesRegistry.ts';
import type {
  CardiologyQuestionDifficulty,
  CardiologyQuestionReference,
  CardiologyTopic,
} from '../types/cardiology.ts';
import {
  ECG_SIMULATED_SCENARIO_DISCLOSURE,
  type CardiologyEcgQuestionRecord,
  type EcgMeasurementChallengeSpec,
  type EcgPilotCategory,
  type EcgQuestionDomain,
  type StructuredEcgInterpretation,
} from '../types/ecg.ts';

export interface PilotRecordingLink {
  caseId: string;
  caseCode: string;
  opaqueAssetId: string;
  ecgCategory: EcgPilotCategory;
  category: CardiologyTopic;
  subcategory: string;
}

export function verifiedGuidelineRef(
  guidelineId: string,
  section?: string
): CardiologyQuestionReference {
  const entry = CARDIOLOGY_GUIDELINES_REGISTRY.find((g) => g.id === guidelineId);
  if (!entry) {
    throw new Error(`Unverified guidelineId "${guidelineId}" referenced in ECG pilot drafts.`);
  }
  return {
    id: entry.id,
    title: section ? `${entry.title} (${section})` : entry.title,
    organization: entry.organization,
    year: String(entry.publicationYear),
    url: entry.officialUrl,
    ...(entry.doi ? { doi: entry.doi } : {}),
    documentType: entry.documentType,
    verificationStatus: 'verified',
    verifiedDate: entry.dateLastVerified,
  };
}

export function buildStructuredPlaceholder(
  overrides: Partial<StructuredEcgInterpretation>
): StructuredEcgInterpretation {
  return {
    recordingQuality: 'Authentic 12-lead 500 Hz PTB-XL recording; verify calibration pulse (25 mm/s, 10 mm/mV) and baseline stability.',
    heartRate: 'Requires specialist measurement on calibrated trace.',
    rhythm: 'Requires specialist confirmation on calibrated trace.',
    cardiacAxis: 'Requires specialist measurement (leads I and aVF).',
    pWaveMorphology: 'Requires specialist inspection in leads II and V1.',
    prInterval: 'Requires specialist measurement on calibrated trace.',
    qrsDuration: 'Requires specialist measurement on calibrated trace.',
    qrsMorphology: 'Requires specialist morphological review across all 12 leads.',
    rWaveProgression: 'Requires specialist inspection across precordial leads V1–V6.',
    qtInterval: 'Requires specialist measurement on calibrated trace.',
    qtAndQtc: 'Requires specialist measurement (Bazett and Fridericia QTc).',
    stSegmentAbnormalities: 'Requires specialist J-point and ST-segment review.',
    tWaveAbnormalities: 'Requires specialist T-wave morphology review.',
    finalInterpretation: 'Requires specialist verification prior to publication.',
    differentialDiagnoses: 'Requires specialist clinical correlation.',
    clinicalSignificance: 'Interpret strictly alongside simulated clinical vignette and specialist review.',
    nextManagementStep: 'Guided by verified ESC and ACC/AHA recommendations.',
    ...overrides,
  };
}

export interface EcgQuestionDraftSeedInput {
  id: string;
  link: PilotRecordingLink;
  ecgDomain: EcgQuestionDomain;
  title: string;
  scenarioBody: string;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  investigations: CardiologyEcgQuestionRecord['investigations'];
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyEcgQuestionRecord['questionType'];
  guidelineFramework: CardiologyEcgQuestionRecord['guidelineFramework'];
  estimatedTimeSec: number;
  guidelineIds: { id: string; section?: string }[];
  guidelineComparisonId?: string;
  trialReferenceIds?: string[];
  structuredInterpretationOverrides: Partial<StructuredEcgInterpretation>;
  measurementChallenge?: EcgMeasurementChallengeSpec;
}

export function buildPilotEcgQuestion(input: EcgQuestionDraftSeedInput): CardiologyEcgQuestionRecord {
  const isMeasurementTemplate = Boolean(input.measurementChallenge);
  const nowIso = '2026-11-30T00:00:00.000Z';

  return {
    id: input.id,
    modality: 'ecg',
    linkedEcgCaseId: input.link.caseId,
    opaqueWaveformAssetId: input.link.opaqueAssetId,
    waveformAssetRef: `/api/cardiology/ecg-assets/${input.link.opaqueAssetId}`,
    ecgCaseCode: input.link.caseCode,
    ecgDomain: input.ecgDomain,
    ecgCategory: input.link.ecgCategory,
    title: input.title,
    clinicalVignette: `${input.scenarioBody}\n\n${ECG_SIMULATED_SCENARIO_DISCLOSURE}`,
    simulatedScenarioDisclosed: true,
    patientDemographics: input.patientDemographics,
    medicalHistory: input.medicalHistory,
    clinicalExamination: input.clinicalExamination,
    investigations: input.investigations,
    options: input.options,
    correctIndex: input.correctIndex,
    correctAnswerExplanation: input.correctAnswerExplanation,
    incorrectOptionExplanations: input.incorrectOptionExplanations,
    pathophysiology: input.pathophysiology,
    clinicalManagementImplications: input.clinicalManagementImplications,
    examinationPearl: input.examinationPearl,
    commonExaminationTrap: input.commonExaminationTrap,
    category: input.link.category,
    subcategory: input.link.subcategory,
    difficulty: input.difficulty,
    questionType: input.questionType,
    guidelineFramework: input.guidelineFramework,
    estimatedTimeSec: input.estimatedTimeSec,
    guidelineReferences: input.guidelineIds.map((g) => verifiedGuidelineRef(g.id, g.section)),
    ...(input.guidelineComparisonId ? { guidelineComparisonId: input.guidelineComparisonId } : {}),
    trialReferenceIds: input.trialReferenceIds || [],
    structuredEcgInterpretation: buildStructuredPlaceholder(input.structuredInterpretationOverrides),
    ...(input.measurementChallenge ? { measurementChallenge: input.measurementChallenge } : {}),
    draftCompletenessStatus: isMeasurementTemplate ? 'incomplete_template' : 'complete_draft',
    specialistMeasurementValidated: !isMeasurementTemplate,
    dateOfEvidenceVerification: '2026-11-30',
    workflowStatus: 'Draft',
    published: false,
    isAiGenerated: false,
    version: 1,
    approvalHistory: [
      {
        action: 'created',
        fromStatus: 'Draft',
        toStatus: 'Draft',
        actorEmail: 'bangled1995@gmail.com',
        actorUid: 'system_phase3c_catalog',
        timestampIso: nowIso,
        notes: isMeasurementTemplate
          ? 'Phase 3C measurement template — requires specialist caliper measurement validation before publishing.'
          : 'Phase 3C specialist ECG draft — awaiting clinical review and linked ECG case publication.',
      },
    ],
    createdBy: 'system_phase3c_catalog',
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };
}
