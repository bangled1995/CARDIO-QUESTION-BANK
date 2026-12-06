import {
  ESENEPH_TOPICS,
  type ESENephTopic,
  type EvidenceReference,
  type LabValue,
  type Question,
  type QuestionDifficulty,
  type QuestionVerificationStatus,
} from '../types/nephrology';

const VALID_DIFFICULTIES: readonly QuestionDifficulty[] = [
  'Basic',
  'Intermediate',
  'Advanced',
  'Expert / Consultant',
];

const VALID_STATUSES: readonly QuestionVerificationStatus[] = [
  'Verified & Approved',
  'Requires Guideline Review',
  'Pending Medical Verification',
  'Needs Expert Review',
  'Draft / Unverified',
  'AI-Generated Draft',
];

export const CSV_HEADERS = [
  'id',
  'topic',
  'subtopic',
  'difficulty',
  'verificationStatus',
  'isAiGenerated',
  'published',
  'lastReviewedDate',
  'reviewedBy',
  'reviewNotes',
  'stem',
  'labsJson',
  'optionA',
  'optionB',
  'optionC',
  'optionD',
  'optionE',
  'correctOption',
  'correctRationale',
  'breakdownA',
  'breakdownB',
  'breakdownC',
  'breakdownD',
  'breakdownE',
  'pathophysiology',
  'clinicalReasoning',
  'kdigoRecommendation',
  'europeanAndAmericanGuidelines',
  'supportingTrials',
  'examPearls',
  'takeHomeMessage',
  'guidelineReferences',
  'clinicalTrialReferences',
  'referencesJson',
] as const;

export function sanitizeQuestionId(raw: string): string {
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned || `q_custom_${Date.now()}`;
}

export function normalizeTopic(raw: string): ESENephTopic {
  const trimmed = (raw || '').trim();
  const exact = ESENEPH_TOPICS.find((t) => t.toLowerCase() === trimmed.toLowerCase());
  return exact ?? 'AKI and acute kidney disease';
}

export function normalizeDifficulty(raw: string): QuestionDifficulty {
  const trimmed = (raw || '').trim();
  const exact = VALID_DIFFICULTIES.find((d) => d.toLowerCase() === trimmed.toLowerCase());
  return exact ?? 'Intermediate';
}

export function normalizeVerificationStatus(
  raw: string | undefined,
  fallback: QuestionVerificationStatus = 'Needs Expert Review'
): QuestionVerificationStatus {
  const trimmed = (raw || '').trim();
  const lower = trimmed.toLowerCase();
  if (lower === 'human verified & approved' || lower === 'verified & approved') {
    return 'Verified & Approved';
  }
  if (lower.includes('ai') && (lower.includes('draft') || lower.includes('generated'))) {
    return 'AI-Generated Draft';
  }
  const exact = VALID_STATUSES.find((s) => s.toLowerCase() === lower);
  return exact ?? fallback;
}

export function parseCorrectIndex(raw: string | number | undefined): 0 | 1 | 2 | 3 | 4 {
  if (typeof raw === 'number' && Number.isInteger(raw) && raw >= 0 && raw <= 4) {
    return raw as 0 | 1 | 2 | 3 | 4;
  }
  const s = String(raw ?? '').trim().toUpperCase();
  if (s === '0' || s === 'A') return 0;
  if (s === '1' || s === 'B') return 1;
  if (s === '2' || s === 'C') return 2;
  if (s === '3' || s === 'D') return 3;
  if (s === '4' || s === 'E') return 4;
  return 0;
}

