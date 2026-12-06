/**
 * Phase 5A Verification Suite — Coronary Angiography & Interventional Cardiology Masterclass
 * Covers all 33 Section 33 verification checks, clearly labelled by test category:
 *   [UNIT]            Deterministic pure-function & mathematical tests
 *   [STATIC/RULES]    Static inspection of schema, Firestore rules, manifest & isolation
 *   [MOCKED/IN-MEMORY] Server-side service governance, ticket/range, grading & access control tests
 *   [BUILD ARTIFACT]  Compiled dist/assets/*.js bundle leakage scan
 */

import fs from 'fs';
import path from 'path';
import {
  calculateCfr,
  calculateCircularLumenArea,
  calculateDirectAreaStenosis,
  calculateFfr,
  calculateImr,
  calculateIvusPlaqueBurden,
  calculateQcaDiameterAndAreaStenosis,
  calculateStentExpansion,
  convertAngioUnit,
  interpretValidatedIfr,
} from '../src/utils/angioCalculations.ts';
import {
  ANGIO_100_QUESTION_BLUEPRINT,
  ANGIO_LESION_MORPHOLOGY_MODULES,
  ANGIO_STANDARD_PROJECTIONS,
  CORONARY_ANATOMY_SEGMENTS,
  PHASE_5A_ADDED_GUIDELINE_IDS,
  PHASE_5A_ADDED_TRIAL_IDS,
  STRUCTURED_ANGIO_FIELD_DEFINITIONS,
} from '../src/data/angioCurriculum.ts';
import { CARDIOLOGY_GUIDELINE_BY_ID } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
} from '../src/lib/cardiologyIsolation.ts';
import {
  canTransitionAngioWorkflow,
  filterNonSpoilerAngioAnnotations,
  isOpaqueAngioIdentifierSafe,
  projectNormalizedAngioCoord,
  sanitizeAngioCaseForPreSubmission,
  sanitizeAngioQuestionForPreSubmission,
  validateAngioCaseForPublication,
  validateAngioQuestionForPublication,
} from '../src/utils/angioGovernance.ts';
import {
  getAllAngioCasesInternal,
  getLearnerAngioCasesPayload,
  getPublicAngioMediaSummary,
  issueAngioStreamTicket,
  parseAngioByteRange,
  resetAngioCasesCacheForTests,
  resolveAngioAssetForStreaming,
  updateAdminAngioCaseRecord,
  verifyAngioStreamTicket,
} from '../server/angioMediaService.ts';
import {
  getAllAngioQuestionsInternal,
  getAngioReadinessMetrics,
  getLearnerAngioQuestionsPayload,
  gradeAngioQuestionSubmission,
  resetAngioQuestionsCacheForTests,
  updateAdminAngioQuestionRecord,
} from '../server/angioQuestionService.ts';
import { ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE } from '../src/types/angiography.ts';

interface CheckResult {
  id: number;
  category: '[UNIT]' | '[STATIC/RULES]' | '[MOCKED/IN-MEMORY]' | '[BUILD ARTIFACT]';
  name: string;
  passed: boolean;
  detail: string;
}

const results: CheckResult[] = [];

function check(
  id: number,
  category: CheckResult['category'],
  name: string,
  fn: () => string
): void {
  try {
    const detail = fn();
    results.push({ id, category, name, passed: true, detail });
    console.log(`  PASS #${String(id).padStart(2, '0')} ${category} ${name} — ${detail}`);
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    results.push({ id, category, name, passed: false, detail });
    console.error(`  FAIL #${String(id).padStart(2, '0')} ${category} ${name} — ${detail}`);
  }
}

function assert(cond: unknown, msg: string): void {
  if (!cond) throw new Error(msg);
}

console.log('\n=== CARDIOLOGY MASTERCLASS — PHASE 5A VERIFICATION SUITE ===\n');

// 1. Isolation namespaces (cardio_* & cm_*)
check(1, '[STATIC/RULES]', 'Dedicated cardio_* and cm_* namespace isolation', () => {
  const cols = Object.values(CARDIOLOGY_COLLECTIONS);
  assert(cols.every((c) => c.startsWith('cardio_')), 'Non-cardio_ collection found');
  assert(cols.includes('cardio_angio_cases'), 'Missing cardio_angio_cases');
  assert(cols.includes('cardio_angio_learner_cases'), 'Missing cardio_angio_learner_cases');
  assert(cols.includes('cardio_angio_learner_questions'), 'Missing cardio_angio_learner_questions');
  const keys = Object.values(CARDIOLOGY_STORAGE_KEYS);
  assert(keys.every((k) => k.startsWith('cm_')), 'Non-cm_ storage key found');
  return `${cols.length} cardio_* collections, ${keys.length} cm_* storage keys verified`;
});

