import type {
  CardiologyEchoCaseRecord,
  EchoDatasetReferenceMeasurements,
  EchoMediaAsset,
  EchoPoint2D,
  EchoSegmentationContour,
  EchoStandardView,
  EchoTechnicalQcCheck,
  EchoTechnicalQcReport,
} from '../types/echo.ts';

/**
 * Cardiology Masterclass — Phase 4B: Technical Quality Control, Unsupported Format Guard,
 * Dataset CSV Importer, Segmentation Alignment Validator & Firestore Authority Merge
 */

export interface EchoUnsupportedFormatCheck {
  supportedDirectly: boolean;
  requiresServerConversion: boolean;
  detectedKind:
    | 'mp4'
    | 'webm'
    | 'png'
    | 'jpeg'
    | 'avi'
    | 'ogv'
    | 'metaimage_mhd_raw'
    | 'nifti'
    | 'dicom'
    | 'unknown';
  message: string;
  conversionInstructions?: string;
}

/**
 * Classifies an incoming filename/extension and safely rejects unsupported scientific/medical
 * formats (.mhd/.raw, .nii/.nii.gz, .dcm) with explicit manual conversion instructions.
 */
export function inspectEchoIncomingFormat(
  filename: string,
  mimeType = ''
): EchoUnsupportedFormatCheck {
  const lower = filename.trim().toLowerCase();
  const mime = mimeType.trim().toLowerCase();

  if (lower.endsWith('.dcm') || lower.endsWith('.dicom') || mime === 'application/dicom') {
    return {
      supportedDirectly: false,
      requiresServerConversion: false,
      detectedKind: 'dicom',
      message:
        'Native DICOM (.dcm) cine decoding is not implemented in Phase 4B and cannot be imported directly.',
      conversionInstructions:
        'De-identify pixel headers/burned-in PHI offline (e.g., pydicom + gdcm), export cine frames to H.264 MP4 (yuv420p, +faststart) via FFmpeg, extract SequenceOfUltrasoundRegions calibration values (PhysicalDeltaX/Y in mm/px) into JSON, and upload the converted MP4 + calibration metadata.',
    };
  }

  if (lower.endsWith('.mhd') || lower.endsWith('.raw') || lower.endsWith('.zraw')) {
    return {
      supportedDirectly: false,
      requiresServerConversion: false,
      detectedKind: 'metaimage_mhd_raw',
      message:
        'MetaImage (.mhd/.raw) volumetric/half-cycle ultrasound files are not directly playable in browsers and are safely rejected.',
      conversionInstructions:
        'Convert offline using Python SimpleITK (`sitk.ReadImage`) + FFmpeg (`-c:v libx264 -pix_fmt yuv420p -movflags +faststart`) into MP4 or indexed PNG frames, and preserve `ElementSpacing` (mm/pixel) as verified calibration JSON.',
    };
  }

  if (lower.endsWith('.nii') || lower.endsWith('.nii.gz')) {
    return {
      supportedDirectly: false,
      requiresServerConversion: false,
      detectedKind: 'nifti',
      message:
        'NIfTI (.nii / .nii.gz) medical image volumes are not directly playable in browsers and are safely rejected.',
      conversionInstructions:
        'Convert offline using Python `nibabel` + `imageio`/`ffmpeg` into H.264 MP4 (`yuv420p`, `+faststart`) or indexed PNG sequence, and export pixel spacing (`pixdim`) as explicit verified calibration JSON.',
    };
  }

  if (lower.endsWith('.avi') || mime === 'video/x-msvideo' || mime === 'video/avi') {
    return {
      supportedDirectly: false,
      requiresServerConversion: true,
      detectedKind: 'avi',
      message:
        'AVI container detected — requires server-side FFmpeg conversion to browser-compatible H.264 MP4 (yuv420p, +faststart) with SHA-256 and frame-count verification.',
    };
  }

  if (lower.endsWith('.ogv') || mime === 'video/ogg' || mime === 'application/ogg') {
    return {
      supportedDirectly: false,
      requiresServerConversion: true,
      detectedKind: 'ogv',
      message:
        'Ogg Video (.ogv) container detected — requires server-side FFmpeg conversion to browser-compatible H.264 MP4 (yuv420p, +faststart).',
    };
  }

  if (lower.endsWith('.mp4') || mime === 'video/mp4') {
    return {
      supportedDirectly: true,
      requiresServerConversion: false,
      detectedKind: 'mp4',
      message: 'MP4 video container accepted for header and technical QC verification.',
    };
  }

  if (lower.endsWith('.webm') || mime === 'video/webm') {
    return {
      supportedDirectly: true,
      requiresServerConversion: false,
      detectedKind: 'webm',
      message: 'WebM video container accepted for header and technical QC verification.',
    };
  }

  if (lower.endsWith('.png') || mime === 'image/png') {
    return {
      supportedDirectly: true,
      requiresServerConversion: false,
      detectedKind: 'png',
      message: 'PNG static image accepted for header and technical QC verification.',
    };
  }

  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg') || mime === 'image/jpeg') {
    return {
      supportedDirectly: true,
      requiresServerConversion: false,
      detectedKind: 'jpeg',
      message: 'JPEG static image accepted for header and technical QC verification.',
    };
  }

  return {
    supportedDirectly: false,
    requiresServerConversion: false,
    detectedKind: 'unknown',
    message: `Unsupported file format "${filename}". Supported formats: MP4 (H.264), WebM, PNG, JPEG, or AVI/OGV (converted server-side to H.264 MP4).`,
  };
}

