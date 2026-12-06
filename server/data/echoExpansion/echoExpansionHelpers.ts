import type {
  CardiologyGuidelineFramework,
  CardiologyInvestigationValue,
  CardiologyQuestionDifficulty,
  CardiologyQuestionType,
  CardiologyTopic,
} from '../../../src/types/cardiology.ts';
import type {
  CardiologyEchoQuestionRecord,
  EchoCurriculumCategory200,
  EchoQuestionDomain,
} from '../../../src/types/echoQuestions.ts';
import { buildEchoPilotQuestionRecord } from '../echoPilotQuestionHelpers.ts';

export interface EchoExpansionCompactInput {
  num: number; // 1..140 -> ECHO-EXP-001..140
  echoDomain: Exclude<EchoQuestionDomain, 'constructed_haemodynamic_calculation'>;
  echoCurriculumCategory: EchoCurriculumCategory200;
  linkedEchoCaseId?: string;
  title: string;
  category: CardiologyTopic | string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty | 'Specialist';
  questionType: CardiologyQuestionType | string;
  guidelineFramework: CardiologyGuidelineFramework | 'ASE/EACVI' | 'AHA/ACC';
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  investigations: CardiologyInvestigationValue[];
  clinicalVignette: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  optionExplanations: [string, string, string, string, string];
  correctAnswerExplanation: string;
  pathophysiology: string;
  diagnosticReasoningPathway: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineComparisonNotes: string;
  limitationsOfSingleViewOrData: string;
  guidelineIds: string[];
  trialReferenceIds?: string[];
}

function normalizeEchoDifficulty(d: CardiologyQuestionDifficulty | 'Specialist'): CardiologyQuestionDifficulty {
  return d === 'Specialist' ? 'Specialist / Board Examination' : d;
}

function normalizeEchoFramework(
  fw: CardiologyGuidelineFramework | 'ASE/EACVI' | 'AHA/ACC',
): CardiologyGuidelineFramework {
  if (fw === 'ASE/EACVI') return 'International / General';
  if (fw === 'AHA/ACC') return 'ACC/AHA';
  return fw;
}

const ECHO_TOPIC_ALIAS: Record<string, CardiologyTopic> = {
  'Pericardial disease': 'Pericardial diseases and myocarditis',
  'Congenital heart disease': 'Adult congenital heart disease',
  'Aortic disease': 'Aortic and peripheral vascular diseases',
  'Cardiac tumours and masses': 'Echocardiography principles',
  'Arrhythmias and electrophysiology': 'Arrhythmias',
};

function normalizeEchoTopic(topic: string): CardiologyTopic {
  return (ECHO_TOPIC_ALIAS[topic] ?? topic) as CardiologyTopic;
}

const ECHO_QTYPE_ALIAS: Record<string, CardiologyQuestionType> = {
  'Management and clinical decision-making': 'Most appropriate definitive treatment',
  'Emergency and acute management': 'Most appropriate immediate management',
  'Diagnostic interpretation': 'Echocardiography interpretation',
  'Pathophysiology and mechanism': 'Investigation interpretation',
  'Most appropriate diagnostic test': 'Most appropriate next investigation',
  'Diagnostic imaging and workup': 'Most appropriate next investigation',
  'Clinical trial evidence': 'Landmark trial interpretation',
};

function normalizeEchoQuestionType(qt: string): CardiologyQuestionType {
  return (ECHO_QTYPE_ALIAS[qt] ?? qt) as CardiologyQuestionType;
}