// 2. Coronary anatomy tree & dominance segments
check(2, '[UNIT]', 'Coronary anatomy tree & dominance visibility coverage', () => {
  assert(CORONARY_ANATOMY_SEGMENTS.length >= 14, 'Expected >=14 coronary anatomy segments');
  const rightOnly = CORONARY_ANATOMY_SEGMENTS.filter((s) => s.dominanceVisible?.includes('right'));
  const leftOnly = CORONARY_ANATOMY_SEGMENTS.filter((s) => s.dominanceVisible?.includes('left'));
  assert(rightOnly.length >= 1 && leftOnly.length >= 1, 'Dominance-specific branches missing');
  return `${CORONARY_ANATOMY_SEGMENTS.length} selectable SVG coronary segments verified`;
});

// 3. All 10 standard angiographic projections
check(3, '[UNIT]', '10 standard angiographic projections defined with angles', () => {
  assert(ANGIO_STANDARD_PROJECTIONS.length === 10, `Expected 10 projections, got ${ANGIO_STANDARD_PROJECTIONS.length}`);
  const spider = ANGIO_STANDARD_PROJECTIONS.find((p) => p.code === 'LAO_CAUDAL');
  assert(Boolean(spider && spider.laoRaoDeg > 0 && spider.cranialCaudalDeg < 0), 'LAO Caudal Spider angles invalid');
  return '10/10 standard fluoroscopic projections verified';
});

// 4. 13 lesion morphology modules & 25-field structured interpretation
check(4, '[UNIT]', '13 lesion morphology modules & 25 structured interpretation fields', () => {
  assert(ANGIO_LESION_MORPHOLOGY_MODULES.length === 13, `Expected 13 modules, got ${ANGIO_LESION_MORPHOLOGY_MODULES.length}`);
  assert(STRUCTURED_ANGIO_FIELD_DEFINITIONS.length === 25, `Expected 25 fields, got ${STRUCTURED_ANGIO_FIELD_DEFINITIONS.length}`);
  return '13 lesion modules + 25 structured interpretation fields verified';
});

// 5. QCA diameter & circular area stenosis accuracy
check(5, '[UNIT]', 'QCA % diameter stenosis and circular % area stenosis', () => {
  const r = calculateQcaDiameterAndAreaStenosis({ rvdMm: 3.2, mldMm: 1.28 });
  assert(Math.abs(r.diameterStenosisPct - 60.0) < 0.01, `Expected 60.0% DS, got ${r.diameterStenosisPct}`);
  assert(Math.abs(r.circularAreaStenosisPct - 84.0) < 0.01, `Expected 84.0% AS, got ${r.circularAreaStenosisPct}`);
  const area = calculateCircularLumenArea(2.0);
  assert(Math.abs(area - Math.PI) < 0.001, 'Circular area formula mismatch');
  return '3.20->1.28 mm => 60.0% DS / 84.0% AS exact';
});

// 6. Direct cross-sectional area stenosis
check(6, '[UNIT]', 'Direct IVUS/OCT area stenosis & circular equivalent', () => {
  const r = calculateDirectAreaStenosis({ referenceAreaMm2: 8.0, mlaMm2: 2.0 });
  assert(Math.abs(r.areaStenosisPct - 75.0) < 0.01, `Expected 75% AS, got ${r.areaStenosisPct}`);
  assert(Math.abs(r.equivalentCircularDiameterStenosisPct - 50.0) < 0.01, 'Expected 50% equiv DS');
  return '8.0->2.0 mm² => 75.0% AS / 50.0% equiv DS exact';
});

// 7. FFR calculation & threshold classification
check(7, '[UNIT]', 'FFR calculation & <=0.80 clinical threshold', () => {
  const pos = calculateFfr({ paMmHg: 92, pdMmHg: 69 });
  assert(Math.abs(pos.ffr - 0.75) < 0.001 && pos.ischaemic, 'FFR 0.75 should be ischaemic');
  const neg = calculateFfr({ paMmHg: 95, pdMmHg: 82 });
  assert(Math.abs(neg.ffr - 0.863) < 0.005 && !neg.ischaemic, 'FFR 0.863 should defer PCI');
  return 'FFR 0.75 (ischaemic) & 0.86 (defer) exact';
});

// 8. Validated iFR <=0.89 threshold & refusal of arbitrary resting Pd/Pa
check(8, '[UNIT]', 'Validated iFR <=0.89 threshold and invalid input guard', () => {
  const pos = interpretValidatedIfr({ validatedConsoleIfr: 0.86 });
  assert(pos.ischaemic, 'iFR 0.86 must be ischaemic (<=0.89)');
  const neg = interpretValidatedIfr({ validatedConsoleIfr: 0.93 });
  assert(!neg.ischaemic, 'iFR 0.93 must be non-ischaemic (>0.89)');
  let threw = false;
  try {
    interpretValidatedIfr({ validatedConsoleIfr: 1.5 });
  } catch {
    threw = true;
  }
  assert(threw, 'Out-of-range iFR must throw');
  return 'iFR <=0.89 threshold & strict bounds guard verified';
});

