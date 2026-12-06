import { INITIAL_GUIDELINES, EVIDENCE_LAST_REVIEWED } from '../data/guidelines.ts';
import { INITIAL_TRIALS } from '../data/trials.ts';
import {
  type ClinicalTrial,
  type EvidenceSourceRecord,
  type GuidelineItem,
  type SmartEvidencePassageHit,
  type UploadedEvidenceDoc,
} from '../types/nephrology.ts';

export type EvidenceSourceFilter =
  | 'All verified sources'
  | 'KDIGO'
  | 'European guidelines'
  | 'American guidelines'
  | 'Clinical trials'
  | 'Uploaded documents';

export const EVIDENCE_SOURCE_OPTIONS: readonly EvidenceSourceFilter[] = [
  'All verified sources',
  'KDIGO',
  'European guidelines',
  'American guidelines',
  'Clinical trials',
  'Uploaded documents',
];

const TOPIC_ALIAS_KEYWORDS: Record<string, string[]> = {
  'aki and acute kidney disease': ['aki', 'acute kidney', 'hrs', 'hepatorenal', 'starrt', 'fluid', 'contrast', 'rhabdomyolysis'],
  'chronic kidney disease': ['ckd', 'sglt2', 'dapa', 'empa', 'kfre', 'egfr', 'albuminuria', 'progression', 'cystatin'],
  'glomerular diseases': ['glomerular', 'fsgs', 'mcd', 'minimal change', 'nephrotic', 'pla2r', 'iga', 'membranous', 'lupus', 'anca'],
  'lupus nephritis': ['lupus', 'sle', 'bliss', 'aurora', 'voclosporin', 'belimumab', 'mycophenolate', 'hydroxychloroquine'],
  'anca-associated vasculitis': ['anca', 'vasculitis', 'pexivas', 'advocate', 'avacopan', 'rituximab', 'gpa', 'mpa', 'pr3', 'mpo'],
  'iga nephropathy': ['iga', 'igan', 'nefigard', 'testing', 'budesonide', 'sparsentan', 'crescent'],
  'membranous nephropathy': ['membranous', 'pla2r', 'mentor', 'rituximab', 'thsd7a', 'nell1'],
  'nephrotic and nephritic syndromes': ['nephrotic', 'nephritic', 'minimal change', 'fsgs', 'membranous', 'albumin'],
  'haemodialysis': ['haemodialysis', 'hemodialysis', 'convince', 'hdf', 'pivotal', 'dialysis', 'fistula', 'vascular access'],
  'peritoneal dialysis': ['peritoneal', 'pd', 'peritonitis', 'icodextrin', 'isp', 'ispd', 'catheter', 'fungal'],
  'kidney transplantation': ['transplant', 'tacrolimus', 'basiliximab', 'ratg', 'symphony', 'rejection', 'bk', 'cmv', 'abmr'],
  'electrolyte disorders': ['potassium', 'hyperkalaemia', 'sodium', 'hyponatraemia', 'calcium', 'magnesium', 'phosphate'],
  'acid-base disorders': ['acidosis', 'alkalosis', 'rta', 'anion gap', 'bicarbonate', 'hyperchloraemic'],
  'hypertension': ['hypertension', 'blood pressure', 'bp', 'esh', 'esc', 'acc', 'aha', 'sprint', 'renovascular', 'aldosteronism'],
  'diabetic kidney disease': ['diabetes', 'diabetic', 'dkd', 'fidelio', 'finerenone', 'flow', 'semaglutide', 'sglt2'],
  'ckd-mbd': ['mbd', 'pth', 'parathyroid', 'evolve', 'cinacalcet', 'phosphate', 'vitamin d', 'calciphylaxis'],
  'renal anaemia': ['anaemia', 'anemia', 'iron', 'pivotal', 'ascend', 'esa', 'daprodustat', 'hif', 'ferritin', 'tsat'],
  'tubular disorders': ['tubular', 'fanconi', 'bartter', 'gitelman', 'liddle', 'rta', 'diabetes insipidus'],
  'inherited kidney diseases': ['adpkd', 'polycystic', 'tolvaptan', 'alport', 'fabry', 'col4a', 'inherited', 'genetic'],
  'renal pathology': ['biopsy', 'pathology', 'electron', 'immunofluorescence', 'light microscopy', 'crescent'],
  'renal pharmacology': ['apixaban', 'doac', 'vancomycin', 'aminoglycoside', 'lithium', 'nsaid', 'dosing', 'pharmacokinetics'],
  'critical care nephrology': ['crrt', 'citrate', 'sepsis', 'icu', 'aki', 'critical care', 'dialysis'],
  'renal imaging': ['ultrasound', 'mra', 'doppler', 'ct', 'imaging', 'gadolinium'],
  'pregnancy and kidney disease': ['pregnancy', 'pre-eclampsia', 'preeclampsia', 'sflt', 'tacrolimus', 'azathioprine'],
  'paediatric nephrology': ['paediatric', 'pediatric', 'child', 'nephrotic', 'hus', 'vesicoureteral'],
  'epidemiology and evidence-based medicine': ['trial', 'hazard ratio', 'nnt', 'incidence', 'epidemiology', 'meta-analysis'],
};

