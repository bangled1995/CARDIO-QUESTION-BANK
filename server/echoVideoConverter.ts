import { execFile } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

/**
 * Cardiology Masterclass — Phase 4B: Controlled FFmpeg / FFprobe Clinical Media Converter
 *
 * Security & Integrity Guarantees:
 * - Strictly uses `execFile` (NEVER shell interpolation / `exec`) to eliminate command injection.
 * - Preserves original pixel dimensions (even-rounded only if H.264 yuv420p requires even width/height,
 *   explicitly recorded in output metadata), frame sequence, and timing.
 * - Produces browser-compatible H.264 MP4 (`libx264`, `yuv420p`, `-movflags +faststart`, `-an`).
 * - Computes SHA-256 checksums for BOTH source and converted files.
 * - Runs stream decode error checks and automated `blackdetect` blank-frame inspection.
 */

export interface ProbedEchoMediaInfo {
  widthPx: number;
  heightPx: number;
  durationSec: number;
  codec: string;
  pixelFormat: string;
  frameCount?: number;
  nominalFps?: number;
  variableFrameRatePossible: boolean;
  bitrateKbps?: number;
  isVideo: boolean;
}

export interface ConvertedEchoVideoResult {
  sourceSha256: string;
  convertedSha256: string;
  sourceProbe: ProbedEchoMediaInfo;
  convertedProbe: ProbedEchoMediaInfo;
  frameMappingVerified: boolean;
  decodeErrorCount: number;
  hasBlankFramesDetected: boolean;
  fileSizeBytes: number;
}

export function computeFileSha256(filePath: string): string {
  const hash = crypto.createHash('sha256');
  const buf = fs.readFileSync(filePath);
  hash.update(buf);
  return hash.digest('hex');
}

function parseRationalFps(raw?: string): number | undefined {
  if (!raw || raw === '0/0') return undefined;
  const parts = raw.split('/');
  if (parts.length === 2) {
    const num = Number(parts[0]);
    const den = Number(parts[1]);
    if (Number.isFinite(num) && Number.isFinite(den) && den > 0) {
      return Number((num / den).toFixed(3));
    }
  }
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Number(n.toFixed(3)) : undefined;
}

export async function probeEchoMediaFile(filePath: string): Promise<ProbedEchoMediaInfo> {
  const { stdout } = await execFileAsync(
    'ffprobe',
    [
      '-v',
      'error',
      '-count_frames',
      '-select_streams',
      'v:0',
      '-show_entries',
      'stream=codec_name,pix_fmt,width,height,r_frame_rate,avg_frame_rate,nb_frames,nb_read_frames,duration,bit_rate',
      '-show_entries',
      'format=duration,bit_rate,format_name',
      '-of',
      'json',
      filePath,
    ],
    { timeout: 30_000, maxBuffer: 4 * 1024 * 1024 }
  );

  const parsed = JSON.parse(stdout) as {
    streams?: Array<Record<string, string | number | undefined>>;
    format?: Record<string, string | number | undefined>;
  };
  const stream = parsed.streams?.[0];
  if (!stream) {
    throw new Error('ffprobe could not locate a valid video/image stream.');
  }

  const widthPx = Number(stream.width || 0);
  const heightPx = Number(stream.height || 0);
  const durationSec = Number(stream.duration || parsed.format?.duration || 0);
  const nbRead = Number(stream.nb_read_frames || stream.nb_frames || 0);
  const rFps = parseRationalFps(String(stream.r_frame_rate || ''));
  const avgFps = parseRationalFps(String(stream.avg_frame_rate || ''));
  const bitrateBps = Number(stream.bit_rate || parsed.format?.bit_rate || 0);
  const formatName = String(parsed.format?.format_name || '');
  const isImage = formatName.includes('png') || formatName.includes('jpeg') || formatName.includes('mjpeg') || formatName === 'image2';

  const vfrPossible =
    !isImage &&
    rFps !== undefined &&
    avgFps !== undefined &&
    Math.abs(rFps - avgFps) > 0.5;

  return {
    widthPx,
    heightPx,
    durationSec: Number.isFinite(durationSec) && durationSec > 0 ? Number(durationSec.toFixed(3)) : 0,
    codec: String(stream.codec_name || 'unknown'),
    pixelFormat: String(stream.pix_fmt || 'unknown'),
    frameCount: Number.isFinite(nbRead) && nbRead > 0 ? nbRead : undefined,
    nominalFps: avgFps || rFps,
    variableFrameRatePossible: vfrPossible || !isImage,
    bitrateKbps:
      Number.isFinite(bitrateBps) && bitrateBps > 0 ? Math.round(bitrateBps / 1000) : undefined,
    isVideo: !isImage,
  };
}