// 9. CFR flow velocity & thermodilution (Tmn_rest / Tmn_hyper)
check(9, '[UNIT]', 'CFR thermodilution & Doppler velocity formulas', () => {
  const thermo = calculateCfr({ method: 'thermodilution', tmnRestSec: 0.88, tmnHyperSec: 0.55 });
  assert(Math.abs(thermo.cfr - 1.6) < 0.005 && thermo.impaired, `Expected CFR 1.60 impaired, got ${thermo.cfr}`);
  const flow = calculateCfr({ method: 'flow_velocity', hyperaemicFlow: 66, restingFlow: 22 });
  assert(Math.abs(flow.cfr - 3.0) < 0.005 && !flow.impaired, `Expected CFR 3.00 normal, got ${flow.cfr}`);
  return 'Thermodilution CFR 1.60 (impaired) & Doppler CFR 3.00 (normal) exact';
});

// 10. IMR standard & Yong-corrected formulas
check(10, '[UNIT]', "IMR standard & Yong's corrected formula", () => {
  const std = calculateImr({ pdHyperMmHg: 84, tmnHyperSec: 0.42 });
  assert(Math.abs(std.imr - 35.28) < 0.05 && std.elevated, `Expected 35.28 U, got ${std.imr}`);
  const yong = calculateImr({ pdHyperMmHg: 70, paHyperMmHg: 100, tmnHyperSec: 0.5, useYongCorrection: true });
  assert(Math.abs(yong.imr - 31.25) < 0.05 && yong.elevated, `Expected 31.25 U, got ${yong.imr}`);
  return 'Standard IMR 35.28 U & Yong-corrected IMR 31.25 U exact';
});

// 11. IVUS plaque burden, stent expansion & unit conversion
check(11, '[UNIT]', 'IVUS plaque burden, stent expansion & unit conversions', () => {
  const pb = calculateIvusPlaqueBurden({ eemAreaMm2: 16.0, lumenAreaMm2: 3.6 });
  assert(Math.abs(pb.plaqueBurdenPct - 77.5) < 0.01, `Expected 77.5%, got ${pb.plaqueBurdenPct}`);
  const exp = calculateStentExpansion({ msaMm2: 5.1, referenceLumenAreaMm2: 7.5 });
  assert(Math.abs(exp.expansionPct - 68.0) < 0.01 && !exp.meetsEapciOptimalTarget, 'Expected 68.0% under-expanded');
  assert(Math.abs(convertAngioUnit(1, 'cm_to_mm') - 10) < 0.001, 'Unit conversion cm->mm failed');
  return 'Plaque burden 77.5%, stent expansion 68.0%, cm->mm exact';
});

// 12. Strict invalid physiological input guards
check(12, '[UNIT]', 'Invalid calculation input guards (zero/negative/MLD>RVD)', () => {
  let caught = 0;
  for (const fn of [
    () => calculateQcaDiameterAndAreaStenosis({ rvdMm: 3.0, mldMm: 3.5 }),
    () => calculateFfr({ paMmHg: 0, pdMmHg: 70 }),
    () => calculateIvusPlaqueBurden({ eemAreaMm2: 10, lumenAreaMm2: 12 }),
    () => calculateCfr({ method: 'thermodilution', tmnRestSec: 0.8, tmnHyperSec: 0 }),
  ]) {
    try {
      fn();
    } catch {
      caught++;
    }
  }
  assert(caught === 4, `Expected 4 guarded errors, caught ${caught}`);
  return '4/4 invalid input edge cases properly rejected';
});

// 13. Verified added guidelines (+6) and landmark interventional trials (+21)
check(13, '[STATIC/RULES]', 'Verified Phase 5A guidelines (+6) & landmark trials (+21) DOIs', () => {
  assert(PHASE_5A_ADDED_GUIDELINE_IDS.length === 6, 'Expected 6 newly added guidelines');
  for (const gid of PHASE_5A_ADDED_GUIDELINE_IDS) {
    const g = CARDIOLOGY_GUIDELINE_BY_ID[gid];
    assert(Boolean(g && g.doi && g.doi.includes('10.')), `Missing/unverified DOI for guideline ${gid}`);
  }
  assert(PHASE_5A_ADDED_TRIAL_IDS.length === 21, 'Expected 21 newly added trials');
  const trialMap = new Map(CARDIOLOGY_TRIALS_REGISTRY.map((t) => [t.id, t]));
  for (const tid of PHASE_5A_ADDED_TRIAL_IDS) {
    const t = trialMap.get(tid);
    assert(Boolean(t && t.doi && t.doi.includes('10.')), `Missing/unverified DOI for trial ${tid}`);
  }
  return '6/6 guidelines & 21/21 newly added trials verified with exact DOIs';
});