/**
 * Evaluates comprehensive automated Clinical Media Technical Quality Control checks (Section 9).
 * Explicitly sets `isSpecialistClinicalValidation: false` to prevent confusion between automated
 * technical QC and specialist clinical review.
 */
export function runEchoTechnicalQualityControl(params: {
  caseRecord: Pick<
    CardiologyEchoCaseRecord,
    'mediaAssets' | 'provenance' | 'viewsIncluded' | 'modalities'
  >;
  existingChecksums?: Set<string>;
  minVideoDurationSec?: number;
  maxVideoDurationSec?: number;
  minDimensionPx?: number;
}): EchoTechnicalQcReport {
  const {
    caseRecord,
    existingChecksums,
    minVideoDurationSec = 0.25,
    maxVideoDurationSec = 180,
    minDimensionPx = 96,
  } = params;

  const checks: EchoTechnicalQcCheck[] = [];
  const blockingErrors: string[] = [];
  const warnings: string[] = [];
  let requiresManualInspection = false;

  // 1. Asset presence
  if (!caseRecord.mediaAssets || caseRecord.mediaAssets.length === 0) {
    checks.push({
      code: 'MEDIA_PRESENT',
      label: 'Media asset presence',
      status: 'fail',
      detail: 'Case contains zero media assets.',
    });
    blockingErrors.push('At least one verified echocardiography media asset is required.');
  } else {
    checks.push({
      code: 'MEDIA_PRESENT',
      label: 'Media asset presence',
      status: 'pass',
      detail: `${caseRecord.mediaAssets.length} media asset(s) attached.`,
    });
  }

  // 2. Provenance & Licence completeness
  const hasLicence = Boolean(caseRecord.provenance?.licence?.trim());
  const hasAttribution = Boolean(caseRecord.provenance?.attributionText?.trim());
  const hasDataset = Boolean(caseRecord.provenance?.datasetName?.trim());
  if (!hasLicence || !hasAttribution || !hasDataset) {
    checks.push({
      code: 'PROVENANCE_LICENCE',
      label: 'Provenance, dataset & licence metadata',
      status: 'fail',
      detail: 'Missing required provenance, licence, or attribution metadata.',
    });
    blockingErrors.push('Provenance dataset name, licence, and attribution text are mandatory.');
  } else {
    checks.push({
      code: 'PROVENANCE_LICENCE',
      label: 'Provenance, dataset & licence metadata',
      status: 'pass',
      detail: `${caseRecord.provenance.datasetName} · ${caseRecord.provenance.licence}`,
    });
  }

  // 3. Per-asset technical inspection
  const localHashes = new Set<string>();
  for (const asset of caseRecord.mediaAssets || []) {
    // Supported MIME
    const allowedMimes = ['video/mp4', 'video/webm', 'image/png', 'image/jpeg'];
    if (!allowedMimes.includes(asset.mimeType)) {
      checks.push({
        code: `FORMAT_${asset.assetId}`,
        label: `Format (${asset.assetId})`,
        status: 'fail',
        detail: `Unsupported clinical MIME type: ${asset.mimeType}`,
      });
      blockingErrors.push(`Asset ${asset.assetId} uses unsupported MIME type "${asset.mimeType}".`);
    } else {
      checks.push({
        code: `FORMAT_${asset.assetId}`,
        label: `Format (${asset.assetId})`,
        status: 'pass',
        detail: `${asset.mimeType}${asset.codec ? ` (${asset.codec}${asset.pixelFormat ? `, ${asset.pixelFormat}` : ''})` : ''}`,
      });
    }

    // Checksum presence & duplicate detection
    const hash = asset.convertedChecksumSha256 || asset.checksumSha256;
    if (!hash || !/^[a-f0-9]{64}$/i.test(hash)) {
      checks.push({
        code: `CHECKSUM_${asset.assetId}`,
        label: `SHA-256 checksum (${asset.assetId})`,
        status: 'fail',
        detail: 'Missing or invalid SHA-256 checksum.',
      });
      blockingErrors.push(`Asset ${asset.assetId} is missing a valid SHA-256 checksum.`);
    } else if (
      localHashes.has(hash) ||
      (existingChecksums && existingChecksums.has(hash))
    ) {
      checks.push({
        code: `DUPLICATE_${asset.assetId}`,
        label: `Duplicate media check (${asset.assetId})`,
        status: 'fail',
        detail: `Duplicate SHA-256 detected (${hash.slice(0, 12)}…).`,
      });
      blockingErrors.push(`Duplicate media asset detected via SHA-256 (${hash.slice(0, 12)}…).`);
    } else {
      localHashes.add(hash);
      checks.push({
        code: `CHECKSUM_${asset.assetId}`,
        label: `SHA-256 integrity & uniqueness (${asset.assetId})`,
        status: 'pass',
        detail: `Verified SHA-256 ${hash.slice(0, 12)}…`,
      });
    }

    // Pixel dimensions
    if (asset.widthPx < minDimensionPx || asset.heightPx < minDimensionPx) {
      checks.push({
        code: `DIMENSIONS_${asset.assetId}`,
        label: `Resolution (${asset.assetId})`,
        status: 'fail',
        detail: `Resolution ${asset.widthPx}×${asset.heightPx} px is below minimum ${minDimensionPx}×${minDimensionPx} px.`,
      });
      blockingErrors.push(`Asset ${asset.assetId} has invalid or excessively small dimensions.`);
    } else {
      const lowResWarning = asset.widthPx < 240 || asset.heightPx < 240;
      if (lowResWarning) {
        requiresManualInspection = true;
        warnings.push(
          `Asset ${asset.assetId} resolution (${asset.widthPx}×${asset.heightPx} px) is low; verify visual diagnostic clarity.`
        );
      }
      checks.push({
        code: `DIMENSIONS_${asset.assetId}`,
        label: `Resolution (${asset.assetId})`,
        status: lowResWarning ? 'warning' : 'pass',
        detail: `${asset.widthPx}×${asset.heightPx} px`,
      });
    }

    // Video duration, frame count, decode errors, blank frames, compression
    if (asset.mediaKind === 'cine_video') {
      if (
        !Number.isFinite(asset.durationSec) ||
        asset.durationSec < minVideoDurationSec ||
        asset.durationSec > maxVideoDurationSec
      ) {
        checks.push({
          code: `DURATION_${asset.assetId}`,
          label: `Cine duration (${asset.assetId})`,
          status: 'fail',
          detail: `Duration ${asset.durationSec}s outside valid range (${minVideoDurationSec}s–${maxVideoDurationSec}s).`,
        });
        blockingErrors.push(`Asset ${asset.assetId} duration (${asset.durationSec}s) is invalid or truncated.`);
      } else {
        checks.push({
          code: `DURATION_${asset.assetId}`,
          label: `Cine duration & frame count (${asset.assetId})`,
          status: 'pass',
          detail: `${asset.durationSec.toFixed(2)}s${asset.verifiedFrameCount ? ` · ${asset.verifiedFrameCount} frames` : ''}${asset.nominalFps ? ` @ ${asset.nominalFps.toFixed(1)} fps` : ''}`,
        });
      }

      if (typeof asset.decodeErrorCount === 'number' && asset.decodeErrorCount > 0) {
        checks.push({
          code: `CORRUPTION_${asset.assetId}`,
          label: `Stream decode integrity (${asset.assetId})`,
          status: 'fail',
          detail: `FFmpeg reported ${asset.decodeErrorCount} stream decode error(s).`,
        });
        blockingErrors.push(`Asset ${asset.assetId} has corrupted/truncated video stream packets.`);
      }

      if (asset.hasBlankFramesDetected) {
        requiresManualInspection = true;
        warnings.push(
          `Asset ${asset.assetId} triggered automated black/blank frame detection — inspect playback manually.`
        );
        checks.push({
          code: `BLANK_FRAMES_${asset.assetId}`,
          label: `Blank/black frame detection (${asset.assetId})`,
          status: 'warning',
          detail: 'Automated blackdetect flagged dark/blank frame intervals; specialist playback inspection required.',
        });
      }

      if (typeof asset.estimatedBitrateKbps === 'number' && asset.estimatedBitrateKbps < 80) {
        requiresManualInspection = true;
        warnings.push(
          `Asset ${asset.assetId} has low bitrate (${asset.estimatedBitrateKbps} kbps); inspect for excessive compression artefacts.`
        );
        checks.push({
          code: `COMPRESSION_${asset.assetId}`,
          label: `Compression quality (${asset.assetId})`,
          status: 'warning',
          detail: `Low bitrate (${asset.estimatedBitrateKbps} kbps) — verify diagnostic clarity.`,
        });
      }
    }

    // Calibration audit
    if (asset.calibration.verificationStatus !== 'verified') {
      warnings.push(
        `Asset ${asset.assetId} lacks verified physical calibration (${asset.calibration.verificationStatus}); quantitative clinical measurement tools will stay locked.`
      );
      checks.push({
        code: `CALIBRATION_${asset.assetId}`,
        label: `Calibration metadata (${asset.assetId})`,
        status: 'warning',
        detail: `Calibration status: ${asset.calibration.verificationStatus} (quantitative measurements locked).`,
      });
    } else {
      checks.push({
        code: `CALIBRATION_${asset.assetId}`,
        label: `Calibration metadata (${asset.assetId})`,
        status: 'pass',
        detail: `Verified calibration (${asset.calibration.regions.length} region(s)).`,
      });
    }

    // Burned-in diagnostic label & PHI reminder
    if (asset.hasBurnedInDiagnosticLabel) {
      requiresManualInspection = true;
      warnings.push(
        `Asset ${asset.assetId} is flagged for possible burned-in diagnostic labels/overlays — excluded from examinations unless verified clean.`
      );
      checks.push({
        code: `BURNED_IN_LABELS_${asset.assetId}`,
        label: `Burned-in diagnostic text / PHI audit (${asset.assetId})`,
        status: 'warning',
        detail: 'Flagged for possible burned-in overlays/labels; manual specialist frame inspection mandatory.',
      });
    } else if (caseRecord.provenance.deIdentificationStatus !== 'Verified De-Identified') {
      requiresManualInspection = true;
      checks.push({
        code: `PHI_VISUAL_AUDIT_${asset.assetId}`,
        label: `Visual PHI & burned-in text inspection (${asset.assetId})`,
        status: 'warning',
        detail: 'De-identification status pending local specialist visual frame inspection.',
      });
    }
  }

  return {
    schemaVersion: '1.0.0',
    evaluatedAtIso: new Date().toISOString(),
    isSpecialistClinicalValidation: false,
    passed: blockingErrors.length === 0,
    requiresManualInspection,
    blockingErrors,
    warnings,
    checks,
  };
}

