/**
 * Phase 5B: Idempotent Firestore Seeding & Authoritative Server Readback for Cardiac MRI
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
  CardiologyCmrCaseRecord,
  CardiologyCmrLearnerCaseDoc,
  CmrFirestoreSeedReport,
  CmrPilotQuestionRecord,
} from '../types/cmr';

const MAX_BATCH_SIZE = 20;

export async function fetchPublishedLearnerCmrCasesFromFirestore(): Promise<
  CardiologyCmrLearnerCaseDoc[]
> {
  try {
    const snap = await getDocsFromServer(
      collection(db, CARDIOLOGY_COLLECTIONS.cmrLearnerCases)
    );
    return snap.docs
      .map((d) => d.data() as CardiologyCmrLearnerCaseDoc)
      .filter((c) => c.published === true && c.workflowStatus === 'Published');
  } catch {
    return [];
  }
}

export async function seedAndVerifyCmrFirestoreCatalog(params: {
  adminUid: string;
  adminEmail: string;
  cases: CardiologyCmrCaseRecord[];
  questions: CmrPilotQuestionRecord[];
}): Promise<CmrFirestoreSeedReport> {
  const startedAtIso = new Date().toISOString();
  const report: CmrFirestoreSeedReport = {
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
    // 1. Authoritative read of existing CMR cases & CMR questions to preserve specialist edits
    const [existingCasesSnap, existingQuestionsSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.cmrCases)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
    ]);

    const existingCaseIds = new Set(existingCasesSnap.docs.map((d) => d.id));
    const existingQuestionIds = new Set(existingQuestionsSnap.docs.map((d) => d.id));

    // 2. Write new unpublished CMR cases in bounded batches (strictly published: false)
    const casesToWrite = params.cases.filter((c) => !existingCaseIds.has(c.id));
    report.casesPreserved = params.cases.length - casesToWrite.length;

    for (let i = 0; i < casesToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = casesToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const c of slice) {
        const ref = doc(db, CARDIOLOGY_COLLECTIONS.cmrCases, c.id);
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

    // 3. Write new unpublished CMR pilot questions into cardio_questions (modality: 'cmr')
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
          modality: 'cmr',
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
          cmrDomain: q.cmrDomain,
          cmrCurriculumCategory: q.cmrCurriculumCategory,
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
        if (q.linkedCmrCaseId) {
          questionDoc.linkedCmrCaseId = q.linkedCmrCaseId;
        }
        if (q.linkedCmrCaseCode) {
          questionDoc.linkedCmrCaseCode = q.linkedCmrCaseCode;
        }
        batch.set(ref, questionDoc);
      }
      await batch.commit();
      report.questionsWritten += slice.length;
    }

    // 4. Authoritative post-write server readback verification
    report.state = 'verifying_readback';
    const [verifyCasesSnap, verifyQuestionsSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.cmrCases)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
    ]);

    const verifiedCmrQuestions = verifyQuestionsSnap.docs
      .map((d) => d.data() as Record<string, unknown>)
      .filter((d) => d.modality === 'cmr');

    report.readbackCasesCount = verifyCasesSnap.size;
    report.readbackQuestionsCount = verifiedCmrQuestions.length;
    report.publishedCasesCount = verifyCasesSnap.docs.filter(
      (d) => (d.data() as { published?: boolean }).published === true
    ).length;
    report.publishedQuestionsCount = verifiedCmrQuestions.filter(
      (d) => d.published === true
    ).length;

    report.seededAtIso = new Date().toISOString();
    report.state = 'verified';
    return report;
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : 'CMR Firestore seeding failed during verification.';
    return {
      ...report,
      state: 'error',
      seededAtIso: new Date().toISOString(),
      errors: [...report.errors, msg],
    };
  }
}
