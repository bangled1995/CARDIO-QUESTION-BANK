import { CARDIOLOGY_GUIDELINE_BY_ID } from '../data/cardiologyGuidelinesRegistry.ts';
import { ECHO_200_QUESTION_CURRICULUM, ECHO_TARGET_QUESTION_COUNT } from '../data/echoCurriculum.ts';
import type { CardiologyQuestionDifficulty } from '../types/cardiology.ts';
import type { EchoMediaAsset } from '../types/echo.ts';
import {
  ECHO_AUTHENTIC_VIDEO_SCENARIO_DISCLOSURE,
  ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE,
  type CardiologyEchoQuestionRecord,
  type EchoCurriculumProgressRow,
  type EchoPilotReadinessSummary,
  type EchoQuestionCalculationSpec,
  type EchoQuestionQualityIssue,
  type EchoQuestionQualityReport,
  type SanitizedPreSubmissionEchoQuestion,
} from '../types/echoQuestions.ts';
import {
  assessDiastolicFunction,
  calculateLinearLvMassAndGeometry,
  calculateLongitudinalStrainAndGls,
  calculateLvefAndStrokeVolume,
  calculateMostellerBsaAndChamberIndexing,
  calculatePulmonaryPressureAndRightHeart,
  calculateRvFunctionAndCoupling,
} from './echoCalculations.ts';
import {
  calculateAorticStenosisHaemodynamics,
  calculateLvotStrokeVolumeAndCardiacOutput,
  calculateMitralStenosisHaemodynamics,
  calculateValvularRegurgitationHaemodynamics,
  type RegurgitationLesionType,
} from './echoDopplerCalculations.ts';

const FORBIDDEN_OPTION_PATTERNS: RegExp[] = [
  /\ball of the above\b/i,
  /\bnone of the above\b/i,
  /\bboth [a-e] and [a-e]\b/i,
  /\banswers? [a-e] and [a-e]\b/i,
];

const PROTECTED_PRE_SUBMISSION_KEYS: readonly string[] = [
  'title',
  'correctIndex',
  'correctAnswerExplanation',
  'incorrectOptionExplanations',
  'optionExplanations',
  'pathophysiology',
  'diagnosticReasoningPathway',
  'clinicalManagementImplications',
  'examinationPearl',
  'commonExaminationTrap',
  'guidelineComparisonNotes',
  'structuredEchoInterpretationSummary',
  'postSubmissionAnnotations',
  'calculationSpec',
  'calculatedReferenceResult',
  'calculationSteps',
  'reviewNotes',
  'approvalHistory',
  'qualityReport',
  'sourceAttribution',
];

function tokenize(text: string): Set<string> {
  const words = (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4);
  return new Set(words);
}