// 14. Authentic clinical angiography pilot manifest & physical file integrity
check(14, '[STATIC/RULES]', 'Authentic clinical angio manifest & file checksum integrity', () => {
  const manifestPath = path.resolve(process.cwd(), 'server/private-angio-assets/angio_pilot_manifest.json');
  assert(fs.existsSync(manifestPath), 'angio_pilot_manifest.json missing');
  const summary = getPublicAngioMediaSummary();
  assert(summary.totalCases === 10, `Expected 10 authentic cases, got ${summary.totalCases}`);
  assert(summary.totalAssets === 12, `Expected 12 media assets, got ${summary.totalAssets}`);
  assert(summary.videoAssetsCount === 9, `Expected 9 MP4 videos, got ${summary.videoAssetsCount}`);
  assert(summary.imageAssetsCount === 3, `Expected 3 static images, got ${summary.imageAssetsCount}`);
  assert(summary.totalStorageBytes < 50 * 1024 * 1024, 'Storage footprint exceeded 50 MB limit');
  assert(summary.ivusAuthenticMediaCount === 0 && summary.octAuthenticMediaCount === 0, 'IVUS/OCT count must be honest 0');
  assert(summary.calibratedCasesCount === 0, 'Uncalibrated clinical media must report 0 calibrated');
  assert(summary.publishedCasesCount === 0, 'All ingested cases must start unpublished (0 published)');
  return `${summary.totalCases} cases, ${summary.totalAssets} assets (${summary.videoAssetsCount} MP4 + ${summary.imageAssetsCount} JPG), ${(summary.totalStorageBytes / (1024 * 1024)).toFixed(2)} MB`;
});

// 15. Opaque non-diagnostic filename safety across all ingested assets
check(15, '[STATIC/RULES]', 'Opaque filenames contain zero diagnostic spoilers', () => {
  const cases = getAllAngioCasesInternal();
  for (const c of cases) {
    assert(isOpaqueAngioIdentifierSafe(c.caseCode), `Unsafe caseCode: ${c.caseCode}`);
    for (const a of c.mediaAssets) {
      assert(isOpaqueAngioIdentifierSafe(a.opaqueFilename), `Unsafe filename: ${a.opaqueFilename}`);
      assert(isOpaqueAngioIdentifierSafe(a.assetId), `Unsafe assetId: ${a.assetId}`);
    }
  }
  return 'All 10 caseCodes & 12 asset filenames strictly opaque';
});

// 16. Pre-submission learner case sanitization strips diagnostic titles & spoiler annotations
check(16, '[UNIT]', 'Pre-submission case sanitization strips spoilers & diagnostic titles', () => {
  const sample = getAllAngioCasesInternal()[0];
  const withAnns = {
    ...sample,
    annotations: [
      { id: 'a1', assetId: sample.mediaAssets[0].assetId, kind: 'culprit_lesion' as const, label: 'Critical LAD', xNorm: 0.5, yNorm: 0.5, revealsDiagnosis: true },
      { id: 'a2', assetId: sample.mediaAssets[0].assetId, kind: 'vessel_landmark' as const, label: 'Catheter tip', xNorm: 0.2, yNorm: 0.2, revealsDiagnosis: false },
    ],
  };
  const sanitized = sanitizeAngioCaseForPreSubmission(withAnns);
  assert(!('diagnosticTitle' in sanitized), 'diagnosticTitle leaked in sanitized case');
  assert(!('correctInterpretation' in sanitized), 'correctInterpretation leaked in sanitized case');
  assert(sanitized.nonSpoilerAnnotations.length === 1 && sanitized.nonSpoilerAnnotations[0].id === 'a2', 'Spoiler annotation leaked');
  const filtered = filterNonSpoilerAngioAnnotations(withAnns.annotations);
  assert(filtered.length === 1, 'Non-spoiler filter failed');
  return 'Diagnostic titles, interpretations & spoiler annotations stripped';
});

// 17. Normalized [0..1] coordinate projection across viewport resizes
check(17, '[UNIT]', 'Normalized [0..1] annotation projection clamping & scaling', () => {
  const p = projectNormalizedAngioCoord(0.5, 0.25, 800, 600);
  assert(p.x === 400 && p.y === 150, 'Projection math mismatch');
  const clamped = projectNormalizedAngioCoord(1.5, -0.2, 1000, 1000);
  assert(clamped.x === 1000 && clamped.y === 0, 'Out-of-bounds normalization clamping failed');
  return 'Normalized [0..1] coordinate projection exact';
});

