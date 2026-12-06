/**
 * Cardiology Masterclass — Phase 6: Reverse Evidence Dependency Graph Service
 *
 * Indexes ALL 105 verified guidelines and 154 verified primary studies against:
 * - 200 high-yield recommendation summaries
 * - 50 ESC vs ACC/AHA comparisons
 * - 25 clinical decision algorithms
 * - 150 evidence flashcards
 * - 50 evidence interpretation pilot questions
 * - Existing specialist banks (ECG, Echo, Angiography, CMR, Cardiac CT, Haemodynamics, Integrated Cases & Questions)
 *
 * GOVERNANCE INVARIANT:
 * When a guideline is superseded, partially superseded, withdrawn, or targeted by an
 * evidence update event, dependent items are FLAGGED for specialist review only.
 * Answers and recommendations are NEVER silently rewritten or auto-published.
 */

import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../src/data/cardiologyGuidelineComparisons.ts';
import { EVIDENCE_RECOMMENDATIONS_REGISTRY } from '../src/data/evidenceRecommendations.ts';
import { EVIDENCE_ALGORITHMS_REGISTRY } from '../src/data/evidenceAlgorithms.ts';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../src/data/evidenceFlashcards.ts';
import { ECG_PILOT_QUESTION_DRAFTS } from '../src/data/ecgPilotQuestionDrafts.ts';
import { resolveGuidelineVersionStatus } from '../src/utils/evidenceGovernance.ts';
import type {
  EvidenceDependencyEntry,
  EvidenceDependencyGraphSummary,
  EvidenceDependencyLink,
  EvidenceDependentArtifactType,
  EvidenceUpdateEvent,
} from '../src/types/evidenceMasterclass.ts';

import { EVIDENCE_PILOT_QUESTIONS } from './data/evidencePilotQuestions.ts';
import { ECHO_PILOT_QUESTION_BANK } from './data/echoPilotQuestionBank.ts';
import { ANGIO_PILOT_QUESTIONS } from './data/angioPilotQuestions.ts';
import { CMR_PILOT_QUESTIONS } from './data/cmrPilotQuestions.ts';
import { CT_PILOT_QUESTIONS } from './data/ctPilotQuestions.ts';
import { HAEMODYNAMICS_PILOT_QUESTIONS } from './data/haemodynamicsPilotQuestions.ts';
import { INTEGRATED_PILOT_CASES } from './data/integratedClinicalCases.ts';
import { INTEGRATED_PILOT_QUESTIONS } from './data/integratedClinicalCaseQuestions.ts';

function extractGuidelineIds(item: unknown): string[] {
  if (!item || typeof item !== 'object') return [];
  const rec = item as Record<string, unknown>;
  const ids = new Set<string>();

  const addString = (val: unknown) => {
    if (typeof val === 'string' && val.trim().length > 0) ids.add(val.trim());
  };
  const addArray = (val: unknown) => {
    if (!Array.isArray(val)) return;
    for (const el of val) {
      if (typeof el === 'string' && el.trim().length > 0) {
        ids.add(el.trim());
      } else if (el && typeof el === 'object') {
        const obj = el as Record<string, unknown>;
        addString(obj.guidelineId);
        addString(obj.id);
      }
    }
  };

  addString(rec.guidelineId);
  addString(rec.escGuidelineId);
  addString(rec.accAhaGuidelineId);
  addArray(rec.guidelineIds);
  addArray(rec.guidelineReferenceIds);
  addArray(rec.guidelineReferences);
  addArray(rec.primaryGuidelineIds);
  addArray(rec.linkedGuidelineIds);

  return Array.from(ids);
}

function extractStudyIds(item: unknown): string[] {
  if (!item || typeof item !== 'object') return [];
  const rec = item as Record<string, unknown>;
  const ids = new Set<string>();

  const addArray = (val: unknown) => {
    if (!Array.isArray(val)) return;
    for (const el of val) {
      if (typeof el === 'string' && el.trim().length > 0) {
        ids.add(el.trim());
      } else if (el && typeof el === 'object') {
        const obj = el as Record<string, unknown>;
        if (typeof obj.trialId === 'string' && obj.trialId.trim()) ids.add(obj.trialId.trim());
        if (typeof obj.studyId === 'string' && obj.studyId.trim()) ids.add(obj.studyId.trim());
      }
    }
  };

  addArray(rec.trialReferenceIds);
  addArray(rec.studyReferenceIds);
  addArray(rec.supportingStudyIds);
  addArray(rec.linkedStudyIds);
  addArray(rec.landmarkTrialIds);
  addArray(rec.supportingTrialIds);

  return Array.from(ids);
}

