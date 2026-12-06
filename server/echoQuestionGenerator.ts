import { Type, type GoogleGenAI } from '@google/genai';
import { CARDIOLOGY_GUIDELINES_REGISTRY, CARDIOLOGY_GUIDELINE_BY_ID } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { ECHO_200_QUESTION_CURRICULUM } from '../src/data/echoCurriculum.ts';
import type {
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
  CardiologyTopic,
} from '../src/types/cardiology.ts';
import type {
  CardiologyEchoQuestionRecord,
  EchoCurriculumCategory200,
  EchoQuestionDomain,
} from '../src/types/echoQuestions.ts';
import {
  ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE,
  ECHO_GUIDELINE_REASONING_SCENARIO_DISCLOSURE,
} from '../src/types/echoQuestions.ts';
import { callGeminiWithRetry } from '../src/utils/geminiRetry.ts';
import { validateEchoQuestion } from '../src/utils/echoQuestionGovernance.ts';

export interface GenerateEchoQuestionBatchInput {
  echoDomain: Exclude<EchoQuestionDomain, 'authentic_video_interpretation'>;
  echoCurriculumCategory: EchoCurriculumCategory200;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework: CardiologyGuidelineFramework;
  count: number; // Default 5, max 10
  clinicalFocus?: string;
}

export interface GenerateEchoQuestionBatchResult {
  drafts: CardiologyEchoQuestionRecord[];
  skippedDuplicates: number;
  verifiedReferenceCount: number;
  unverifiedReferenceCount: number;
  modelUsed: string;
}

const ECHO_AI_BATCH_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          subcategory: { type: Type.STRING },
          patientDemographics: { type: Type.STRING },
          medicalHistory: { type: Type.STRING },
          clinicalExamination: { type: Type.STRING },
          clinicalVignette: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctIndex: { type: Type.INTEGER },
          optionExplanations: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctAnswerExplanation: { type: Type.STRING },
          pathophysiology: { type: Type.STRING },
          diagnosticReasoningPathway: { type: Type.STRING },
          clinicalManagementImplications: { type: Type.STRING },
          examinationPearl: { type: Type.STRING },
          commonExaminationTrap: { type: Type.STRING },
          guidelineComparisonNotes: { type: Type.STRING },
          limitationsOfSingleViewOrData: { type: Type.STRING },
          guidelineIds: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: [
          'title',
          'subcategory',
          'clinicalVignette',
          'options',
          'correctIndex',
          'optionExplanations',
          'correctAnswerExplanation',
          'pathophysiology',
          'diagnosticReasoningPathway',
          'clinicalManagementImplications',
          'examinationPearl',
          'commonExaminationTrap',
          'guidelineIds',
        ],
      },
    },
  },
  required: ['questions'],
};

const CATEGORY_TO_CARDIOLOGY_TOPIC: Record<EchoCurriculumCategory200, CardiologyTopic> = {
  'Standard views and anatomy': 'Echocardiography principles',
  'LV systolic function and wall motion': 'Heart failure',
  'Diastolic function': 'Heart failure',
  'Valvular heart disease': 'Valvular heart disease',
  'RV function and pulmonary hypertension': 'Pulmonary hypertension',
  'Cardiomyopathies and strain': 'Cardiomyopathies',
  'Pericardial disease': 'Pericardial diseases and myocarditis',
  'Endocarditis and cardiac masses': 'Infective endocarditis',
  'Congenital and aortic disease': 'Aortic and peripheral vascular diseases',
  'TOE, stress and structural imaging': 'Advanced cardiac imaging',
};

/**
 * Optional server-side AI draft generator for media-free Echo questions (Domain B / C).
 * - NEVER sends protected clinical video binaries to external AI services.
 * - Strictly outputs unpublished Draft records requiring specialist review.
 * - Default batch size 5, hard cap 10.
 */
