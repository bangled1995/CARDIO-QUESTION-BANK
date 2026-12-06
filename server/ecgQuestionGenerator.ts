import crypto from 'crypto';
import { GoogleGenAI, Type } from '@google/genai';
import {
  CARDIOLOGY_GUIDELINE_BY_ID,
  CARDIOLOGY_GUIDELINES_REGISTRY,
} from '../src/data/cardiologyGuidelinesRegistry.ts';
import {
  CARDIOLOGY_TRIAL_BY_ID,
  CARDIOLOGY_TRIALS_REGISTRY,
} from '../src/data/cardiologyTrialsRegistry.ts';
import {
  CARDIOLOGY_DIFFICULTIES,
  type CardiologyQuestionDifficulty,
  type CardiologyQuestionReference,
  type CardiologyTopic,
} from '../src/types/cardiology.ts';
import {
  ECG_SIMULATED_SCENARIO_DISCLOSURE,
  type CardiologyEcgQuestionRecord,
  type EcgAdminCatalogRecord,
  type EcgPilotCategory,
  type EcgQuestionDomain,
} from '../src/types/ecg.ts';
import { detectDuplicateEcgQuestions } from '../src/utils/ecgQuestionGovernance.ts';
import { callGeminiWithRetry, GEMINI_CASE_MODEL } from '../src/utils/geminiRetry.ts';

export interface EcgAiDraftGenerationRequest {
  linkedCase: EcgAdminCatalogRecord;
  domain: EcgQuestionDomain;
  difficulty: CardiologyQuestionDifficulty;
  count: number;
  specialistWaveformNotes?: string;
  clinicalFocus?: string;
}

export interface EcgAiDraftGenerationResult {
  drafts: CardiologyEcgQuestionRecord[];
  skippedDuplicates: number;
  verifiedReferenceCount: number;
  unverifiedReferenceCount: number;
  model: string;
  disclaimer: string;
}

