/**
 * Cardiology Masterclass — Phase 6: Evidence Governance, Recommendation Taxonomies,
 * Version Control, Duplicate Detection & General Curriculum Reconciliation (2,000 vs 2,100)
 */

import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_HEADLINE_TARGET_QUESTIONS,
  CARDIOLOGY_TARGET_TOTAL_QUESTIONS,
} from '../data/cardiologyCurriculum.ts';
import type {
  CardiologyContentWorkflowStatus,
  CardiologyGuidelineRecord,
  CardiologyGuidelineVersionStatus,
  CardiologyTrialRecord,
} from '../types/cardiology.ts';
import type {
  AccAhaLevelOfEvidence,
  AccAhaRecommendationClass,
  ClinicalDecisionAlgorithm,
  CurriculumReconciliationRow,
  EscLevelOfEvidence,
  EscRecommendationClass,
  EvidenceFlashcardRecord,
  EvidencePilotQuestion,
  EvidenceRecommendationRecord,
  EvidenceUpdateWorkflowStatus,
  GeneralCurriculumReconciliationReport,
  RecommendationTaxonomyEntry,
} from '../types/evidenceMasterclass.ts';

/* ============================================================================
 * OFFICIAL ESC & ACC/AHA RECOMMENDATION CLASS & LEVEL OF EVIDENCE DEFINITIONS
 * ========================================================================== */

export const ESC_RECOMMENDATION_CLASSES: readonly RecommendationTaxonomyEntry[] = [
  {
    system: 'ESC',
    code: 'Class I',
    label: 'Class I — Is recommended or is indicated',
    wordingConvention: 'Is recommended / is indicated',
    definition:
      'Evidence and/or general agreement that a given treatment or procedure is beneficial, useful, and effective.',
    clinicalMeaning: 'Strong recommendation to perform the intervention in eligible patients unless contraindicated.',
    examinationNote: 'Core board-exam "first-line" or "mandatory" answers almost always align with Class I guidance.',
  },
  {
    system: 'ESC',
    code: 'Class IIa',
    label: 'Class IIa — Should be considered',
    wordingConvention: 'Should be considered',
    definition:
      'Conflicting evidence and/or a divergence of opinion about usefulness/efficacy, where the weight of evidence/opinion is in favour of usefulness/efficacy.',
    clinicalMeaning: 'Reasonable and generally favoured option when clinical circumstances fit.',
    examinationNote: 'Frequently tested in borderline or secondary indications (e.g., selected invasive strategies or second-line agents).',
  },
  {
    system: 'ESC',
    code: 'Class IIb',
    label: 'Class IIb — May be considered',
    wordingConvention: 'May be considered',
    definition:
      'Usefulness/efficacy is less well established by evidence/opinion.',
    clinicalMeaning: 'Weak recommendation; consider only in individualised scenarios after higher-class options.',
    examinationNote: 'Rarely the single best answer when a Class I option is available in the same vignette.',
  },
  {
    system: 'ESC',
    code: 'Class III',
    label: 'Class III — Is not recommended',
    wordingConvention: 'Is not recommended',
    definition:
      'Evidence or general agreement that the given treatment or procedure is not useful/effective, and in some cases may be harmful.',
    clinicalMeaning: 'Avoid routine use; ESC combines lack of benefit and potential harm under a single Class III category.',
    examinationNote: 'Unlike ACC/AHA, ESC does not subdivide Class III into separate No Benefit vs Harm tiers.',
  },
];

