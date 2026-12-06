import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../data/cardiologyTrialsRegistry.ts';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_QUESTION_TYPES,
  CARDIOLOGY_TOPICS,
  type CardiologyQuestion,
  type CardiologyQualityIssue,
  type CardiologyQualityReport,
} from '../types/cardiology.ts';

const PHI_PATTERNS: RegExp[] = [
  /\bMRN[:\s#]*\d{4,}\b/i,
  /\bNHS\s*(number|no\.?)[:\s#]*\d{3}[\s-]?\d{3}[\s-]?\d{4}\b/i,
  /\bSSN[:\s#]*\d{3}-\d{2}-\d{4}\b/i,
  /\bDOB[:\s]*\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b/i,
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  /\b(?:patient\s+name|named)\s+[A-Z][a-z]+\s+[A-Z][a-z]+\b/,
];

const OUTDATED_GUIDANCE_PATTERNS: { pattern: RegExp; message: string }[] = [
  {
    pattern: /\b2016\s+ESC\s+Guidelines\s+for\s+the\s+management\s+of\s+atrial\s+fibrillation\b/i,
    message: 'References superseded 2016 ESC AF Guidelines instead of 2024 ESC/EACTS AF Guidelines.',
  },
  {
    pattern: /\b2017\s+ESC\s+Guidelines.*STEMI\b/i,
    message: 'References superseded 2017 ESC STEMI Guidelines instead of 2023 ESC ACS Guidelines.',
  },
  {
    pattern: /\b2019\s+ESC\s+Guidelines.*chronic\s+coronary\b/i,
    message: 'References superseded 2019 ESC CCS Guidelines instead of 2024 ESC CCS Guidelines.',
  },
  {
    pattern: /\b2018\s+ESC\/ESH\s+Guidelines.*hypertension\b/i,
    message: 'References superseded 2018 ESC/ESH Hypertension Guidelines instead of 2024 ESC Hypertension Guidelines.',
  },
];

const IMPLAUSIBLE_VALUE_CHECKS: { pattern: RegExp; message: string }[] = [
  {
    pattern: /\bLVEF\s*(?:of\s*)?(?:10[1-9]|1[1-9]\d|[2-9]\d\d)(?:\.\d+)?\s*%/i,
    message: 'Implausible LVEF > 100% detected.',
  },
  {
    pattern: /\bheart\s+rate\s*(?:of\s*)?(?:[4-9]\d\d)(?:\.\d+)?\s*(?:bpm|\/min)\b/i,
    message: 'Implausible heart rate >= 400 bpm detected.',
  },
  {
    pattern: /\b(?:potassium|K\+)\s*(?:of\s*)?(?:1[2-9]|[2-9]\d)(?:\.\d+)?\s*(?:mmol\/L|mEq\/L)\b/i,
    message: 'Implausible serum potassium >= 12 mmol/L detected.',
  },
  {
    pattern: /\bpH\s*(?:of\s*)?(?:[0-5]\.\d+|[8-9]\.\d+)\b/i,
    message: 'Implausible arterial blood pH outside physiological survival bounds detected.',
  },
];

function normalizeText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildShingles(text: string, n = 4): Set<string> {
  const words = normalizeText(text).split(' ').filter(Boolean);
  const shingles = new Set<string>();
  if (words.length < n) {
    if (words.length > 0) shingles.add(words.join(' '));
    return shingles;
  }
  for (let i = 0; i <= words.length - n; i += 1) {
    shingles.add(words.slice(i, i + n).join(' '));
  }
  return shingles;
}

export function computeSemanticStemSimilarity(a: string, b: string): number {
  const normA = normalizeText(a);
  const normB = normalizeText(b);
  if (!normA || !normB) return 0;
  if (normA === normB) return 1;

  // Combine 3-word shingle Jaccard + unigram token Jaccard for robust duplicate/near-duplicate detection
  const shinglesA = buildShingles(normA, 3);
  const shinglesB = buildShingles(normB, 3);
  let shingleIntersect = 0;
  for (const s of shinglesA) {
    if (shinglesB.has(s)) shingleIntersect += 1;
  }
  const shingleUnion = shinglesA.size + shinglesB.size - shingleIntersect;
  const shingleScore = shingleUnion > 0 ? shingleIntersect / shingleUnion : 0;

  const wordsA = new Set(normA.split(' ').filter((w) => w.length > 3));
  const wordsB = new Set(normB.split(' ').filter((w) => w.length > 3));
  let wordIntersect = 0;
  for (const w of wordsA) {
    if (wordsB.has(w)) wordIntersect += 1;
  }
  const wordUnion = wordsA.size + wordsB.size - wordIntersect;
  const wordScore = wordUnion > 0 ? wordIntersect / wordUnion : 0;

  return Math.round((shingleScore * 0.65 + wordScore * 0.35) * 1000) / 1000;
}

const VERIFIED_GUIDELINE_DOIS = new Set(
  CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => g.verificationStatus === 'verified' && g.doi).map(
    (g) => g.doi!.toLowerCase()
  )
);
const VERIFIED_GUIDELINE_IDS = new Set(
  CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => g.verificationStatus === 'verified').map((g) =>
    g.id.toLowerCase()
  )
);
const VERIFIED_TRIAL_DOIS = new Set(
  CARDIOLOGY_TRIALS_REGISTRY.filter((t) => t.verificationStatus === 'verified' && t.doi).map((t) =>
    t.doi.toLowerCase()
  )
);
const VERIFIED_TRIAL_IDS = new Set(
  CARDIOLOGY_TRIALS_REGISTRY.filter((t) => t.verificationStatus === 'verified').map((t) =>
    t.id.toLowerCase()
  )
);

export function verifyReferenceAgainstRegistry(ref: {
  id?: string;
  doi?: string;
  url?: string;
}): boolean {
  const idLower = (ref.id || '').trim().toLowerCase();
  const doiLower = (ref.doi || '').trim().toLowerCase().replace(/^https?:\/\/doi\.org\//, '');
  const urlLower = (ref.url || '').trim().toLowerCase();

  if (idLower && (VERIFIED_GUIDELINE_IDS.has(idLower) || VERIFIED_TRIAL_IDS.has(idLower))) {
    return true;
  }
  if (doiLower && (VERIFIED_GUIDELINE_DOIS.has(doiLower) || VERIFIED_TRIAL_DOIS.has(doiLower))) {
    return true;
  }
  for (const d of VERIFIED_GUIDELINE_DOIS) {
    if (urlLower.includes(d)) return true;
  }
  for (const d of VERIFIED_TRIAL_DOIS) {
    if (urlLower.includes(d)) return true;
  }
  return false;
}

export function validateCardiologyQuestion(
  question: CardiologyQuestion,
  existingQuestions: Pick<CardiologyQuestion, 'id' | 'clinicalVignette' | 'title'>[] = []
): CardiologyQualityReport {
  const issues: CardiologyQualityIssue[] = [];

  // 1. Curriculum category, difficulty, question type
  if (!CARDIOLOGY_TOPICS.includes(question.category)) {
    issues.push({
      severity: 'error',
      code: 'INVALID_CATEGORY',
      message: `Unknown cardiology curriculum category: "${question.category}".`,
    });
  }
  if (!CARDIOLOGY_DIFFICULTIES.includes(question.difficulty)) {
    issues.push({
      severity: 'error',
      code: 'INVALID_DIFFICULTY',
      message: `Invalid difficulty classification: "${question.difficulty}".`,
    });
  }
  if (!CARDIOLOGY_QUESTION_TYPES.includes(question.questionType)) {
    issues.push({
      severity: 'error',
      code: 'INVALID_QUESTION_TYPE',
      message: `Invalid question format: "${question.questionType}".`,
    });
  }

  // 2. Vignette & structure checks
  if (!question.clinicalVignette || question.clinicalVignette.trim().length < 40) {
    issues.push({
      severity: 'error',
      code: 'VIGNETTE_TOO_SHORT',
      message: 'Clinical vignette must be at least 40 characters of specialist clinical context.',
    });
  }
  if (!question.title || question.title.trim().length < 5) {
    issues.push({
      severity: 'error',
      code: 'MISSING_TITLE',
      message: 'Permanent administrative question title is required (hidden from learners before submission).',
    });
  }

  // 3. Exactly 5 unique options + valid correctIndex
  if (!Array.isArray(question.options) || question.options.length !== 5) {
    issues.push({
      severity: 'error',
      code: 'OPTION_COUNT',
      message: 'Question must contain exactly 5 plausible answer options.',
    });
  } else {
    const normalizedOptions = question.options.map((o) => normalizeText(o || ''));
    if (normalizedOptions.some((o) => o.length === 0)) {
      issues.push({
        severity: 'error',
        code: 'EMPTY_OPTION',
        message: 'All 5 answer options must be non-empty.',
      });
    }
    const uniqueCount = new Set(normalizedOptions).size;
    if (uniqueCount < 5) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_OPTIONS',
        message: 'Duplicate answer options detected; all 5 options must be distinct.',
      });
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

  // 4. Explanations for correct + all 4 incorrect options
  if (!question.correctAnswerExplanation || question.correctAnswerExplanation.trim().length < 30) {
    issues.push({
      severity: 'error',
      code: 'MISSING_CORRECT_EXPLANATION',
      message: 'Detailed correct-answer explanation is required.',
    });
  }
  const expMap = question.incorrectOptionExplanations || ({} as Record<string, string>);
  for (let i = 0; i < 5; i += 1) {
    const key = String(i) as '0' | '1' | '2' | '3' | '4';
    if (i !== question.correctIndex && (!expMap[key] || expMap[key].trim().length < 15)) {
      issues.push({
        severity: 'error',
        code: `MISSING_DISTRACTOR_EXPLANATION_${i}`,
        message: `Individual explanation missing or too brief for incorrect option ${String.fromCharCode(65 + i)}.`,
      });
    }
  }
  if (!question.pathophysiology || question.pathophysiology.trim().length < 20) {
    issues.push({
      severity: 'warning',
      code: 'BRIEF_PATHOPHYSIOLOGY',
      message: 'Pathophysiological explanation is brief or missing.',
    });
  }
  if (!question.examinationPearl || !question.commonExaminationTrap) {
    issues.push({
      severity: 'warning',
      code: 'MISSING_EXAM_PEARL_OR_TRAP',
      message: 'Both Examination Pearl and Common Examination Trap should be populated.',
    });
  }

  // 5. Duplicate & semantic similarity detection
  let maxSim = 0;
  let similarQuestionId: string | undefined;
  for (const other of existingQuestions) {
    if (other.id === question.id) continue;
    const sim = computeSemanticStemSimilarity(question.clinicalVignette, other.clinicalVignette);
    if (sim > maxSim) {
      maxSim = sim;
      similarQuestionId = other.id;
    }
  }
  if (maxSim >= 0.78) {
    issues.push({
      severity: 'error',
      code: 'DUPLICATE_STEM',
      message: `High stem duplication (${Math.round(maxSim * 100)}% similarity) with question ${similarQuestionId}.`,
    });
  } else if (maxSim >= 0.55) {
    issues.push({
      severity: 'warning',
      code: 'SIMILAR_STEM',
      message: `Moderate semantic similarity (${Math.round(maxSim * 100)}%) with question ${similarQuestionId}; verify originality.`,
    });
  }

  // 6. Citation verification & outdated guideline checks
  let verifiedReferenceCount = 0;
  let unverifiedReferenceCount = 0;
  if (!question.guidelineReferences || question.guidelineReferences.length === 0) {
    issues.push({
      severity: 'error',
      code: 'MISSING_CITATIONS',
      message: 'At least one official cardiology guideline or verified trial reference is required.',
    });
  } else {
    for (const ref of question.guidelineReferences) {
      const inRegistry = verifyReferenceAgainstRegistry(ref);
      if (ref.verificationStatus === 'verified' && inRegistry) {
        verifiedReferenceCount += 1;
      } else {
        unverifiedReferenceCount += 1;
        issues.push({
          severity: 'warning',
          code: 'UNVERIFIED_REFERENCE',
          message: `Reference "${ref.title}" (${ref.organization} ${ref.year}) is not matched in the verified guideline/trial registry — publishing is blocked until verified.`,
        });
      }
      if (ref.url && !/^https:\/\//i.test(ref.url)) {
        issues.push({
          severity: 'error',
          code: 'INVALID_REFERENCE_URL',
          message: `Reference URL must use https:// ("${ref.url}").`,
        });
      }
    }
  }

  // 7. Full-text checks: PHI, implausible values, outdated guidelines
  const investigationsText = (question.investigations || [])
    .map((inv) => `${inv.parameter} ${inv.siValue} ${inv.conventionalValue || ''}`)
    .join(' ');
  const fullText = [
    question.clinicalVignette,
    question.patientDemographics,
    question.medicalHistory,
    question.clinicalExamination,
    investigationsText,
    question.correctAnswerExplanation,
    question.pathophysiology,
    question.clinicalManagementImplications,
  ].join(' ');

  for (const pat of PHI_PATTERNS) {
    if (pat.test(fullText)) {
      issues.push({
        severity: 'error',
        code: 'POTENTIAL_PHI',
        message: 'Potential patient-identifiable information (MRN/DOB/email/full name) detected.',
      });
      break;
    }
  }

  for (const check of IMPLAUSIBLE_VALUE_CHECKS) {
    if (check.pattern.test(fullText)) {
      issues.push({
        severity: 'error',
        code: 'IMPLAUSIBLE_CLINICAL_VALUE',
        message: check.message,
      });
    }
  }

  for (const check of OUTDATED_GUIDANCE_PATTERNS) {
    if (check.pattern.test(fullText)) {
      issues.push({
        severity: 'warning',
        code: 'OUTDATED_GUIDELINE',
        message: check.message,
      });
    }
  }

  // 8. Media provenance & zero fabricated medical media check
  for (const media of question.mediaItems || []) {
    if (
      !media.originalSource ||
      !media.licence ||
      media.deIdentificationStatus === 'Pending Verification' ||
      media.specialistValidationStatus !== 'Validated'
    ) {
      issues.push({
        severity: 'warning',
        code: 'UNVALIDATED_MEDIA',
        message: `Media asset "${media.mediaId}" requires de-identification, licence provenance, and specialist validation before publishing.`,
      });
    }
    if (!/^https:\/\//i.test(media.sourceUrl || '')) {
      issues.push({
        severity: 'error',
        code: 'INVALID_MEDIA_URL',
        message: `Media asset "${media.mediaId}" has an invalid or non-HTTPS source URL.`,
      });
    }
  }

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;

  return {
    passed: errorCount === 0,
    errorCount,
    warningCount,
    duplicateScore: maxSim,
    similarQuestionId,
    verifiedReferenceCount,
    unverifiedReferenceCount,
    issues,
    checkedAtIso: new Date().toISOString(),
  };
}

const PLACEHOLDER_PATTERNS: RegExp[] = [
  /\b(?:TODO|TBD|FIXME|LOREM\s+IPSUM|INSERT\s+HERE|PLACEHOLDER|COMING\s+SOON)\b/i,
  /\[(?:insert|fill|add|tbd)[^\]]*\]/i,
];