export function buildEchoExpansionQuestion(input: EchoExpansionCompactInput): CardiologyEchoQuestionRecord {
  const padded = String(input.num).padStart(3, '0');
  const difficulty = normalizeEchoDifficulty(input.difficulty);
  return buildEchoPilotQuestionRecord({
    id: `cardio_echo_exp_${padded}`,
    learnerSafeCode: `ECHO-EXP-${padded}`,
    echoDomain: input.echoDomain,
    echoCurriculumCategory: input.echoCurriculumCategory,
    title: input.title,
    linkedEchoCaseId: input.linkedEchoCaseId,
    requiresVisualFrameVerification: false,
    draftCompletenessStatus: 'complete_draft',
    category: normalizeEchoTopic(input.category),
    subcategory: input.subcategory,
    difficulty,
    questionType: normalizeEchoQuestionType(input.questionType),
    guidelineFramework: normalizeEchoFramework(input.guidelineFramework),
    estimatedTimeSec: difficulty === 'Specialist / Board Examination' ? 115 : difficulty === 'Advanced' ? 95 : 75,
    patientDemographics: input.patientDemographics,
    medicalHistory: input.medicalHistory,
    clinicalExamination: input.clinicalExamination,
    investigations: input.investigations,
    clinicalVignette: input.clinicalVignette,
    options: input.options,
    correctIndex: input.correctIndex,
    optionExplanations: input.optionExplanations,
    correctAnswerExplanation: input.correctAnswerExplanation,
    pathophysiology: input.pathophysiology,
    diagnosticReasoningPathway: input.diagnosticReasoningPathway,
    clinicalManagementImplications: input.clinicalManagementImplications,
    examinationPearl: input.examinationPearl,
    commonExaminationTrap: input.commonExaminationTrap,
    guidelineComparisonNotes: input.guidelineComparisonNotes,
    limitationsOfSingleViewOrData: input.limitationsOfSingleViewOrData,
    guidelineIds: input.guidelineIds,
    trialReferenceIds: input.trialReferenceIds,
  });
}

export function rotateEchoOptions(
  question: CardiologyEchoQuestionRecord,
  targetCorrectIndex: 0 | 1 | 2 | 3 | 4,
): CardiologyEchoQuestionRecord {
  const current = question.correctIndex;
  if (current === targetCorrectIndex) return question;
  const shift = (targetCorrectIndex - current + 5) % 5;
  const newOptions: [string, string, string, string, string] = [
    question.options[(0 - shift + 5) % 5],
    question.options[(1 - shift + 5) % 5],
    question.options[(2 - shift + 5) % 5],
    question.options[(3 - shift + 5) % 5],
    question.options[(4 - shift + 5) % 5],
  ];
  const newOptionExps: [string, string, string, string, string] = [
    question.optionExplanations[(0 - shift + 5) % 5],
    question.optionExplanations[(1 - shift + 5) % 5],
    question.optionExplanations[(2 - shift + 5) % 5],
    question.optionExplanations[(3 - shift + 5) % 5],
    question.optionExplanations[(4 - shift + 5) % 5],
  ];
  return {
    ...question,
    options: newOptions,
    correctIndex: targetCorrectIndex,
    optionExplanations: newOptionExps,
    incorrectOptionExplanations: {
      '0': newOptionExps[0],
      '1': newOptionExps[1],
      '2': newOptionExps[2],
      '3': newOptionExps[3],
      '4': newOptionExps[4],
    },
  };
}

export function balanceEchoAnswerIndices(
  questions: CardiologyEchoQuestionRecord[],
): CardiologyEchoQuestionRecord[] {
  const targetPerSlot = Math.floor(questions.length / 5);
  const counts = [0, 0, 0, 0, 0];
  for (const q of questions) counts[q.correctIndex] += 1;
  const result = [...questions];
  for (let i = 0; i < result.length; i += 1) {
    const cur = result[i].correctIndex;
    if (counts[cur] > targetPerSlot) {
      const underIdx = counts.findIndex((c) => c < targetPerSlot);
      if (underIdx !== -1) {
        result[i] = rotateEchoOptions(result[i], underIdx as 0 | 1 | 2 | 3 | 4);
        counts[cur] -= 1;
        counts[underIdx] += 1;
      }
    }
  }
  return result;
}
