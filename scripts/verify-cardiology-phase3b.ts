import assert from 'assert';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { ECG_DATASET_REGISTRY } from '../src/data/ecgDatasetRegistry.ts';
import { buildEcgLayoutPlan } from '../src/utils/ecgCalculations.ts';
import {
  computeSha256Hex,
  computeWaveformFingerprint,
  decodeWfdbRecord,
  parseJsonWaveformImport,
  parseWfdbHeader,
} from '../src/utils/ecgWfdbImporter.ts';
import { validateAuthenticEcgWaveform } from '../src/utils/ecgWaveformQc.ts';
import {
  getLearnerEcgCaseLibrary,
  getOpaqueEcgWaveformAsset,
} from '../server/ecgAssetService.ts';
import type { EcgAdminCatalogRecord, EcgWaveformAssetV1 } from '../src/types/ecg.ts';

let passed = 0;

async function test(name: string, fn: () => void | Promise<void>): Promise<void> {
  try {
    await fn();
    passed += 1;
    console.log(`PASS [${passed}]: ${name}`);
  } catch (err) {
    console.error(`FAIL: ${name}`);
    console.error(err);
    process.exit(1);
  }
}

async function run(): Promise<void> {
  // 1. Verified Dataset Registry (all 4 PhysioNet datasets & 16 fields)
  await test('Dataset Registry contains 4 externally verified PhysioNet datasets with full licence/DOI metadata', () => {
    assert.strictEqual(ECG_DATASET_REGISTRY.length, 4);
    const ids = ECG_DATASET_REGISTRY.map((d) => d.datasetId);
    assert.deepStrictEqual(ids, ['ptb-xl', 'mitdb', 'ptbdb', 'ecg-arrhythmia']);
    for (const ds of ECG_DATASET_REGISTRY) {
      assert.strictEqual(ds.verificationStatus, 'Verified');
      assert.strictEqual(ds.redistributionEligibility, 'Permitted with Attribution');
      assert.ok(ds.doi.startsWith('10.13026/'), `Missing PhysioNet DOI for ${ds.datasetId}`);
      assert.ok(ds.licenceUrl.startsWith('https://'));
      assert.ok(ds.sourceUrl.startsWith('https://physionet.org/content/'));
      assert.ok(ds.attributionText.length > 30);
    }
  });

  // 2. WFDB Format 16 Decoding with Baseline Offset, uV->mV Scaling & Modular Checksum
  await test('WFDB Format 16 decoding handles baseline offset, uV->mV conversion, and 16-bit modular checksums', () => {
    const fsHz = 250;
    const nSamples = 600; // 2.4 s
    const gainUvPerUnit = 2; // 2 ADC units per uV -> 2000 ADC units per mV
    const baseline = 1024;
    const dat = new Uint8Array(nSamples * 2 * 2); // 2 channels, int16le
    const view = new DataView(dat.buffer);

    let sumCh0 = 0;
    let sumCh1 = 0;
    const expectedI: number[] = [];
    const expectedII: number[] = [];

    for (let s = 0; s < nSamples; s += 1) {
      const mv0 = Math.sin((2 * Math.PI * 1.2 * s) / fsHz) * 1.25; // ±1.25 mV
      const mv1 = Math.cos((2 * Math.PI * 1.2 * s) / fsHz) * 0.85;
      const adc0 = Math.round(mv0 * 1000 * gainUvPerUnit + baseline);
      const adc1 = Math.round(mv1 * 1000 * gainUvPerUnit + baseline);
      sumCh0 += adc0;
      sumCh1 += adc1;
      expectedI.push(((adc0 - baseline) / gainUvPerUnit) * 0.001);
      expectedII.push(((adc1 - baseline) / gainUvPerUnit) * 0.001);
      view.setInt16((s * 2 + 0) * 2, adc0, true);
      view.setInt16((s * 2 + 1) * 2, adc1, true);
    }

    const header = [
      `test_f16 2 ${fsHz} ${nSamples}`,
      `test_f16.dat 16 ${gainUvPerUnit}(${baseline})/uV 16 0 ${Math.round(expectedI[0] * 1000 * gainUvPerUnit + baseline)} ${sumCh0 & 0xffff} 0 I`,
      `test_f16.dat 16 ${gainUvPerUnit}(${baseline})/uV 16 0 ${Math.round(expectedII[0] * 1000 * gainUvPerUnit + baseline)} ${sumCh1 & 0xffff} 0 II`,
    ].join('\n');

    const decoded = decodeWfdbRecord({ headerText: header, datBytes: dat });
    assert.strictEqual(decoded.samplingFrequencyHz, fsHz);
    assert.strictEqual(decoded.durationSec, 2.4);
    assert.strictEqual(decoded.voltageUnits, 'mV');
    assert.deepStrictEqual(decoded.leadNames, ['I', 'II']);
    assert.strictEqual(decoded.checksumMismatches.length, 0);

    for (let s = 0; s < nSamples; s += 1) {
      assert.ok(Math.abs(decoded.leads.I![s] - expectedI[s]) < 1e-6);
      assert.ok(Math.abs(decoded.leads.II![s] - expectedII[s]) < 1e-6);
    }
  });

  // 3. WFDB Format 212 (MIT-BIH 12-bit packed) + Limited-Lead Non-Fabrication
  await test('WFDB Format 212 (MIT-BIH) decodes 12-bit signed pairs and renders limited leads without fabricating absent leads', () => {
    const fsHz = 360;
    const nSamples = 900; // 2.5 s
    const gain = 200; // 200 ADC/mV
    const baseline = 1024;
    const dat = new Uint8Array(nSamples * 3); // 2 channels/sample -> 3 bytes/sample

    const expectedMLII: number[] = [];
    const expectedV1: number[] = [];

    for (let s = 0; s < nSamples; s += 1) {
      const adc0 = Math.round(baseline + Math.sin(s * 0.05) * 240); // positive & negative offsets
      const adc1 = Math.round(baseline - Math.cos(s * 0.05) * 180);
      expectedMLII.push((adc0 - baseline) / gain);
      expectedV1.push((adc1 - baseline) / gain);

      const u0 = adc0 & 0xfff;
      const u1 = adc1 & 0xfff;
      dat[s * 3 + 0] = u0 & 0xff;
      dat[s * 3 + 1] = ((u0 >> 8) & 0x0f) | (((u1 >> 8) & 0x0f) << 4);
      dat[s * 3 + 2] = u1 & 0xff;
    }

    const header = [
      `mit_test 2 ${fsHz} ${nSamples}`,
      `mit_test.dat 212 ${gain}(${baseline})/mV 11 1024 0 0 0 MLII`,
      `mit_test.dat 212 ${gain}(${baseline})/mV 11 1024 0 0 0 V1`,
    ].join('\n');

    const decoded = decodeWfdbRecord({ headerText: header, datBytes: dat });
    assert.strictEqual(decoded.leadConfiguration, 'limited-lead');
    assert.deepStrictEqual(decoded.leadNames, ['II', 'V1']);
    assert.strictEqual(decoded.originalLeadLabels.II, 'MLII');
    assert.strictEqual(decoded.leads.I, undefined);
    assert.strictEqual(decoded.leads.V6, undefined);

    for (let s = 0; s < nSamples; s += 1) {
      assert.ok(Math.abs(decoded.leads.II![s] - expectedMLII[s]) < 1e-6);
      assert.ok(Math.abs(decoded.leads.V1![s] - expectedV1[s]) < 1e-6);
    }

    const layout = buildEcgLayoutPlan({
      mode: '3x4',
      durationSec: decoded.durationSec,
      rhythmLead: 'II',
      singleLead: 'II',
      simultaneousAcquisition: true,
      availableLeads: decoded.leadNames,
    });
    assert.strictEqual(layout.slots.length, 2, 'Limited-lead layout must NOT fabricate 12 panels');
    assert.deepStrictEqual(
      layout.slots.map((s) => s.lead),
      ['II', 'V1']
    );
  });

  // 4. Reject Malformed Files & Unsupported Binary Encodings (Never Guess)
  await test('Importer safely rejects unsupported WFDB encodings, truncated binaries, and malformed JSON', () => {
    assert.throws(
      () => parseWfdbHeader('bad_fmt 1 500 5000\nbad.dat 310 1000/mV 16 0 0 0 0 II'),
      /Unsupported WFDB binary encoding Format 310/
    );
    assert.throws(
      () =>
        decodeWfdbRecord({
          headerText: 'trunc 1 500 5000\ntrunc.dat 16 1000/mV 16 0 0 0 0 II',
          datBytes: new Uint8Array(100),
        }),
      /Truncated WFDB \.dat file/
    );
    assert.throws(
      () => parseJsonWaveformImport('{"samplingFrequencyHz": 500, "leads": {}}'),
      /does not contain any recognised standard ECG leads/
    );
    assert.throws(
      () => parseJsonWaveformImport('{not valid json'),
      /Malformed JSON waveform file/
    );
  });

  // 5. Technical QC Engine: Flatline, Scaling Error, Duplicate Detection, Abnormal-ECG Tolerance
  await test('Waveform QC rejects flatlines, extreme scaling errors, and duplicates while tolerating high-voltage LVH ECGs', async () => {
    const fsHz = 250;
    const len = 1000; // 4 s
    const flatSamples = new Array<number>(len).fill(0);
    const lvhSamples = Array.from({ length: len }, (_, i) =>
      i % 200 === 50 ? 4.2 : i % 200 === 55 ? -2.8 : Math.sin(i * 0.08) * 0.25
    );
    const scaledErrorSamples = Array.from({ length: len }, (_, i) => Math.sin(i * 0.1) * 45);

    // Real abnormal high-voltage LVH must PASS technical QC
    const lvhFp = await computeWaveformFingerprint({
      samplingFrequencyHz: fsHz,
      leadNames: ['II'],
      leads: { II: lvhSamples },
    });
    const lvhQc = validateAuthenticEcgWaveform({
      datasetId: 'ptb-xl',
      samplingFrequencyHz: fsHz,
      durationSec: 4,
      voltageUnits: 'mV',
      leadNames: ['II'],
      leads: { II: lvhSamples },
      sourceChecksumSha256: 'a'.repeat(64),
      convertedChecksumSha256: 'b'.repeat(64),
      waveformFingerprint: lvhFp,
      allowLimitedLead: true,
    });
    assert.strictEqual(lvhQc.passed, true);
    assert.ok(lvhQc.disclaimer.includes('does not constitute specialist diagnostic validation'));

    // Duplicate detection must REJECT
    const dupQc = validateAuthenticEcgWaveform({
      datasetId: 'ptb-xl',
      samplingFrequencyHz: fsHz,
      durationSec: 4,
      voltageUnits: 'mV',
      leadNames: ['II'],
      leads: { II: lvhSamples },
      sourceChecksumSha256: 'c'.repeat(64),
      convertedChecksumSha256: 'd'.repeat(64),
      waveformFingerprint: lvhFp,
      existingCatalogIndex: [
        { assetId: 'ecg_existing', sourceChecksumSha256: 'a'.repeat(64), waveformFingerprint: lvhFp },
      ],
      allowLimitedLead: true,
    });
    assert.strictEqual(dupQc.passed, false);
    assert.strictEqual(dupQc.duplicateDetected, true);

    // Flatline must REJECT
    const flatQc = validateAuthenticEcgWaveform({
      datasetId: 'ptb-xl',
      samplingFrequencyHz: fsHz,
      durationSec: 4,
      voltageUnits: 'mV',
      leadNames: ['II'],
      leads: { II: flatSamples },
      sourceChecksumSha256: 'e'.repeat(64),
      convertedChecksumSha256: 'f'.repeat(64),
      allowLimitedLead: true,
    });
    assert.strictEqual(flatQc.passed, false);
    assert.ok(flatQc.signalQuality.flatlineLeads.includes('II'));

    // Extreme calibration scaling error must REJECT
    const scaleQc = validateAuthenticEcgWaveform({
      datasetId: 'ptb-xl',
      samplingFrequencyHz: fsHz,
      durationSec: 4,
      voltageUnits: 'mV',
      leadNames: ['II'],
      leads: { II: scaledErrorSamples },
      sourceChecksumSha256: '1'.repeat(64),
      convertedChecksumSha256: '2'.repeat(64),
      allowLimitedLead: true,
    });
    assert.strictEqual(scaleQc.passed, false);
    assert.strictEqual(scaleQc.calibrationVerified, false);
  });

  // 6. Audit all 20 Imported Authentic PTB-XL v1.0.3 Pilot Recordings
  await test('All 20 authentic PTB-XL v1.0.3 pilot ECGs pass SHA-256 integrity, category distribution, zero diagnosis leak, and 403 unpublished gating', async () => {
    const catalogPath = path.resolve(process.cwd(), 'server/data/ecg-pilot-catalog.json');
    assert.ok(fs.existsSync(catalogPath), 'Missing server/data/ecg-pilot-catalog.json');
    const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8')) as {
      databaseIsolationTarget: string;
      pilotSummary: {
        totalImported: number;
        publishedCount: number;
        maxNumericalFidelityErrorMv: number;
      };
      cases: EcgAdminCatalogRecord[];
    };

    assert.strictEqual(
      catalog.databaseIsolationTarget,
      'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb'
    );
    assert.strictEqual(catalog.cases.length, 20);
    assert.strictEqual(catalog.pilotSummary.publishedCount, 0);
    assert.ok(catalog.pilotSummary.maxNumericalFidelityErrorMv < 1e-6);

    // Exact 8-category distribution check
    const countsByPilotCat: Record<string, number> = {};
    const forbiddenLeakPatterns = [
      'originalRecordId',
      'protectedClinicalLabels',
      'scp_codes',
      'AFIB',
      'AFLT',
      'CLBBB',
      'CRBBB',
      'ASMI',
      'ALMI',
      '3AVB',
      'PSVT',
      'LVH',
      'RVH',
    ];

    for (const rec of catalog.cases) {
      countsByPilotCat[rec.pilotCategory] = (countsByPilotCat[rec.pilotCategory] || 0) + 1;
      assert.strictEqual(rec.published, false, `Pilot record ${rec.caseCode} must NOT be auto-published`);
      assert.strictEqual(rec.workflowStatus, 'Technical Validation');
      assert.strictEqual(rec.qcReport.passed, true);
      assert.strictEqual(rec.samplingFrequencyHz, 500);
      assert.strictEqual(rec.durationSec, 10);
      assert.strictEqual(rec.leadNames.length, 12);

      // Verify opaque filename leaks no diagnosis or record ID
      assert.ok(/^ecg_a[0-9a-f]{12}$/.test(rec.opaqueAssetId));
      const gzPath = path.resolve(process.cwd(), `server/data/ecg-assets/${rec.opaqueAssetId}.json.gz`);
      assert.ok(fs.existsSync(gzPath), `Missing gzipped asset for ${rec.opaqueAssetId}`);

      const rawJson = zlib.gunzipSync(fs.readFileSync(gzPath)).toString('utf8');
      for (const token of forbiddenLeakPatterns) {
        assert.ok(
          !rawJson.includes(token),
          `Diagnosis/provenance leak "${token}" found inside learner asset ${rec.opaqueAssetId}!`
        );
      }

      const asset = JSON.parse(rawJson) as EcgWaveformAssetV1;
      const { convertedChecksumSha256, ...bodyWithoutChecksum } = asset;
      const recomputedHash = await computeSha256Hex(JSON.stringify(bodyWithoutChecksum));
      assert.strictEqual(
        recomputedHash,
        convertedChecksumSha256,
        `SHA-256 mismatch on opaque asset ${rec.opaqueAssetId}`
      );
      assert.strictEqual(convertedChecksumSha256, rec.convertedChecksumSha256);

      // Verify 403 block for non-admin learners & allowed preview for admins
      assert.throws(
        () => getOpaqueEcgWaveformAsset(rec.opaqueAssetId, { isAdmin: false }),
        /Access denied: this clinical ECG recording is unpublished/
      );
      const adminPreview = getOpaqueEcgWaveformAsset(rec.opaqueAssetId, { isAdmin: true });
      assert.strictEqual(adminPreview.assetId, rec.opaqueAssetId);
      assert.strictEqual(adminPreview.leads.II?.length, 5000);
    }

    assert.strictEqual(countsByPilotCat['Normal ECG'], 2);
    assert.strictEqual(countsByPilotCat['Atrial fibrillation / atrial flutter'], 3);
    assert.strictEqual(countsByPilotCat['Other supraventricular tachycardia'], 2);
    assert.strictEqual(countsByPilotCat['Ventricular ectopy or ventricular rhythm abnormality'], 2);
    assert.strictEqual(countsByPilotCat['AV conduction abnormality'], 2);
    assert.strictEqual(
      countsByPilotCat['Bundle branch block or intraventricular conduction delay'],
      3
    );
    assert.strictEqual(countsByPilotCat['Myocardial infarction / ischaemic abnormality'], 4);
    assert.strictEqual(countsByPilotCat['Ventricular hypertrophy or structural abnormality'], 2);

    // Verify learner-facing library exposes 0 unpublished cases
    const learnerView = getLearnerEcgCaseLibrary({ isAdmin: false, includeUnpublished: false });
    assert.strictEqual(learnerView.cases.length, 0);
    assert.strictEqual(learnerView.publishedCount, 0);
    assert.strictEqual(learnerView.unpublishedPilotCount, 20);
  });

  // 7. Cardiology Isolation & Zero Gemini Dependency Check
  await test('Cardiology Firestore isolation preserved and zero Gemini API calls exist in Phase 3B modules', () => {
    const fbConfig = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'firebase-applet-config.json'), 'utf8')
    );
    assert.strictEqual(
      fbConfig.firestoreDatabaseId,
      'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb'
    );

    const phase3bFiles = [
      'src/data/ecgDatasetRegistry.ts',
      'src/utils/ecgWfdbImporter.ts',
      'src/utils/ecgWaveformQc.ts',
      'server/ecgAssetService.ts',
      'src/components/ecg/EcgAdminDatasetManager.tsx',
    ];
    for (const rel of phase3bFiles) {
      const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
      assert.ok(!content.includes('@google/genai'), `Unexpected Gemini SDK import in ${rel}`);
      assert.ok(!content.includes('GEMINI_API_KEY'), `Unexpected Gemini key reference in ${rel}`);
      assert.ok(!content.includes('nephrology'), `Unexpected Nephrology reference in ${rel}`);
    }
  });

  console.log(`\nALL ${passed}/${passed} CARDIOLOGY PHASE 3B VERIFICATION CHECKS PASSED.`);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
