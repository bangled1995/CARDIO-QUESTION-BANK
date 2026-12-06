import fs from 'fs';
import path from 'path';
import { INITIAL_QUESTIONS } from '../src/data/questions';
import {
  EXPANSION_CURRICULUM_BUCKETS,
  isQuestionExamEligible,
  resolveExpansionBucketForTopic,
  type ExpansionBucketId,
  type Question,
  type QuestionDifficulty,
} from '../src/types/nephrology';
import { runClinicalQualityChecks } from '../src/utils/questionQualityControl';
import { compileOntologyUnits } from './curated-domains/ontologyCompiler';
import { type ClinicalEntityBlueprint, materializeEntityQuestions } from './curated-domains/sharedTypes';

import { GLOMERULAR_UNITS_PART1 } from './curated-domains/u01_glomerular_part1';
import { GLOMERULAR_UNITS_PART2 } from './curated-domains/u02_glomerular_part2';
import { GLOMERULAR_UNITS_PART3 } from './curated-domains/u02b_glomerular_part3';
import { AKI_UNITS_PART1 } from './curated-domains/u03_aki_part1';
import { AKI_UNITS_PART2 } from './curated-domains/u04_aki_part2';
import { CKD_UNITS_PART1 } from './curated-domains/u05_ckd_part1';
import { CKD_UNITS_PART2 } from './curated-domains/u06_ckd_part2';
import { HD_UNITS_PART1 } from './curated-domains/u07_hd_part1';
import { U08A_BLUEPRINTS } from './curated-domains/u08a_ckd_hd';
import { U08B_BLUEPRINTS } from './curated-domains/u08b_hd';
import { U09A_BLUEPRINTS } from './curated-domains/u09a_pd';
import { U09B_BLUEPRINTS } from './curated-domains/u09b_pd';
import { U09C_BLUEPRINTS } from './curated-domains/u09c_pd_supplement';
import { U10_BLUEPRINTS } from './curated-domains/u10_tx_part1';
import { U11_BLUEPRINTS } from './curated-domains/u11_tx_part2';
import { U12_BLUEPRINTS } from './curated-domains/u12_elec_part1';
import { U13_BLUEPRINTS } from './curated-domains/u13_elec_part2';
import { U14_BLUEPRINTS } from './curated-domains/u14_htn';
import { U15_BLUEPRINTS } from './curated-domains/u15_dkd';
import { U16A_BLUEPRINTS } from './curated-domains/u16a_hereditary';
import { U16B_BLUEPRINTS } from './curated-domains/u16b_hereditary';
import { U17A_BLUEPRINTS } from './curated-domains/u17a_tin_stones';
import { U17B_BLUEPRINTS } from './curated-domains/u17b_tin_stones';
import { U18A_BLUEPRINTS } from './curated-domains/u18a_preg_pharm';
import { U18B_BLUEPRINTS } from './curated-domains/u18b_preg_pharm';
import { U19_BLUEPRINTS } from './curated-domains/u19_path_trials';

function calibratedDifficulty(idx: number): QuestionDifficulty {
  const mod = idx % 10;
  if (mod === 0 || mod === 5) return 'Intermediate'; // 20%
  if (mod === 4 || mod === 9) return 'Expert / Consultant'; // 20%
  return 'Advanced'; // 60%
}

function selectBalancedQuestions(candidates: Question[], needed: number): Question[] {
  if (candidates.length < needed) {
    throw new Error(`Insufficient candidates: needed ${needed}, found ${candidates.length}`);
  }
  if (candidates.length === needed) return candidates;

  // Trim excess evenly across the array (so all disease entities stay represented!)
  const dropCount = candidates.length - needed;
  const dropIndices = new Set<number>();
  for (let k = 0; k < dropCount; k++) {
    // Pick from the tail of entities (facet 4 or spread evenly)
    const idx = Math.floor(((k + 0.5) * candidates.length) / dropCount);
    let cursor = Math.min(candidates.length - 1, Math.max(0, idx));
    while (dropIndices.has(cursor)) {
      cursor = (cursor + 1) % candidates.length;
    }
    dropIndices.add(cursor);
  }
  return candidates.filter((_, idx) => !dropIndices.has(idx));
}

function tokSet(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3)
  );
}