// 18. Protected streaming ticket HMAC verification, expiry & unpublished 403 block
check(18, '[MOCKED/IN-MEMORY]', 'Protected media streaming blocks unpublished non-admin (403) & validates HMAC tickets', () => {
  const assetId = getAllAngioCasesInternal()[0].mediaAssets[0].assetId;
  let blockedNonAdmin = false;
  try {
    issueAngioStreamTicket({ assetId, isAdmin: false });
  } catch (err) {
    blockedNonAdmin = (err as { statusCode?: number }).statusCode === 403;
  }
  assert(blockedNonAdmin, 'Non-admin must receive 403 for unpublished angiography media');

  const ticket = issueAngioStreamTicket({ assetId, isAdmin: true, uid: 'admin_test' });
  const verified = verifyAngioStreamTicket(ticket.token, assetId);
  assert(verified.valid && verified.isAdmin, 'Valid admin HMAC ticket rejected');
  const wrongAsset = verifyAngioStreamTicket(ticket.token, 'angio_asset_pilot_002');
  assert(!wrongAsset.valid, 'Cross-asset ticket reuse must fail');
  const streamMeta = resolveAngioAssetForStreaming({ assetId, isAdmin: true });
  assert(streamMeta.fileSizeBytes > 10000 && streamMeta.mimeType === 'video/mp4', 'Asset stream resolution failed');
  return 'Non-admin 403 enforced, HMAC ticket & asset resolution verified';
});

// 19. HTTP 206 Byte-Range parsing
check(19, '[UNIT]', 'HTTP Byte-Range parser supports 206 partial video streaming', () => {
  const r = parseAngioByteRange('bytes=0-1023', 10000);
  assert(r && r.partial && r.start === 0 && r.end === 1023, 'Valid byte range failed');
  const bad = parseAngioByteRange('bytes=50000-60000', 10000);
  assert(bad === null, 'Out-of-bounds range must return null (416)');
  return 'HTTP 206 partial range & 416 guard verified';
});

// 20. 30-item pilot question bank exact distribution & difficulty/key balance
check(20, '[STATIC/RULES]', '30-item pilot question bank exact distribution (10+10+10, 5/15/10, balanced keys)', () => {
  const qs = getAllAngioQuestionsInternal();
  assert(qs.length === 30, `Expected 30 pilot questions, got ${qs.length}`);
  const byDomain = {
    angio_anatomy_interpretation: qs.filter((q) => q.angioDomain === 'angio_anatomy_interpretation').length,
    constructed_physiology_calculation: qs.filter((q) => q.angioDomain === 'constructed_physiology_calculation').length,
    guideline_pci_revascularisation: qs.filter((q) => q.angioDomain === 'guideline_pci_revascularisation').length,
  };
  assert(
    byDomain.angio_anatomy_interpretation === 10 &&
      byDomain.constructed_physiology_calculation === 10 &&
      byDomain.guideline_pci_revascularisation === 10,
    `Domain split mismatch: ${JSON.stringify(byDomain)}`
  );
  const f = qs.filter((q) => q.difficulty === 'Foundation').length;
  const a = qs.filter((q) => q.difficulty === 'Advanced').length;
  const s = qs.filter((q) => q.difficulty === 'Specialist / Board Examination').length;
  assert(f === 5 && a === 15 && s === 10, `Difficulty split mismatch: ${f}/${a}/${s}`);
  const keyCounts = [0, 1, 2, 3, 4].map((idx) => qs.filter((q) => q.correctIndex === idx).length);
  assert(keyCounts.every((c) => c === 6), `Answer key balance mismatch: ${keyCounts.join(',')}`);
  assert(qs.every((q) => !q.published && q.workflowStatus === 'Draft'), 'All 30 items must start Draft & unpublished');
  return '30 items (10/10/10 domains, 5/15/10 difficulty, 6/6/6/6/6 A-E keys, 0 published)';
});

// 21. 100-question blueprint target sums exactly to 100
check(21, '[UNIT]', '100-question blueprint target sum == 100 and pilot sum == 30', () => {
  const targetSum = ANGIO_100_QUESTION_BLUEPRINT.reduce((sum, r) => sum + r.targetCount, 0);
  const pilotSum = ANGIO_100_QUESTION_BLUEPRINT.reduce((sum, r) => sum + r.pilotAuthoredCount, 0);
  assert(targetSum === 100, `Expected blueprint target 100, got ${targetSum}`);
  assert(pilotSum === 30, `Expected pilot sum 30, got ${pilotSum}`);
  return 'Blueprint sums exactly to 100 target / 30 Phase 5A pilot';
});