export function computeEchoQuestionTextSimilarity(a: string, b: string): number {
  const setA = tokenize(a);
  const setB = tokenize(b);
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const w of setA) {
    if (setB.has(w)) intersection += 1;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Deterministic verification of Domain B haemodynamic calculations directly against
 * the validated Phase 4C calculation engines.
 */
export function verifyEchoQuestionCalculation(spec: EchoQuestionCalculationSpec): {
  verified: boolean;
  computedValue: number | null;
  computedSecondaryValue?: number | null;
  detail: string;
} {
  if (!spec.unitsVerified) {
    return {
      verified: false,
      computedValue: null,
      detail: 'Calculation specification does not have unitsVerified === true.',
    };
  }

  const inp = spec.inputsForVerification;
  const num = (k: string): number | undefined =>
    typeof inp[k] === 'number' && Number.isFinite(inp[k] as number) ? (inp[k] as number) : undefined;
  const str = (k: string): string | undefined => (typeof inp[k] === 'string' ? (inp[k] as string) : undefined);
  const bool = (k: string): boolean | undefined => (typeof inp[k] === 'boolean' ? (inp[k] as boolean) : undefined);

  let computed: number | null = null;
  let computedSecondary: number | null = null;
  let engineValid = false;

  switch (spec.engineId) {
    case 'lv_ef_volumes':
    case 'simpson_biplane_principles': {
      const edvA4c = num('edvA4cMl');
      const edvA2c = num('edvA2cMl');
      const esvA4c = num('esvA4cMl');
      const esvA2c = num('esvA2cMl');
      const edvMl =
        num('edvMl') ??
        (edvA4c !== undefined && edvA2c !== undefined ? (edvA4c + edvA2c) / 2 : undefined);
      const esvMl =
        num('esvMl') ??
        (esvA4c !== undefined && esvA2c !== undefined ? (esvA4c + esvA2c) / 2 : undefined);
      const res = calculateLvefAndStrokeVolume({
        edvMl,
        esvMl,
        bsaM2: num('bsaM2'),
        sex: (str('sex') as 'male' | 'female') || 'male',
      });
      engineValid = res.valid;
      computed = res.metrics?.lvefPercent ?? null;
      computedSecondary = res.metrics?.edviMlM2 ?? res.metrics?.strokeVolumeMl ?? null;
      break;
    }
    case 'lv_mass_geometry': {
      const unit = (str('unit') as 'mm' | 'cm') || 'mm';
      const factor = unit === 'cm' ? 10 : 1;
      const lviddRaw = num('lvidd') ?? num('lviddMm');
      const ivsdRaw = num('ivsd') ?? num('ivsdMm');
      const pwtdRaw = num('pwtd') ?? num('pwtdMm');
      const res = calculateLinearLvMassAndGeometry({
        lviddMm: lviddRaw !== undefined ? lviddRaw * factor : undefined,
        ivsdMm: ivsdRaw !== undefined ? ivsdRaw * factor : undefined,
        pwtdMm: pwtdRaw !== undefined ? pwtdRaw * factor : undefined,
        bsaM2: num('bsaM2'),
        sex: (str('sex') as 'male' | 'female') || 'male',
      });
      engineValid = res.valid;
      computed = res.metrics?.lvmiGM2 ?? res.metrics?.lvMassG ?? null;
      computedSecondary = res.metrics?.rwt ?? null;
      break;
    }
    case 'la_volume_indexing': {
      const a4c = num('areaA4cCm2');
      const a2c = num('areaA2cCm2');
      const l4c = num('lengthA4cCm');
      const l2c = num('lengthA2cCm');
      const bsa = num('bsaM2');
      let laVol = num('laVolumeMl');
      if (
        laVol === undefined &&
        a4c !== undefined &&
        a2c !== undefined &&
        l4c !== undefined &&
        l2c !== undefined
      ) {
        const minLen = Math.min(l4c, l2c);
        if (minLen > 0) {
          laVol = (0.85 * a4c * a2c) / minLen;
        }
      }
      if (laVol !== undefined && bsa !== undefined && bsa > 0) {
        // Verify BSA indexing via Phase 4C indexing engine helper when height/weight provided, or direct BSA ratio
        if (num('heightCm') !== undefined && num('weightKg') !== undefined) {
          const bsaRes = calculateMostellerBsaAndChamberIndexing({
            heightCm: num('heightCm'),
            weightKg: num('weightKg'),
            laVolumeMl: laVol,
          });
          engineValid = bsaRes.valid;
          computed = bsaRes.metrics?.laviMlM2 ?? laVol / bsa;
          computedSecondary = laVol;
        } else {
          engineValid = true;
          computed = laVol / bsa;
          computedSecondary = laVol;
        }
      }
      break;
    }
    case 'rv_fac_tapse': {
      const res = calculateRvFunctionAndCoupling({
        rvEdaCm2: num('rvEdaCm2'),
        rvEsaCm2: num('rvEsaCm2'),
        tapseMm: num('tapseMm'),
        rvSPrimeCmS: num('rvSPrimeCmS'),
        paspMmHg: num('paspMmHg'),
      });
      engineValid = res.valid;
      computed = res.metrics?.rvFacPercent ?? null;
      computedSecondary = res.metrics?.tapsePaspRatioMmPerMmHg ?? null;
      break;
    }
    case 'lvot_sv_co': {
      const dUnit = (str('lvotDiameterUnit') as 'cm' | 'mm') || 'cm';
      const dRaw = num('lvotDiameterMm') ?? num('lvotDiameter');
      const lvotDiameterMm =
        dRaw !== undefined ? (num('lvotDiameterMm') !== undefined ? dRaw : dUnit === 'cm' ? dRaw * 10 : dRaw) : undefined;
      const res = calculateLvotStrokeVolumeAndCardiacOutput({
        lvotDiameterMm,
        lvotVtiCm: num('lvotVtiCm'),
        heartRateBpm: num('heartRateBpm'),
        bsaM2: num('bsaM2'),
      });
      engineValid = res.valid;
      computed = res.metrics?.forwardStrokeVolumeMl ?? null;
      computedSecondary = res.metrics?.cardiacIndexLMinM2 ?? res.metrics?.cardiacOutputLMin ?? null;
      break;
    }
    case 'ava_dvi':
    case 'discordant_lflg_as': {
      const dUnit = (str('lvotDiameterUnit') as 'cm' | 'mm') || 'cm';
      const dRaw = num('lvotDiameterMm') ?? num('lvotDiameter');
      const lvotDiameterMm =
        dRaw !== undefined ? (num('lvotDiameterMm') !== undefined ? dRaw : dUnit === 'cm' ? dRaw * 10 : dRaw) : undefined;
      const res = calculateAorticStenosisHaemodynamics({
        lvotDiameterMm,
        lvotVtiCm: num('lvotVtiCm'),
        lvotPeakVelocityMs: num('lvotPeakVelocityMs'),
        avVtiCm: num('avVtiCm'),
        avPeakVelocityMs: num('avPeakVelocityMs'),
        avMeanGradientMmHg: num('avMeanGradientMmHg'),
        bsaM2: num('bsaM2'),
        lvefPercent: num('lvefPercent'),
      });
      engineValid = res.valid;
      computed = res.metrics?.avaCm2 ?? null;
      computedSecondary = res.metrics?.dimensionlessIndexVti ?? res.metrics?.sviMlM2 ?? null;
      break;
    }
    case 'mva_pht': {
      const res = calculateMitralStenosisHaemodynamics({
        phtMs: num('phtMs'),
        planimetryAreaCm2: num('planimetryAreaCm2'),
        lvotStrokeVolumeMl: num('lvotStrokeVolumeMl'),
        mitralVtiCm: num('mitralVtiCm'),
        meanTransmitralGradientMmHg: num('meanTransmitralGradientMmHg'),
        heartRateBpm: num('heartRateBpm'),
        aetiology: (str('aetiology') as 'native_rheumatic' | 'degenerative_mac' | 'prosthetic_valve') || 'native_rheumatic',
        significantArPresent: bool('significantArPresent'),
      });
      engineValid = res.valid;
      computed = res.metrics?.mvaPhtCm2 ?? null;
      computedSecondary = res.metrics?.mvaContinuityCm2 ?? null;
      break;
    }
    case 'pisa_eroa':
    case 'regurg_vol_fraction': {
      const res = calculateValvularRegurgitationHaemodynamics({
        lesion: (str('lesion') as RegurgitationLesionType) || 'primary_mr',
        pisaRadiusCm: num('pisaRadiusCm'),
        pisaRadiusUnit: (str('pisaRadiusUnit') as 'cm' | 'mm') || 'cm',
        aliasingVelocityCmS: num('aliasingVelocityCmS'),
        aliasingVelocityUnit: (str('aliasingVelocityUnit') as 'cm/s' | 'm/s') || 'cm/s',
        peakRegurgVelocityMs: num('peakRegurgVelocityMs'),
        regurgVtiCm: num('regurgVtiCm'),
        totalStrokeVolumeMl: num('totalStrokeVolumeMl'),
        forwardStrokeVolumeMl: num('forwardStrokeVolumeMl'),
      });
      engineValid = res.valid;
      if (spec.engineId === 'pisa_eroa') {
        computed = res.metrics?.eroaCm2 ?? null;
        computedSecondary = res.metrics?.pisaFlowRateMlSec ?? null;
      } else {
        computed = res.metrics?.regurgitantFractionPercent ?? null;
        computedSecondary = res.metrics?.regurgitantVolumePisaMl ?? res.metrics?.regurgitantVolumeVolumetricMl ?? null;
      }
      break;
    }
    case 'rvsp_pulmonary_pressure': {
      const res = calculatePulmonaryPressureAndRightHeart({
        trPeakVelocityMs: num('trPeakVelocityMs'),
        ivcDiameterMm: num('ivcDiameterMm'),
        ivcInspiratoryCollapseOver50: bool('ivcInspiratoryCollapseOver50'),
        manualRapMmHg: num('manualRapMmHg'),
        rvotOrPvObstructionPresent: bool('rvotOrPvObstructionPresent'),
        additionalPhEchoSignCategoriesCount: num('additionalPhEchoSignCategoriesCount'),
      });
      engineValid = res.valid;
      computed = res.metrics?.rvspMmHg ?? null;
      computedSecondary = res.metrics?.trGradientMmHg ?? null;
      break;
    }
    case 'diastolic_filling_pressure': {
      const res = assessDiastolicFunction({
        guidelineVersion: 'ase_2025',
        pathway: str('rhythm') === 'atrial_fibrillation' ? 'atrial_fibrillation' : 'standard_sinus',
        mitralE: num('eVelocityCmS'),
        mitralEUnit: 'cm/s',
        mitralA: num('aVelocityCmS'),
        mitralAUnit: 'cm/s',
        septalEPrimeCmS: num('septalEPrimeCmS'),
        lateralEPrimeCmS: num('lateralEPrimeCmS'),
        trVelocityMs: num('trVelocityMs'),
        laviMlM2: num('laviMlM2'),
        larsPercent: num('laReservoirStrainPercent'),
        knownMyocardialDisease: bool('reducedLvefOrKnownMyocardialDisease'),
      });
      engineValid = res.valid;
      computed = res.metrics?.averageEEPrimeRatio ?? null;
      computedSecondary = res.metrics?.eARatio ?? null;
      break;
    }
    case 'gls_relative_change': {
      const res = calculateLongitudinalStrainAndGls({
        manualGlsPercent: num('manualGlsPercent'),
        baselineGlsPercent: num('baselineGlsPercent'),
        endDiastolicLengthMm: num('endDiastolicLengthMm'),
        endSystolicLengthMm: num('endSystolicLengthMm'),
      });
      engineValid = res.valid;
      computed = res.metrics?.relativeDropFromBaselinePercent ?? res.metrics?.reportedGlsSignedPercent ?? null;
      computedSecondary = res.metrics?.reportedGlsSignedPercent ?? null;
      break;
    }
  }

  if (!engineValid || computed === null || !Number.isFinite(computed)) {
    return {
      verified: false,
      computedValue: computed,
      computedSecondaryValue: computedSecondary,
      detail: `Phase 4C engine "${spec.engineId}" rejected inputs or returned null.`,
    };
  }

  const expected = spec.calculatedReferenceResult.value;
  const tol = Math.max(0.06, Math.abs(expected) * 0.008);
  const diff = Math.abs(computed - expected);
  const primaryMatches = diff <= tol;

  let secondaryMatches = true;
  if (
    spec.calculatedReferenceResult.secondaryValue !== undefined &&
    computedSecondary !== null
  ) {
    const expSec = spec.calculatedReferenceResult.secondaryValue;
    const secTol = Math.max(0.06, Math.abs(expSec) * 0.01);
    secondaryMatches = Math.abs(computedSecondary - expSec) <= secTol;
  }

  return {
    verified: primaryMatches && secondaryMatches,
    computedValue: Number(computed.toFixed(4)),
    computedSecondaryValue: computedSecondary !== null ? Number(computedSecondary.toFixed(4)) : null,
    detail:
      primaryMatches && secondaryMatches
        ? `Verified against Phase 4C engine (${spec.engineId}): computed ${computed.toFixed(spec.calculatedReferenceResult.precision)} ${spec.calculatedReferenceResult.unit} matches reference ${expected}.`
        : `Mismatch against Phase 4C engine (${spec.engineId}): expected ${expected}, computed ${computed.toFixed(4)}.`,
  };
}

/**
 * Full Section 21 & 22 Automated Quality Control & Publication Gate for Phase 4D Echo Questions.
 */
export function validateEchoQuestion(
  question: CardiologyEchoQuestionRecord,
  options?: {
    existingQuestions?: CardiologyEchoQuestionRecord[];
    publishedEchoCaseIds?: Set<string>;
  }
): EchoQuestionQualityReport {
  const issues: EchoQuestionQualityIssue[] = [];
  const publishBlockers: string[] = [];

  // 1. Five-option MCQ structure
  if (!Array.isArray(question.options) || question.options.length !== 5) {
    issues.push({
      severity: 'error',
      code: 'OPTION_COUNT_INVALID',
      message: 'Every echocardiography question must have exactly 5 Best-of-Five options.',
    });
  } else {
    const normalizedOpts = question.options.map((o) => (o || '').trim().toLowerCase());
    if (normalizedOpts.some((o) => o.length < 3)) {
      issues.push({
        severity: 'error',
        code: 'OPTION_EMPTY',
        message: 'One or more answer options are empty or too brief.',
      });
    }
    if (new Set(normalizedOpts).size !== 5) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_OPTIONS',
        message: 'Duplicate answer options detected; all 5 choices must be distinct.',
      });
    }
    for (const opt of question.options) {
      if (FORBIDDEN_OPTION_PATTERNS.some((rx) => rx.test(opt))) {
        issues.push({
          severity: 'error',
          code: 'FORBIDDEN_OPTION_PHRASE',
          message: `Forbidden meta-option phrase detected ("${opt.slice(0, 60)}"). Avoid "all/none of the above" or combined letter options.`,
        });
      }
    }
  }

  if (
    typeof question.correctIndex !== 'number' ||
    !Number.isInteger(question.correctIndex) ||
    question.correctIndex < 0 ||
    question.correctIndex > 4
  ) {
    issues.push({
      severity: 'error',
      code: 'INVALID_CORRECT_INDEX',
      message: 'correctIndex must be an integer between 0 and 4.',
    });
  }

  // 2. Explanations for correct & all 4 distractors
  if (!question.correctAnswerExplanation || question.correctAnswerExplanation.trim().length < 40) {
    issues.push({
      severity: 'error',
      code: 'WEAK_CORRECT_EXPLANATION',
      message: 'Correct answer explanation must provide specialist-level reasoning (≥40 characters).',
    });
  }
  const distractorKeys: ('0' | '1' | '2' | '3' | '4')[] = ['0', '1', '2', '3', '4'];
  for (const k of distractorKeys) {
    const idx = Number(k);
    const exp = question.incorrectOptionExplanations?.[k] || question.optionExplanations?.[idx] || '';
    if (exp.trim().length < 20) {
      issues.push({
        severity: 'error',
        code: `MISSING_OPTION_EXPLANATION_${k}`,
        message: `Option ${String.fromCharCode(65 + idx)} lacks a substantive explanation (≥20 characters).`,
      });
    }
  }

  // 3. Vignette & specialist narrative completeness
  if (!question.clinicalVignette || question.clinicalVignette.trim().length < 60) {
    issues.push({
      severity: 'error',
      code: 'SHORT_CLINICAL_VIGNETTE',
      message: 'Clinical vignette must be a full postgraduate case scenario (≥60 characters).',
    });
  }
  if (!question.pathophysiology?.trim() || !question.clinicalManagementImplications?.trim()) {
    issues.push({
      severity: 'error',
      code: 'MISSING_CLINICAL_SYNTHESIS',
      message: 'Pathophysiology and clinical management implications are required.',
    });
  }
  if (!question.examinationPearl?.trim() || !question.commonExaminationTrap?.trim()) {
    issues.push({
      severity: 'warning',
      code: 'MISSING_PEARL_OR_TRAP',
      message: 'Include both an examination pearl and a common examination trap.',
    });
  }

  // 4. Guideline verification & superseded guideline blocking
  let verifiedReferenceCount = 0;
  let unverifiedReferenceCount = 0;
  let supersededReferenceCount = 0;
  if (!question.guidelineReferences || question.guidelineReferences.length === 0) {
    issues.push({
      severity: 'error',
      code: 'NO_GUIDELINE_REFERENCES',
      message: 'At least one verified official guideline or consensus reference is required.',
    });
  } else {
    for (const ref of question.guidelineReferences) {
      const reg = CARDIOLOGY_GUIDELINE_BY_ID[ref.id];
      if (!reg) {
        unverifiedReferenceCount += 1;
        issues.push({
          severity: 'error',
          code: 'UNVERIFIED_GUIDELINE_REF',
          message: `Guideline reference "${ref.id}" is not verified in CARDIOLOGY_GUIDELINES_REGISTRY.`,
        });
      } else if (reg.superseded) {
        supersededReferenceCount += 1;
        issues.push({
          severity: 'error',
          code: 'SUPERSEDED_GUIDELINE_REF',
          message: `Guideline "${reg.title}" (${reg.publicationYear}) is superseded; cite "${reg.supersededById || 'the current edition'}" instead.`,
        });
      } else {
        verifiedReferenceCount += 1;
      }
    }
  }

  // 5. Domain-specific honesty, disclosure, calibration & visual verification checks
  if (question.echoDomain === 'authentic_video_interpretation') {
    if (!question.mediaBasedQuestion || !question.linkedEchoCaseId || question.linkedAssetIds.length === 0) {
      issues.push({
        severity: 'error',
        code: 'MISSING_AUTHENTIC_CASE_LINK',
        message: 'Domain A questions must link to a valid authentic pilot echo caseId and assetId.',
      });
    }
    if (question.scenarioDisclosure !== ECHO_AUTHENTIC_VIDEO_SCENARIO_DISCLOSURE || !question.simulatedScenarioDisclosed) {
      issues.push({
        severity: 'error',
        code: 'MISSING_VIDEO_SCENARIO_DISCLOSURE',
        message: 'Domain A questions must carry the exact simulated educational clinical scenario disclosure.',
      });
    }
    if (question.isUncalibratedMeasurementQuestion && question.mediaCalibrationStatus !== 'verified') {
      issues.push({
        severity: 'error',
        code: 'UNCALIBRATED_MEASUREMENT_BLOCKED',
        message: 'Measurement-dependent question cannot be linked to an uncalibrated echocardiography video.',
      });
      publishBlockers.push('Uncalibrated video cannot support physical measurement questions.');
    }
    if (question.requiresVisualFrameVerification && !question.specialistVisualVerified) {
      issues.push({
        severity: 'warning',
        code: 'SPECIALIST_VISUAL_VERIFICATION_REQUIRED',
        message: 'Requires specialist visual inspection of video frames before approval or publication.',
      });
      publishBlockers.push('Pending specialist visual verification of video frames.');
    }
    if (!question.provenance.licenceReference || !question.provenance.sourceAttribution) {
      issues.push({
        severity: 'error',
        code: 'MISSING_LICENCE_ATTRIBUTION',
        message: 'Authentic video-linked questions must preserve original licence and attribution metadata.',
      });
    }
    if (question.provenance.shareAlikeRequired) {
      issues.push({
        severity: 'warning',
        code: 'SHAREALIKE_COMPLIANCE_NOTICE',
        message: 'Linked media uses CC BY-SA 3.0; maintain ShareAlike compliance on derivative educational packaging.',
      });
    }
    if (question.provenance.attributionRevealsDiagnosis && question.examinationSuitability === 'eligible_after_specialist_approval') {
      issues.push({
        severity: 'warning',
        code: 'ATTRIBUTION_REVEALS_DIAGNOSIS',
        message: 'Mandatory source attribution contains diagnostic terms; mark teaching-only or defer full paper title until post-submission.',
      });
    }
    // Dual-publication check for video-linked questions
    if (options?.publishedEchoCaseIds && question.linkedEchoCaseId && !options.publishedEchoCaseIds.has(question.linkedEchoCaseId)) {
      publishBlockers.push(`Linked clinical echo case (${question.linkedEchoCaseCode || question.linkedEchoCaseId}) is not yet specialist-published.`);
    }
  }

  let calculationVerified: boolean | null = null;
  if (question.echoDomain === 'constructed_haemodynamic_calculation') {
    if (question.mediaBasedQuestion) {
      issues.push({
        severity: 'error',
        code: 'CONSTRUCTED_CALC_SHOULD_NOT_ATTACH_UNRELATED_VIDEO',
        message: 'Constructed haemodynamic calculation questions must NOT attach unrelated authentic clinical videos.',
      });
    }
    if (question.scenarioDisclosure !== ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE) {
      issues.push({
        severity: 'error',
        code: 'MISSING_NUMERICAL_SCENARIO_DISCLOSURE',
        message: 'Domain B questions must carry the exact constructed educational numerical scenario disclosure.',
      });
    }
    if (!question.calculationSpec) {
      calculationVerified = false;
      issues.push({
        severity: 'error',
        code: 'MISSING_CALCULATION_SPEC',
        message: 'Domain B calculation questions require a deterministic calculationSpec verified against Phase 4C engines.',
      });
    } else {
      const calcCheck = verifyEchoQuestionCalculation(question.calculationSpec);
      calculationVerified = calcCheck.verified;
      if (!calcCheck.verified) {
        issues.push({
          severity: 'error',
          code: 'CALCULATION_ENGINE_MISMATCH',
          message: calcCheck.detail,
        });
      }
    }
  }

  if (question.draftCompletenessStatus === 'incomplete_template') {
    publishBlockers.push('Incomplete template cannot be published until completed and visually verified by a specialist.');
  }
  if (question.specialistReviewStatus !== 'specialist_validated') {
    publishBlockers.push('Pending cardiology specialist medical sign-off.');
  }

  // 6. Duplicate & semantic similarity detection
  let duplicateScore = 0;
  let similarQuestionId: string | undefined;
  if (options?.existingQuestions && options.existingQuestions.length > 0) {
    const candidateText = `${question.clinicalVignette} ${question.options.join(' ')}`;
    for (const other of options.existingQuestions) {
      if (other.id === question.id) continue;
      const score = computeEchoQuestionTextSimilarity(
        candidateText,
        `${other.clinicalVignette} ${other.options.join(' ')}`
      );
      if (score > duplicateScore) {
        duplicateScore = score;
        similarQuestionId = other.id;
      }
    }
    if (duplicateScore >= 0.72) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_QUESTION_DETECTED',
        message: `High semantic overlap (${Math.round(duplicateScore * 100)}%) with existing question ${similarQuestionId}.`,
      });
    } else if (duplicateScore >= 0.55) {
      issues.push({
        severity: 'warning',
        code: 'SIMILAR_QUESTION_WARNING',
        message: `Moderate semantic overlap (${Math.round(duplicateScore * 100)}%) with ${similarQuestionId}; confirm clinical scenario is distinct.`,
      });
    }
  }

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const passed = errorCount === 0;
  if (!passed) {
    publishBlockers.unshift(`Automated QC failed with ${errorCount} blocking error(s).`);
  }

  return {
    passed,
    publishEligible: passed && publishBlockers.length === 0,
    publishBlockers,
    errorCount,
    warningCount,
    duplicateScore: Number(duplicateScore.toFixed(3)),
    similarQuestionId,
    calculationVerified,
    verifiedReferenceCount,
    unverifiedReferenceCount,
    supersededReferenceCount,
    issues,
    checkedAtIso: new Date().toISOString(),
  };
}