export const ESC_LEVELS_OF_EVIDENCE: readonly RecommendationTaxonomyEntry[] = [
  {
    system: 'ESC',
    code: 'Level A',
    label: 'Level of Evidence A',
    wordingConvention: 'Multiple RCTs or meta-analyses',
    definition: 'Data derived from multiple randomised clinical trials or meta-analyses.',
    clinicalMeaning: 'Highest evidentiary certainty within the ESC framework.',
    examinationNote: 'Requires more than one adequately powered RCT or a high-quality meta-analysis.',
  },
  {
    system: 'ESC',
    code: 'Level B',
    label: 'Level of Evidence B',
    wordingConvention: 'Single RCT or large non-randomised studies',
    definition: 'Data derived from a single randomised clinical trial or large non-randomised studies.',
    clinicalMeaning: 'Moderate evidentiary certainty; does not separate randomised vs non-randomised at the letter level.',
    examinationNote: 'Contrast with ACC/AHA, which splits Level B into B-R (randomised) and B-NR (non-randomised).',
  },
  {
    system: 'ESC',
    code: 'Level C',
    label: 'Level of Evidence C',
    wordingConvention: 'Expert consensus and/or small studies',
    definition: 'Consensus of opinion of the experts and/or small studies, retrospective studies, registries.',
    clinicalMeaning: 'Lowest evidentiary certainty, though clinically essential actions can still be Class I Level C.',
    examinationNote: 'Class I Level C exists for life-saving or diagnostic fundamentals where an RCT would be unethical.',
  },
];

export const ACC_AHA_RECOMMENDATION_CLASSES: readonly RecommendationTaxonomyEntry[] = [
  {
    system: 'ACC/AHA',
    code: 'Class 1',
    label: 'Class 1 (Strong) — Benefit >>> Risk',
    wordingConvention: 'Is recommended / is indicated / should be performed',
    definition: 'Strong recommendation where expected clinical benefit far exceeds risk.',
    clinicalMeaning: 'Standard of care for eligible patients; uses Arabic numerals (1, 2a, 2b, 3).',
    examinationNote: 'ACC/AHA modernised from Roman numerals (I, IIa) to Arabic numerals (1, 2a, 2b, 3).',
  },
  {
    system: 'ACC/AHA',
    code: 'Class 2a',
    label: 'Class 2a (Moderate) — Benefit >> Risk',
    wordingConvention: 'Is reasonable / can be useful',
    definition: 'Moderate recommendation where benefit clearly outweighs risk, though additional studies may refine precision.',
    clinicalMeaning: 'Generally reasonable clinical choice when tailored to patient comorbidities and preferences.',
    examinationNote: 'Watch for ACC/AHA wording "is reasonable" as the verbal cue for Class 2a.',
  },
  {
    system: 'ACC/AHA',
    code: 'Class 2b',
    label: 'Class 2b (Weak) — Benefit ≥ Risk',
    wordingConvention: 'May/might be reasonable / may/might be considered',
    definition: 'Weak recommendation where usefulness or effectiveness is unknown, unclear, uncertain, or not well established.',
    clinicalMeaning: 'Optional therapy only after higher-certainty interventions are addressed.',
    examinationNote: 'Wording "may be considered" or "might be reasonable" signals Class 2b.',
  },
  {
    system: 'ACC/AHA',
    code: 'Class 3: No Benefit',
    label: 'Class 3: No Benefit (Moderate) — Benefit = Risk',
    wordingConvention: 'Is not recommended / is not indicated / should not be performed',
    definition: 'Moderate-strength recommendation indicating the intervention provides no net clinical benefit over alternatives.',
    clinicalMeaning: 'Avoid wasteful or futile testing/treatment even when direct harm is not proven.',
    examinationNote: 'Distinct from Class 3: Harm; e.g., routine screening or non-beneficial adjunctive therapy.',
  },
  {
    system: 'ACC/AHA',
    code: 'Class 3: Harm',
    label: 'Class 3: Harm (Strong) — Risk > Benefit',
    wordingConvention: 'Potentially harmful / causes harm / should not be performed',
    definition: 'Strong recommendation against an intervention because risk demonstrably exceeds benefit.',
    clinicalMeaning: 'Absolute safety contraindication in the specified population (e.g., flecainide post-MI, non-DHP CCB in HFrEF).',
    examinationNote: 'Classic high-yield exam trap testing contraindications and patient safety.',
  },
];

