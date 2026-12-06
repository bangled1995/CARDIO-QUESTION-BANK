import type { CaseRubricBreakdown, CaseStageTurn } from '../types/nephrology.ts';

export const CANONICAL_CASE_STAGES = [
  'Initial presentation and clinical interpretation',
  'Differential diagnosis and investigations',
  'Renal biopsy or diagnostic interpretation',
  'Risk stratification and prognosis',
  'Evidence-based treatment selection',
  'Follow-up, complications and long-term management',
] as const;

export const RUBRIC_DIMENSIONS: {
  key: keyof Omit<CaseRubricBreakdown, 'weightedTotal'>;
  label: string;
  weightPercent: number;
  weight: number;
}[] = [
  { key: 'diagnosticReasoning', label: 'Diagnostic reasoning', weightPercent: 25, weight: 0.25 },
  {
    key: 'investigationSelection',
    label: 'Investigation selection & interpretation',
    weightPercent: 20,
    weight: 0.2,
  },
  { key: 'managementDecisions', label: 'Management decisions', weightPercent: 25, weight: 0.25 },
  {
    key: 'guidelineKnowledge',
    label: 'Guideline & clinical trial knowledge',
    weightPercent: 20,
    weight: 0.2,
  },
  {
    key: 'patientSafetyMonitoring',
    label: 'Patient safety & monitoring',
    weightPercent: 10,
    weight: 0.1,
  },
];

export const EMPTY_RUBRIC: CaseRubricBreakdown = {
  diagnosticReasoning: 0,
  investigationSelection: 0,
  managementDecisions: 0,
  guidelineKnowledge: 0,
  patientSafetyMonitoring: 0,
  weightedTotal: 0,
};

export const AI_EXAMINER_DISCLAIMER =
  'AI Educational Examiner (automated ESENeph simulation — not a human consultant). Verify local institutional protocols and prescribing guidance before clinical application.';

function clampScore(value: unknown): number {
  const num = typeof value === 'number' && Number.isFinite(value) ? value : 0;
  return Math.max(0, Math.min(100, Math.round(num)));
}

export function computeWeightedRubricScore(
  raw: Partial<Omit<CaseRubricBreakdown, 'weightedTotal'>>
): CaseRubricBreakdown {
  const diagnosticReasoning = clampScore(raw.diagnosticReasoning);
  const investigationSelection = clampScore(raw.investigationSelection);
  const managementDecisions = clampScore(raw.managementDecisions);
  const guidelineKnowledge = clampScore(raw.guidelineKnowledge);
  const patientSafetyMonitoring = clampScore(raw.patientSafetyMonitoring);

  const weightedTotal = Math.round(
    diagnosticReasoning * 0.25 +
      investigationSelection * 0.2 +
      managementDecisions * 0.25 +
      guidelineKnowledge * 0.2 +
      patientSafetyMonitoring * 0.1
  );

  return {
    diagnosticReasoning,
    investigationSelection,
    managementDecisions,
    guidelineKnowledge,
    patientSafetyMonitoring,
    weightedTotal,
  };
}

export function aggregateCaseRubric(
  stageThreads: Record<string, CaseStageTurn[]>
): CaseRubricBreakdown {
  const latestEvaluations = Object.values(stageThreads)
    .map((turns) => (Array.isArray(turns) && turns.length > 0 ? turns[turns.length - 1] : null))
    .filter((t): t is CaseStageTurn => Boolean(t?.evaluation?.rubric));

  if (latestEvaluations.length === 0) {
    return { ...EMPTY_RUBRIC };
  }

  const count = latestEvaluations.length;
  const sums = {
    diagnosticReasoning: 0,
    investigationSelection: 0,
    managementDecisions: 0,
    guidelineKnowledge: 0,
    patientSafetyMonitoring: 0,
  };

  for (const turn of latestEvaluations) {
    const r = turn.evaluation.rubric;
    sums.diagnosticReasoning += clampScore(r.diagnosticReasoning);
    sums.investigationSelection += clampScore(r.investigationSelection);
    sums.managementDecisions += clampScore(r.managementDecisions);
    sums.guidelineKnowledge += clampScore(r.guidelineKnowledge);
    sums.patientSafetyMonitoring += clampScore(r.patientSafetyMonitoring);
  }

  return computeWeightedRubricScore({
    diagnosticReasoning: sums.diagnosticReasoning / count,
    investigationSelection: sums.investigationSelection / count,
    managementDecisions: sums.managementDecisions / count,
    guidelineKnowledge: sums.guidelineKnowledge / count,
    patientSafetyMonitoring: sums.patientSafetyMonitoring / count,
  });
}

export function findWeakestRubricDomain(
  rubric: CaseRubricBreakdown
): { key: keyof Omit<CaseRubricBreakdown, 'weightedTotal'>; label: string; score: number } | null {
  if (rubric.weightedTotal === 0) return null;
  let weakest = RUBRIC_DIMENSIONS[0];
  let lowestScore = rubric[weakest.key];
  for (const dim of RUBRIC_DIMENSIONS.slice(1)) {
    if (rubric[dim.key] < lowestScore) {
      lowestScore = rubric[dim.key];
      weakest = dim;
    }
  }
  return { key: weakest.key, label: weakest.label, score: lowestScore };
}

/**
 * Strips accidental identifiable patient information (emails, phone numbers,
 * NHS/MRN/Hospital IDs, explicit DOBs, or named patient lines) before any text
 * is transmitted to the server-side Gemini endpoint.
 */
export function sanitizeClinicalInputForAi(raw: string): string {
  return String(raw || '')
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[redacted-email]')
    .replace(/\b(?:\+?\d[\d\s\-()]{7,}\d)\b/g, (match) => {
      // Preserve common lab ranges like "35-50" or "134/82", redact phone/NHS-style digit sequences >= 9 digits
      const digitsOnly = match.replace(/\D/g, '');
      return digitsOnly.length >= 9 ? '[redacted-number]' : match;
    })
    .replace(/\b(?:NHS|MRN|Hosp(?:ital)?\s*No|Patient\s*ID|DOB|Date of Birth)\s*[:#-]?\s*[A-Za-z0-9/\-]{3,}/gi, '[redacted-identifier]')
    .replace(/\b(?:Patient Name|Name)\s*:\s*[^\n,;]+/gi, 'Patient: [de-identified]')
    .trim();
}
