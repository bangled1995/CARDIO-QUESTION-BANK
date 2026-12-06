import { INITIAL_GUIDELINES } from '../data/guidelines.ts';
import { INITIAL_TRIALS } from '../data/trials.ts';
import {
  type ApprovalHistoryEntry,
  type ESENephTopic,
  type EvidenceSourceRecord,
  type QualityCheckItem,
  type QualityCheckResult,
  type Question,
} from '../types/nephrology.ts';

function normalizeTokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);
}

function buildTrigrams(text: string): Set<string> {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  const set = new Set<string>();
  if (cleaned.length < 3) {
    if (cleaned) set.add(cleaned);
    return set;
  }
  for (let i = 0; i <= cleaned.length - 3; i++) {
    set.add(cleaned.slice(i, i + 3));
  }
  return set;
}

export function computeStemSimilarity(stemA: string, stemB: string): number {
  const wordsA = new Set(normalizeTokens(stemA));
  const wordsB = new Set(normalizeTokens(stemB));
  if (wordsA.size === 0 || wordsB.size === 0) return 0;

  let wordInter = 0;
  for (const w of wordsA) {
    if (wordsB.has(w)) wordInter++;
  }
  const wordJaccard = wordInter / (wordsA.size + wordsB.size - wordInter);

  const triA = buildTrigrams(stemA);
  const triB = buildTrigrams(stemB);
  let triInter = 0;
  for (const t of triA) {
    if (triB.has(t)) triInter++;
  }
  const triDice = (2 * triInter) / Math.max(1, triA.size + triB.size);

  return Number((0.6 * wordJaccard + 0.4 * triDice).toFixed(3));
}

function extractScenarioSignature(q: Question): string {
  const ageMatch = q.stem.match(/\b(\d{1,3})-year-old\s+(man|woman|male|female|boy|girl|patient)\b/i);
  const labTokens = (q.labs || [])
    .map((l) => `${l.parameter} ${l.flag || ''}`.trim())
    .join(' ');
  const keyNouns = normalizeTokens(q.stem)
    .filter((t) => t.length >= 5)
    .slice(0, 28)
    .join(' ');
  return [
    ageMatch ? `${ageMatch[1]} ${ageMatch[2]}` : '',
    q.topic,
    q.subtopic || '',
    labTokens,
    keyNouns,
  ]
    .filter(Boolean)
    .join(' ');
}

function extractLearningObjectiveText(q: Question): string {
  return [
    q.generationMetadata?.learningObjective || '',
    q.subtopic || '',
    q.explanation?.takeHomeMessage || '',
  ]
    .filter((s) => Boolean(s && s.trim()))
    .join(' ');
}

function computeOptionsOverlap(optsA: string[], optsB: string[]): number {
  const cleanA = (optsA || []).map((o) => String(o || '').trim()).filter(Boolean);
  const cleanB = (optsB || []).map((o) => String(o || '').trim()).filter(Boolean);
  if (cleanA.length === 0 || cleanB.length === 0) return 0;

  // For each option in A, find max similarity to any option in B (catching reordered near-identical sets)
  let sumBest = 0;
  for (const a of cleanA) {
    let best = 0;
    for (const b of cleanB) {
      const s = computeStemSimilarity(a, b);
      if (s > best) best = s;
    }
    sumBest += best;
  }
  return Number((sumBest / cleanA.length).toFixed(3));
}

export interface DuplicateAnalysisMatch {
  existingId: string;
  existingTopic: ESENephTopic;
  existingPublished: boolean;
  stemSimilarity: number;
  objectiveSimilarity: number;
  scenarioSimilarity: number;
  optionsSimilarity: number;
  compositeScore: number;
  overallRisk: 'high' | 'moderate' | 'low';
  reasons: string[];
}

export interface DuplicateAnalysisResult {
  hasHighRisk: boolean;
  hasModerateRisk: boolean;
  maxStemSimilarity: number;
  maxObjectiveSimilarity: number;
  maxScenarioSimilarity: number;
  maxOptionsSimilarity: number;
  maxCompositeScore: number;
  nearestExistingId?: string;
  topMatches: DuplicateAnalysisMatch[];
  summaryMessage: string;
}