/**
 * Parses dataset metadata CSV files (supporting EchoNet-Dynamic FileList.csv,
 * EchoNet-LVH MeasurementsList.csv, and standard Cardiology Masterclass Echo CSV).
 * Never overwrites or fabricates physical viewer calibration from reference EF/EDV values.
 */
export interface ParsedEchoMetadataCsvRow {
  sourceRecordId: string;
  view?: EchoStandardView;
  frameWidth?: number;
  frameHeight?: number;
  fps?: number;
  numberOfFrames?: number;
  datasetReferenceMeasurements: EchoDatasetReferenceMeasurements;
}

export function parseEchoDatasetMetadataCsv(
  csvText: string,
  sourceDatasetName: string
): {
  rows: ParsedEchoMetadataCsvRow[];
  errors: string[];
  detectedSchema: 'echonet_dynamic' | 'echonet_lvh' | 'cardiology_echo_standard' | 'unknown';
} {
  const lines = csvText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return {
      rows: [],
      errors: ['CSV must include a header row and at least one data row.'],
      detectedSchema: 'unknown',
    };
  }

  const headers = lines[0].split(',').map((h) => h.trim().replace(/^"|"$/g, ''));
  const lowerHeaders = headers.map((h) => h.toLowerCase());

  let detectedSchema: 'echonet_dynamic' | 'echonet_lvh' | 'cardiology_echo_standard' | 'unknown' =
    'unknown';
  if (lowerHeaders.includes('filename') && lowerHeaders.includes('ef')) {
    detectedSchema = 'echonet_dynamic';
  } else if (lowerHeaders.includes('hashedfilename') && lowerHeaders.includes('calc')) {
    detectedSchema = 'echonet_lvh';
  } else if (lowerHeaders.includes('sourcerecordid') || lowerHeaders.includes('record_id')) {
    detectedSchema = 'cardiology_echo_standard';
  } else {
    return {
      rows: [],
      errors: [
        `Unrecognised CSV schema headers: ${headers.slice(0, 8).join(', ')}. Expected EchoNet-Dynamic (FileName,EF,ESV,EDV), EchoNet-LVH (HashedFileName,Calc,CalcValue), or Cardiology Echo CSV (sourceRecordId,lvefPercent,...).`,
      ],
      detectedSchema: 'unknown',
    };
  }

  const rows: ParsedEchoMetadataCsvRow[] = [];
  const errors: string[] = [];
  const byId = new Map<string, ParsedEchoMetadataCsvRow>();

  const toNum = (val: string | undefined): number | undefined => {
    if (val === undefined || val === '') return undefined;
    const n = Number(val);
    return Number.isFinite(n) ? n : undefined;
  };

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
    const rec: Record<string, string> = {};
    lowerHeaders.forEach((h, idx) => {
      rec[h] = cols[idx] ?? '';
    });

    if (detectedSchema === 'echonet_dynamic') {
      const id = rec['filename'];
      if (!id) {
        errors.push(`Row ${i + 1}: missing FileName.`);
        continue;
      }
      rows.push({
        sourceRecordId: id,
        view: 'Apical 4-chamber (A4C)',
        frameWidth: toNum(rec['framewidth']),
        frameHeight: toNum(rec['frameheight']),
        fps: toNum(rec['fps']),
        numberOfFrames: toNum(rec['numberofframes']),
        datasetReferenceMeasurements: {
          measurementOrigin: 'dataset_supplied_reference',
          sourceProvenance: `${sourceDatasetName} (FileList.csv)`,
          lvefPercent: toNum(rec['ef']),
          esvMl: toNum(rec['esv']),
          edvMl: toNum(rec['edv']),
        },
      });
    } else if (detectedSchema === 'echonet_lvh') {
      const id = rec['hashedfilename'];
      const calc = (rec['calc'] || '').toUpperCase();
      const val = toNum(rec['calcvalue']);
      if (!id) {
        errors.push(`Row ${i + 1}: missing HashedFileName.`);
        continue;
      }
      let entry = byId.get(id);
      if (!entry) {
        entry = {
          sourceRecordId: id,
          view: 'Parasternal long-axis (PLAX)',
          datasetReferenceMeasurements: {
            measurementOrigin: 'dataset_supplied_reference',
            sourceProvenance: `${sourceDatasetName} (MeasurementsList.csv)`,
          },
        };
        byId.set(id, entry);
      }
      if (val !== undefined) {
        // EchoNet-LVH values are stored in cm — convert cleanly to mm for consistency
        const mmVal = Number((val * 10).toFixed(1));
        if (calc === 'IVSD') entry.datasetReferenceMeasurements.ivsdMm = mmVal;
        else if (calc === 'LVIDD') entry.datasetReferenceMeasurements.lviddMm = mmVal;
        else if (calc === 'LVPWD') entry.datasetReferenceMeasurements.lvpwdMm = mmVal;
      }
    } else if (detectedSchema === 'cardiology_echo_standard') {
      const id = rec['sourcerecordid'] || rec['record_id'];
      if (!id) {
        errors.push(`Row ${i + 1}: missing sourceRecordId.`);
        continue;
      }
      rows.push({
        sourceRecordId: id,
        frameWidth: toNum(rec['widthpx']),
        frameHeight: toNum(rec['heightpx']),
        fps: toNum(rec['fps']),
        numberOfFrames: toNum(rec['framecount']),
        datasetReferenceMeasurements: {
          measurementOrigin: 'dataset_supplied_reference',
          sourceProvenance: sourceDatasetName,
          lvefPercent: toNum(rec['lvefpercent']),
          edvMl: toNum(rec['edvml']),
          esvMl: toNum(rec['esvml']),
          ivsdMm: toNum(rec['ivsdmm']),
          lviddMm: toNum(rec['lviddmm']),
          lvpwdMm: toNum(rec['lvpwdmm']),
          edFrameIndex: toNum(rec['edframeindex']),
          esFrameIndex: toNum(rec['esframeindex']),
          clinicalNotes: rec['clinicalnotes'] || undefined,
        },
      });
    }
  }

  if (detectedSchema === 'echonet_lvh') {
    rows.push(...Array.from(byId.values()));
  }

  return { rows, errors, detectedSchema };
}