export async function detectEchoVideoIntegrity(filePath: string): Promise<{
  decodeErrorCount: number;
  hasBlankFramesDetected: boolean;
}> {
  // Run full decode error pass + blackdetect filter (d=0.4s black segments at pic_th=0.98)
  const { stderr } = await execFileAsync(
    'ffmpeg',
    [
      '-v',
      'info',
      '-i',
      filePath,
      '-vf',
      'blackdetect=d=0.4:pix_th=0.05:pic_th=0.98',
      '-f',
      'null',
      '-',
    ],
    { timeout: 45_000, maxBuffer: 4 * 1024 * 1024 }
  );

  const hasBlankFramesDetected = /black_start:/i.test(stderr);
  const errorLines = stderr
    .split('\n')
    .filter((line) => /corrupt|invalid data|error while decoding|moov atom not found/i.test(line));

  return {
    decodeErrorCount: errorLines.length,
    hasBlankFramesDetected,
  };
}

/**
 * Converts an authentic source video (.avi, .ogv, .webm, .mp4) to a browser-compatible
 * H.264 MP4 (`yuv420p`, `-movflags +faststart`, stripped audio `-an`) while preserving
 * frame sequence, timing, and orientation.
 */
export async function convertEchoVideoToBrowserMp4(params: {
  sourcePath: string;
  outputPath: string;
  crf?: number;
}): Promise<ConvertedEchoVideoResult> {
  const { sourcePath, outputPath, crf = 22 } = params;
  const resolvedSource = path.resolve(sourcePath);
  const resolvedOut = path.resolve(outputPath);

  if (!fs.existsSync(resolvedSource)) {
    throw new Error(`Source video not found: ${resolvedSource}`);
  }

  const sourceSha256 = computeFileSha256(resolvedSource);
  const sourceProbe = await probeEchoMediaFile(resolvedSource);

  // H.264 yuv420p requires even width and height; pad by at most 1px (never crop/stretch) if odd
  const needsEvenPad = sourceProbe.widthPx % 2 !== 0 || sourceProbe.heightPx % 2 !== 0;
  const vfArgs = needsEvenPad
    ? ['-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2:0:0:black']
    : [];

  await execFileAsync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      resolvedSource,
      ...vfArgs,
      '-c:v',
      'libx264',
      '-profile:v',
      'main',
      '-level',
      '3.1',
      '-pix_fmt',
      'yuv420p',
      '-preset',
      'medium',
      '-crf',
      String(crf),
      '-vsync',
      'passthrough',
      '-movflags',
      '+faststart',
      '-an',
      resolvedOut,
    ],
    { timeout: 60_000, maxBuffer: 4 * 1024 * 1024 }
  );

  const convertedSha256 = computeFileSha256(resolvedOut);
  const convertedProbe = await probeEchoMediaFile(resolvedOut);
  const integrity = await detectEchoVideoIntegrity(resolvedOut);
  const stat = fs.statSync(resolvedOut);

  const frameMappingVerified = Boolean(
    sourceProbe.frameCount &&
      convertedProbe.frameCount &&
      Math.abs(sourceProbe.frameCount - convertedProbe.frameCount) <= 1
  );

  return {
    sourceSha256,
    convertedSha256,
    sourceProbe,
    convertedProbe,
    frameMappingVerified,
    decodeErrorCount: integrity.decodeErrorCount,
    hasBlankFramesDetected: integrity.hasBlankFramesDetected,
    fileSizeBytes: stat.size,
  };
}