export const ACC_AHA_LEVELS_OF_EVIDENCE: readonly RecommendationTaxonomyEntry[] = [
  {
    system: 'ACC/AHA',
    code: 'A',
    label: 'Level A (High-Quality Evidence)',
    wordingConvention: '>1 RCT, meta-analyses of high-quality RCTs, or ≥1 RCT corroborated by high-quality registry',
    definition:
      'High-quality evidence from more than 1 RCT, meta-analyses of high-quality RCTs, or one or more RCTs corroborated by high-quality registry studies.',
    clinicalMeaning: 'Highest confidence in the estimated effect size.',
    examinationNote: 'Broadly analogous in rigor to ESC Level A, though wording includes corroborating registries.',
  },
  {
    system: 'ACC/AHA',
    code: 'B-R',
    label: 'Level B-R (Moderate-Quality, Randomised)',
    wordingConvention: '≥1 moderate-quality RCTs or meta-analyses of moderate-quality RCTs',
    definition: 'Moderate-quality evidence from 1 or more RCTs or meta-analyses of moderate-quality RCTs.',
    clinicalMeaning: 'Randomised evidence with moderate limitations or a single pivotal trial.',
    examinationNote: 'Explicitly distinguishes randomised Level B evidence from observational Level B-NR.',
  },
  {
    system: 'ACC/AHA',
    code: 'B-NR',
    label: 'Level B-NR (Moderate-Quality, Non-Randomised)',
    wordingConvention: '≥1 well-designed non-randomised, observational, or registry studies',
    definition:
      'Moderate-quality evidence from 1 or more well-designed, well-executed non-randomised studies, observational studies, or registry studies, or meta-analyses thereof.',
    clinicalMeaning: 'Structured observational/registry data without randomisation; residual confounding remains possible.',
    examinationNote: 'Cannot be conflated with randomised causal proof.',
  },
  {
    system: 'ACC/AHA',
    code: 'C-LD',
    label: 'Level C-LD (Limited Data)',
    wordingConvention: 'Observational/registry studies with design limitations, physiological/mechanistic studies',
    definition:
      'Randomised or non-randomised observational or registry studies with limitations of design or execution, meta-analyses of such studies, or physiological/mechanistic studies in human subjects.',
    clinicalMeaning: 'Empirical data exist but carry substantial design or precision limitations.',
    examinationNote: 'More empirical than C-EO, which has no direct clinical study data.',
  },
  {
    system: 'ACC/AHA',
    code: 'C-EO',
    label: 'Level C-EO (Expert Opinion)',
    wordingConvention: 'Consensus of expert opinion based on clinical experience',
    definition: 'Consensus of expert opinion based on clinical experience when empirical studies are lacking.',
    clinicalMeaning: 'Reflects guideline writing committee consensus without direct clinical trial evidence.',
    examinationNote: 'Important to differentiate from C-LD when appraising strength of evidence.',
  },
];

export const CLASSIFICATION_NON_INTERCHANGEABILITY_NOTE =
  'ESC (Class I/IIa/IIb/III; Level A/B/C) and ACC/AHA (Class 1/2a/2b/3: No Benefit/3: Harm; Level A/B-R/B-NR/C-LD/C-EO) recommendation systems are NOT directly interchangeable. Never auto-translate an ESC Class III into ACC/AHA Class 3: Harm, nor equate ESC Level B with ACC/AHA B-R without verifying whether underlying studies were randomised.' as const;

const VALID_ESC_CLASSES = new Set<string>(['Class I', 'Class IIa', 'Class IIb', 'Class III']);
const VALID_ESC_LOES = new Set<string>(['Level A', 'Level B', 'Level C']);
const VALID_ACCAHA_CLASSES = new Set<string>([
  'Class 1',
  'Class 2a',
  'Class 2b',
  'Class 3: No Benefit',
  'Class 3: Harm',
]);
const VALID_ACCAHA_LOES = new Set<string>(['A', 'B-R', 'B-NR', 'C-LD', 'C-EO']);