/**
 * Strips ALL answer keys, diagnostic titles, explanations, calculation answer steps,
 * answer-revealing annotations, and diagnosis-revealing attribution titles before
 * sending a question to a learner pre-submission.
 */
export function sanitizeEchoQuestionForPreSubmission(
  question: CardiologyEchoQuestionRecord,
  linkedMediaAssets: EchoMediaAsset[] = []
): SanitizedPreSubmissionEchoQuestion {
  const nonSpoilerAnnotations = (question.postSubmissionAnnotations || []).filter(
    (ann) => ann.revealsAnswer !== true
  );

  // Never hide licensing requirements, but avoid pre-submission spoiler titles when attribution names the diagnosis
  const preSubmissionLicenceNote = question.mediaBasedQuestion
    ? question.provenance.attributionRevealsDiagnosis
      ? `Authentic clinical echocardiography media (${question.provenance.licenceReference || 'Open-access licence'}) — full source citation & publication title revealed immediately after answer submission to prevent diagnostic disclosure.`
      : `${question.provenance.licenceReference || 'Open-access licence'} · ${question.provenance.sourceAttribution || ''}`
    : 'Original educational question authored for Cardiology Masterclass (no external clinical media attached).';

  return {
    id: question.id,
    modality: 'echo',
    learnerSafeCode: question.learnerSafeCode,
    echoDomain: question.echoDomain,
    echoCurriculumCategory: question.echoCurriculumCategory,
    category: question.category,
    subcategory: question.subcategory,
    difficulty: question.difficulty,
    questionType: question.questionType,
    guidelineFramework: question.guidelineFramework,
    estimatedTimeSec: question.estimatedTimeSec,
    mediaBasedQuestion: question.mediaBasedQuestion,
    linkedEchoCaseId: question.linkedEchoCaseId,
    linkedEchoCaseCode: question.linkedEchoCaseCode,
    linkedMediaAssets,
    imagingModality: question.imagingModality,
    imagingViews: [...question.imagingViews],
    mediaCalibrationStatus: question.mediaCalibrationStatus,
    recommendedFrameIndex: question.recommendedFrameIndex ?? null,
    recommendedTimestampSec: question.recommendedTimestampSec ?? null,
    clinicalVignette: question.clinicalVignette,
    scenarioDisclosure: question.scenarioDisclosure,
    patientDemographics: question.patientDemographics,
    medicalHistory: question.medicalHistory,
    clinicalExamination: question.clinicalExamination,
    investigations: [...question.investigations],
    haemodynamicInputPanel: question.calculationSpec
      ? question.calculationSpec.scenarioDataPanel.map((r) => ({ ...r }))
      : undefined,
    calculatorDomainLink: question.calculationSpec?.calculatorDomainLink,
    options: [...question.options] as [string, string, string, string, string],
    nonSpoilerAnnotations,
    preSubmissionLicenceNote,
    attributionRevealsDiagnosis: question.provenance.attributionRevealsDiagnosis,
    examinationSuitability: question.examinationSuitability,
    draftCompletenessStatus: question.draftCompletenessStatus,
    workflowStatus: question.workflowStatus,
    published: question.published,
    version: question.version,
    updatedAtIso: question.updatedAtIso,
  };
}

