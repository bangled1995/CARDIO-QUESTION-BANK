import crypto from 'crypto';
import { GoogleGenAI, Type } from '@google/genai';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
} from '../src/data/cardiologyCurriculum.ts';
import {
  CARDIOLOGY_GUIDELINE_BY_ID,
  CARDIOLOGY_GUIDELINES_REGISTRY,
} from '../src/data/cardiologyGuidelinesRegistry.ts';
import {
  CARDIOLOGY_GUIDELINE_COMPARISONS,
} from '../src/data/cardiologyGuidelineComparisons.ts';
import {
  CARDIOLOGY_TRIAL_BY_ID,
  CARDIOLOGY_TRIALS_REGISTRY,
} from '../src/data/cardiologyTrialsRegistry.ts';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_QUESTION_TYPES,
  CARDIOLOGY_TOPICS,
  type CardiologyBatchGenerationRequest,
  type CardiologyQuestion,
  type CardiologyQuestionDifficulty,
  type CardiologyQuestionReference,
  type CardiologyQuestionType,
  type CardiologyTopic,
} from '../src/types/cardiology.ts';
import {
  validateCardiologyQuestion,
  verifyReferenceAgainstRegistry,
} from '../src/utils/cardiologyQualityControl.ts';
import {
  callGeminiWithRetry,
  GEMINI_CASE_MODEL,
} from '../src/utils/geminiRetry.ts';

export const CARDIOLOGY_PILOT_BATCH_PLAN: {
  category: CardiologyTopic;
  target: number;
}[] = CARDIOLOGY_CURRICULUM_DOMAINS.filter((d) => d.pilotTargetQuestions > 0).map((d) => ({
  category: d.topic,
  target: d.pilotTargetQuestions,
}));

function buildResponseSchema() {
  return {
    type: Type.OBJECT,
    properties: {
      questions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            subcategory: { type: Type.STRING },
            clinicalVignette: { type: Type.STRING },
            patientDemographics: { type: Type.STRING },
            medicalHistory: { type: Type.STRING },
            clinicalExamination: { type: Type.STRING },
            investigations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  parameter: { type: Type.STRING },
                  siValue: { type: Type.STRING },
                  conventionalValue: { type: Type.STRING },
                  referenceRange: { type: Type.STRING },
                  flag: { type: Type.STRING },
                },
                required: ['parameter', 'siValue'],
              },
            },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            correctIndex: { type: Type.INTEGER },
            correctAnswerExplanation: { type: Type.STRING },
            incorrectExplanations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            pathophysiology: { type: Type.STRING },
            clinicalManagementImplications: { type: Type.STRING },
            examinationPearl: { type: Type.STRING },
            commonExaminationTrap: { type: Type.STRING },
            estimatedTimeSec: { type: Type.INTEGER },
            guidelineIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            trialIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            guidelineComparisonId: { type: Type.STRING },
          },
          required: [
            'title',
            'subcategory',
            'clinicalVignette',
            'patientDemographics',
            'medicalHistory',
            'clinicalExamination',
            'investigations',
            'options',
            'correctIndex',
            'correctAnswerExplanation',
            'incorrectExplanations',
            'pathophysiology',
            'clinicalManagementImplications',
            'examinationPearl',
            'commonExaminationTrap',
          ],
        },
      },
    },
    required: ['questions'],
  };
}

export interface GenerateCardiologyBatchResult {
  drafts: CardiologyQuestion[];
  skippedDuplicates: number;
  verifiedReferenceCount: number;
  unverifiedReferenceCount: number;
  model: string;
  attempts: number;
}