/**
 * Validates that an imported segmentation contour aligns cleanly with the target EchoMediaAsset:
 * - Matching assetId, view, and original pixel dimensions
 * - Valid polygon (>= 3 finite points within [0..widthPx, 0..heightPx])
 * - Valid frameIndex when verifiedFrameCount is known
 * Rejects mismatched or out-of-bounds contours to prevent misaligned clinical overlays.
 */
export function validateEchoSegmentationContourAlignment(
  contour: EchoSegmentationContour,
  asset: EchoMediaAsset
): { valid: boolean; errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (contour.assetId !== asset.assetId) {
    errors.push(
      `Contour assetId "${contour.assetId}" does not match target asset "${asset.assetId}".`
    );
  }
  if (contour.view !== asset.view) {
    errors.push(`Contour view "${contour.view}" does not match asset view "${asset.view}".`);
  }
  if (contour.expectedWidthPx !== asset.widthPx || contour.expectedHeightPx !== asset.heightPx) {
    errors.push(
      `Contour dimensions (${contour.expectedWidthPx}×${contour.expectedHeightPx}) do not match asset dimensions (${asset.widthPx}×${asset.heightPx}).`
    );
  }
  if (!Number.isInteger(contour.frameIndex) || contour.frameIndex < 0) {
    errors.push(`Invalid contour frameIndex "${contour.frameIndex}".`);
  } else if (
    typeof asset.verifiedFrameCount === 'number' &&
    contour.frameIndex >= asset.verifiedFrameCount
  ) {
    errors.push(
      `Contour frameIndex ${contour.frameIndex} exceeds asset verified frame count (${asset.verifiedFrameCount}).`
    );
  }

  if (!Array.isArray(contour.points) || contour.points.length < 3) {
    errors.push('Segmentation contour requires at least 3 polygon points.');
  } else {
    for (let i = 0; i < contour.points.length; i++) {
      const pt: EchoPoint2D = contour.points[i];
      if (
        !Number.isFinite(pt.x) ||
        !Number.isFinite(pt.y) ||
        pt.x < 0 ||
        pt.x > asset.widthPx ||
        pt.y < 0 ||
        pt.y > asset.heightPx
      ) {
        errors.push(
          `Contour point #${i} (${pt.x}, ${pt.y}) lies outside asset bounds (${asset.widthPx}×${asset.heightPx}).`
        );
        break;
      }
    }
  }

  if (contour.provenance === 'automated_segmentation_unverified') {
    warnings.push(
      'Contour is marked automated/unverified — cannot be presented as specialist ground truth until verified.'
    );
  }

  return { valid: errors.length === 0, errors, warnings };
}