export function isValidEscRecommendationClass(value?: string): value is EscRecommendationClass {
  return Boolean(value && VALID_ESC_CLASSES.has(value));
}

export function isValidEscLevelOfEvidence(value?: string): value is EscLevelOfEvidence {
  return Boolean(value && VALID_ESC_LOES.has(value));
}

export function isValidAccAhaRecommendationClass(value?: string): value is AccAhaRecommendationClass {
  return Boolean(value && VALID_ACCAHA_CLASSES.has(value));
}

export function isValidAccAhaLevelOfEvidence(value?: string): value is AccAhaLevelOfEvidence {
  return Boolean(value && VALID_ACCAHA_LOES.has(value));
}

export function validateRecommendationClassAndLoe(rec: {
  guidelineRegion: 'European' | 'American' | 'Joint International';
  recommendationClass?: string;
  evidenceLevel?: string;
}): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (rec.recommendationClass) {
    const validEsc = isValidEscRecommendationClass(rec.recommendationClass);
    const validAcc = isValidAccAhaRecommendationClass(rec.recommendationClass);
    if (!validEsc && !validAcc) {
      errors.push(`Unrecognised recommendation class "${rec.recommendationClass}".`);
    } else if (rec.guidelineRegion === 'European' && !validEsc) {
      errors.push(
        `European guideline recommendation uses non-ESC class "${rec.recommendationClass}".`
      );
    } else if (rec.guidelineRegion === 'American' && !validAcc) {
      errors.push(
        `American guideline recommendation uses non-ACC/AHA class "${rec.recommendationClass}".`
      );
    }
  }
  if (rec.evidenceLevel) {
    const validEsc = isValidEscLevelOfEvidence(rec.evidenceLevel);
    const validAcc = isValidAccAhaLevelOfEvidence(rec.evidenceLevel);
    if (!validEsc && !validAcc) {
      errors.push(`Unrecognised level of evidence "${rec.evidenceLevel}".`);
    } else if (rec.guidelineRegion === 'European' && !validEsc) {
      errors.push(
        `European guideline recommendation uses non-ESC LOE "${rec.evidenceLevel}".`
      );
    } else if (rec.guidelineRegion === 'American' && !validAcc) {
      errors.push(
        `American guideline recommendation uses non-ACC/AHA LOE "${rec.evidenceLevel}".`
      );
    }
  }
  return { valid: errors.length === 0, errors };
}

/* ============================================================================
 * GUIDELINE VERSION CONTROL & PARTIAL SUPERSESSION (SECTION 8)
 * ========================================================================== */

export function resolveGuidelineVersionStatus(
  g: CardiologyGuidelineRecord
): CardiologyGuidelineVersionStatus {
  if (g.versionStatus) return g.versionStatus;
  if (g.superseded) return 'fully_superseded';
  if (g.partiallySuperseded) return 'partially_superseded';
  if (g.verificationStatus === 'unverified') return 'verification_pending';
  return 'current';
}

export function getGuidelineVersionStatusLabel(status: CardiologyGuidelineVersionStatus): string {
  switch (status) {
    case 'current':
      return 'Current';
    case 'partially_superseded':
      return 'Partially Superseded';
    case 'fully_superseded':
      return 'Fully Superseded';
    case 'withdrawn':
      return 'Withdrawn';
    case 'historical_reference':
      return 'Historical Reference';
    case 'verification_pending':
      return 'Verification Pending';
    case 'source_unavailable':
      return 'Source Unavailable';
  }
}

/* ============================================================================
 * DUPLICATE DETECTION FOR GUIDELINES & TRIALS
 * ========================================================================== */