export async function generateCardiologyQuestionBatch(params: {
  ai: GoogleGenAI;
  request: CardiologyBatchGenerationRequest;
  actorUid: string;
  actorEmail: string;
  existingStems?: { id: string; clinicalVignette: string; title: string }[];
}): Promise<GenerateCardiologyBatchResult> {
  const { ai, request, actorUid, actorEmail } = params;
  const count = Math.min(10, Math.max(1, Math.round(request.count || 5)));

  if (!CARDIOLOGY_TOPICS.includes(request.category)) {
    throw new Error(`Invalid Cardiology curriculum category: ${request.category}`);
  }
  const difficulty: CardiologyQuestionDifficulty = CARDIOLOGY_DIFFICULTIES.includes(
    request.difficulty
  )
    ? request.difficulty
    : 'Advanced';
  const questionType: CardiologyQuestionType = CARDIOLOGY_QUESTION_TYPES.includes(
    request.questionType
  )
    ? request.questionType
    : 'Most appropriate definitive treatment';

  // Supply verified guideline, comparison, and trial IDs so Gemini anchors strictly to verified sources
  const matchingGuidelines = CARDIOLOGY_GUIDELINES_REGISTRY.filter(
    (g) => !g.superseded && g.categories.includes(request.category)
  );
  const guidelinePool =
    matchingGuidelines.length > 0 ? matchingGuidelines : CARDIOLOGY_GUIDELINES_REGISTRY.slice(0, 6);
  const specificGuideline = request.specificGuidelineId
    ? CARDIOLOGY_GUIDELINE_BY_ID[request.specificGuidelineId]
    : undefined;
  const specificTrial = request.specificTrialId
    ? CARDIOLOGY_TRIAL_BY_ID[request.specificTrialId]
    : undefined;
  const matchingTrials = CARDIOLOGY_TRIALS_REGISTRY.filter((t) =>
    t.categories.includes(request.category)
  );
  const matchingComparisons = CARDIOLOGY_GUIDELINE_COMPARISONS.filter((c) =>
    c.categories.includes(request.category)
  );

  const systemInstruction = `You are a senior European & American Cardiology Board Examination author writing original, specialist-level Single-Best-Answer (Best-of-Five) clinical vignettes for EECC and ABIM Cardiovascular Disease preparation.

STRICT CLINICAL & GOVERNANCE RULES:
1. Write 100% original clinical vignettes. Never reproduce proprietary exam questions.
2. Provide BOTH SI and conventional units for laboratory/haemodynamic values where appropriate (e.g. LDL-C 1.9 mmol/L [73 mg/dL], creatinine 115 µmol/L [1.3 mg/dL], potassium 4.9 mmol/L).
3. Include realistic demographics, history, examination, and structured investigations without any patient-identifiable information (no real names, MRNs, emails, or DOBs).
4. Provide EXACTLY 5 plausible options (index 0–4) with exactly ONE best answer and individual explanations for ALL 5 options (array of length 5 in incorrectExplanations where the correct option index explains why it is best and the other 4 explain why each distractor is less appropriate or contraindicated).
5. If the answer depends on ESC vs ACC/AHA differences, explicitly state the applicable guideline framework inside clinicalVignette.
6. NEVER invent medical images, DOIs, recommendation classes, hazard ratios, confidence intervals, or NNT numbers. Only cite IDs from the verified registry list provided below.
7. Output strictly valid JSON matching the schema.`;

  const prompt = `Generate ${count} original Cardiology specialist examination question(s):
- Curriculum Category: ${request.category}
- Subcategory: ${request.subcategory || 'High-yield core subtopic'}
- Difficulty: ${difficulty}
- Question Type: ${questionType}
- Guideline Framework: ${request.guidelineFramework}
${specificGuideline ? `- Mandatory Primary Guideline: ${specificGuideline.id} (${specificGuideline.title}, ${specificGuideline.publicationYear})` : ''}
${specificTrial ? `- Mandatory Landmark Trial: ${specificTrial.id} (${specificTrial.name}, ${specificTrial.publicationYear})` : ''}
${request.clinicalScenario ? `- Specific Clinical Scenario: ${request.clinicalScenario}` : ''}
${request.learningObjective ? `- Desired Learning Objective: ${request.learningObjective}` : ''}

Verified Guideline IDs available for citation:
${guidelinePool.map((g) => `  * ${g.id}: ${g.title} (${g.organization}, ${g.publicationYear}, DOI: ${g.doi || 'n/a'})`).join('\n')}

Verified Trial IDs available for citation:
${(matchingTrials.length > 0 ? matchingTrials : CARDIOLOGY_TRIALS_REGISTRY.slice(0, 6)).map((t) => `  * ${t.id}: ${t.name} (${t.publicationYear}, ${t.journal}, DOI: ${t.doi})`).join('\n')}

Verified ESC vs ACC/AHA Comparison IDs available:
${(matchingComparisons.length > 0 ? matchingComparisons : CARDIOLOGY_GUIDELINE_COMPARISONS.slice(0, 4)).map((c) => `  * ${c.id}: ${c.topicTitle}`).join('\n')}`;

  const { result: response, attempts } = await callGeminiWithRetry(
    async () =>
      ai.models.generateContent({
        model: GEMINI_CASE_MODEL,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: buildResponseSchema(),
        },
      }),
    { maxAttempts: 3, baseDelayMs: 1200, maxDelayMs: 12000 }
  );

  const rawText = (response.text ?? '').trim();
  const parsed = JSON.parse(rawText) as { questions?: Record<string, unknown>[] };
  const rawList = Array.isArray(parsed.questions) ? parsed.questions : [];

  const existingPool = [...(params.existingStems || [])];
  const drafts: CardiologyQuestion[] = [];
  let skippedDuplicates = 0;
  let verifiedReferenceCount = 0;
  let unverifiedReferenceCount = 0;

  const nowIso = new Date().toISOString();
  const todayDate = nowIso.slice(0, 10);

  for (const item of rawList) {
    const id = `cq_${Date.now().toString(36)}_${crypto.randomBytes(4).toString('hex')}`;
    const rawOptions = Array.isArray(item.options)
      ? item.options.map((o) => String(o || '').trim()).slice(0, 5)
      : [];
    while (rawOptions.length < 5) {
      rawOptions.push(`Option ${rawOptions.length + 1}`);
    }
    const correctIndexRaw = Number(item.correctIndex);
    const correctIndex = (
      Number.isInteger(correctIndexRaw) && correctIndexRaw >= 0 && correctIndexRaw <= 4
        ? correctIndexRaw
        : 0
    ) as 0 | 1 | 2 | 3 | 4;

    const rawInc = Array.isArray(item.incorrectExplanations)
      ? item.incorrectExplanations.map((s) => String(s || '').trim())
      : [];
    const incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string> = {
      '0': rawInc[0] || '',
      '1': rawInc[1] || '',
      '2': rawInc[2] || '',
      '3': rawInc[3] || '',
      '4': rawInc[4] || '',
    };

    // Resolve references strictly against verified registry; unknown references remain unverified
    const guidelineIds = Array.isArray(item.guidelineIds)
      ? item.guidelineIds.map((g) => String(g || '').trim()).filter(Boolean)
      : [];
    if (specificGuideline && !guidelineIds.includes(specificGuideline.id)) {
      guidelineIds.unshift(specificGuideline.id);
    }

    const guidelineReferences: CardiologyQuestionReference[] = [];
    for (const gid of guidelineIds) {
      const found = CARDIOLOGY_GUIDELINE_BY_ID[gid];
      if (found) {
        guidelineReferences.push({
          id: found.id,
          title: found.title,
          organization: found.organization,
          year: String(found.publicationYear),
          url: found.officialUrl,
          doi: found.doi,
          recommendationClass: found.recommendationClass,
          levelOfEvidence: found.levelOfEvidence,
          documentType: found.documentType,
          verificationStatus: found.verificationStatus,
          verifiedDate: found.dateLastVerified,
        });
      } else {
        guidelineReferences.push({
          id: gid.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64) || 'unverified_ref',
          title: gid,
          organization: 'Unverified External Source',
          year: todayDate.slice(0, 4),
          url: '',
          documentType: 'Emerging Research',
          verificationStatus: 'unverified',
        });
      }
    }

    // Fallback: if model returned no guidelineIds, attach matching verified domain guideline as unverified-pending-review or primary verified anchor if requested
    if (guidelineReferences.length === 0 && specificGuideline) {
      guidelineReferences.push({
        id: specificGuideline.id,
        title: specificGuideline.title,
        organization: specificGuideline.organization,
        year: String(specificGuideline.publicationYear),
        url: specificGuideline.officialUrl,
        doi: specificGuideline.doi,
        documentType: specificGuideline.documentType,
        verificationStatus: 'verified',
        verifiedDate: specificGuideline.dateLastVerified,
      });
    }

    const trialIdsRaw = Array.isArray(item.trialIds)
      ? item.trialIds.map((t) => String(t || '').trim()).filter((t) => Boolean(CARDIOLOGY_TRIAL_BY_ID[t]))
      : [];
    if (specificTrial && !trialIdsRaw.includes(specificTrial.id)) {
      trialIdsRaw.unshift(specificTrial.id);
    }

    const comparisonIdRaw = String(item.guidelineComparisonId || '').trim();
    const validComparisonId = CARDIOLOGY_GUIDELINE_COMPARISONS.some((c) => c.id === comparisonIdRaw)
      ? comparisonIdRaw
      : matchingComparisons[0]?.id;

    const rawInv = Array.isArray(item.investigations)
      ? (item.investigations as Record<string, unknown>[]).slice(0, 15).map((inv) => ({
          parameter: String(inv.parameter || '').trim(),
          siValue: String(inv.siValue || '').trim(),
          conventionalValue: inv.conventionalValue ? String(inv.conventionalValue).trim() : undefined,
          referenceRange: inv.referenceRange ? String(inv.referenceRange).trim() : undefined,
          flag:
            inv.flag === 'High' || inv.flag === 'Low' || inv.flag === 'Critical' || inv.flag === 'Normal'
              ? (inv.flag as 'High' | 'Low' | 'Critical' | 'Normal')
              : undefined,
        }))
      : [];

    const draft: CardiologyQuestion = {
      id,
      title: String(item.title || `${request.category} Clinical Vignette`).trim().slice(0, 200),
      clinicalVignette: String(item.clinicalVignette || '').trim(),
      patientDemographics: String(item.patientDemographics || '').trim(),
      medicalHistory: String(item.medicalHistory || '').trim(),
      clinicalExamination: String(item.clinicalExamination || '').trim(),
      investigations: rawInv.filter((i) => i.parameter && i.siValue),
      options: rawOptions as [string, string, string, string, string],
      correctIndex,
      correctAnswerExplanation: String(item.correctAnswerExplanation || '').trim(),
      incorrectOptionExplanations,
      pathophysiology: String(item.pathophysiology || '').trim(),
      clinicalManagementImplications: String(item.clinicalManagementImplications || '').trim(),
      examinationPearl: String(item.examinationPearl || '').trim(),
      commonExaminationTrap: String(item.commonExaminationTrap || '').trim(),
      category: request.category,
      subcategory: String(item.subcategory || request.subcategory || 'General').trim().slice(0, 140),
      difficulty,
      questionType,
      guidelineFramework: request.guidelineFramework,
      estimatedTimeSec: Math.min(240, Math.max(45, Number(item.estimatedTimeSec) || 90)),
      guidelineReferences,
      guidelineComparisonId: validComparisonId,
      trialReferenceIds: trialIdsRaw,
      mediaItems: [], // Strictly zero fabricated medical images
      dateOfEvidenceVerification: todayDate,
      workflowStatus: 'Draft',
      published: false,
      isAiGenerated: true,
      version: 1,
      approvalHistory: [
        {
          action: 'created',
          fromStatus: 'Draft',
          toStatus: 'Draft',
          actorEmail,
          actorUid,
          timestampIso: nowIso,
          notes: `AI Draft generated via ${GEMINI_CASE_MODEL} (unpublished pending specialist review).`,
        },
      ],
      createdBy: actorUid,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };

    const qualityReport = validateCardiologyQuestion(draft, existingPool);
    draft.qualityReport = qualityReport;

    if (qualityReport.issues.some((i) => i.code === 'DUPLICATE_STEM')) {
      skippedDuplicates += 1;
      continue;
    }

    for (const ref of draft.guidelineReferences) {
      if (ref.verificationStatus === 'verified' && verifyReferenceAgainstRegistry(ref)) {
        verifiedReferenceCount += 1;
      } else {
        unverifiedReferenceCount += 1;
      }
    }

    existingPool.push({
      id: draft.id,
      clinicalVignette: draft.clinicalVignette,
      title: draft.title,
    });
    drafts.push(draft);
  }

  return {
    drafts,
    skippedDuplicates,
    verifiedReferenceCount,
    unverifiedReferenceCount,
    model: GEMINI_CASE_MODEL,
    attempts,
  };
}