export function normalizeImportedQuestion(
  raw: Partial<Question> & Record<string, unknown>,
  options?: { defaultStatus?: QuestionVerificationStatus; defaultPublished?: boolean }
): Question {
  const defaultStatus = options?.defaultStatus ?? 'Needs Expert Review';
  const defaultPublished = options?.defaultPublished ?? false;

  const id = sanitizeQuestionId(String(raw.id || `q_import_${Date.now()}_${Math.floor(Math.random() * 1000)}`));
  const topic = normalizeTopic(String(raw.topic || ''));
  const difficulty = normalizeDifficulty(String(raw.difficulty || ''));
  const stem = String(raw.stem || '').trim().slice(0, 4000);

  if (stem.length < 10) {
    throw new Error(`Question "${id}" has a clinical vignette stem shorter than 10 characters.`);
  }

  const rawOpts = Array.isArray(raw.options) ? raw.options.map((o) => String(o).trim().slice(0, 600)) : [];
  if (rawOpts.length !== 5 || rawOpts.some((o) => !o)) {
    throw new Error(`Question "${id}" must contain exactly 5 non-empty options (A–E).`);
  }

  const correctIndex = parseCorrectIndex(raw.correctIndex as number | string | undefined);
  const exp = (raw.explanation || {}) as Partial<Question['explanation']>;
  const rawBreakdowns = Array.isArray(exp.optionBreakdowns)
    ? exp.optionBreakdowns.map((b) => String(b).trim())
    : [];

  const optionBreakdowns: [string, string, string, string, string] = [
    rawBreakdowns[0] || `Option A: ${rawOpts[0]}`,
    rawBreakdowns[1] || `Option B: ${rawOpts[1]}`,
    rawBreakdowns[2] || `Option C: ${rawOpts[2]}`,
    rawBreakdowns[3] || `Option D: ${rawOpts[3]}`,
    rawBreakdowns[4] || `Option E: ${rawOpts[4]}`,
  ];

  const refs: EvidenceReference[] = Array.isArray(exp.references)
    ? exp.references
        .filter((r): r is EvidenceReference => Boolean(r && typeof r === 'object' && r.citation))
        .slice(0, 10)
        .map((r) => ({
          citation: String(r.citation).trim(),
          year: String(r.year || '').trim(),
          doiOrPmid: String(r.doiOrPmid || '').trim(),
          url: String(r.url || '').trim(),
        }))
    : [];

  const labs: LabValue[] | undefined = Array.isArray(raw.labs)
    ? raw.labs
        .filter((l): l is LabValue => Boolean(l && typeof l === 'object' && l.parameter))
        .slice(0, 20)
        .map((l) => ({
          parameter: String(l.parameter).trim(),
          value: String(l.value || '').trim(),
          referenceRange: String(l.referenceRange || '').trim(),
          flag: l.flag,
        }))
    : undefined;

  const guidelineReferences = Array.isArray(raw.guidelineReferences)
    ? raw.guidelineReferences.map((s) => String(s).trim().slice(0, 300)).filter(Boolean).slice(0, 20)
    : [];

  const clinicalTrialReferences = Array.isArray(raw.clinicalTrialReferences)
    ? raw.clinicalTrialReferences.map((s) => String(s).trim().slice(0, 300)).filter(Boolean).slice(0, 20)
    : [];

  const isAiFlag =
    raw.isAiGenerated === true ||
    String(raw.isAiGenerated ?? '').trim().toLowerCase() === 'true' ||
    id.toLowerCase().startsWith('ai_') ||
    String(raw.verificationStatus ?? '').toLowerCase().includes('ai');

  // Safety rule: AI-generated questions must never be auto-marked medically verified during import
  const resolvedStatus = isAiFlag
    ? 'AI-Generated Draft'
    : normalizeVerificationStatus(
        typeof raw.verificationStatus === 'string' ? raw.verificationStatus : undefined,
        defaultStatus
      );
  const resolvedPublished = isAiFlag
    ? false
    : typeof raw.published === 'boolean'
    ? raw.published
    : defaultPublished;

  return {
    id,
    topic,
    subtopic: typeof raw.subtopic === 'string' && raw.subtopic.trim() ? raw.subtopic.trim().slice(0, 150) : topic,
    difficulty,
    stem,
    ...(labs && labs.length > 0 ? { labs } : {}),
    options: rawOpts as [string, string, string, string, string],
    correctIndex,
    explanation: {
      correctRationale: String(exp.correctRationale || '').trim() || 'Pending detailed specialist rationale.',
      optionBreakdowns,
      pathophysiology: String(exp.pathophysiology || '').trim() || 'Pending pathophysiology note.',
      clinicalReasoning: String(exp.clinicalReasoning || '').trim() || String(exp.correctRationale || '').trim() || 'Pending clinical reasoning.',
      kdigoRecommendation: String(exp.kdigoRecommendation || '').trim() || 'Verify against latest final published KDIGO guideline.',
      europeanAndAmericanGuidelines:
        String(exp.europeanAndAmericanGuidelines || '').trim() || 'Verify against ERA/ERBP/UKKA/KDOQI guidance.',
      supportingTrials: String(exp.supportingTrials || '').trim() || 'Pending verified trial summary.',
      examPearls: Array.isArray(exp.examPearls) && exp.examPearls.length > 0
        ? exp.examPearls.map((p) => String(p).trim()).filter(Boolean)
        : ['Verify clinical pearls prior to exam approval.'],
      takeHomeMessage: String(exp.takeHomeMessage || '').trim() || 'Review verified take-home message.',
      references: refs,
    },
    guidelineReferences,
    clinicalTrialReferences,
    lastReviewedDate:
      typeof raw.lastReviewedDate === 'string' && raw.lastReviewedDate.trim()
        ? raw.lastReviewedDate.trim().slice(0, 32)
        : new Date().toISOString().slice(0, 10),
    verificationStatus: resolvedStatus,
    published: resolvedPublished,
    isAiGenerated: isAiFlag,
    ...(typeof raw.reviewedBy === 'string' && raw.reviewedBy.trim() && !isAiFlag
      ? { reviewedBy: raw.reviewedBy.trim().slice(0, 150) }
      : {}),
    ...(typeof raw.reviewNotes === 'string' && raw.reviewNotes.trim()
      ? { reviewNotes: raw.reviewNotes.trim().slice(0, 1000) }
      : {}),
    isCustom: true,
  };
}