const SUPERSEDED_GUIDELINE_IDS = new Set(
  CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => g.superseded).map((g) => g.id.toLowerCase())
);

export function detectAnswerRevealingTitle(question: CardiologyQuestion): boolean {
  const titleNorm = normalizeText(question.title || '');
  const correctOptNorm = normalizeText(question.options?.[question.correctIndex] || '');
  if (!titleNorm || !correctOptNorm || correctOptNorm.length < 8) return false;
  // Title is hidden from learners pre-submission, but flag if the full exact answer string is copied verbatim
  return titleNorm.includes(correctOptNorm);
}

export function validateCardiologyQuestionExtended(
  question: CardiologyQuestion,
  existingQuestions: Pick<CardiologyQuestion, 'id' | 'clinicalVignette' | 'title' | 'correctAnswerExplanation'>[] = []
): CardiologyQualityReport {
  const base = validateCardiologyQuestion(question, existingQuestions);
  const extraIssues: CardiologyQualityIssue[] = [...base.issues];

  // 9. Placeholder text detection
  const combinedAll = [
    question.title,
    question.clinicalVignette,
    question.correctAnswerExplanation,
    question.pathophysiology,
    question.clinicalManagementImplications,
    question.clinicalReasoning || '',
    question.learningObjective || '',
    ...(question.options || []),
    ...Object.values(question.incorrectOptionExplanations || {}),
  ].join(' ');

  for (const pat of PLACEHOLDER_PATTERNS) {
    if (pat.test(combinedAll)) {
      extraIssues.push({
        severity: 'error',
        code: 'PLACEHOLDER_TEXT',
        message: 'Placeholder or unfinished template text detected in question record.',
      });
      break;
    }
  }

  // 10. Superseded guideline ID check
  for (const ref of question.guidelineReferences || []) {
    if (ref.id && SUPERSEDED_GUIDELINE_IDS.has(ref.id.toLowerCase())) {
      extraIssues.push({
        severity: 'error',
        code: 'SUPERSEDED_GUIDELINE_REF',
        message: `Guideline reference "${ref.id}" is marked superseded in the verified registry.`,
      });
    }
  }

  // 11. Incomplete clinical reasoning check
  if (
    question.modality === 'qbank' &&
    (!question.clinicalManagementImplications || question.clinicalManagementImplications.trim().length < 25)
  ) {
    extraIssues.push({
      severity: 'error',
      code: 'INCOMPLETE_MANAGEMENT_REASONING',
      message: 'Practical management implications must be thoroughly populated.',
    });
  }

  // 12. Repeated explanation detection across bank
  if (question.correctAnswerExplanation && question.correctAnswerExplanation.trim().length >= 40) {
    for (const other of existingQuestions) {
      if (other.id === question.id || !other.correctAnswerExplanation) continue;
      const expSim = computeSemanticStemSimilarity(
        question.correctAnswerExplanation,
        other.correctAnswerExplanation
      );
      if (expSim >= 0.85) {
        extraIssues.push({
          severity: 'error',
          code: 'REPEATED_EXPLANATION',
          message: `Correct-answer explanation is ${Math.round(expSim * 100)}% identical to ${other.id}.`,
        });
        break;
      }
    }
  }

  // 13. Non-spoiler check on learner-visible vignette/demographics (never echo exact title/diagnosis prefix)
  if (/^\s*(?:diagnosis|answer)\s*:/i.test(question.clinicalVignette || '')) {
    extraIssues.push({
      severity: 'error',
      code: 'ANSWER_REVEALING_STEM',
      message: 'Clinical vignette must not begin with an answer-revealing label.',
    });
  }

  const errorCount = extraIssues.filter((i) => i.severity === 'error').length;
  const warningCount = extraIssues.filter((i) => i.severity === 'warning').length;

  return {
    ...base,
    passed: errorCount === 0,
    errorCount,
    warningCount,
    issues: extraIssues,
  };
}

/**
 * Publishing gate: strictly prevents publishing any question with validation errors,
 * unverified references, or unvalidated medical media.
 */
export function canPublishCardiologyQuestion(
  question: CardiologyQuestion,
  report: CardiologyQualityReport
): { allowed: boolean; reasons: string[] } {
  const reasons: string[] = [];
  if (!report.passed) {
    reasons.push(`${report.errorCount} blocking quality error(s) must be resolved.`);
  }
  if (report.unverifiedReferenceCount > 0 || report.verifiedReferenceCount === 0) {
    reasons.push('All guideline/trial references must be externally verified before publication.');
  }
  if (
    question.mediaItems.some(
      (m) =>
        m.deIdentificationStatus === 'Pending Verification' ||
        m.specialistValidationStatus !== 'Validated'
    )
  ) {
    reasons.push('Attached medical media must be de-identified and specialist-validated.');
  }
  return {
    allowed: reasons.length === 0,
    reasons,
  };
}