function normaliseDoi(doi?: string): string {
  return (doi || '').trim().toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, '');
}

function normaliseKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export interface RegistryDuplicateFinding {
  kind: 'duplicate_id' | 'duplicate_doi' | 'duplicate_title_or_acronym';
  firstId: string;
  secondId: string;
  detail: string;
}

export function detectDuplicateGuidelines(
  guidelines: readonly CardiologyGuidelineRecord[]
): RegistryDuplicateFinding[] {
  const findings: RegistryDuplicateFinding[] = [];
  const seenIds = new Set<string>();
  const seenDois = new Map<string, string>();
  const seenTitles = new Map<string, string>();

  for (const g of guidelines) {
    if (seenIds.has(g.id)) {
      findings.push({
        kind: 'duplicate_id',
        firstId: g.id,
        secondId: g.id,
        detail: `Duplicate guideline ID "${g.id}".`,
      });
    }
    seenIds.add(g.id);

    const doi = normaliseDoi(g.doi);
    if (doi) {
      const prev = seenDois.get(doi);
      if (prev && prev !== g.id) {
        findings.push({
          kind: 'duplicate_doi',
          firstId: prev,
          secondId: g.id,
          detail: `Shared guideline DOI "${doi}" between ${prev} and ${g.id}.`,
        });
      } else {
        seenDois.set(doi, g.id);
      }
    }

    const titleKey = `${normaliseKey(g.title)}|${g.publicationYear}`;
    const prevTitle = seenTitles.get(titleKey);
    if (prevTitle && prevTitle !== g.id) {
      findings.push({
        kind: 'duplicate_title_or_acronym',
        firstId: prevTitle,
        secondId: g.id,
        detail: `Duplicate guideline title+year between ${prevTitle} and ${g.id}.`,
      });
    } else {
      seenTitles.set(titleKey, g.id);
    }
  }

  return findings;
}

export function detectDuplicateTrials(
  trials: readonly CardiologyTrialRecord[]
): RegistryDuplicateFinding[] {
  const findings: RegistryDuplicateFinding[] = [];
  const seenIds = new Set<string>();
  const seenDois = new Map<string, string>();
  const seenNames = new Map<string, string>();

  for (const t of trials) {
    if (seenIds.has(t.id)) {
      findings.push({
        kind: 'duplicate_id',
        firstId: t.id,
        secondId: t.id,
        detail: `Duplicate study ID "${t.id}".`,
      });
    }
    seenIds.add(t.id);

    const doi = normaliseDoi(t.doi);
    if (doi) {
      const prev = seenDois.get(doi);
      if (prev && prev !== t.id) {
        findings.push({
          kind: 'duplicate_doi',
          firstId: prev,
          secondId: t.id,
          detail: `Shared study DOI "${doi}" between ${prev} and ${t.id}.`,
        });
      } else {
        seenDois.set(doi, t.id);
      }
    }

    const nameKey = `${normaliseKey(t.name)}|${t.publicationYear}`;
    const prevName = seenNames.get(nameKey);
    if (prevName && prevName !== t.id) {
      findings.push({
        kind: 'duplicate_title_or_acronym',
        firstId: prevName,
        secondId: t.id,
        detail: `Duplicate study acronym+year between ${prevName} and ${t.id}.`,
      });
    } else {
      seenNames.set(nameKey, t.id);
    }
  }

  return findings;
}

/* ============================================================================
 * SPECIALIST PUBLICATION GATES & WORKFLOW TRANSITIONS (SECTIONS 25 & 28)
 * ========================================================================== */

const ALLOWED_CONTENT_TRANSITIONS: Record<
  CardiologyContentWorkflowStatus,
  CardiologyContentWorkflowStatus[]