/**
 * Runtime & automated test guard proving ZERO protected fields appear in any pre-submission payload.
 */
export function assertNoEchoQuestionAnswerLeakage(payload: unknown): {
  safe: boolean;
  leakedKeys: string[];
} {
  const leaked = new Set<string>();
  const walk = (node: unknown) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
      if (PROTECTED_PRE_SUBMISSION_KEYS.includes(k)) {
        leaked.add(k);
      }
      walk(v);
    }
  };
  walk(payload);
  return {
    safe: leaked.size === 0,
    leakedKeys: Array.from(leaked),
  };
}

export function computeEcho200CurriculumProgress(
  questions: CardiologyEchoQuestionRecord[]
): EchoCurriculumProgressRow[] {
  return ECHO_200_QUESTION_CURRICULUM.map((target) => {
    const matching = questions.filter((q) => q.echoCurriculumCategory === target.category);
    const completeDraftCount = matching.filter(
      (q) => q.draftCompletenessStatus === 'complete_draft'
    ).length;
    const incompleteTemplateCount = matching.filter(
      (q) => q.draftCompletenessStatus === 'incomplete_template'
    ).length;
    const specialistApprovedCount = matching.filter(
      (q) => q.workflowStatus === 'Approved' || q.workflowStatus === 'Published'
    ).length;
    const publishedCount = matching.filter(
      (q) => q.published === true && q.workflowStatus === 'Published'
    ).length;
    return {
      category: target.category,
      targetCount: target.targetCount,
      authoredTotal: matching.length,
      completeDraftCount,
      incompleteTemplateCount,
      specialistApprovedCount,
      publishedCount,
      remainingToTarget: Math.max(0, target.targetCount - matching.length),
    };
  });
}