export function detectQuestionDuplicates(
  question: Question,
  existingQuestions: Question[]
): DuplicateAnalysisResult {
  const qObjective = extractLearningObjectiveText(question);
  const qScenario = extractScenarioSignature(question);

  const matches: DuplicateAnalysisMatch[] = [];
  let maxStemSimilarity = 0;
  let maxObjectiveSimilarity = 0;
  let maxScenarioSimilarity = 0;
  let maxOptionsSimilarity = 0;
  let maxCompositeScore = 0;
  let nearestExistingId: string | undefined;

  for (const existing of existingQuestions) {
    if (!existing || existing.id === question.id) continue;

    const stemSimilarity = computeStemSimilarity(question.stem || '', existing.stem || '');
    const exObjective = extractLearningObjectiveText(existing);
    const objectiveSimilarity =
      qObjective && exObjective ? computeStemSimilarity(qObjective, exObjective) : 0;
    const scenarioSimilarity = computeStemSimilarity(qScenario, extractScenarioSignature(existing));
    const optionsSimilarity = computeOptionsOverlap(
      question.options || [],
      existing.options || []
    );

    const compositeScore = Number(
      Math.max(
        stemSimilarity,
        0.35 * stemSimilarity +
          0.25 * objectiveSimilarity +
          0.2 * scenarioSimilarity +
          0.2 * optionsSimilarity
      ).toFixed(3)
    );

    maxStemSimilarity = Math.max(maxStemSimilarity, stemSimilarity);
    maxObjectiveSimilarity = Math.max(maxObjectiveSimilarity, objectiveSimilarity);
    maxScenarioSimilarity = Math.max(maxScenarioSimilarity, scenarioSimilarity);
    maxOptionsSimilarity = Math.max(maxOptionsSimilarity, optionsSimilarity);

    if (compositeScore > maxCompositeScore) {
      maxCompositeScore = compositeScore;
      nearestExistingId = existing.id;
    }

    const reasons: string[] = [];
    if (stemSimilarity >= 0.45) {
      reasons.push(`Stem overlap ${Math.round(stemSimilarity * 100)}%`);
    }
    if (objectiveSimilarity >= 0.55) {
      reasons.push(`Learning objective overlap ${Math.round(objectiveSimilarity * 100)}%`);
    }
    if (scenarioSimilarity >= 0.58) {
      reasons.push(`Clinical scenario overlap ${Math.round(scenarioSimilarity * 100)}%`);
    }
    if (optionsSimilarity >= 0.58) {
      reasons.push(`Answer options overlap ${Math.round(optionsSimilarity * 100)}%`);
    }

    const isHigh =
      stemSimilarity >= 0.72 ||
      optionsSimilarity >= 0.75 ||
      (objectiveSimilarity >= 0.72 && scenarioSimilarity >= 0.62);
    const isModerate = !isHigh && reasons.length > 0;

    if (isHigh || isModerate) {
      matches.push({
        existingId: existing.id,
        existingTopic: existing.topic,
        existingPublished: existing.published !== false,
        stemSimilarity,
        objectiveSimilarity,
        scenarioSimilarity,
        optionsSimilarity,
        compositeScore,
        overallRisk: isHigh ? 'high' : 'moderate',
        reasons,
      });
    }
  }

  matches.sort((a, b) => b.compositeScore - a.compositeScore);
  const topMatches = matches.slice(0, 5);
  const hasHighRisk = topMatches.some((m) => m.overallRisk === 'high');
  const hasModerateRisk = !hasHighRisk && topMatches.some((m) => m.overallRisk === 'moderate');

  const top = topMatches[0];
  const summaryMessage = top
    ? `${hasHighRisk ? 'High' : 'Moderate'} duplicate risk against "${top.existingId}" (${top.reasons.join('; ')}).`
    : 'Distinct stem, learning objective, clinical scenario, and answer options across existing bank.';

  return {
    hasHighRisk,
    hasModerateRisk,
    maxStemSimilarity,
    maxObjectiveSimilarity,
    maxScenarioSimilarity,
    maxOptionsSimilarity,
    maxCompositeScore,
    nearestExistingId,
    topMatches,
    summaryMessage,
  };
}

function extractNumericIdentifiers(text: string): { pmids: string[]; dois: string[] } {
  const pmids: string[] = [];
  const dois: string[] = [];
  const pmidRegex = /PMID\s*[:#]?\s*(\d{6,9})/gi;
  let m: RegExpExecArray | null;
  while ((m = pmidRegex.exec(text)) !== null) {
    pmids.push(m[1]);
  }
  if (/^\d{6,9}$/.test(text.trim())) {
    pmids.push(text.trim());
  }
  const doiRegex = /(10\.\d{4,9}\/[^\s,;)]+)/gi;
  while ((m = doiRegex.exec(text)) !== null) {
    dois.push(m[1].replace(/[.)]+$/, '').toLowerCase());
  }
  return { pmids, dois };
}