function escapeCsvCell(val: string): string {
  const s = val ?? '';
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportQuestionsToCsv(questions: Question[]): string {
  const rows: string[] = [CSV_HEADERS.join(',')];
  for (const q of questions) {
    const letters = ['A', 'B', 'C', 'D', 'E'] as const;
    const cells = [
      q.id,
      q.topic,
      q.subtopic || '',
      q.difficulty,
      q.verificationStatus || 'Needs Expert Review',
      String(Boolean(q.isAiGenerated)),
      String(q.published !== false),
      q.lastReviewedDate || '',
      q.reviewedBy || '',
      q.reviewNotes || '',
      q.stem,
      q.labs && q.labs.length > 0 ? JSON.stringify(q.labs) : '',
      q.options[0] || '',
      q.options[1] || '',
      q.options[2] || '',
      q.options[3] || '',
      q.options[4] || '',
      letters[q.correctIndex] || 'A',
      q.explanation.correctRationale,
      q.explanation.optionBreakdowns[0] || '',
      q.explanation.optionBreakdowns[1] || '',
      q.explanation.optionBreakdowns[2] || '',
      q.explanation.optionBreakdowns[3] || '',
      q.explanation.optionBreakdowns[4] || '',
      q.explanation.pathophysiology,
      q.explanation.clinicalReasoning,
      q.explanation.kdigoRecommendation,
      q.explanation.europeanAndAmericanGuidelines,
      q.explanation.supportingTrials,
      q.explanation.examPearls.join(' | '),
      q.explanation.takeHomeMessage,
      (q.guidelineReferences || []).join(' | '),
      (q.clinicalTrialReferences || []).join(' | '),
      q.explanation.references.length > 0 ? JSON.stringify(q.explanation.references) : '',
    ];
    rows.push(cells.map((c) => escapeCsvCell(String(c))).join(','));
  }
  return rows.join('\r\n');
}

export function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((r) => r.some((c) => c.trim().length > 0));
}