export function computeEchoPhase4dReadinessSummary(
  questions: CardiologyEchoQuestionRecord[],
  publishedEchoCaseIds: Set<string> = new Set()
): EchoPilotReadinessSummary {
  const total = questions.length;
  const domainCounts = {
    authentic_video_interpretation: questions.filter(
      (q) => q.echoDomain === 'authentic_video_interpretation'
    ).length,
    constructed_haemodynamic_calculation: questions.filter(
      (q) => q.echoDomain === 'constructed_haemodynamic_calculation'
    ).length,
    guideline_clinical_reasoning: questions.filter(
      (q) => q.echoDomain === 'guideline_clinical_reasoning'
    ).length,
  };

  const difficultyCounts: Record<CardiologyQuestionDifficulty, number> = {
    Foundation: questions.filter((q) => q.difficulty === 'Foundation').length,
    Advanced: questions.filter((q) => q.difficulty === 'Advanced').length,
    'Specialist / Board Examination': questions.filter(
      (q) => q.difficulty === 'Specialist / Board Examination'
    ).length,
  };

  const pct = (n: number) => (total === 0 ? 0 : Math.round((n / total) * 1000) / 10);
  const videoLinked = questions.filter((q) => q.mediaBasedQuestion);
  const videoLinkedWithPublishedCaseCount = videoLinked.filter(
    (q) => q.linkedEchoCaseId && publishedEchoCaseIds.has(q.linkedEchoCaseId)
  ).length;

  return {
    totalAuthoredDrafts: total,
    pilotTarget: 60,
    finalCurriculumTarget: ECHO_TARGET_QUESTION_COUNT,
    domainCounts,
    completeDraftCount: questions.filter((q) => q.draftCompletenessStatus === 'complete_draft').length,
    incompleteTemplateCount: questions.filter((q) => q.draftCompletenessStatus === 'incomplete_template').length,
    specialistReviewPendingCount: questions.filter(
      (q) => q.specialistReviewStatus !== 'specialist_validated'
    ).length,
    specialistVisualVerificationPendingCount: questions.filter(
      (q) => q.requiresVisualFrameVerification && !q.specialistVisualVerified
    ).length,
    approvedNotPublishedCount: questions.filter(
      (q) => q.workflowStatus === 'Approved' && !q.published
    ).length,
    publishedCount: questions.filter(
      (q) => q.published === true && q.workflowStatus === 'Published'
    ).length,
    videoLinkedCount: videoLinked.length,
    videoLinkedWithPublishedCaseCount,
    videoLinkedBlockedByUnpublishedCaseCount: videoLinked.length - videoLinkedWithPublishedCaseCount,
    calculationQuestionCount: domainCounts.constructed_haemodynamic_calculation,
    guidelineReasoningQuestionCount: domainCounts.guideline_clinical_reasoning,
    mediaFreePublishEligibleAfterApprovalCount: questions.filter(
      (q) => !q.mediaBasedQuestion && q.draftCompletenessStatus === 'complete_draft'
    ).length,
    attributionRevealsDiagnosisCount: questions.filter(
      (q) => q.provenance.attributionRevealsDiagnosis
    ).length,
    shareAlikeCount: questions.filter((q) => q.provenance.shareAlikeRequired).length,
    difficultyCounts,
    difficultyPercentages: {
      Foundation: pct(difficultyCounts.Foundation),
      Advanced: pct(difficultyCounts.Advanced),
      'Specialist / Board Examination': pct(difficultyCounts['Specialist / Board Examination']),
    },
    curriculumProgress: computeEcho200CurriculumProgress(questions),
  };
}