export function normalizeCuratedEvidence(params?: {
  guidelines?: GuidelineItem[];
  trials?: ClinicalTrial[];
  uploadedDocs?: UploadedEvidenceDoc[];
  includeSupersededOrUnverified?: boolean;
}): EvidenceSourceRecord[] {
  const guidelines = params?.guidelines ?? INITIAL_GUIDELINES;
  const trials = params?.trials ?? INITIAL_TRIALS;
  const uploadedDocs = params?.uploadedDocs ?? [];
  const includeAll = Boolean(params?.includeSupersededOrUnverified);

  const records: EvidenceSourceRecord[] = [];

  for (const doc of uploadedDocs) {
    records.push({
      id: `doc_${doc.id}`,
      title: doc.title,
      sourceType: 'Uploaded Document',
      publicationStatus: 'Final Published',
      year: doc.publicationDate || new Date(doc.createdAtMs || Date.now()).getFullYear().toString(),
      version: doc.publicationDate || 'Uploaded Document',
      medicalVerificationStatus: 'Verified & Approved',
      publisher: doc.organization || 'Administrator Verified Upload',
      url: doc.fileUrl || '',
      doiOrPmid: doc.fileName,
      lastReviewedDate: doc.publicationDate || EVIDENCE_LAST_REVIEWED,
      excerpt: [doc.category, doc.notes].filter(Boolean).join(' — '),
    });
  }

  for (const g of guidelines) {
    // Never treat superseded or withdrawn guidelines as active clinical standard unless explicitly requested
    if (!includeAll && (g.status === 'Superseded' || g.status === 'Withdrawn')) {
      continue;
    }

    const verification = g.medicalVerificationStatus || 'Verified & Approved';
    if (!includeAll && verification !== 'Verified & Approved') {
      continue;
    }

    const sourceType: EvidenceSourceRecord['sourceType'] =
      g.organization.toUpperCase().includes('KDIGO') || g.region === 'International'
        ? 'KDIGO Guideline'
        : g.region === 'European'
        ? 'European Guideline'
        : 'American Guideline';

    const sectionRefs = g.keyRecommendations
      .map((r) => r.sectionRef)
      .filter((s): s is string => Boolean(s))
      .join('; ');

    records.push({
      id: g.id,
      title: g.title,
      sourceType,
      publicationStatus: g.status,
      year: g.publicationYear,
      version: g.version || `${g.publicationYear} (${g.status})`,
      medicalVerificationStatus: verification,
      publisher: g.organization,
      url: g.sourceUrl,
      doiOrPmid: g.doiOrPmid || g.latestUpdate,
      lastReviewedDate: g.evidenceLastReviewed || EVIDENCE_LAST_REVIEWED,
      sectionRef: sectionRefs || undefined,
      excerpt: [
        `Domain: ${g.domain}. Version: ${g.version || g.publicationYear} [${g.status}; ${verification}].`,
        ...g.keyRecommendations.map(
          (k) =>
            `[Grade ${k.grade}${k.sectionRef ? ` · ${k.sectionRef}` : ''}] ${k.recommendation}`
        ),
        ...(g.sectionPassages || []).map(
          (p) => `[${p.section} · ${p.pageOrRef}] ${p.passage}`
        ),
        ...g.changesFromPrevious,
      ].join(' '),
    });
  }

  for (const t of trials) {
    const verification = t.medicalVerificationStatus || 'Verified & Approved';
    if (!includeAll && (verification !== 'Verified & Approved' || t.evidenceStatus === 'Corrected / Retracted')) {
      continue;
    }

    records.push({
      id: t.id,
      title: `${t.name} (${t.year}) — ${t.journal}`,
      sourceType: 'Clinical Trial',
      publicationStatus:
        t.evidenceStatus === 'Corrected / Retracted'
          ? 'Withdrawn'
          : t.evidenceStatus,
      year: t.year,
      version: `${t.year} (${t.evidenceStatus})`,
      medicalVerificationStatus: verification,
      publisher: t.journal,
      url: t.sourceUrl,
      doiOrPmid: t.doiOrPmid,
      lastReviewedDate: t.lastCheckedAt?.slice(0, 10) || EVIDENCE_LAST_REVIEWED,
      excerpt: `Domain: ${t.domain}. Design: ${t.studyDesign} Population: ${t.participants} Intervention: ${t.intervention} Comparator: ${t.controlGroup} Primary endpoint: ${t.primaryEndpoint} Results: ${t.mainResults} Effect: ${t.effectMeasure} Adverse events: ${t.adverseEffects} Practice impact: ${t.practiceChange}`,
    });
  }

  return records;
}