> = {
  Imported: ['Technical Validation', 'Draft', 'Rejected'],
  'Technical Validation': ['Draft', 'Evidence Verification', 'Returned for Revision', 'Rejected'],
  Draft: ['Evidence Verification', 'Returned for Revision', 'Rejected'],
  'Evidence Verification': ['Specialist Review', 'Returned for Revision', 'Rejected'],
  'Specialist Review': ['Approved', 'Returned for Revision', 'Rejected'],
  Approved: ['Published', 'Returned for Revision', 'Withdrawn'],
  Published: ['Withdrawn', 'Returned for Revision'],
  'Returned for Revision': ['Draft', 'Evidence Verification', 'Rejected'],
  Rejected: ['Draft'],
  Withdrawn: ['Draft'],
};

export function isEvidenceContentTransitionAllowed(
  from: CardiologyContentWorkflowStatus,
  to: CardiologyContentWorkflowStatus
): boolean {
  return ALLOWED_CONTENT_TRANSITIONS[from]?.includes(to) ?? false;
}

const ALLOWED_UPDATE_TRANSITIONS: Record<
  EvidenceUpdateWorkflowStatus,
  EvidenceUpdateWorkflowStatus[]
> = {
  Detected: ['Metadata Verified', 'Dismissed'],
  'Metadata Verified': ['Clinical Content Verified', 'Dismissed'],
  'Clinical Content Verified': ['Specialist Review', 'Dismissed'],
  'Specialist Review': ['Approved', 'Detected', 'Dismissed'],
  Approved: ['Applied', 'Specialist Review'],
  Applied: [],
  Dismissed: ['Detected'],
};

export function isEvidenceUpdateTransitionAllowed(
  from: EvidenceUpdateWorkflowStatus,
  to: EvidenceUpdateWorkflowStatus
): boolean {
  return ALLOWED_UPDATE_TRANSITIONS[from]?.includes(to) ?? false;
}

export function canPublishEvidenceContent(input: {
  workflowStatus: CardiologyContentWorkflowStatus;
  specialistReviewed: boolean;
  metadataVerified: boolean;
  draftCompletenessStatus?: 'complete_draft' | 'incomplete_template';
}): { allowed: boolean; reason?: string } {
  if (input.draftCompletenessStatus === 'incomplete_template') {
    return {
      allowed: false,
      reason: 'Incomplete templates cannot be published or made examination-eligible.',
    };
  }
  if (!input.metadataVerified) {
    return {
      allowed: false,
      reason: 'Source metadata verification is required prior to publication.',
    };
  }
  if (!input.specialistReviewed) {
    return {
      allowed: false,
      reason: 'Independent specialist clinical review is required prior to publication.',
    };
  }
  if (input.workflowStatus !== 'Approved' && input.workflowStatus !== 'Published') {
    return {
      allowed: false,
      reason: `Artifact must reach Approved status before publication (current: ${input.workflowStatus}).`,
    };
  }
  return { allowed: true };
}

export function evaluateRecommendationPublicationEligibility(
  rec: EvidenceRecommendationRecord,
  guidelineById: Map<string, CardiologyGuidelineRecord>
): { eligible: boolean; blockers: string[] } {
  const blockers: string[] = [];
  const guideline = guidelineById.get(rec.guidelineId);
  if (!guideline) {
    blockers.push(`Referenced guideline "${rec.guidelineId}" not found in authoritative registry.`);
  } else {
    const status = resolveGuidelineVersionStatus(guideline);
    if (status === 'withdrawn') {
      blockers.push(`Parent guideline "${guideline.id}" is Withdrawn.`);
    }
    if (guideline.verificationStatus !== 'verified') {
      blockers.push(`Parent guideline "${guideline.id}" metadata is not verified.`);
    }
  }
  if (!rec.metadataVerified) {
    blockers.push('Source metadata verification has not been completed.');
  }
  if (!rec.clinicalContentVerified) {
    blockers.push(
      'Independent clinical recommendation content verification is required (DOI resolution alone is insufficient).'
    );
  }
  const classCheck = validateRecommendationClassAndLoe(rec);
  if (!classCheck.valid) {
    blockers.push(...classCheck.errors);
  }
  if (!rec.reviewedBy || (rec.workflowStatus !== 'Approved' && rec.workflowStatus !== 'Published')) {
    blockers.push('Requires explicit specialist approval before publication.');
  }
  return { eligible: blockers.length === 0, blockers };
}