export function buildEvidenceDependencyGraph(
  activeUpdateEvents: EvidenceUpdateEvent[] = []
): EvidenceDependencyGraphSummary {
  const guidelineMap = new Map<string, EvidenceDependencyEntry>();
  const studyMap = new Map<string, EvidenceDependencyEntry>();

  const unresolvedUpdateTargets = new Map<string, string>();
  for (const ev of activeUpdateEvents) {
    if (ev.workflowStatus === 'Applied' || ev.workflowStatus === 'Dismissed') continue;
    if (ev.previousDocumentId) {
      unresolvedUpdateTargets.set(
        ev.previousDocumentId,
        `Active update event (${ev.category}): ${ev.title}`
      );
    }
  }

  for (const g of CARDIOLOGY_GUIDELINES_REGISTRY) {
    const resolvedStatus = resolveGuidelineVersionStatus(g);
    guidelineMap.set(g.id, {
      sourceType: 'guideline',
      sourceId: g.id,
      sourceTitle: `${g.organization} ${g.publicationYear} — ${g.title}`,
      sourceStatus: resolvedStatus,
      dependents: [],
      countsByType: {},
      totalDependents: 0,
      flaggedDependentsCount: 0,
    });
  }

  for (const t of CARDIOLOGY_TRIALS_REGISTRY) {
    studyMap.set(t.id, {
      sourceType: 'study',
      sourceId: t.id,
      sourceTitle: `${t.name} (${t.publicationYear}) — ${t.journal}`,
      sourceStatus: t.studyDesign || 'verified_study',
      dependents: [],
      countsByType: {},
      totalDependents: 0,
      flaggedDependentsCount: 0,
    });
  }

  const registerLink = (
    targetMap: Map<string, EvidenceDependencyEntry>,
    sourceId: string,
    artifactType: EvidenceDependentArtifactType,
    artifactId: string,
    artifactLabel: string
  ) => {
    const entry = targetMap.get(sourceId);
    if (!entry) return;
    if (entry.dependents.some((d) => d.artifactType === artifactType && d.artifactId === artifactId)) {
      return;
    }

    let flaggedForReview = false;
    let flagReason: string | undefined;

    if (entry.sourceType === 'guideline') {
      if (entry.sourceStatus === 'fully_superseded') {
        flaggedForReview = true;
        flagReason = 'Referenced guideline is fully superseded — specialist review required before publication.';
      } else if (entry.sourceStatus === 'partially_superseded') {
        flaggedForReview = true;
        flagReason = 'Referenced guideline has a focused/partial update — verify affected recommendations.';
      } else if (entry.sourceStatus === 'withdrawn') {
        flaggedForReview = true;
        flagReason = 'Referenced guideline is withdrawn — mandatory specialist review.';
      }
    }

    const updateReason = unresolvedUpdateTargets.get(sourceId);
    if (updateReason) {
      flaggedForReview = true;
      flagReason = flagReason ? `${flagReason} ${updateReason}` : updateReason;
    }

    const link: EvidenceDependencyLink = {
      artifactType,
      artifactId,
      artifactLabel,
      flaggedForReview,
      ...(flagReason ? { flagReason } : {}),
    };

    entry.dependents.push(link);
    entry.countsByType[artifactType] = (entry.countsByType[artifactType] || 0) + 1;
    entry.totalDependents += 1;
    if (flaggedForReview) {
      entry.flaggedDependentsCount += 1;
    }
  };

  const scanCollection = (
    items: readonly unknown[],
    artifactType: EvidenceDependentArtifactType,
    getId: (item: Record<string, unknown>) => string,
    getLabel: (item: Record<string, unknown>) => string
  ) => {
    for (const raw of items) {
      if (!raw || typeof raw !== 'object') continue;
      const obj = raw as Record<string, unknown>;
      const id = getId(obj);
      const label = getLabel(obj);
      if (!id) continue;

      for (const gId of extractGuidelineIds(obj)) {
        registerLink(guidelineMap, gId, artifactType, id, label);
      }
      for (const sId of extractStudyIds(obj)) {
        registerLink(studyMap, sId, artifactType, id, label);
      }
    }
  };

  scanCollection(
    EVIDENCE_RECOMMENDATIONS_REGISTRY,
    'recommendation',
    (r) => String(r.id || ''),
    (r) => String(r.clinicalQuestion || r.id || '')
  );
  scanCollection(
    CARDIOLOGY_GUIDELINE_COMPARISONS,
    'comparison',
    (c) => String(c.id || ''),
    (c) => String(c.topicTitle || c.id || '')
  );
  scanCollection(
    EVIDENCE_ALGORITHMS_REGISTRY,
    'algorithm',
    (a) => String(a.id || ''),
    (a) => String(a.title || a.id || '')
  );
  scanCollection(
    EVIDENCE_FLASHCARDS_REGISTRY,
    'flashcard',
    (f) => String(f.id || ''),
    (f) => String(f.cardCode || f.id || '')
  );
  scanCollection(
    EVIDENCE_PILOT_QUESTIONS,
    'evidence_question',
    (q) => String(q.id || ''),
    (q) => String(q.learnerSafeCode || q.id || '')
  );
  scanCollection(
    ECG_PILOT_QUESTION_DRAFTS,
    'ecg_question',
    (q) => String(q.id || ''),
    (q) => String(q.title || q.id || '')
  );
  scanCollection(
    ECHO_PILOT_QUESTION_BANK,
    'echo_question',
    (q) => String(q.id || ''),
    (q) => String(q.title || q.id || '')
  );
  scanCollection(
    ANGIO_PILOT_QUESTIONS,
    'angio_question',
    (q) => String(q.id || ''),
    (q) => String(q.title || q.id || '')
  );
  scanCollection(
    CMR_PILOT_QUESTIONS,
    'cmr_question',
    (q) => String(q.id || ''),
    (q) => String(q.title || q.id || '')
  );
  scanCollection(
    CT_PILOT_QUESTIONS,
    'ct_question',
    (q) => String(q.id || ''),
    (q) => String(q.title || q.id || '')
  );
  scanCollection(
    HAEMODYNAMICS_PILOT_QUESTIONS,
    'haemo_question',
    (q) => String(q.id || ''),
    (q) => String(q.title || q.id || '')
  );
  scanCollection(
    INTEGRATED_PILOT_CASES,
    'integrated_case',
    (c) => String(c.caseId || c.id || ''),
    (c) => String(c.title || c.caseId || '')
  );
  scanCollection(
    INTEGRATED_PILOT_QUESTIONS,
    'integrated_question',
    (q) => String(q.id || ''),
    (q) => String(q.learnerSafeCode || q.id || '')
  );

  const entries = [...Array.from(guidelineMap.values()), ...Array.from(studyMap.values())];
  let totalDependencyEdges = 0;
  let guidelinesWithDependents = 0;
  let studiesWithDependents = 0;
  const flaggedUnique = new Set<string>();

  for (const e of entries) {
    totalDependencyEdges += e.totalDependents;
    if (e.sourceType === 'guideline' && e.totalDependents > 0) guidelinesWithDependents += 1;
    if (e.sourceType === 'study' && e.totalDependents > 0) studiesWithDependents += 1;
    for (const d of e.dependents) {
      if (d.flaggedForReview) {
        flaggedUnique.add(`${d.artifactType}:${d.artifactId}`);
      }
    }
  }

  return {
    generatedAtIso: new Date().toISOString(),
    totalGuidelinesIndexed: CARDIOLOGY_GUIDELINES_REGISTRY.length,
    totalStudiesIndexed: CARDIOLOGY_TRIALS_REGISTRY.length,
    totalDependencyEdges,
    guidelinesWithDependents,
    studiesWithDependents,
    flaggedArtifactsCount: flaggedUnique.size,
    entries,
  };
}

export function getAffectedArtifactsForSourceIds(
  sourceIds: string[],
  graph: EvidenceDependencyGraphSummary
): {
  affectedQuestionIds: string[];
  affectedCaseIds: string[];
  affectedAlgorithmIds: string[];
  affectedFlashcardIds: string[];
} {
  const idSet = new Set(sourceIds);
  const questions = new Set<string>();
  const cases = new Set<string>();
  const algorithms = new Set<string>();
  const flashcards = new Set<string>();

  for (const entry of graph.entries) {
    if (!idSet.has(entry.sourceId)) continue;
    for (const d of entry.dependents) {
      if (d.artifactType.endsWith('_question')) {
        questions.add(d.artifactId);
      } else if (d.artifactType === 'integrated_case') {
        cases.add(d.artifactId);
      } else if (d.artifactType === 'algorithm') {
        algorithms.add(d.artifactId);
      } else if (d.artifactType === 'flashcard') {
        flashcards.add(d.artifactId);
      }
    }
  }

  return {
    affectedQuestionIds: Array.from(questions),
    affectedCaseIds: Array.from(cases),
    affectedAlgorithmIds: Array.from(algorithms),
    affectedFlashcardIds: Array.from(flashcards),
  };
}
