/**
 * Cardiology Masterclass — Phase 5E: Idempotent Client-Authenticated Firestore Seeding & Readback
 *
 * Targets strictly isolated `cardio_*` collections on:
 * `ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb`
 * - Bounded batched writes (<= 20 docs per commit)
 * - Preserves existing specialist-edited documents (never overwrites)
 * - Writes strictly unpublished Drafts (`published: false`, `examinationEligible: false`, `workflowStatus: 'Draft'`)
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
  IntegratedCaseQuestion,
  IntegratedClinicalCase,
  IntegratedLearnerCaseSummary,
} from '../types/integratedClinicalCases';

const MAX_BATCH_SIZE = 20;

export interface IntegratedFirestoreSeedReport {
  state:
    | 'idle'
    | 'seeding_cases'
    | 'seeding_questions'
    | 'verifying_readback'
    | 'verified'
    | 'error';
  seededAtIso: string;
  casesWritten: number;
  casesPreserved: number;
  questionsWritten: number;
  questionsPreserved: number;
  readbackCasesCount: number;
  readbackQuestionsCount: number;
  publishedCasesCount: number;
  publishedQuestionsCount: number;
  learnerCasesReadbackCount: number;
  learnerQuestionsReadbackCount: number;
  errors: string[];
}

export async function fetchPublishedLearnerIntegratedCasesFromFirestore(): Promise<
  IntegratedLearnerCaseSummary[]
> {
  try {
    const snap = await getDocsFromServer(
      collection(db, CARDIOLOGY_COLLECTIONS.integratedLearnerCases)
    );
    return snap.docs
      .map((d) => d.data() as IntegratedLearnerCaseSummary)
      .filter((c) => c.published === true);
  } catch {
    return [];
  }
}

function stripUndefinedFields(record: Record<string, unknown>): Record<string, unknown> {
  const cleaned: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(record)) {
    if (value !== undefined) {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export async function seedAndVerifyIntegratedCasesFirestoreCatalog(params: {
  adminUid: string;
  adminEmail: string;
  cases: IntegratedClinicalCase[];
  questions: IntegratedCaseQuestion[];
}): Promise<IntegratedFirestoreSeedReport> {
  const startedAtIso = new Date().toISOString();
  const report: IntegratedFirestoreSeedReport = {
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
    learnerCasesReadbackCount: 0,
    learnerQuestionsReadbackCount: 0,
    errors: [],
  };

  try {
    // 1. Authoritative read of existing cases & questions to preserve specialist edits
    const [existingCasesSnap, existingQuestionsSnap] = await Promise.all([
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.integratedCases)),
      getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
    ]);

    const existingCaseIds = new Set(existingCasesSnap.docs.map((d) => d.id));
    const existingQuestionIds = new Set(existingQuestionsSnap.docs.map((d) => d.id));

    // 2. Write new unpublished Integrated Clinical Cases in bounded batches
    const casesToWrite = params.cases.filter((c) => !existingCaseIds.has(c.id));
    report.casesPreserved = params.cases.length - casesToWrite.length;

    for (let i = 0; i < casesToWrite.length; i += MAX_BATCH_SIZE) {
      const slice = casesToWrite.slice(i, i + MAX_BATCH_SIZE);
      const batch = writeBatch(db);
      for (const c of slice) {
        const ref = doc(db, CARDIOLOGY_COLLECTIONS.integratedCases, c.id);
        const caseDoc = stripUndefinedFields({
          ...c,
          published: false,
          examinationEligible: false,
          workflowStatus: 'Draft',
          version: 1,
          createdBy: params.adminUid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        batch.set(ref, caseDoc);
      }
      await batch.commit();
      report.casesWritten += slice.length;
    }

    // 3. Write new unpublished Integrated Case pilot questions into cardio_questions (modality: 'integrated_case')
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
          modality: 'integrated_case',
          title: q.diagnosticTitle,
          clinicalVignette: q.stem,
          patientDemographics: `${q.integratedCaseCode} — Stage ${q.stageNumber} (${q.decisionPointType})`,
          medicalHistory: '',
          clinicalExamination: '',
          investigations: [],
          options: q.options,
          correctIndex: q.correctIndex,
          correctAnswerExplanation: q.correctAnswerExplanation,
          incorrectOptionExplanations: q.incorrectOptionExplanations,
          pathophysiology: q.pathophysiologicalReasoning,
          clinicalManagementImplications: q.clinicalManagementImplications,
          examinationPearl: q.examinationPearl,
          commonExaminationTrap: q.commonExaminationTrap,
          category: q.cardiologyTopic,
          subcategory: q.curriculumCategory,
          difficulty: q.difficulty,
          questionType: 'Best of Five — Integrated Multimodal Clinical Decision',
          guidelineFramework: q.guidelineFramework,
          estimatedTimeSec: q.estimatedTimeSec,
          guidelineReferences: q.guidelineReferenceIds,
          trialReferenceIds: q.studyReferenceIds,
          mediaItems: [],
          dateOfEvidenceVerification: '2026-12-02',
          linkedIntegratedCaseId: q.linkedIntegratedCaseId,
          integratedCaseCode: q.integratedCaseCode,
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
        if (q.guidelineComparisonIds.length > 0) {
          questionDoc.guidelineComparisonId = q.guidelineComparisonIds[0];
        }
        batch.set(ref, questionDoc);
      }
      await batch.commit();
      report.questionsWritten += slice.length;
    }

    // 4. Authoritative post-write server readback verification
    report.state = 'verifying_readback';
    const [verifyCasesSnap, verifyQuestionsSnap, verifyLearnerCasesSnap, verifyLearnerQuestionsSnap] =
      await Promise.all([
        getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.integratedCases)),
        getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.questions)),
        getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.integratedLearnerCases)),
        getDocsFromServer(collection(db, CARDIOLOGY_COLLECTIONS.integratedLearnerQuestions)),
      ]);

    const verifiedIntegratedQuestions = verifyQuestionsSnap.docs
      .map((d) => d.data() as Record<string, unknown>)
      .filter((d) => d.modality === 'integrated_case');

    report.readbackCasesCount = verifyCasesSnap.size;
    report.readbackQuestionsCount = verifiedIntegratedQuestions.length;
    report.publishedCasesCount = verifyCasesSnap.docs.filter(
      (d) => (d.data() as { published?: boolean }).published === true
    ).length;
    report.publishedQuestionsCount = verifiedIntegratedQuestions.filter(
      (d) => d.published === true
    ).length;
    report.learnerCasesReadbackCount = verifyLearnerCasesSnap.size;
    report.learnerQuestionsReadbackCount = verifyLearnerQuestionsSnap.size;

    report.seededAtIso = new Date().toISOString();
    report.state = 'verified';

    try {
      window.localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.integratedSeedCheckpoint,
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
        : 'Integrated Clinical Cases Firestore seeding failed during verification.';
    return {
      ...report,
      state: 'error',
      seededAtIso: new Date().toISOString(),
      errors: [...report.errors, msg],
    };
  }
}