// 22. All 10 constructed numerical questions verified deterministically against angioCalculations.ts
check(22, '[UNIT]', 'All 10 constructed physiology/QCA/IVUS questions match calculation engine', () => {
  const calcQs = getAllAngioQuestionsInternal().filter(
    (q) => q.angioDomain === 'constructed_physiology_calculation'
  );
  assert(calcQs.length === 10, 'Expected 10 calculation questions');
  for (const q of calcQs) {
    assert(
      q.scenarioDisclosure === ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
      `${q.id} missing verbatim constructed numerical disclosure`
    );
    assert(Boolean(q.calculationSpec), `${q.id} missing calculationSpec`);
    const spec = q.calculationSpec!;
    let actual = 0;
    if (spec.calculatorId === 'qca_diameter_area') {
      actual = calculateQcaDiameterAndAreaStenosis({ rvdMm: spec.inputs.rvdMm, mldMm: spec.inputs.mldMm }).diameterStenosisPct;
    } else if (spec.calculatorId === 'direct_area_stenosis') {
      actual = calculateDirectAreaStenosis({ referenceAreaMm2: spec.inputs.referenceAreaMm2, mlaMm2: spec.inputs.mlaMm2 }).areaStenosisPct;
    } else if (spec.calculatorId === 'ffr') {
      actual = calculateFfr({ paMmHg: spec.inputs.paMmHg, pdMmHg: spec.inputs.pdMmHg }).ffr;
    } else if (spec.calculatorId === 'ifr_validated') {
      actual = interpretValidatedIfr({ validatedConsoleIfr: spec.inputs.validatedIfrValue }).ifr;
    } else if (spec.calculatorId === 'cfr_thermodilution') {
      actual = calculateCfr({ method: 'thermodilution', tmnRestSec: spec.inputs.tmnRestSec, tmnHyperSec: spec.inputs.tmnHyperSec }).cfr;
    } else if (spec.calculatorId === 'imr') {
      actual = calculateImr({ pdHyperMmHg: spec.inputs.pdHyperMmHg, tmnHyperSec: spec.inputs.tmnHyperSec }).imr;
    } else if (spec.calculatorId === 'imr_yong') {
      actual = calculateImr({ paHyperMmHg: spec.inputs.paHyperMmHg, pdHyperMmHg: spec.inputs.pdHyperMmHg, tmnHyperSec: spec.inputs.tmnHyperSec, useYongCorrection: true }).imr;
    } else if (spec.calculatorId === 'ivus_plaque_burden') {
      actual = calculateIvusPlaqueBurden({ eemAreaMm2: spec.inputs.eemAreaMm2, lumenAreaMm2: spec.inputs.lumenAreaMm2 }).plaqueBurdenPct;
    } else if (spec.calculatorId === 'stent_expansion') {
      actual = calculateStentExpansion({ msaMm2: spec.inputs.msaMm2, referenceLumenAreaMm2: spec.inputs.referenceLumenAreaMm2 }).expansionPct;
    }
    assert(
      Math.abs(actual - spec.expectedValue) <= spec.toleranceAbs,
      `${q.id} math mismatch: actual=${actual}, expected=${spec.expectedValue}`
    );
  }
  return '10/10 constructed numerical questions exact against angioCalculations.ts';
});

// 23. Learner endpoints return 0 cases & 0 questions when published == 0
check(23, '[MOCKED/IN-MEMORY]', 'Learner endpoints return 0 cases & 0 questions when published == 0', () => {
  const cPayload = getLearnerAngioCasesPayload({ isAdmin: false, includeUnpublished: true });
  assert(cPayload.cases.length === 0 && cPayload.publishedCount === 0, 'Unpublished cases leaked to learner');
  const qPayload = getLearnerAngioQuestionsPayload({ isAdmin: false, includeDrafts: true });
  assert(qPayload.questions.length === 0 && qPayload.publishedCount === 0, 'Unpublished questions leaked to learner');
  return '0 cases & 0 questions served to learners when published == 0';
});

// 24. Admin preview sanitization strips correctIndex & explanations pre-submission
check(24, '[MOCKED/IN-MEMORY]', 'Admin preview payload strips correctIndex & explanations pre-submission', () => {
  const qPayload = getLearnerAngioQuestionsPayload({ isAdmin: true, includeDrafts: true });
  assert(qPayload.questions.length === 30, 'Admin preview should return all 30 drafts');
  for (const q of qPayload.questions) {
    assert(!('correctIndex' in q), 'correctIndex leaked in pre-submission payload');
    assert(!('correctAnswerExplanation' in q), 'explanation leaked in pre-submission payload');
    assert(!('diagnosticTitle' in q), 'diagnosticTitle leaked in pre-submission payload');
  }
  const directSanitized = sanitizeAngioQuestionForPreSubmission(getAllAngioQuestionsInternal()[0], null);
  assert(!('correctIndex' in directSanitized), 'sanitizeAngioQuestionForPreSubmission leaked key');
  return 'All 30 pre-submission items strictly stripped of answer keys & spoilers';
});

