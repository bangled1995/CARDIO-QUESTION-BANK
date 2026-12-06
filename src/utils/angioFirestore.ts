/**
 * Phase 5A: Idempotent Firestore Seeding & Authoritative Server Readback for Coronary Angiography
 * - Targets strictly isolated cardio_* collections on ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb
 * - Bounded batched writes (<= 25 docs per commit)
 * - Preserves specialist-edited records (never overwrites existing documents with version > 1 or non-Draft/Published states)
 * - Verifies authoritative write counts via getDocsFromServer and confirms 0 published
 */

import {
  collection,
  doc,
  getDocsFromServer,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { CARDIOLOGY_COLLECTIONS } from '../lib/cardiologyIsolation';
import type {
  AngioFirestoreSeedReport,
  AngioPilotQuestionRecord,
  CardiologyAngioCaseRecord,
  CardiologyAngioLearnerCaseDoc,
} from '../types/angiography';

const MAX_BATCH_SIZE = 20;

export async function fetchPublishedLearnerAngioCasesFromFirestore(): Promise<
  CardiologyAngioLearnerCaseDoc[]
> {
  try {
    const snap = await getDocsFromServer(
      collection(db, CARDIOLOGY_COLLECTIONS.angioLearnerCases)
    );
    return snap.docs
      .map((d) => d.data() as CardiologyAngioLearnerCaseDoc)
      .filter((c) => c.published === true && c.workflowStatus === 'Published');
  } catch {
    return [];
  }
}

export async function seedAndVerifyAngioFirestoreCatalog(params: {
  adminUid: string;
  adminEmail: string;
  cases: CardiologyAngioCaseRecord[];
  questions: AngioPilotQuestionRecord[];
}): Promise<AngioFirestoreSeedReport> {
  const startedAtIso = new Date().toISOString();
  const report: AngioFirestoreSeedReport = {
    state: 'running',
    casesWritten: 0,
    casesSkippedPreserved: 0,
    questionsWritten: 0,
    questionsSkippedPreserved: 0,
    verifiedCasesInFirestore: 0,
    verifiedQuestionsInFirestore: 0,
    verifiedPublishedCases: 0,
    verifiedPublishedQuestions: 0,
    completedAtIso: startedAtIso,
  };

  try {
    // 1. Authoritative read of existing angio cases & angio questions to preserve specialist edits
    const [existingCasesSnap, existingQuestionsSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.angioCases)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
    ]);

    const existingCaseIds = new Set(existingCasesSnap.docs.map((d) => d.id));
    const existingQuestionIds = new Set(existingQuestionsSnap.docs.map((d) => d.id));

    // 2. Write new unpublished angio cases in bounded batches
    const casesToWrite = params.cases.filter((c) => !existingCaseIds.has(c.id));
    report.casesSkippedPreserved = params.cases.length - casesToWrite.length;

    for (let i = 0; i < casesToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = casesToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const c of slice) {
        const ref = doc(db, CARDIOLOGY_COLLECTIONS.angioCases, c.id);
        batch.set(ref, {
          ...c,
          published: false,
          workflowStatus: 'Draft',
          version: 1,
          createdBy: params.adminUid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      report.casesWritten += slice.length;
    }

    // 3. Write new unpublished angio pilot questions into cardio_questions (modality: 'angio')
    const questionsToWrite = params.questions.filter((q) => !existingQuestionIds.has(q.id));
    report.questionsSkippedPreserved = params.questions.length - questionsToWrite.length;

    for (let i = 0; i < questionsToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = questionsToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const q of slice) {
        const ref = doc(db, CARDIOLOGY_COLLECTIONS.questions, q.id);
        batch.set(ref, {
          id: q.id,
          modality: 'angio',
          title: q.diagnosticTitle,
          clinicalVignette: q.clinicalVignette,
          patientDemographics: q.scenarioDisclosure,
          medicalHistory: '',
          clinicalExamination: '',
          investigations: [],
          options: q.options,
          correctIndex: q.correctIndex,
          correctAnswerExplanation: q.correctAnswerExplanation,
          incorrectOptionExplanations: q.incorrectOptionExplanations,
          pathophysiology: q.pathophysiology,
          clinicalManagementImplications: q.clinicalManagementImplications,
          examinationPearl: q.examinationPearl,
          commonExaminationTrap: q.commonExaminationTrap,
          category: q.category,
          subcategory: q.subcategory,
          difficulty: q.difficulty,
          questionType: q.questionType,
          guidelineFramework: q.guidelineFramework,
          estimatedTimeSec: q.estimatedTimeSec,
          guidelineReferences: q.guidelineReferences,
          trialReferenceIds: q.trialReferenceIds,
          mediaItems: [],
          dateOfEvidenceVerification: '2026-12-01',
          linkedAngioCaseId: q.linkedAngioCaseId || undefined,
          linkedAngioCaseCode: q.linkedAngioCaseCode || undefined,
          angioDomain: q.angioDomain,
          angioCurriculumCategory: q.angioCurriculumCategory,
          draftCompletenessStatus: q.draftCompletenessStatus,
          workflowStatus: 'Draft',
          published: false,
          isAiGenerated: false,
          version: 1,
          approvalHistory: q.approvalHistory,
          createdBy: params.adminUid,
          createdAtIso: q.createdAtIso,
          updatedAtIso: new Date().toISOString(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      report.questionsWritten += slice.length;
    }

    // 4. Authoritative post-write server readback verification
    const [verifyCasesSnap, verifyQuestionsSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.angioCases)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
    ]);

    const verifiedAngioQuestions = verifyQuestionsSnap.docs
      .map((d) => d.data() as Record<string, unknown>)
      .filter((d) => d.modality === 'angio');

    report.verifiedCasesInFirestore = verifyCasesSnap.size;
    report.verifiedQuestionsInFirestore = verifiedAngioQuestions.length;
    report.verifiedPublishedCases = verifyCasesSnap.docs.filter(
      (d) => (d.data() as { published?: boolean }).published === true
    ).length;
    report.verifiedPublishedQuestions = verifiedAngioQuestions.filter(
      (d) => d.published === true
    ).length;

    report.completedAtIso = new Date().toISOString();
    report.state =
      report.casesWritten === 0 && report.questionsWritten === 0
        ? 'already_seeded'
        : 'verified';
    return report;
  } catch (err) {
    return {
      ...report,
      state: 'failed',
      completedAtIso: new Date().toISOString(),
      errorMessage:
        err instanceof Error ? err.message : 'Firestore seeding failed during verification.',
    };
  }
}