function jaccardFast(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  for (const x of small) if (large.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

function main(): void {
  const allBlueprints: ClinicalEntityBlueprint[] = [
    ...compileOntologyUnits(GLOMERULAR_UNITS_PART1),
    ...compileOntologyUnits(GLOMERULAR_UNITS_PART2),
    ...compileOntologyUnits(GLOMERULAR_UNITS_PART3),
    ...compileOntologyUnits(AKI_UNITS_PART1),
    ...compileOntologyUnits(AKI_UNITS_PART2),
    ...compileOntologyUnits(CKD_UNITS_PART1),
    ...compileOntologyUnits(CKD_UNITS_PART2),
    ...compileOntologyUnits(HD_UNITS_PART1),
    ...U08A_BLUEPRINTS,
    ...U08B_BLUEPRINTS,
    ...U09A_BLUEPRINTS,
    ...U09B_BLUEPRINTS,
    ...U09C_BLUEPRINTS,
    ...U10_BLUEPRINTS,
    ...U11_BLUEPRINTS,
    ...U12_BLUEPRINTS,
    ...U13_BLUEPRINTS,
    ...U14_BLUEPRINTS,
    ...U15_BLUEPRINTS,
    ...U16A_BLUEPRINTS,
    ...U16B_BLUEPRINTS,
    ...U17A_BLUEPRINTS,
    ...U17B_BLUEPRINTS,
    ...U18A_BLUEPRINTS,
    ...U18B_BLUEPRINTS,
    ...U19_BLUEPRINTS,
  ];

  // Ensure unique entityCode across all blueprints
  const seenCodes = new Set<string>();
  for (const bp of allBlueprints) {
    if (seenCodes.has(bp.entityCode)) {
      throw new Error(`Duplicate entityCode detected: ${bp.entityCode}`);
    }
    seenCodes.add(bp.entityCode);
  }

  const rawCurated = materializeEntityQuestions(allBlueprints, calibratedDifficulty, 0);
  console.log(`Materialized ${rawCurated.length} curated questions across ${allBlueprints.length} entities.`);

  // Check baseline exam-eligible counts per bucket
  const baseEligibleByBucket = new Map<ExpansionBucketId, number>();
  for (const b of EXPANSION_CURRICULUM_BUCKETS) baseEligibleByBucket.set(b.id, 0);
  for (const q of INITIAL_QUESTIONS) {
    if (!isQuestionExamEligible(q)) continue;
    const bid = resolveExpansionBucketForTopic(q.topic);
    baseEligibleByBucket.set(bid, (baseEligibleByBucket.get(bid) || 0) + 1);
  }

  // Group curated questions by resolved bucket (using resolveExpansionBucketForTopic to guarantee exact alignment with QuestionBankStore)
  const curatedByBucket = new Map<ExpansionBucketId, Question[]>();
  for (const b of EXPANSION_CURRICULUM_BUCKETS) curatedByBucket.set(b.id, []);
  for (const q of rawCurated) {
    const bid = resolveExpansionBucketForTopic(q.topic);
    curatedByBucket.get(bid)!.push(q);
  }

  const selectedCurated: Question[] = [];
  console.log('\nBucket Calibration:');
  for (const b of EXPANSION_CURRICULUM_BUCKETS) {
    const baseCount = baseEligibleByBucket.get(b.id) || 0;
    const needed = b.targetCount - baseCount;
    const pool = curatedByBucket.get(b.id) || [];
    const chosen = selectBalancedQuestions(pool, needed);
    selectedCurated.push(...chosen);
    console.log(
      `  - ${b.id.padEnd(36)} target=${String(b.targetCount).padStart(3)} | base=${String(baseCount).padStart(2)} | pool=${String(pool.length).padStart(3)} | selected=${String(chosen.length).padStart(3)} -> total=${baseCount + chosen.length}`
    );
  }

  // Fast global pairwise stem + option screening + full runClinicalQualityChecks against closest peers
  console.log(`\nRunning clinical QC & duplicate detection on ${selectedCurated.length} curated questions...`);
  const allCombined = [...INITIAL_QUESTIONS, ...selectedCurated];
  const stemSets = allCombined.map((q) => tokSet(q.stem));
  const optUnionSets = allCombined.map((q) => tokSet(q.options.join(' ')));
  const globalNearestById = new Map<string, Question[]>();
  for (let i = INITIAL_QUESTIONS.length; i < allCombined.length; i++) {
    const q = allCombined[i];
    const scored: { q: Question; score: number }[] = [];
    for (let j = 0; j < i; j++) {
      const sScore = jaccardFast(stemSets[i], stemSets[j]);
      const oScore = jaccardFast(optUnionSets[i], optUnionSets[j]);
      const combined = Math.max(sScore, oScore);
      if (combined >= 0.25 || j < 3) {
        scored.push({ q: allCombined[j], score: combined });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    globalNearestById.set(
      q.id,
      scored.slice(0, 6).map((x) => x.q)
    );
  }

  const checkedCurated: Question[] = [];
  const qcErrors: { id: string; errors: string[] }[] = [];
  const qcWarnings: { id: string; warnings: string[] }[] = [];

  for (const q of selectedCurated) {
    const peers = globalNearestById.get(q.id) || INITIAL_QUESTIONS;
    const qc = runClinicalQualityChecks(q, {
      existingQuestions: peers,
      verifiedEvidencePool: q.evidenceProvenance || [],
    });
    if (!qc.passed || qc.errors.length > 0) {
      qcErrors.push({ id: q.id, errors: qc.errors });
    }
    if (qc.warnings.length > 0) {
      qcWarnings.push({ id: q.id, warnings: qc.warnings });
    }
    checkedCurated.push({ ...q, qualityReport: qc });
  }

  console.log(`QC Complete: ${qcErrors.length} failed, ${qcWarnings.length} with warnings.`);
  if (qcErrors.length > 0) {
    console.error('\nQC ERRORS FOUND:');
    for (const e of qcErrors.slice(0, 30)) {
      console.error(`  [FAIL] ${e.id}: ${e.errors.join(' | ')}`);
    }
    process.exitCode = 1;
  }
  if (qcWarnings.length > 0) {
    console.warn('\nQC WARNINGS SAMPLE (first 30):');
    for (const w of qcWarnings.slice(0, 30)) {
      console.warn(`  [WARN] ${w.id}: ${w.warnings.join(' | ')}`);
    }
  }

  if (qcErrors.length === 0) {
    const serialized = JSON.stringify(checkedCurated, null, 2);
    const outDirs = [
      path.resolve(process.cwd(), 'data'),
      path.resolve(process.cwd(), 'server', 'data'),
    ];
    for (const outDir of outDirs) {
      if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
      const outPath = path.resolve(outDir, 'curated-eseneph-bank.json');
      fs.writeFileSync(outPath, serialized, 'utf8');
      console.log(`Wrote ${checkedCurated.length} QC-verified curated questions to ${outPath}`);
    }
  }
}

main();