export function evaluateAlgorithmPublicationEligibility(
  alg: ClinicalDecisionAlgorithm,
  guidelineById: Map<string, CardiologyGuidelineRecord>
): { eligible: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (alg.nodes.length < 3) {
    blockers.push('Algorithm requires at least 3 structured decision nodes.');
  }
  for (const gid of alg.primaryGuidelineIds) {
    if (!guidelineById.has(gid)) {
      blockers.push(`Referenced guideline "${gid}" missing from registry.`);
    }
  }
  if (!alg.specialistReviewed || !alg.reviewedBy) {
    blockers.push('Specialist review and approval are required prior to publication.');
  }
  if (alg.workflowStatus !== 'Approved' && alg.workflowStatus !== 'Published') {
    blockers.push(`Current workflow status "${alg.workflowStatus}" is not Approved.`);
  }
  return { eligible: blockers.length === 0, blockers };
}

export function evaluateFlashcardPublicationEligibility(
  card: EvidenceFlashcardRecord,
  guidelineById: Map<string, CardiologyGuidelineRecord>,
  trialById: Map<string, CardiologyTrialRecord>
): { eligible: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (card.linkedGuidelineIds.length === 0 && card.linkedStudyIds.length === 0) {
    blockers.push('Flashcard must reference at least one verified guideline or primary study.');
  }
  for (const gid of card.linkedGuidelineIds) {
    if (!guidelineById.has(gid)) blockers.push(`Unknown guideline ID "${gid}".`);
  }
  for (const sid of card.linkedStudyIds) {
    if (!trialById.has(sid)) blockers.push(`Unknown primary study ID "${sid}".`);
  }
  if (!card.specialistReviewed || !card.reviewedBy) {
    blockers.push('Specialist review and approval are required before learner release.');
  }
  if (card.workflowStatus !== 'Approved' && card.workflowStatus !== 'Published') {
    blockers.push(`Workflow status "${card.workflowStatus}" is not Approved.`);
  }
  return { eligible: blockers.length === 0, blockers };
}

export function evaluateEvidenceQuestionPublicationEligibility(
  q: EvidencePilotQuestion,
  guidelineById: Map<string, CardiologyGuidelineRecord>,
  trialById: Map<string, CardiologyTrialRecord>
): { eligible: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (q.draftCompletenessStatus !== 'complete_draft') {
    blockers.push(
      `Question is marked "${q.draftCompletenessStatus}" (${q.incompleteReason || 'incomplete template'}).`
    );
  }
  if (q.options.length !== 5) {
    blockers.push('Best-of-Five question must contain exactly 5 options.');
  }
  if (q.guidelineReferenceIds.length === 0 && q.studyReferenceIds.length === 0) {
    blockers.push('Must cite at least one verified guideline or landmark study.');
  }
  for (const gid of q.guidelineReferenceIds) {
    const g = guidelineById.get(gid);
    if (!g) blockers.push(`Guideline reference "${gid}" not found.`);
    else if (resolveGuidelineVersionStatus(g) === 'withdrawn') {
      blockers.push(`Cited guideline "${gid}" is Withdrawn.`);
    }
  }
  for (const sid of q.studyReferenceIds) {
    if (!trialById.has(sid)) blockers.push(`Primary study reference "${sid}" not found.`);
  }
  if (!q.specialistReviewed || !q.reviewedBy) {
    blockers.push('Specialist clinical approval is required before publication.');
  }
  if (q.workflowStatus !== 'Approved' && q.workflowStatus !== 'Published') {
    blockers.push(`Workflow status "${q.workflowStatus}" is not Approved.`);
  }
  return { eligible: blockers.length === 0, blockers };
}