export function matchesEvidenceFilter(
  record: EvidenceSourceRecord,
  filter: EvidenceSourceFilter
): boolean {
  if (filter === 'All verified sources') return true;
  if (filter === 'Uploaded documents') return record.sourceType === 'Uploaded Document';
  if (filter === 'KDIGO') return record.sourceType === 'KDIGO Guideline';
  if (filter === 'European guidelines') return record.sourceType === 'European Guideline';
  if (filter === 'American guidelines') return record.sourceType === 'American Guideline';
  if (filter === 'Clinical trials') {
    return (
      record.sourceType === 'Clinical Trial' ||
      record.sourceType === 'PubMed Record' ||
      record.sourceType === 'Crossref Record'
    );
  }
  return true;
}

export function rankAndFilterEvidence(
  records: EvidenceSourceRecord[],
  criteria: {
    topic: string;
    subtopic?: string;
    evidenceSource: EvidenceSourceFilter;
    clinicalFocus?: string;
    maxItems?: number;
  }
): EvidenceSourceRecord[] {
  const topicKey = criteria.topic.trim().toLowerCase();
  const aliasKeywords = TOPIC_ALIAS_KEYWORDS[topicKey] || [];
  const customTerms = `${criteria.topic} ${criteria.subtopic || ''} ${criteria.clinicalFocus || ''}`
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !['and', 'the', 'with', 'for', 'disease', 'diseases'].includes(t));

  const keywords = Array.from(new Set([...aliasKeywords, ...customTerms]));

  const filtered = records.filter((r) => matchesEvidenceFilter(r, criteria.evidenceSource));

  const scored = filtered.map((record) => {
    const haystack = `${record.title} ${record.publisher} ${record.doiOrPmid} ${record.excerpt || ''}`.toLowerCase();
    let score = 0;

    if (
      record.publicationStatus === 'Final Published' ||
      record.publicationStatus === 'Peer-Reviewed Published'
    ) {
      score += 25;
    } else if (record.publicationStatus === 'Superseded' || record.publicationStatus === 'Withdrawn') {
      score -= 80;
    } else {
      score -= 10;
    }

    if (record.medicalVerificationStatus === 'Verified & Approved') {
      score += 15;
    } else {
      score -= 25;
    }

    let keywordHits = 0;
    for (const kw of keywords) {
      if (haystack.includes(kw)) {
        keywordHits++;
        score += record.title.toLowerCase().includes(kw) ? 18 : 10;
      }
    }

    // Strongly prioritise matching administrator-uploaded verified documents
    if (record.sourceType === 'Uploaded Document') {
      score += keywordHits > 0 ? 150 : 25;
    }

    // External live PubMed / Crossref records already came from a targeted topic query
    if (record.sourceType === 'PubMed Record' || record.sourceType === 'Crossref Record') {
      score += 18;
    }

    return { record, score, keywordHits };
  });

  scored.sort((a, b) => b.score - a.score);

  const relevant = scored.filter(
    (s) =>
      s.keywordHits > 0 ||
      s.record.sourceType === 'Uploaded Document' ||
      s.record.sourceType === 'PubMed Record' ||
      s.record.sourceType === 'Crossref Record'
  );

  const chosen = (relevant.length > 0 ? relevant : []).slice(0, criteria.maxItems ?? 10);
  return chosen.map((c) => c.record);
}