function parseFirstNumber(raw: string): number | null {
  const m = raw.replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
}

export function runClinicalQualityChecks(
  question: Question,
  context: {
    existingQuestions: Question[];
    verifiedEvidencePool: EvidenceSourceRecord[];
  }
): QualityCheckResult {
  const checks: QualityCheckItem[] = [];
  const letters = ['A', 'B', 'C', 'D', 'E'] as const;

  // 1. Five distinct non-empty options
  const opts = Array.isArray(question.options) ? question.options.map((o) => (o || '').trim()) : [];
  const uniqueOpts = new Set(opts.map((o) => o.replace(/^[A-E]\.\s*/i, '').toLowerCase()));
  if (opts.length !== 5 || opts.some((o) => o.length < 2)) {
    checks.push({
      name: 'Best-of-Five Options',
      status: 'fail',
      message: 'Question must contain exactly 5 substantive non-empty options (A–E).',
    });
  } else if (uniqueOpts.size !== 5) {
    checks.push({
      name: 'Best-of-Five Options',
      status: 'fail',
      message: 'Duplicate answer option text detected across options A–E.',
    });
  } else {
    checks.push({
      name: 'Best-of-Five Options',
      status: 'pass',
      message: '5 distinct clinical answer options verified.',
    });
  }

  // 2. Single best answer validity
  const idxValid =
    Number.isInteger(question.correctIndex) && question.correctIndex >= 0 && question.correctIndex <= 4;
  if (!idxValid) {
    checks.push({
      name: 'Single Best Answer Index',
      status: 'fail',
      message: `Invalid correctIndex "${String(question.correctIndex)}"; expected integer 0–4.`,
    });
  } else {
    checks.push({
      name: 'Single Best Answer Index',
      status: 'pass',
      message: `Single best answer keyed to Option ${letters[question.correctIndex]}.`,
    });
  }

  // 3. Rationale & option breakdown alignment
  const exp = question.explanation;
  const breakdowns = Array.isArray(exp?.optionBreakdowns) ? exp.optionBreakdowns : [];
  let alignmentIssue: string | null = null;
  if (!exp?.correctRationale || exp.correctRationale.trim().length < 30) {
    alignmentIssue = 'Correct rationale is too brief (<30 characters).';
  } else if (!exp?.takeHomeMessage || exp.takeHomeMessage.trim().length < 15) {
    alignmentIssue = 'Take-home message is missing or too brief.';
  } else if (breakdowns.length !== 5 || breakdowns.some((b) => (b || '').trim().length < 12)) {
    alignmentIssue = 'All 5 option breakdowns (A–E) must contain substantive reasoning.';
  } else if (idxValid) {
    const corrText = breakdowns[question.correctIndex].toLowerCase();
    if (/\bis incorrect\b|\bnot correct\b|\bwrong choice\b/.test(corrText)) {
      alignmentIssue = `Breakdown for keyed answer Option ${letters[question.correctIndex]} contradicts correctIndex by stating it is incorrect.`;
    }
    for (let i = 0; i < 5; i++) {
      if (i !== question.correctIndex && /\bis correct\b/.test(breakdowns[i].toLowerCase())) {
        alignmentIssue = `Distractor breakdown for Option ${letters[i]} states it is correct while correctIndex is ${letters[question.correctIndex]}.`;
      }
    }
  }
  checks.push({
    name: 'Answer-Explanation Consistency',
    status: alignmentIssue ? 'fail' : 'pass',
    message: alignmentIssue ?? 'Rationale and all 5 option breakdowns align with single best answer.',
  });

  // 4. Laboratory SI/European units & reference ranges
  const labs = question.labs || [];
  if (labs.length === 0) {
    checks.push({
      name: 'Laboratory Units & Ranges',
      status: 'warn',
      message: 'No structured lab rows included; confirm whether quantitative biochemistry is needed.',
    });
  } else {
    const missingField = labs.some(
      (l) => !l.parameter?.trim() || !l.value?.trim() || !l.referenceRange?.trim()
    );
    const hasUsCrOnly = labs.some(
      (l) =>
        /creatinine/i.test(l.parameter) &&
        /mg\/dl/i.test(l.value) &&
        !/umol|µmol/i.test(l.value)
    );
    if (missingField) {
      checks.push({
        name: 'Laboratory Units & Ranges',
        status: 'fail',
        message: 'One or more laboratory rows are missing parameter, value, or reference range.',
      });
    } else if (hasUsCrOnly) {
      checks.push({
        name: 'Laboratory Units & Ranges',
        status: 'warn',
        message:
          'Serum creatinine uses mg/dL without SI (µmol/L) units; verify ESENeph European unit presentation.',
      });
    } else {
      checks.push({
        name: 'Laboratory Units & Ranges',
        status: 'pass',
        message: `${labs.length} laboratory row(s) include values, units, and reference ranges.`,
      });
    }
  }

  // 5. Calculation / biochemical consistency sanity check
  let calcWarn: string | null = null;
  if (labs.length > 0) {
    const findLab = (re: RegExp) => labs.find((l) => re.test(l.parameter));
    const naLab = findLab(/sodium|\bna\b/i);
    const clLab = findLab(/chloride|\bcl\b/i);
    const hco3Lab = findLab(/bicarbonate|\bhco3/i);
    const agStemMatch = question.stem.match(/anion gap(?:\s+of)?\s+(\d+(?:\.\d+)?)/i);
    if (naLab && clLab && hco3Lab && agStemMatch) {
      const na = parseFirstNumber(naLab.value);
      const cl = parseFirstNumber(clLab.value);
      const hco3 = parseFirstNumber(hco3Lab.value);
      const citedAg = Number(agStemMatch[1]);
      if (na !== null && cl !== null && hco3 !== null) {
        const computedAg = na - (cl + hco3);
        if (Math.abs(computedAg - citedAg) > 4) {
          calcWarn = `Cited anion gap (${citedAg}) differs from Na − (Cl + HCO3) = ${computedAg.toFixed(1)} mmol/L.`;
        }
      }
    }
  }
  checks.push({
    name: 'Biochemical Calculation Sanity',
    status: calcWarn ? 'warn' : 'pass',
    message: calcWarn ?? 'No detectable electrolyte or acid-base arithmetic discrepancy.',
  });

  // 6. Multi-dimensional Duplicate Detection (preserving exact check name 'Duplicate Stem Detection')
  const dupAnalysis = detectQuestionDuplicates(question, context.existingQuestions);
  const nearestId = dupAnalysis.nearestExistingId;
  if (dupAnalysis.hasHighRisk) {
    checks.push({
      name: 'Duplicate Stem Detection',
      status: 'fail',
      message: dupAnalysis.summaryMessage,
    });
  } else if (dupAnalysis.hasModerateRisk) {
    checks.push({
      name: 'Duplicate Stem Detection',
      status: 'warn',
      message: dupAnalysis.summaryMessage,
    });
  } else {
    checks.push({
      name: 'Duplicate Stem Detection',
      status: 'pass',
      message:
        'Distinct from existing bank across stem, learning objective, scenario cues, and answer options.',
    });
  }

  // 7. Traceable verified evidence & zero-fabrication citation check
  const verifiedPmids = new Set<string>();
  const verifiedDois = new Set<string>();
  const verifiedUrls = new Set<string>();
  for (const ev of context.verifiedEvidencePool) {
    const ids = extractNumericIdentifiers(`${ev.doiOrPmid} ${ev.url}`);
    ids.pmids.forEach((p) => verifiedPmids.add(p));
    ids.dois.forEach((d) => verifiedDois.add(d));
    if (ev.url) verifiedUrls.add(ev.url.trim().toLowerCase());
  }

  const refs = exp?.references || [];
  const verifiedCitations: string[] = [];
  const unverifiedIds: string[] = [];

  for (const r of refs) {
    const combined = `${r.doiOrPmid || ''} ${r.url || ''}`;
    const { pmids, dois } = extractNumericIdentifiers(combined);
    const urlLower = (r.url || '').trim().toLowerCase();

    let matchedThisRef = false;
    for (const p of pmids) {
      if (verifiedPmids.has(p)) {
        verifiedCitations.push(`PMID:${p}`);
        matchedThisRef = true;
      } else {
        unverifiedIds.push(`PMID:${p}`);
      }
    }
    for (const d of dois) {
      if (verifiedDois.has(d)) {
        verifiedCitations.push(`DOI:${d}`);
        matchedThisRef = true;
      } else {
        unverifiedIds.push(`DOI:${d}`);
      }
    }
    if (!matchedThisRef && urlLower && verifiedUrls.has(urlLower)) {
      verifiedCitations.push(r.url);
      matchedThisRef = true;
    }
  }

  if (refs.length === 0) {
    checks.push({
      name: 'Verified Citation Provenance',
      status: 'fail',
      message: 'No verifiable guideline or peer-reviewed reference attached.',
    });
  } else if (unverifiedIds.length > 0) {
    checks.push({
      name: 'Verified Citation Provenance',
      status: 'fail',
      message: `Unverified citation identifier(s) not present in retrieved evidence: ${unverifiedIds.join(', ')}.`,
    });
  } else if (verifiedCitations.length === 0) {
    checks.push({
      name: 'Verified Citation Provenance',
      status: 'warn',
      message: 'References lack direct PMID/DOI/URL match to retrieved verified pool — verify manually.',
    });
  } else {
    checks.push({
      name: 'Verified Citation Provenance',
      status: 'pass',
      message: `${verifiedCitations.length} citation(s) matched retrieved verified sources.`,
    });
  }

  // 8. Guideline / trial publication maturity check
  const preliminarySources = (question.evidenceProvenance || []).filter(
    (s) =>
      s.publicationStatus === 'Draft / Consultation' ||
      s.publicationStatus === 'Conference Abstract / Ongoing'
  );
  if (preliminarySources.length > 0) {
    checks.push({
      name: 'Evidence Publication Maturity',
      status: 'warn',
      message: `Cites ${preliminarySources.length} draft or preliminary source(s) (${preliminarySources.map((s) => s.title).join('; ')}). Confirm final status before exam approval.`,
    });
  } else {
    checks.push({
      name: 'Evidence Publication Maturity',
      status: 'pass',
      message: 'All linked provenance sources carry Final Published / Peer-Reviewed status.',
    });
  }

  // 9. Internal vignette clinical consistency (sex/pregnancy, age/paediatric, Cr/eGFR coherence)
  const stemLower = (question.stem || '').toLowerCase();
  const consistencyIssues: string[] = [];
  if (
    /\b(pregnant|pregnancy|gestation|trimester|pre-eclampsia|preeclampsia)\b/.test(stemLower) &&
    /\b(\d{1,3}-year-old\s+(?:man|male|boy)|\bmale patient\b|\bhis\b|\bhe\s+presents\b)\b/.test(
      stemLower
    )
  ) {
    consistencyIssues.push('Pregnancy vignette contains male demographic cues.');
  }
  const ageNumMatch = stemLower.match(/\b(\d{1,3})-year-old\b/);
  const patientAge = ageNumMatch ? Number(ageNumMatch[1]) : null;
  if (
    question.topic === 'Paediatric nephrology' &&
    patientAge !== null &&
    patientAge >= 20
  ) {
    consistencyIssues.push(`Paediatric nephrology question describes an adult age (${patientAge} years).`);
  }
  const crLab = labs.find((l) => /creatinine/i.test(l.parameter) && /umol|µmol/i.test(l.value));
  const egfrLab = labs.find((l) => /egfr/i.test(l.parameter));
  const stemEgfrMatch = stemLower.match(/\begfr\s*(?:is|of|:)?\s*(\d{1,3})\s*ml\/min/);
  const crUmol = crLab ? parseFirstNumber(crLab.value) : null;
  const egfrVal = egfrLab ? parseFirstNumber(egfrLab.value) : stemEgfrMatch ? Number(stemEgfrMatch[1]) : null;
  if (crUmol !== null && egfrVal !== null) {
    if (crUmol >= 350 && egfrVal >= 60) {
      consistencyIssues.push(
        `Elevated creatinine (${crUmol} µmol/L) conflicts with preserved eGFR (${egfrVal} mL/min).`
      );
    } else if (crUmol <= 65 && egfrVal <= 25 && (patientAge === null || patientAge >= 18)) {
      consistencyIssues.push(
        `Low-normal adult creatinine (${crUmol} µmol/L) conflicts with severely reduced eGFR (${egfrVal} mL/min).`
      );
    }
  }
  checks.push({
    name: 'Internal Vignette Consistency',
    status: consistencyIssues.length > 0 ? 'warn' : 'pass',
    message:
      consistencyIssues.length > 0
        ? consistencyIssues.join(' ')
        : 'Demographics, clinical scenario cues, and Cr/eGFR directionality are internally coherent.',
  });

  // 10. Local Evidence Library Cross-Check (Guidelines + Trials + Verified Pool)
  const localCorpusText = [
    ...INITIAL_GUIDELINES.map((g) => `${g.title} ${g.organization} ${g.publicationYear} ${g.doiOrPmid || ''}`),
    ...INITIAL_TRIALS.map((t) => `${t.name} ${t.journal} ${t.year} ${t.doiOrPmid}`),
    ...context.verifiedEvidencePool.map((e) => `${e.title} ${e.publisher} ${e.year} ${e.doiOrPmid}`),
  ]
    .join(' ')
    .toLowerCase();

  const refStrings = [
    ...(question.guidelineReferences || []),
    ...(question.clinicalTrialReferences || []),
    ...refs.map((r) => `${r.citation} ${r.doiOrPmid}`),
  ]
    .map((s) => s.trim())
    .filter(Boolean);

  const matchedLibraryRefs: string[] = [];
  const unmatchedLibraryRefs: string[] = [];
  for (const rs of refStrings) {
    const tokens = normalizeTokens(rs).filter(
      (t) => !['guideline', 'clinical', 'practice', 'trial', 'study', 'management', 'kidney'].includes(t)
    );
    const hasIdMatch =
      extractNumericIdentifiers(rs).pmids.some((p) => localCorpusText.includes(p)) ||
      extractNumericIdentifiers(rs).dois.some((d) => localCorpusText.includes(d));
    const tokenHits = tokens.filter((t) => localCorpusText.includes(t)).length;
    if (hasIdMatch || (tokens.length > 0 && tokenHits >= Math.min(2, tokens.length))) {
      matchedLibraryRefs.push(rs);
    } else {
      unmatchedLibraryRefs.push(rs);
    }
  }

  if (refStrings.length === 0) {
    checks.push({
      name: 'Evidence Library Cross-Check',
      status: 'warn',
      message: 'No guideline or trial citation strings provided for Evidence Library cross-check.',
    });
  } else if (unmatchedLibraryRefs.length > 0 && matchedLibraryRefs.length === 0) {
    checks.push({
      name: 'Evidence Library Cross-Check',
      status: 'warn',
      message: `Cited guideline/trial ("${unmatchedLibraryRefs[0].slice(0, 80)}") not matched in local Evidence Library — confirm externally.`,
    });
  } else if (unmatchedLibraryRefs.length > 0) {
    checks.push({
      name: 'Evidence Library Cross-Check',
      status: 'warn',
      message: `${matchedLibraryRefs.length} reference(s) matched Evidence Library; ${unmatchedLibraryRefs.length} external reference(s) require manual review.`,
    });
  } else {
    checks.push({
      name: 'Evidence Library Cross-Check',
      status: 'pass',
      message: `${matchedLibraryRefs.length} reference(s) cross-checked against verified Evidence Library.`,
    });
  }

  const errors = checks.filter((c) => c.status === 'fail').map((c) => c.message);
  const warnings = checks.filter((c) => c.status === 'warn').map((c) => c.message);
  const passedCount = checks.filter((c) => c.status === 'pass').length;

  return {
    passed: errors.length === 0,
    passedCount,
    totalChecks: checks.length,
    warnings,
    errors,
    duplicateScore: dupAnalysis.maxCompositeScore,
    ...(nearestId ? { nearestExistingId: nearestId } : {}),
    verifiedCitations: Array.from(new Set(verifiedCitations)),
    checks,
  };
}

