/**
 * Cardiology Masterclass — Phase 6: Idempotent Client-Authenticated Firestore Seeding & Readback
 *
 * Targets strictly isolated `cardio_*` collections on:
 * `ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb`
 * - Bounded batched writes (<= 20 docs per commit)
 * - Preserves existing specialist-edited documents (never overwrites)
 * - Writes strictly unpublished Drafts (`published: false`, `workflowStatus: 'Draft'`)
 * - Verifies authoritative counts via `getDocsFromServer`
 */

import {
  collection,
  doc,
  getDocsFromServer,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  assertCardiologyIsolation,
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
} from '../lib/cardiologyIsolation';
import { EVIDENCE_RECOMMENDATIONS_REGISTRY } from '../data/evidenceRecommendations';
import { EVIDENCE_ALGORITHMS_REGISTRY } from '../data/evidenceAlgorithms';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../data/evidenceFlashcards';
import type { EvidenceUpdateEvent } from '../types/evidenceMasterclass';

const MAX_BATCH_SIZE = 20;

export interface EvidenceFirestoreSeedReport {
  state: 'idle' | 'seeding' | 'verifying_readback' | 'verified' | 'error';
  seededAtIso: string;
  recommendationsWritten: number;
  recommendationsPreserved: number;
  algorithmsWritten: number;
  algorithmsPreserved: number;
  flashcardsWritten: number;
  flashcardsPreserved: number;
  updatesWritten: number;
  updatesPreserved: number;
  readbackRecommendationsCount: number;
  readbackAlgorithmsCount: number;
  readbackFlashcardsCount: number;
  readbackUpdatesCount: number;
  readbackLearnerQuestionsCount: number;
  publishedItemsCount: number;
  errors: string[];
}

function stripUndefined(obj: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) out[k] = v;
  }
  return out;
}

export async function seedAndVerifyEvidenceMasterclassFirestore(params: {
  adminUid: string;
  adminEmail: string;
  updateEvents?: EvidenceUpdateEvent[];
}): Promise<EvidenceFirestoreSeedReport> {
  assertCardiologyIsolation();

  const report: EvidenceFirestoreSeedReport = {
    state: 'seeding',
    seededAtIso: new Date().toISOString(),
    recommendationsWritten: 0,
    recommendationsPreserved: 0,
    algorithmsWritten: 0,
    algorithmsPreserved: 0,
    flashcardsWritten: 0,
    flashcardsPreserved: 0,
    updatesWritten: 0,
    updatesPreserved: 0,
    readbackRecommendationsCount: 0,
    readbackAlgorithmsCount: 0,
    readbackFlashcardsCount: 0,
    readbackUpdatesCount: 0,
    readbackLearnerQuestionsCount: 0,
    publishedItemsCount: 0,
    errors: [],
  };

  try {
    const [recSnap, algSnap, fcSnap, updSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.evidenceRecommendations)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.evidenceAlgorithms)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.evidenceFlashcards)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.evidenceUpdateEvents)),
    ]);

    const existingRecs = new Set(recSnap.docs.map((d) => d.id));
    const existingAlgs = new Set(algSnap.docs.map((d) => d.id));
    const existingFcs = new Set(fcSnap.docs.map((d) => d.id));
    const existingUpds = new Set(updSnap.docs.map((d) => d.id));

    // 1. Seed 200 Recommendations (unpublished drafts only)
    const recsToWrite = EVIDENCE_RECOMMENDATIONS_REGISTRY.filter((r) => !existingRecs.has(r.id));
    report.recommendationsPreserved = EVIDENCE_RECOMMENDATIONS_REGISTRY.length - recsToWrite.length;
    for (let i = 0; i < recsToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = recsToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const rec of slice) {
        batch.set(
          doc(db, CARDIOLOGY_COLLECTIONS.evidenceRecommendations, rec.id),
          stripUndefined({
            ...rec,
            published: false,
            workflowStatus: 'Draft',
            clinicalContentVerified: false,
            createdBy: params.adminUid,
            seededByEmail: params.adminEmail,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }
      await batch.commit();
      report.recommendationsWritten += slice.length;
    }

    // 2. Seed 25 Clinical Decision Algorithms (unpublished drafts only)
    const algsToWrite = EVIDENCE_ALGORITHMS_REGISTRY.filter((a) => !existingAlgs.has(a.id));
    report.algorithmsPreserved = EVIDENCE_ALGORITHMS_REGISTRY.length - algsToWrite.length;
    for (let i = 0; i < algsToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = algsToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const alg of slice) {
        batch.set(
          doc(db, CARDIOLOGY_COLLECTIONS.evidenceAlgorithms, alg.id),
          stripUndefined({
            ...alg,
            published: false,
            workflowStatus: 'Draft',
            specialistReviewed: false,
            createdBy: params.adminUid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }
      await batch.commit();
      report.algorithmsWritten += slice.length;
    }

    // 3. Seed 150 Evidence Flashcards (unpublished drafts only)
    const fcsToWrite = EVIDENCE_FLASHCARDS_REGISTRY.filter((f) => !existingFcs.has(f.id));
    report.flashcardsPreserved = EVIDENCE_FLASHCARDS_REGISTRY.length - fcsToWrite.length;
    for (let i = 0; i < fcsToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = fcsToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const fc of slice) {
        batch.set(
          doc(db, CARDIOLOGY_COLLECTIONS.evidenceFlashcards, fc.id),
          stripUndefined({
            ...fc,
            published: false,
            workflowStatus: 'Draft',
            specialistReviewed: false,
            createdBy: params.adminUid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }
      await batch.commit();
      report.flashcardsWritten += slice.length;
    }

    // 4. Seed Update Events queue (never auto-applied)
    const eventsList = params.updateEvents || [];
    const updsToWrite = eventsList.filter((u) => !existingUpds.has(u.id));
    report.updatesPreserved = eventsList.length - updsToWrite.length;
    for (let i = 0; i < updsToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = updsToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const ev of slice) {
        batch.set(
          doc(db, CARDIOLOGY_COLLECTIONS.evidenceUpdateEvents, ev.id),
          stripUndefined({
            ...ev,
            autoApplied: false,
            createdBy: params.adminUid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          })
        );
      }
      await batch.commit();
      report.updatesWritten += slice.length;
    }

    // 5. Authoritative post-write readback verification via getDocsFromServer
    report.state = 'verifying_readback';
    const [vRec, vAlg, vFc, vUpd, vLearnerQ] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.evidenceRecommendations)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.evidenceAlgorithms)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.evidenceFlashcards)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.evidenceUpdateEvents)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.evidenceLearnerQuestions)),
    ]);

    report.readbackRecommendationsCount = vRec.size;
    report.readbackAlgorithmsCount = vAlg.size;
    report.readbackFlashcardsCount = vFc.size;
    report.readbackUpdatesCount = vUpd.size;
    report.readbackLearnerQuestionsCount = vLearnerQ.size;

    const countPub = (docs: typeof vRec.docs) =>
      docs.filter((d) => (d.data() as { published?: boolean }).published === true).length;

    report.publishedItemsCount = countPub(vRec.docs) + countPub(vAlg.docs) + countPub(vFc.docs);
    report.seededAtIso = new Date().toISOString();
    report.state = 'verified';

    try {
      window.localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.evidenceSeedCheckpoint,
        JSON.stringify(report)
      );
    } catch {
      // ignore localStorage restrictions
    }

    return report;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Phase 6 Firestore seeding failed.';
    return {
      ...report,
      state: 'error',
      seededAtIso: new Date().toISOString(),
      errors: [...report.errors, msg],
    };
  }
}