export function parseQuestionsFromCsv(
  csvText: string,
  options?: { defaultStatus?: QuestionVerificationStatus; defaultPublished?: boolean }
): Question[] {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) {
    throw new Error('CSV must include a header row and at least one question row.');
  }

  const headers = rows[0].map((h) => h.trim());
  const idx = (name: string) => headers.findIndex((h) => h.toLowerCase() === name.toLowerCase());

  const stemIdx = idx('stem');
  const optAIdx = idx('optionA');
  const optEIdx = idx('optionE');
  if (stemIdx === -1 || optAIdx === -1 || optEIdx === -1) {
    throw new Error('CSV header must include at least: stem, optionA, optionB, optionC, optionD, optionE.');
  }

  const results: Question[] = [];
  for (let r = 1; r < rows.length; r++) {
    const cols = rows[r];
    const get = (name: string) => {
      const i = idx(name);
      return i >= 0 && i < cols.length ? cols[i].trim() : '';
    };

    let parsedLabs: LabValue[] | undefined;
    const labsRaw = get('labsJson');
    if (labsRaw) {
      try {
        const parsed = JSON.parse(labsRaw);
        if (Array.isArray(parsed)) parsedLabs = parsed as LabValue[];
      } catch {
        throw new Error(`Invalid labsJson JSON on CSV row ${r + 1}.`);
      }
    }

    let parsedRefs: EvidenceReference[] = [];
    const refsRaw = get('referencesJson');
    if (refsRaw) {
      try {
        const parsed = JSON.parse(refsRaw);
        if (Array.isArray(parsed)) parsedRefs = parsed as EvidenceReference[];
      } catch {
        throw new Error(`Invalid referencesJson JSON on CSV row ${r + 1}.`);
      }
    }

    const publishedRaw = get('published').toLowerCase();
    const publishedVal =
      publishedRaw === 'true' ? true : publishedRaw === 'false' ? false : options?.defaultPublished ?? false;

    const normalized = normalizeImportedQuestion(
      {
        id: get('id') || `q_csv_${Date.now()}_${r}`,
        topic: get('topic') as ESENephTopic,
        subtopic: get('subtopic'),
        difficulty: get('difficulty') as QuestionDifficulty,
        verificationStatus: (get('verificationStatus') || undefined) as QuestionVerificationStatus | undefined,
        isAiGenerated: get('isAiGenerated').toLowerCase() === 'true',
        published: publishedVal,
        lastReviewedDate: get('lastReviewedDate'),
        reviewedBy: get('reviewedBy'),
        reviewNotes: get('reviewNotes'),
        stem: get('stem'),
        labs: parsedLabs,
        options: [get('optionA'), get('optionB'), get('optionC'), get('optionD'), get('optionE')],
        correctIndex: parseCorrectIndex(get('correctOption') || get('correctIndex')),
        guidelineReferences: get('guidelineReferences')
          ? get('guidelineReferences').split('|').map((s) => s.trim()).filter(Boolean)
          : [],
        clinicalTrialReferences: get('clinicalTrialReferences')
          ? get('clinicalTrialReferences').split('|').map((s) => s.trim()).filter(Boolean)
          : [],
        explanation: {
          correctRationale: get('correctRationale'),
          optionBreakdowns: [
            get('breakdownA'),
            get('breakdownB'),
            get('breakdownC'),
            get('breakdownD'),
            get('breakdownE'),
          ],
          pathophysiology: get('pathophysiology'),
          clinicalReasoning: get('clinicalReasoning'),
          kdigoRecommendation: get('kdigoRecommendation'),
          europeanAndAmericanGuidelines: get('europeanAndAmericanGuidelines'),
          supportingTrials: get('supportingTrials'),
          examPearls: get('examPearls')
            ? get('examPearls').split('|').map((s) => s.trim()).filter(Boolean)
            : [],
          takeHomeMessage: get('takeHomeMessage'),
          references: parsedRefs,
        },
      },
      options
    );
    results.push(normalized);
  }
  return results;
}