/**
 * Unified Smart Evidence Search across Guidelines, Clinical Trials, and Uploaded Documents (Part 8).
 * Returns passage-level matches with version, grade, section/page reference, and verification status.
 */
export function searchSmartEvidencePassages(params: {
  guidelines: GuidelineItem[];
  trials: ClinicalTrial[];
  uploadedDocs: UploadedEvidenceDoc[];
  queryText: string;
  organizationFilter?: string;
  yearFilter?: string;
  gradeFilter?: string;
  kindFilter?: 'ALL' | 'Guideline' | 'Clinical Trial' | 'Uploaded Document';
  includeSuperseded?: boolean;
  includeUnverified?: boolean;
  maxResults?: number;
}): SmartEvidencePassageHit[] {
  const {
    guidelines,
    trials,
    uploadedDocs,
    queryText,
    organizationFilter = 'ALL',
    yearFilter = 'ALL',
    gradeFilter = 'ALL',
    kindFilter = 'ALL',
    includeSuperseded = false,
    includeUnverified = true,
    maxResults = 30,
  } = params;

  const terms = queryText
    .toLowerCase()
    .replace(/[^a-z0-9\s+-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !['the', 'and', 'for', 'with', 'in', 'of', 'to'].includes(t));

  const hits: SmartEvidencePassageHit[] = [];

  if (kindFilter === 'ALL' || kindFilter === 'Guideline') {
    for (const g of guidelines) {
      if (!includeSuperseded && (g.status === 'Superseded' || g.status === 'Withdrawn')) {
        continue;
      }
      const medVer = g.medicalVerificationStatus || 'Verified & Approved';
      if (!includeUnverified && medVer !== 'Verified & Approved') {
        continue;
      }
      if (
        organizationFilter !== 'ALL' &&
        !g.organization.toLowerCase().includes(organizationFilter.toLowerCase())
      ) {
        continue;
      }
      if (yearFilter !== 'ALL' && !g.publicationYear.includes(yearFilter)) {
        continue;
      }

      // Index each key recommendation + section passage individually so users get pinpoint passages
      const candidateUnits: { passage: string; grade: string; ref: string }[] = [
        ...g.keyRecommendations.map((r) => ({
          passage: r.recommendation,
          grade: r.grade,
          ref: r.sectionRef || `${g.organization} ${g.publicationYear} Recommendation`,
        })),
        ...(g.sectionPassages || []).map((p) => ({
          passage: p.passage,
          grade: p.grade || 'Section Passage',
          ref: `${p.section} (${p.pageOrRef})`,
        })),
      ];

      for (let i = 0; i < candidateUnits.length; i++) {
        const unit = candidateUnits[i];
        if (gradeFilter !== 'ALL' && !unit.grade.toLowerCase().includes(gradeFilter.toLowerCase())) {
          continue;
        }
        const hay = `${g.title} ${g.organization} ${g.domain} ${g.publicationYear} ${unit.grade} ${unit.ref} ${unit.passage}`.toLowerCase();
        let score = medVer === 'Verified & Approved' ? 20 : 5;
        if (g.status === 'Final Published') score += 15;
        if (g.status === 'Superseded' || g.status === 'Withdrawn') score -= 10;

        let matchedCount = 0;
        for (const term of terms) {
          if (hay.includes(term)) {
            matchedCount++;
            score += unit.passage.toLowerCase().includes(term) ? 22 : 14;
          }
        }
        if (terms.length > 0 && matchedCount === 0) continue;
        if (terms.length > 1 && matchedCount === terms.length) score += 40;

        hits.push({
          id: `${g.id}_rec_${i}`,
          kind: 'Guideline',
          title: g.title,
          organizationOrJournal: g.organization,
          year: g.publicationYear,
          version: g.version || `${g.publicationYear}`,
          lifecycleStatus: g.status,
          medicalVerificationStatus: medVer,
          grade: unit.grade,
          sectionOrPageRef: unit.ref,
          passage: unit.passage,
          doiOrPmid: g.doiOrPmid || g.latestUpdate,
          sourceUrl: g.sourceUrl,
          score,
        });
      }
    }
  }

  if ((kindFilter === 'ALL' || kindFilter === 'Clinical Trial') && gradeFilter === 'ALL') {
    for (const t of trials) {
      const medVer = t.medicalVerificationStatus || 'Verified & Approved';
      if (!includeUnverified && medVer !== 'Verified & Approved') continue;
      if (
        organizationFilter !== 'ALL' &&
        !`${t.journal} ${t.name}`.toLowerCase().includes(organizationFilter.toLowerCase())
      ) {
        continue;
      }
      if (yearFilter !== 'ALL' && !t.year.includes(yearFilter)) continue;

      const passage = `Intervention: ${t.intervention} vs ${t.controlGroup}. Primary endpoint: ${t.primaryEndpoint} Results: ${t.mainResults} (${t.effectMeasure}). Clinical implication: ${t.practiceChange}`;
      const hay = `${t.name} ${t.journal} ${t.domain} ${t.year} ${t.participants} ${passage} ${t.adverseEffects}`.toLowerCase();
      let score = medVer === 'Verified & Approved' ? 18 : 5;
      let matchedCount = 0;
      for (const term of terms) {
        if (hay.includes(term)) {
          matchedCount++;
          score += t.name.toLowerCase().includes(term) ? 28 : 14;
        }
      }
      if (terms.length > 0 && matchedCount === 0) continue;

      hits.push({
        id: t.id,
        kind: 'Clinical Trial',
        title: `${t.name} (${t.year})`,
        organizationOrJournal: t.journal,
        year: t.year,
        version: t.evidenceStatus,
        lifecycleStatus: t.evidenceStatus,
        medicalVerificationStatus: medVer,
        grade: 'RCT / Clinical Study',
        sectionOrPageRef: `${t.journal} (${t.year})`,
        passage,
        doiOrPmid: t.doiOrPmid,
        sourceUrl: t.sourceUrl,
        score,
      });
    }
  }

  if ((kindFilter === 'ALL' || kindFilter === 'Uploaded Document') && gradeFilter === 'ALL') {
    for (const d of uploadedDocs) {
      if (
        organizationFilter !== 'ALL' &&
        !d.organization.toLowerCase().includes(organizationFilter.toLowerCase())
      ) {
        continue;
      }
      if (yearFilter !== 'ALL' && !d.publicationDate.includes(yearFilter)) continue;

      const passage = d.notes || `${d.category} uploaded by administrator (${d.fileName}).`;
      const hay = `${d.title} ${d.organization} ${d.category} ${d.publicationDate} ${passage}`.toLowerCase();
      let score = 25;
      let matchedCount = 0;
      for (const term of terms) {
        if (hay.includes(term)) {
          matchedCount++;
          score += 20;
        }
      }
      if (terms.length > 0 && matchedCount === 0) continue;

      hits.push({
        id: `doc_${d.id}`,
        kind: 'Uploaded Document',
        title: d.title,
        organizationOrJournal: d.organization,
        year: d.publicationDate,
        version: d.category,
        lifecycleStatus: 'Final Published',
        medicalVerificationStatus: 'Verified & Approved',
        grade: d.category,
        sectionOrPageRef: d.fileName,
        passage,
        doiOrPmid: d.fileName,
        sourceUrl: d.fileUrl,
        score,
      });
    }
  }

  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, maxResults);
}