/**
 * Firestore Authority Merge (Section 20):
 * Ensures Firestore review/publication/withdrawal/rejection states ALWAYS override local seed
 * catalog metadata. Withdrawn or rejected cases are NEVER resurrected by local seed metadata.
 */
export function mergeEchoCasesWithFirestoreAuthority(
  localCases: CardiologyEchoCaseRecord[],
  firestoreCases: CardiologyEchoCaseRecord[]
): CardiologyEchoCaseRecord[] {
  const firestoreById = new Map<string, CardiologyEchoCaseRecord>();
  for (const fc of firestoreCases) {
    firestoreById.set(fc.id, fc);
  }

  const merged: CardiologyEchoCaseRecord[] = [];
  const seen = new Set<string>();

  for (const local of localCases) {
    seen.add(local.id);
    const authoritative = firestoreById.get(local.id);
    if (authoritative) {
      // Firestore governs workflowStatus, published, checklist, reviewNotes, and version
      merged.push({
        ...local,
        ...authoritative,
        // Preserve private local media URLs if Firestore record omitted transient runtime info
        mediaAssets:
          authoritative.mediaAssets && authoritative.mediaAssets.length > 0
            ? authoritative.mediaAssets
            : local.mediaAssets,
        // Never restore withdrawn or rejected cases to published
        published:
          authoritative.workflowStatus === 'Withdrawn' ||
          authoritative.workflowStatus === 'Rejected'
            ? false
            : Boolean(authoritative.published && authoritative.workflowStatus === 'Published'),
      });
    } else {
      merged.push(local);
    }
  }

  // Append Firestore-only cases not present in local seed catalog
  for (const fc of firestoreCases) {
    if (!seen.has(fc.id)) {
      merged.push({
        ...fc,
        published:
          fc.workflowStatus === 'Withdrawn' || fc.workflowStatus === 'Rejected'
            ? false
            : Boolean(fc.published && fc.workflowStatus === 'Published'),
      });
    }
  }

  return merged;
}
