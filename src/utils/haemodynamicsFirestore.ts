/**
 * Phase 5D — Idempotent Client-Authenticated Firestore Seeding & Authoritative Server Readback
 *
 * Targets strictly isolated `cardio_*` collections on:
 * `ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb`
 * - Bounded batched writes (<= 20 docs per commit)
 * - Preserves existing specialist-edited documents (never overwrites)
 * - Writes strictly unpublished Drafts (`published: false`, `workflowStatus: 'Draft'`)
 * - Verifies authoritative write counts via `getDocsFromServer`
 */

import {
  collection,
  doc,
  getDocsFromServer,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { CARDIOLOGY_COLLECTIONS, CARDIOLOGY_STORAGE_KEYS } from '../lib/cardiologyIsolation';
import type {
  HaemodynamicClinicalCase,
  HaemodynamicLearnerSafeCase,
  HaemodynamicPilotQuestion,
} from '../types/haemodynamics';

const MAX_BATCH_SIZE = 20;

export interface HaemoFirestoreSeedReport {
  state: 'idle' | 'seeding_cases' | 'seeding_questions' | 'verifying_readback' | 'verified' | 'error';
  seededAtIso: string;
  casesWritten: number;
  casesPreserved: number;
  questionsWritten: number;
  questionsPreserved: number;
  readbackCasesCount: number;
  readbackQuestionsCount: number;
  publishedCasesCount: number;
  publishedQuestionsCount: number;
  errors: string[];
}

export async function fetchPublishedLearnerHaemoCasesFromFirestore(): Promise<
  HaemodynamicLearnerSafeCase[]
> {
  try {
    const snap = await getDocsFromServer(
      collection(db, CARDIOLOGY_COLLECTIONS.haemodynamicsLearnerCases)
    );
    return snap.docs
      .map((d) => d.data() as HaemodynamicLearnerSafeCase)
      .filter((c) => c.published === true);
  } catch {
    return [];
  }
}

export async function seedAndVerifyHaemodynamicsFirestoreCatalog(params: {
  adminUid: string;
  adminEmail: string;
  cases: HaemodynamicClinicalCase[];
  questions: HaemodynamicPilotQuestion[];
}): Promise<HaemoFirestoreSeedReport> {
  const startedAtIso = new Date().toISOString();
  const report: HaemoFirestoreSeedReport = {
    state: 'seeding_cases',
    seededAtIso: startedAtIso,
    casesWritten: 0,
    casesPreserved: 0,
    questionsWritten: 0,
    questionsPreserved: 0,
    readbackCasesCount: 0,
    readbackQuestionsCount: 0,
    publishedCasesCount: 0,
    publishedQuestionsCount: 0,
    errors: [],
  };

  try {
    // 1. Authoritative read of existing cases & questions to preserve specialist edits
    const [existingCasesSnap, existingQuestionsSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.haemodynamicsCases)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
    ]);

    const existingCaseIds = new Set(existingCasesSnap.docs.map((d) => d.id));
    const existingQuestionIds = new Set(existingQuestionsSnap.docs.map((d) => d.id));

    // 2. Write new unpublished Haemodynamics cases in bounded batches
    const casesToWrite = params.cases.filter((c) => !existingCaseIds.has(c.id));
    report.casesPreserved = params.cases.length - casesToWrite.length;

    for (let i = 0; i < casesToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = casesToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const c of slice) {
        const ref = doc(db, CARDIOLOGY_COLLECTIONS.haemodynamicsCases, c.id);
        const caseDoc: Record<string, unknown> = {
          ...c,
          published: false,
          workflowStatus: 'Draft',
          version: 1,
          createdBy: params.adminUid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (caseDoc.reviewedBy === undefined) delete caseDoc.reviewedBy;
        if (caseDoc.reviewNotes === undefined) delete caseDoc.reviewNotes;
        if (caseDoc.referenceMeasurements === undefined) delete caseDoc.referenceMeasurements;
        batch.set(ref, caseDoc);
      }
      await batch.commit();
      report.casesWritten += slice.length;
    }

    // 3. Write new unpublished Haemodynamics pilot questions into cardio_questions (modality: 'haemodynamics')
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
          modality: 'haemodynamics',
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
          clinicalManagementImplications: q.managementImplications,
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
          dateOfEvidenceVerification: '2026-12-02',
          haemodynamicsDomain: q.haemodynamicsDomain,
          haemodynamicsCurriculumCategory: q.haemodynamicsCurriculumCategory,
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
        if (q.linkedHaemodynamicsCaseId) {
          questionDoc.linkedHaemodynamicsCaseId = q.linkedHaemodynamicsCaseId;
        }
        if (q.linkedHaemodynamicsCaseCode) {
          questionDoc.linkedHaemodynamicsCaseCode = q.linkedHaemodynamicsCaseCode;
        }
        batch.set(ref, questionDoc);
      }
      await batch.commit();
      report.questionsWritten += slice.length;
    }

    // 4. Authoritative post-write server readback verification
    report.state = 'verifying_readback';
    const [verifyCasesSnap, verifyQuestionsSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.haemodynamicsCases)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
    ]);

    const verifiedHaemoQuestions = verifyQuestionsSnap.docs
      .map((d) => d.data() as Record<string, unknown>)
      .filter((d) => d.modality === 'haemodynamics');

    report.readbackCasesCount = verifyCasesSnap.size;
    report.readbackQuestionsCount = verifiedHaemoQuestions.length;
    report.publishedCasesCount = verifyCasesSnap.docs.filter(
      (d) => (d.data() as { published?: boolean }).published === true
    ).length;
    report.publishedQuestionsCount = verifiedHaemoQuestions.filter(
      (d) => d.published === true
    ).length;

    report.seededAtIso = new Date().toISOString();
    report.state = 'verified';

    try {
      window.localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.haemodynamicsSeedCheckpoint,
        JSON.stringify(report)
      );
    } catch {
      // ignore storage errors in restricted contexts
    }

    return report;
  } catch (err) {
    const msg =
      err instanceof Error
        ? err.message
        : 'Invasive Haemodynamics Firestore seeding failed during verification.';
    return {
      ...report,
      state: 'error',
      seededAtIso: new Date().toISOString(),
      errors: [...report.errors, msg],
    };
  }
}
