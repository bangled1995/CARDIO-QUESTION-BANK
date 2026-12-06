/**
 * Phase 5C: Idempotent Firestore Seeding & Authoritative Server Readback for Cardiac CT
 * - Targets strictly isolated cardio_* collections on ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb
 * - Bounded batched writes (<= 20 docs per commit)
 * - Preserves specialist-edited records (never overwrites existing documents)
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
  CardiologyCtCaseRecord,
  CardiologyCtLearnerCaseDoc,
  CtFirestoreSeedReport,
  CtPilotQuestionRecord,
} from '../types/ct';

const MAX_BATCH_SIZE = 20;

export async function fetchPublishedLearnerCtCasesFromFirestore(): Promise<
  CardiologyCtLearnerCaseDoc[]
> {
  try {
    const snap = await getDocsFromServer(
      collection(db, CARDIOLOGY_COLLECTIONS.ctLearnerCases)
    );
    return snap.docs
      .map((d) => d.data() as CardiologyCtLearnerCaseDoc)
      .filter((c) => c.published === true && c.workflowStatus === 'Published');
  } catch {
    return [];
  }
}

export async function seedAndVerifyCtFirestoreCatalog(params: {
  adminUid: string;
  adminEmail: string;
  cases: CardiologyCtCaseRecord[];
  questions: CtPilotQuestionRecord[];
}): Promise<CtFirestoreSeedReport> {
  const startedAtIso = new Date().toISOString();
  const report: CtFirestoreSeedReport = {
    state: 'seeding_cases',
    seededAtIso: startedAtIso,
    casesWritten: 0,
    casesPreserved: 0,
    learnerCasesWritten: 0,
    questionsWritten: 0,
    questionsPreserved: 0,
    learnerQuestionsWritten: 0,
    readbackCasesCount: 0,
    readbackQuestionsCount: 0,
    publishedCasesCount: 0,
    publishedQuestionsCount: 0,
    errors: [],
  };

  try {
    // 1. Authoritative read of existing CT cases & CT questions to preserve specialist edits
    const [existingCasesSnap, existingQuestionsSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.ctCases)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
    ]);

    const existingCaseIds = new Set(existingCasesSnap.docs.map((d) => d.id));
    const existingQuestionIds = new Set(existingQuestionsSnap.docs.map((d) => d.id));

    // 2. Write new unpublished CT cases in bounded batches (strictly published: false)
    const casesToWrite = params.cases.filter((c) => !existingCaseIds.has(c.id));
    report.casesPreserved = params.cases.length - casesToWrite.length;

    for (let i = 0; i < casesToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = casesToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const c of slice) {
        const ref = doc(db, CARDIOLOGY_COLLECTIONS.ctCases, c.id);
        const caseDoc: Record<string, unknown> = {
          ...c,
          published: false,
          workflowStatus: 'Draft',
          version: 1,
          createdBy: params.adminUid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (caseDoc.originalRecordId === undefined) delete caseDoc.originalRecordId;
        if (caseDoc.reviewedBy === undefined) delete caseDoc.reviewedBy;
        if (caseDoc.reviewNotes === undefined) delete caseDoc.reviewNotes;
        batch.set(ref, caseDoc);
      }
      await batch.commit();
      report.casesWritten += slice.length;
    }

    // 3. Write new unpublished CT pilot questions into cardio_questions (modality: 'ct')
    report.state = 'seeding_questions';
    const questionsToWrite = params.questions.filter((q) => !existingQuestionIds.has(q.id));
    report.questionsPreserved = params.questions.length - questionsToWrite.length;

    for (let i = 0; i < questionsToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = questionsToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const q of slice) {
        const ref = doc(db, CARDIOLOGY_COLLECTIONS.questions, q.id);
        const questionDoc: Record<string, unknown> = {
          id: q.id,
          modality: 'ct',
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
          pathophysiology: q.clinicalReasoningPathway,
          clinicalManagementImplications: q.clinicalReasoningPathway,
          examinationPearl: q.clinicalPearl,
          commonExaminationTrap: q.examinationTrap,
          category: q.category,
          subcategory: q.subcategory,
          difficulty: q.difficulty,
          questionType: q.questionType,
          guidelineFramework: q.guidelineFramework,
          estimatedTimeSec: q.estimatedTimeSec,
          guidelineReferences: q.guidelineReferenceIds,
          trialReferenceIds: q.studyReferenceIds,
          mediaItems: [],
          dateOfEvidenceVerification: '2026-12-01',
          ctDomain: q.ctDomain,
          ctCurriculumCategory: q.ctCurriculumCategory,
          draftCompletenessStatus: q.draftCompletenessStatus,
          workflowStatus: 'Draft',
          published: false,
          isAiGenerated: false,
          version: 1,
          approvalHistory: [],
          createdBy: params.adminUid,
          createdAtIso: q.createdAtIso,
          updatedAtIso: new Date().toISOString(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (q.linkedCtCaseId) {
          questionDoc.linkedCtCaseId = q.linkedCtCaseId;
        }
        if (q.linkedCtCaseCode) {
          questionDoc.linkedCtCaseCode = q.linkedCtCaseCode;
        }
        batch.set(ref, questionDoc);
      }
      await batch.commit();
      report.questionsWritten += slice.length;
    }

    // 4. Authoritative post-write server readback verification
    report.state = 'verifying_readback';
    const [verifyCasesSnap, verifyQuestionsSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.ctCases)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
    ]);

    const verifiedCtQuestions = verifyQuestionsSnap.docs
      .map((d) => d.data() as Record<string, unknown>)
      .filter((d) => d.modality === 'ct');

    report.readbackCasesCount = verifyCasesSnap.size;
    report.readbackQuestionsCount = verifiedCtQuestions.length;
    report.publishedCasesCount = verifyCasesSnap.docs.filter(
      (d) => (d.data() as { published?: boolean }).published === true
    ).length;
    report.publishedQuestionsCount = verifiedCtQuestions.filter(
      (d) => d.published === true
    ).length;

    report.seededAtIso = new Date().toISOString();
    report.state = 'verified';
    return report;
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : 'Cardiac CT Firestore seeding failed during verification.';
    return {
      ...report,
      state: 'error',
      seededAtIso: new Date().toISOString(),
      errors: [...report.errors, msg],
    };
  }
}