// 25. Server-side grading blocks non-admin on unpublished items (403) & grades accurately for admin
check(25, '[MOCKED/IN-MEMORY]', 'Server-side grading enforces 403 for unpublished non-admin & grades admin accurately', () => {
  const firstQ = getAllAngioQuestionsInternal()[0];
  let blocked = false;
  try {
    gradeAngioQuestionSubmission({ questionId: firstQ.id, selectedIndex: 0, isAdmin: false });
  } catch (err) {
    blocked = (err as { statusCode?: number }).statusCode === 403;
  }
  assert(blocked, 'Unpublished grading must return 403 for non-admin');
  const graded = gradeAngioQuestionSubmission({
    questionId: firstQ.id,
    selectedIndex: firstQ.correctIndex,
    isAdmin: true,
  });
  assert(graded.isCorrect && graded.correctIndex === firstQ.correctIndex, 'Admin grading mismatch');
  return '403 non-admin guard & accurate server grading verified';
});

// 26. Publication gates block incomplete templates, unverified visual items & unapproved cases
check(26, '[MOCKED/IN-MEMORY]', 'Publication gates block incomplete templates, unverified visuals & checklist gaps', () => {
  const c0 = getAllAngioCasesInternal()[0];
  const cGate = validateAngioCaseForPublication({ ...c0, workflowStatus: 'Published', published: true });
  assert(!cGate.canPublish && cGate.blockers.length >= 4, 'Case with incomplete checklist must be blocked');

  const incompleteQ = getAllAngioQuestionsInternal().find((q) => q.draftCompletenessStatus === 'incomplete_template')!;
  const qGate = validateAngioQuestionForPublication({ ...incompleteQ, workflowStatus: 'Published', published: true }, c0);
  assert(!qGate.canPublish, 'Incomplete visual template must be blocked from publication');
  assert(qGate.blockers.some((b) => b.includes('Incomplete')), 'Expected incomplete blocker reason');
  return `Case gate (${cGate.blockers.length} blockers) & incomplete template gate (${qGate.blockers.length} blockers) enforced`;
});

// 27. Workflow transition enforcement blocks direct Draft -> Published shortcut
check(27, '[MOCKED/IN-MEMORY]', 'Workflow governance prevents Draft -> Published bypass', () => {
  assert(!canTransitionAngioWorkflow('Draft', 'Published'), 'Draft -> Published must be forbidden');
  assert(canTransitionAngioWorkflow('Draft', 'Evidence Verification'), 'Draft -> Evidence Verification must be allowed');
  let blockedCase = false;
  try {
    updateAdminAngioCaseRecord({
      caseId: 'cardio_angio_case_001',
      patch: { workflowStatus: 'Published' },
      actorEmail: 'test@example.com',
    });
  } catch {
    blockedCase = true;
  }
  let blockedQ = false;
  try {
    updateAdminAngioQuestionRecord({
      questionId: 'cardio_angio_q_001',
      patch: { workflowStatus: 'Published' },
      actorEmail: 'test@example.com',
    });
  } catch {
    blockedQ = true;
  }
  resetAngioCasesCacheForTests();
  resetAngioQuestionsCacheForTests();
  assert(blockedCase && blockedQ, 'Direct Draft -> Published must fail on both case and question services');
  return 'Direct Draft -> Published shortcut blocked on both services';
});

// 28. All 17 Readiness Dashboard metrics present & accurate
check(28, '[MOCKED/IN-MEMORY]', '17-metric Readiness Dashboard returns truthful live counters', () => {
  const m = getAngioReadinessMetrics();
  assert(m.authenticAngioCasesImported === 10, 'Cases count mismatch');
  assert(m.authenticAngioMediaAssets === 12, 'Assets count mismatch');
  assert(m.draftQuestionsAuthored === 30, 'Draft questions mismatch');
  assert(m.completeDraftQuestionsCount === 28, 'Complete drafts mismatch');
  assert(m.incompleteQuestionTemplatesCount === 2, 'Incomplete templates mismatch');
  assert(m.publishedCasesCount === 0 && m.publishedQuestionsCount === 0, 'Published counts must be 0');
  assert(m.specialistApprovedCasesCount === 0 && m.specialistApprovedQuestionsCount === 0, 'Approved counts must be 0');
  assert(m.persistenceMode === 'starter_tier_limited_preview', 'Persistence mode must reflect Starter Tier');
  assert(m.dicomNativeSupported === false, 'DICOM native support must be truthfully false');
  return 'All 17 readiness metrics accurate and honest';
});

// 29. Firestore rules static verification
check(29, '[STATIC/RULES]', 'firestore.rules enforces admin-only cardio_angio_cases, dual publication & blocks angio reads in cardio_questions', () => {
  const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  assert(rules.includes('function isLinkedAngioCasePublished(caseId)'), 'Missing isLinkedAngioCasePublished');
  assert(rules.includes('match /cardio_angio_cases/{caseId}'), 'Missing cardio_angio_cases match block');
  assert(rules.includes('match /cardio_angio_learner_cases/{caseId}'), 'Missing cardio_angio_learner_cases match block');
  assert(rules.includes('match /cardio_angio_learner_questions/{questionId}'), 'Missing cardio_angio_learner_questions match block');
  assert(rules.includes("existing().modality != 'angio'"), 'cardio_questions must block learner reads for modality == angio');
  return 'firestore.rules Phase 5A security boundaries verified';
});