/* ============================================================================
 * GENERAL CARDIOLOGY 2,000 vs 2,100 BLUEPRINT RECONCILIATION (SECTION 29)
 * ========================================================================== */

/**
 * Computes exact reconciliation options for the documented General Cardiology blueprint
 * discrepancy (Headline 2,000 vs Category Sum 2,100) without mutating the authoritative target.
 *
 * Uses the Largest Remainder Method (Hamilton apportionment) rounded to clean multiples of 5
 * (or exact integer rounding) so Option B sums strictly to 2,000 while preserving relative
 * clinical category weights across all 22 curriculum domains.
 */
export function computeGeneralCurriculumReconciliation(): GeneralCurriculumReconciliationReport {
  const headlineTarget = CARDIOLOGY_HEADLINE_TARGET_QUESTIONS; // 2000
  const currentSum = CARDIOLOGY_TARGET_TOTAL_QUESTIONS; // 2100

  // Largest Remainder Method in units of 5 questions (so all 22 category targets stay clean multiples of 5 and sum to 2,000)
  const unit = 5;
  const totalUnits = Math.round(headlineTarget / unit); // 400 units of 5
  const rawUnits = CARDIOLOGY_CURRICULUM_DOMAINS.map((d) => {
    const exact = (d.targetQuestions / currentSum) * totalUnits;
    const floored = Math.floor(exact);
    return {
      domain: d,
      exact,
      floored,
      remainder: exact - floored,
    };
  });

  const allocatedUnits = rawUnits.reduce((sum, r) => sum + r.floored, 0);
  let remainingUnits = totalUnits - allocatedUnits;

  const sortedByRemainder = [...rawUnits].sort((a, b) => {
    if (b.remainder !== a.remainder) return b.remainder - a.remainder;
    return b.domain.targetQuestions - a.domain.targetQuestions;
  });

  const bonusById = new Map<string, number>();
  for (const entry of sortedByRemainder) {
    if (remainingUnits <= 0) break;
    bonusById.set(entry.domain.id, (bonusById.get(entry.domain.id) ?? 0) + 1);
    remainingUnits -= 1;
  }

  const rows: CurriculumReconciliationRow[] = rawUnits.map((r) => {
    const reconciled = (r.floored + (bonusById.get(r.domain.id) ?? 0)) * unit;
    return {
      number: r.domain.number,
      domainId: r.domain.id,
      topic: r.domain.topic,
      currentAllocationOptionA: r.domain.targetQuestions,
      currentWeightPct: Number(((r.domain.targetQuestions / currentSum) * 100).toFixed(2)),
      reconciledAllocationOptionB: reconciled,
      reconciledWeightPct: Number(((reconciled / headlineTarget) * 100).toFixed(2)),
      deltaOptionBMinusA: reconciled - r.domain.targetQuestions,
    };
  });

  const optionATotal = rows.reduce((s, r) => s + r.currentAllocationOptionA, 0);
  const optionBTotal = rows.reduce((s, r) => s + r.reconciledAllocationOptionB, 0);

  return {
    headlineTarget,
    currentCategorySum: currentSum,
    discrepancy: currentSum - headlineTarget,
    authoritativeTargetModified: false,
    administratorApprovalRequired: true,
    optionASummary:
      'Option A: Retain the existing 2,100-question category allocation across all 22 curriculum domains and update programme headline documentation from 2,000 to 2,100 (zero category reductions).',
    optionATotal,
    optionBSummary:
      'Option B: Proportionally reconcile the 22 category targets to sum to exactly 2,000 questions using Largest-Remainder apportionment (in clean multiples of 5) while preserving clinical specialty weighting.',
    optionBTotal,
    rows,
  };
}