function buildEcgDraftResponseSchema() {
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
            guidelineIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            trialIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            finalInterpretation: { type: Type.STRING },
            differentialDiagnoses: { type: Type.STRING },
            clinicalSignificance: { type: Type.STRING },
            nextManagementStep: { type: Type.STRING },
          },
          required: [
            'title',
            'subcategory',
            'clinicalVignette',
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

/**
 * Optional Server-Side Admin-Only AI-Assisted ECG Question Draft Generator (Phase 3C Section 16).
 * - Uses free-tier `gemini-4-hydrogen` (`GEMINI_CASE_MODEL`).
 * - Enforces batch cap 1–10 (default 5).
 * - NEVER fabricates ECG measurements or visually claims to inspect waveform traces unless
 *   specialist-supplied waveform features were explicitly provided.
 * - ALWAYS saves output as strictly unpublished `Draft` (`published: false`, `isAiGenerated: true`).
 */
export async function generateCardiologyEcgQuestionBatch(params: {
  ai: GoogleGenAI;
  request: EcgAiDraftGenerationRequest;
  actorUid: string;
  actorEmail: string;
  existingQuestions: Pick<
    CardiologyEcgQuestionRecord,
    'id' | 'linkedEcgCaseId' | 'ecgDomain' | 'clinicalVignette' | 'options'
  >[];
}): Promise<EcgAiDraftGenerationResult> {
  const { ai, request, actorUid, actorEmail, existingQuestions } = params;
  const count = Math.min(10, Math.max(1, Math.floor(request.count || 5)));
  const safeDifficulty: CardiologyQuestionDifficulty = CARDIOLOGY_DIFFICULTIES.includes(
    request.difficulty
  )
    ? request.difficulty
    : 'Advanced';

  const verifiedGuidelineCatalog = CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => !g.superseded)
    .map((g) => `${g.id}: ${g.organization} ${g.publicationYear} — ${g.title}`)
    .join('\n');

  const verifiedTrialCatalog = CARDIOLOGY_TRIALS_REGISTRY.map(
    (t) => `${t.id}: ${t.name} (${t.publicationYear}) — ${t.fullTitle}`
  ).join('\n');

  const hasSpecialistWaveformNotes = Boolean(
    request.specialistWaveformNotes && request.specialistWaveformNotes.trim().length >= 15
  );

  const systemInstruction = `You are a senior consultant cardiologist authoring original postgraduate examination questions (EECC, cardiology fellowship, ACC/AHA cardiovascular board standard) linked to an authentic de-identified 12-lead ECG recording.

STRICT CLINICAL INTEGRITY RULES:
1. You have NOT visually inspected the raw ECG waveform trace${hasSpecialistWaveformNotes ? ' (rely strictly on the specialist-provided ECG notes below without extrapolating unstated measurements)' : ''}.
2. NEVER invent exact heart rate (bpm), PR (ms), QRS (ms), QT/QTc (ms), frontal axis (degrees), or ST-elevation amplitude (mm/mV) unless explicitly given in the specialist notes.
3. Every vignette MUST be clearly framed as a simulated educational clinical scenario constructed around the authentic ECG recording.
4. Provide exactly 5 distinct Best-of-Five options (A–E) with ONE clearly best answer (correctIndex 0–4) and 5 thorough option explanations.
5. Cite ONLY guideline IDs from the provided VERIFIED ESC / ACC-AHA registry and trial IDs from the provided VERIFIED trials list. Never invent citations.`;

  const userPrompt = `Generate ${count} original, non-duplicate specialist-level ECG Best-of-Five draft question(s).
- Linked ECG Recording Code: ${request.linkedCase.caseCode}
- Protected Diagnostic Category (for authoring only — NEVER leak inside the pre-submission clinical vignette): ${request.linkedCase.pilotCategory} (${request.linkedCase.category})
- Protected Dataset Context: ${request.linkedCase.protectedClinicalLabels.originalDiagnosticStatements.join('; ')}
- Target Question Domain: ${request.domain}
- Target Difficulty: ${safeDifficulty}
- Specialist-Provided Waveform Notes: ${hasSpecialistWaveformNotes ? request.specialistWaveformNotes!.trim() : 'None provided — do NOT fabricate specific numerical intervals or wave amplitudes.'}
- Optional Clinical Focus: ${request.clinicalFocus?.trim() || 'High-yield clinical reasoning, differential diagnosis, and ESC/ACC-AHA management decisions.'}

VERIFIED GUIDELINES REGISTRY (cite IDs only):
${verifiedGuidelineCatalog}

VERIFIED TRIALS REGISTRY (cite IDs only):
${verifiedTrialCatalog}`;

  const { result: response } = await callGeminiWithRetry(
    async () =>
      ai.models.generateContent({
        model: GEMINI_CASE_MODEL,
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: buildEcgDraftResponseSchema(),
          temperature: 0.45,
        },
      }),
    { maxAttempts: 3 }
  );

  const rawText = response.text || '{}';
  const parsed = JSON.parse(rawText) as {
    questions?: {
      title?: string;
      subcategory?: string;
      clinicalVignette?: string;
      patientDemographics?: string;
      medicalHistory?: string;
      clinicalExamination?: string;
      investigations?: CardiologyEcgQuestionRecord['investigations'];
      options?: string[];
      correctIndex?: number;
      correctAnswerExplanation?: string;
      incorrectExplanations?: string[];
      pathophysiology?: string;
      clinicalManagementImplications?: string;
      examinationPearl?: string;
      commonExaminationTrap?: string;
      guidelineIds?: string[];
      trialIds?: string[];
      finalInterpretation?: string;
      differentialDiagnoses?: string;
      clinicalSignificance?: string;
      nextManagementStep?: string;
    }[];
  };

  const nowIso = new Date().toISOString();
  const drafts: CardiologyEcgQuestionRecord[] = [];
  const runningPool = [...existingQuestions];
  let skippedDuplicates = 0;
  let verifiedReferenceCount = 0;
  let unverifiedReferenceCount = 0;

  for (const item of (parsed.questions || []).slice(0, count)) {
    const rawOptions = Array.isArray(item.options) ? item.options.slice(0, 5) : [];
    if (rawOptions.length !== 5) continue;
    const optionsTuple = rawOptions as [string, string, string, string, string];
    const correctIndex = (
      Number.isInteger(item.correctIndex) &&
      (item.correctIndex as number) >= 0 &&
      (item.correctIndex as number) <= 4
        ? item.correctIndex
        : 0
    ) as 0 | 1 | 2 | 3 | 4;

    const baseVignette = (item.clinicalVignette || '').trim();
    const clinicalVignette = baseVignette.includes(ECG_SIMULATED_SCENARIO_DISCLOSURE)
      ? baseVignette
      : `${ECG_SIMULATED_SCENARIO_DISCLOSURE}\n\n${baseVignette}`;

    const id = `cardio_ecg_ai_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`;

    const dupCheck = detectDuplicateEcgQuestions(
      {
        id,
        linkedEcgCaseId: request.linkedCase.caseId,
        ecgDomain: request.domain,
        clinicalVignette,
        options: optionsTuple,
      },
      runningPool
    );
    if (dupCheck.duplicate) {
      skippedDuplicates += 1;
      continue;
    }

    const guidelineReferences: CardiologyQuestionReference[] = [];
    for (const gid of item.guidelineIds || []) {
      const reg = CARDIOLOGY_GUIDELINE_BY_ID[gid];
      if (reg) {
        verifiedReferenceCount += 1;
        guidelineReferences.push({
          id: reg.id,
          organization: reg.organization,
          year: String(reg.publicationYear),
          title: reg.title,
          ...(reg.doi ? { doi: reg.doi } : {}),
          url: reg.officialUrl,
          documentType: reg.documentType,
          verificationStatus: 'verified',
          verifiedDate: reg.dateLastVerified,
        });
      } else if (gid && gid.trim()) {
        unverifiedReferenceCount += 1;
      }
    }

    const trialReferenceIds = (item.trialIds || []).filter((tid) => Boolean(CARDIOLOGY_TRIAL_BY_ID[tid]));

    const expArray = Array.isArray(item.incorrectExplanations) ? item.incorrectExplanations : [];
    const incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string> = {
      '0': expArray[0] || (correctIndex === 0 ? item.correctAnswerExplanation || '' : 'Requires specialist review.'),
      '1': expArray[1] || (correctIndex === 1 ? item.correctAnswerExplanation || '' : 'Requires specialist review.'),
      '2': expArray[2] || (correctIndex === 2 ? item.correctAnswerExplanation || '' : 'Requires specialist review.'),
      '3': expArray[3] || (correctIndex === 3 ? item.correctAnswerExplanation || '' : 'Requires specialist review.'),
      '4': expArray[4] || (correctIndex === 4 ? item.correctAnswerExplanation || '' : 'Requires specialist review.'),
    };

    const unmeasured = 'Requires specialist measurement on calibrated trace';
    const isMeasurement = request.domain === 'measurement';

    const draft: CardiologyEcgQuestionRecord = {
      id,
      modality: 'ecg',
      linkedEcgCaseId: request.linkedCase.caseId,
      opaqueWaveformAssetId: request.linkedCase.opaqueAssetId,
      waveformAssetRef: request.linkedCase.waveformAssetRef,
      ecgCaseCode: request.linkedCase.caseCode,
      ecgDomain: request.domain,
      ecgCategory: request.linkedCase.pilotCategory as EcgPilotCategory,
      title: (item.title || `AI Draft — ${request.linkedCase.caseCode}`).slice(0, 220),
      clinicalVignette,
      simulatedScenarioDisclosed: true,
      patientDemographics: (item.patientDemographics || 'Simulated educational patient scenario').slice(0, 380),
      medicalHistory: (item.medicalHistory || 'See simulated clinical vignette.').slice(0, 1400),
      clinicalExamination: (item.clinicalExamination || 'See simulated clinical vignette.').slice(0, 1400),
      investigations: Array.isArray(item.investigations) ? item.investigations.slice(0, 12) : [],
      options: optionsTuple,
      correctIndex,
      correctAnswerExplanation: (item.correctAnswerExplanation || '').slice(0, 3800),
      incorrectOptionExplanations,
      pathophysiology: (item.pathophysiology || '').slice(0, 2400),
      clinicalManagementImplications: (item.clinicalManagementImplications || '').slice(0, 2400),
      examinationPearl: (item.examinationPearl || '').slice(0, 950),
      commonExaminationTrap: (item.commonExaminationTrap || '').slice(0, 950),
      category: request.linkedCase.category as CardiologyTopic,
      subcategory: (item.subcategory || request.linkedCase.pilotCategory).slice(0, 150),
      difficulty: safeDifficulty,
      questionType:
        request.domain === 'management'
          ? 'Most appropriate definitive treatment'
          : request.domain === 'measurement'
          ? 'Clinical calculation'
          : 'ECG interpretation',
      guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
      estimatedTimeSec: 120,
      guidelineReferences,
      trialReferenceIds,
      structuredEcgInterpretation: {
        recordingQuality: `Authentic 12-lead recording (${request.linkedCase.samplingFrequencyHz} Hz, ${request.linkedCase.durationSec} s). Technical QC passed; specialist visual audit required.`,
        heartRate: unmeasured,
        rhythm: unmeasured,
        cardiacAxis: unmeasured,
        pWaveMorphology: unmeasured,
        prInterval: unmeasured,
        qrsDuration: unmeasured,
        qrsMorphology: unmeasured,
        rWaveProgression: unmeasured,
        qtInterval: unmeasured,
        qtAndQtc: unmeasured,
        stSegmentAbnormalities: unmeasured,
        tWaveAbnormalities: unmeasured,
        finalInterpretation: (item.finalInterpretation || 'Requires specialist cardiology review on calibrated 12-lead trace.').slice(0, 600),
        differentialDiagnoses: (item.differentialDiagnoses || 'Requires specialist review.').slice(0, 600),
        clinicalSignificance: (item.clinicalSignificance || '').slice(0, 800),
        nextManagementStep: (item.nextManagementStep || '').slice(0, 800),
      },
      draftCompletenessStatus: isMeasurement ? 'incomplete_template' : 'complete_draft',
      specialistMeasurementValidated: false,
      dateOfEvidenceVerification: nowIso.slice(0, 10),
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
          notes: hasSpecialistWaveformNotes
            ? 'AI-assisted ECG draft generated from specialist-supplied waveform notes (unpublished Draft).'
            : 'AI-assisted ECG draft generated without direct waveform inspection; specialist visual & caliper verification mandatory before approval.',
        },
      ],
      createdBy: actorUid,
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };

    drafts.push(draft);
    runningPool.push(draft);
  }

  return {
    drafts,
    skippedDuplicates,
    verifiedReferenceCount,
    unverifiedReferenceCount,
    model: GEMINI_CASE_MODEL,
    disclaimer: hasSpecialistWaveformNotes
      ? 'AI draft constructed from specialist-supplied waveform notes. AI did not directly inspect raw ECG signal samples; specialist visual and caliper verification is required before approval.'
      : 'AI did NOT inspect the ECG waveform trace directly. All numerical intervals are marked "Requires specialist measurement on calibrated trace" and must be verified by a specialist cardiologist before approval or publication.',
  };
}