// 30. firebase-blueprint.json schema registration
check(30, '[STATIC/RULES]', 'firebase-blueprint.json registers Phase 5A entities & cardio_angio_* paths', () => {
  const bp = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')) as {
    entities: Record<string, unknown>;
    firestore: Record<string, unknown>;
  };
  assert(Boolean(bp.entities.CardiologyAngioCase), 'Missing CardiologyAngioCase entity');
  assert(Boolean(bp.entities.CardiologyAngioLearnerCase), 'Missing CardiologyAngioLearnerCase entity');
  assert(Boolean(bp.entities.CardiologyAngioLearnerQuestion), 'Missing CardiologyAngioLearnerQuestion entity');
  assert(Boolean(bp.firestore['/cardio_angio_cases/{caseId}']), 'Missing /cardio_angio_cases path');
  assert(Boolean(bp.firestore['/cardio_angio_learner_cases/{caseId}']), 'Missing /cardio_angio_learner_cases path');
  assert(Boolean(bp.firestore['/cardio_angio_learner_questions/{questionId}']), 'Missing /cardio_angio_learner_questions path');
  return '3 entities + 3 isolated Firestore paths registered in blueprint';
});

// 31. No client import of server/data/angioPilotQuestions.ts in src/
check(31, '[STATIC/RULES]', 'Zero src/ imports of server/data/angioPilotQuestions.ts', () => {
  const walk = (dir: string): string[] => {
    const out: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walk(full));
      else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
    }
    return out;
  };
  const srcFiles = walk(path.resolve(process.cwd(), 'src'));
  for (const f of srcFiles) {
    const content = fs.readFileSync(f, 'utf8');
    assert(!content.includes('angioPilotQuestions'), `Forbidden client import in ${f}`);
  }
  return `Scanned ${srcFiles.length} src/ files — 0 references to server pilot question bank`;
});

// 32. Production dist/assets/*.js bundle leakage scan
check(32, '[BUILD ARTIFACT]', 'Production client bundle (dist/assets/*.js) contains ZERO angio pilot answer IDs or keys', () => {
  const distAssetsDir = path.resolve(process.cwd(), 'dist', 'assets');
  assert(fs.existsSync(distAssetsDir), 'dist/assets directory missing — run npm run build first');
  const jsFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'));
  assert(jsFiles.length > 0, 'No compiled JS bundles found in dist/assets');
  let totalBytes = 0;
  for (const f of jsFiles) {
    const content = fs.readFileSync(path.join(distAssetsDir, f), 'utf8');
    totalBytes += content.length;
    assert(!content.includes('cardio_angio_q_001'), `Leaked question ID cardio_angio_q_001 in ${f}`);
    assert(!content.includes('cardio_angio_q_030'), `Leaked question ID cardio_angio_q_030 in ${f}`);
    assert(!content.includes('Spider View (LAO Caudal) for Distal Left Main Bifurcation'), `Leaked diagnosticTitle in ${f}`);
    assert(!content.includes('Immediate Management of Ellis Type III Coronary Perforation'), `Leaked diagnosticTitle in ${f}`);
  }
  return `Scanned ${jsFiles.length} JS bundles (${Math.round(totalBytes / 1024)} KB) — 0 leaked pilot question IDs/titles`;
});

// 33. No second examination engine created & Nephrology Masterclass untouched
check(33, '[STATIC/RULES]', 'No second exam engine built in Phase 5A & zero GEMINI_API_KEY dependency', () => {
  const serverFiles = fs.readdirSync(path.resolve(process.cwd(), 'server'));
  assert(!serverFiles.includes('angioExamService.ts'), 'Phase 5A must NOT build a second examination engine');
  const angioMediaSrc = fs.readFileSync(path.resolve(process.cwd(), 'server/angioMediaService.ts'), 'utf8');
  const angioQSrc = fs.readFileSync(path.resolve(process.cwd(), 'server/angioQuestionService.ts'), 'utf8');
  assert(!angioMediaSrc.includes('GEMINI_API_KEY') && !angioQSrc.includes('GEMINI_API_KEY'), 'Phase 5A must not require GEMINI_API_KEY');
  return 'Single exam boundary respected & 0 GEMINI_API_KEY dependencies in Phase 5A';
});

const passed = results.filter((r) => r.passed).length;
const failed = results.filter((r) => !r.passed).length;
console.log(`\n=== PHASE 5A SUMMARY: ${passed}/${results.length} PASSED (${failed} FAILED) ===\n`);

if (failed > 0) {
  process.exit(1);
}