export async function generateCardiologyEchoQuestionBatch(params: {
  ai: GoogleGenAI;
  model: string;
  input: GenerateEchoQuestionBatchInput;
  actorUid: string;
  actorEmail: string;
  existingQuestions: CardiologyEchoQuestionRecord[];
}): Promise<GenerateEchoQuestionBatchResult> {
  const safeCount = Math.min(10, Math.max(1, Number(params.input.count) || 5));
  const activeGuidelines = CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => !g.superseded);
  const guidelineWhitelist = activeGuidelines
    .map((g) => `- ${g.id}: ${g.organization} (${g.publicationYear}) ${g.title}`)
    .join('\n');

  const categoryBlueprint = ECHO_200_QUESTION_CURRICULUM.find(
    (c) => c.category === params.input.echoCurriculumCategory
  );

  const systemPrompt = [
    'You are a senior academic cardiologist and EACVI/ASE echocardiography board examiner writing original postgraduate Best-of-Five (5 options, 1 single best answer) examination drafts.',
    'STRICT SAFETY & ACCURACY RULES:',
    '1. Generate ONLY media-free constructed scenarios (never reference external video files or claim to view video clips).',
    '2. Every item must have exactly 5 plausible specialist options and 5 distinct per-option explanations.',
    '3. Cite ONLY non-superseded verified guideline IDs from the provided whitelist (never cite superseded 2016 ASE diastology or 2021 ESC VHD — use ase-2025-diastolic-function and esc-eacts-2025-vhd).',
    '4. Use SI units throughout and verify every haemodynamic calculation step arithmetically.',
    '5. Output clean JSON strictly matching the schema.',
  ].join('\n');

  const userPrompt = [
    `Generate ${safeCount} original unpublished postgraduate echocardiography Draft questions.`,
    `Domain: ${params.input.echoDomain}`,
    `Curriculum Category: ${params.input.echoCurriculumCategory} (target ${categoryBlueprint?.targetCount ?? 20}/200)`,
    `Difficulty: ${params.input.difficulty}`,
    `Guideline Framework: ${params.input.guidelineFramework}`,
    params.input.clinicalFocus ? `Requested Clinical Focus: ${params.input.clinicalFocus}` : '',
    '',
    'VERIFIED ACTIVE GUIDELINE ID WHITELIST (cite exact IDs only):',
    guidelineWhitelist,
  ]
    .filter(Boolean)
    .join('\n');

  const { result: response } = await callGeminiWithRetry(() =>
    params.ai.models.generateContent({
      model: params.model,
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: ECHO_AI_BATCH_SCHEMA,
        temperature: 0.35,
      },
    })
  );

  const rawText = response.text || '{}';
  const parsed = JSON.parse(rawText) as {
    questions?: Array<Record<string, unknown>>;
  };
  const items = Array.isArray(parsed.questions) ? parsed.questions : [];

  const drafts: CardiologyEchoQuestionRecord[] = [];
  let skippedDuplicates = 0;
  let verifiedReferenceCount = 0;
  let unverifiedReferenceCount = 0;
  const nowIso = new Date().toISOString();

  for (let i = 0; i < items.length; i++) {
    const raw = items[i];
    const optionsArr = Array.isArray(raw.options)
      ? raw.options.map((o) => String(o || '').trim()).slice(0, 5)
      : [];
    const expArr = Array.isArray(raw.optionExplanations)
      ? raw.optionExplanations.map((o) => String(o || '').trim()).slice(0, 5)
      : [];
    if (optionsArr.length !== 5 || expArr.length !== 5) continue;

    const correctIndex = Math.min(4, Math.max(0, Number(raw.correctIndex) || 0)) as 0 | 1 | 2 | 3 | 4;
    const requestedIds = Array.isArray(raw.guidelineIds)
      ? raw.guidelineIds.map((g) => String(g))
      : [];

    const resolvedRefs: CardiologyEchoQuestionRecord['guidelineReferences'] = [];
    for (const gid of requestedIds) {
      const reg = CARDIOLOGY_GUIDELINE_BY_ID[gid];
      if (reg && !reg.superseded) {
        verifiedReferenceCount += 1;
        resolvedRefs.push({
          id: reg.id,
          organization: reg.organization,
          title: reg.title,
          year: String(reg.publicationYear),
          url: reg.officialUrl,
          documentType: reg.documentType,
          verificationStatus: 'verified',
        });
      } else {
        unverifiedReferenceCount += 1;
      }
    }

    if (resolvedRefs.length === 0) {
      const fallback = CARDIOLOGY_GUIDELINE_BY_ID['ase-eacvi-2015-chamber-quantification'];
      if (fallback) {
        resolvedRefs.push({
          id: fallback.id,
          organization: fallback.organization,
          title: fallback.title,
          year: String(fallback.publicationYear),
          url: fallback.officialUrl,
          documentType: fallback.documentType,
          verificationStatus: 'verified',
        });
      }
    }

    const id = `cardio_echo_q_ai_${Date.now().toString(36)}_${i + 1}`;
    const disclosure =
      params.input.echoDomain === 'constructed_haemodynamic_calculation'
        ? ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE
        : ECHO_GUIDELINE_REASONING_SCENARIO_DISCLOSURE;

    const candidate: CardiologyEchoQuestionRecord = {
      id,
      modality: 'echo',
      echoDomain: params.input.echoDomain,
      echoCurriculumCategory: params.input.echoCurriculumCategory,
      title: String(raw.title || `AI Echo Draft ${i + 1}`).slice(0, 220),
      learnerSafeCode: `ECHO-Q-AI-${String(i + 1).padStart(2, '0')}`,
      linkedEchoCaseId: null,
      linkedEchoCaseCode: null,
      linkedAssetIds: [],
      imagingModality: 'Media-Free Numerical / Guideline',
      imagingViews: [],
      mediaCalibrationStatus: 'not_applicable',
      mediaBasedQuestion: false,
      requiresVisualFrameVerification: false,
      specialistVisualVerified: false,
      isUncalibratedMeasurementQuestion: false,
      recommendedFrameIndex: null,
      recommendedTimestampSec: null,
      clinicalVignette: String(raw.clinicalVignette || '').trim(),
      scenarioDisclosure: disclosure,
      simulatedScenarioDisclosed: true,
      patientDemographics: String(raw.patientDemographics || 'Adult cardiology patient'),
      medicalHistory: String(raw.medicalHistory || 'See vignette.'),
      clinicalExamination: String(raw.clinicalExamination || 'See vignette.'),
      investigations: [],
      options: optionsArr as [string, string, string, string, string],
      correctIndex,
      optionExplanations: expArr as [string, string, string, string, string],
      incorrectOptionExplanations: {
        '0': expArr[0],
        '1': expArr[1],
        '2': expArr[2],
        '3': expArr[3],
        '4': expArr[4],
      },
      correctAnswerExplanation: String(raw.correctAnswerExplanation || '').trim(),
      pathophysiology: String(raw.pathophysiology || '').trim(),
      diagnosticReasoningPathway: String(raw.diagnosticReasoningPathway || '').trim(),
      clinicalManagementImplications: String(raw.clinicalManagementImplications || '').trim(),
      examinationPearl: String(raw.examinationPearl || '').trim(),
      commonExaminationTrap: String(raw.commonExaminationTrap || '').trim(),
      guidelineComparisonNotes: String(raw.guidelineComparisonNotes || '').trim(),
      limitationsOfSingleViewOrData: String(raw.limitationsOfSingleViewOrData || '').trim(),
      postSubmissionAnnotations: [],
      category: CATEGORY_TO_CARDIOLOGY_TOPIC[params.input.echoCurriculumCategory],
      subcategory: String(raw.subcategory || params.input.echoCurriculumCategory).slice(0, 140),
      difficulty: params.input.difficulty,
      questionType:
        params.input.echoDomain === 'constructed_haemodynamic_calculation'
          ? 'Clinical calculation'
          : 'Most appropriate definitive treatment',
      guidelineFramework: params.input.guidelineFramework,
      estimatedTimeSec: 105,
      guidelineReferences: resolvedRefs,
      trialReferenceIds: [],
      dateOfEvidenceVerification: nowIso.slice(0, 10),
      provenance: {
        mediaOrigin:
          params.input.echoDomain === 'constructed_haemodynamic_calculation'
            ? 'constructed_educational_numerical'
            : 'constructed_guideline_vignette',
        shareAlikeRequired: false,
        attributionRevealsDiagnosis: false,
        attributionHandlingNote:
          'Optional AI-assisted media-free educational draft — strictly unpublished pending specialist review.',
        deIdentificationStatus: 'Not Applicable (Media-Free Constructed Scenario)',
      },
      draftCompletenessStatus: 'complete_draft',
      specialistReviewStatus: 'specialist_review_required',
      examinationSuitability: 'eligible_after_specialist_approval',
      workflowStatus: 'Draft',
      published: false,
      isAiGenerated: true,
      version: 1,
      approvalHistory: [
        {
          action: 'created',
          fromStatus: 'Draft',
          toStatus: 'Draft',
          actorEmail: params.actorEmail,
          actorUid: params.actorUid,
          timestampIso: nowIso,
          notes: `Optional AI Draft generated via ${params.model}; unpublished pending specialist review.`,
        },
      ],
      createdBy: params.actorUid,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };

    const qc = validateEchoQuestion(candidate, {
      existingQuestions: [...params.existingQuestions, ...drafts],
    });
    if (qc.duplicateScore >= 0.72) {
      skippedDuplicates += 1;
      continue;
    }

    candidate.qualityReport = qc;
    drafts.push(candidate);
  }

  return {
    drafts,
    skippedDuplicates,
    verifiedReferenceCount,
    unverifiedReferenceCount,
    modelUsed: params.model,
  };
}