export async function explainCardiologyQuestionWithTutor(params: {
  ai: GoogleGenAI;
  question: {
    category: string;
    clinicalVignette: string;
    options: string[];
    correctIndex: number;
    selectedIndex: number;
    correctAnswerExplanation: string;
  };
  learnerQuestion?: string;
}): Promise<{ explanation: string; model: string }> {
  const { ai, question, learnerQuestion } = params;
  const prompt = `You are a consultant cardiologist tutoring a fellow preparing for EECC and ABIM Cardiovascular Disease boards.
Discuss the following cardiology clinical vignette clearly, concisely, and rigorously without inventing any unverified statistics, hazard ratios, or citations.

Category: ${question.category}
Vignette: ${question.clinicalVignette}
Options:
${question.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join('\n')}
Learner selected: ${String.fromCharCode(65 + question.selectedIndex)}
Correct option: ${String.fromCharCode(65 + question.correctIndex)}
Core rationale: ${question.correctAnswerExplanation}
${learnerQuestion ? `Learner follow-up question: ${learnerQuestion}` : 'Provide a focused bedside teaching breakdown: why the right answer wins, why the learner’s choice (if different) is a common board trap, and one actionable ESC/ACC-AHA decision rule.'}`;

  const { result } = await callGeminiWithRetry(
    async () =>
      ai.models.generateContent({
        model: GEMINI_CASE_MODEL,
        contents: prompt,
        config: {
          systemInstruction:
            'Provide concise, consultant-level cardiology teaching grounded in ESC and ACC/AHA frameworks. Never fabricate citations, trial hazard ratios, or guideline classes.',
        },
      }),
    { maxAttempts: 3, baseDelayMs: 900, maxDelayMs: 10000 }
  );

  return {
    explanation: (result.text ?? 'Unable to generate tutor commentary at this time.').trim(),
    model: GEMINI_CASE_MODEL,
  };
}