export function enforceAiDraftGovernance(
  q: Question,
  qcResult: QualityCheckResult,
  actor?: { email: string; uid: string }
): Question {
  const initialHistory: ApprovalHistoryEntry = {
    action: 'Generated',
    actorEmail: actor?.email || 'AI Question Generator',
    actorUid: actor?.uid || 'system',
    timestampIso: new Date().toISOString(),
    evidenceVersion: q.evidenceVersion || new Date().toISOString().slice(0, 10),
    notes: qcResult.passed
      ? `Automated QC passed ${qcResult.passedCount}/${qcResult.totalChecks} checks (${qcResult.warnings.length} warning(s)); held as unpublished AI draft pending specialist review.`
      : `Automated QC flagged ${qcResult.errors.length} error(s) and ${qcResult.warnings.length} warning(s); expert review mandatory.`,
  };

  return {
    ...q,
    isAiGenerated: true,
    isCustom: true,
    published: false,
    reviewedBy: undefined,
    verificationStatus:
      qcResult.passed && qcResult.warnings.length === 0
        ? 'AI-Generated Draft'
        : 'Needs Expert Review',
    qualityReport: qcResult,
    approvalHistory:
      q.approvalHistory && q.approvalHistory.length > 0 ? q.approvalHistory : [initialHistory],
  };
}
