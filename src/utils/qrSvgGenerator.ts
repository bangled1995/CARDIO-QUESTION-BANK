/**
 * Lightweight, zero-dependency, standards-compliant QR Code SVG matrix generator
 * (ISO/IEC 18004 Byte Mode, Error Correction Level M, Versions 1–8 up to 152 UTF-8 bytes).
 *
 * Used by the Admin Share Application panel to generate genuine scannable QR codes
 * for the Shared Application URL and secure invitation links without external API calls.
 */

// GF(256) log/antilog tables with primitive polynomial 0x11d (x^8 + x^4 + x^3 + x^2 + 1)
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsEncodeBlock(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(ecCount);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ res[0];
    res.copyWithin(0, 1);
    res[ecCount - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecCount; j++) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
  }
  return res;
}

interface QrVersionSpec {
  version: number;
  size: number;
  totalDataBytes: number;
  ecPerBlock: number;
  blocksGroup1: [number, number]; // [numBlocks, dataBytesPerBlock]
  blocksGroup2: [number, number];
  alignmentCenters: number[];
}

// Error Correction Level M specs for Versions 1–8 (supports up to 152 bytes)
const QR_SPECS_M: QrVersionSpec[] = [
  { version: 1, size: 21, totalDataBytes: 16, ecPerBlock: 10, blocksGroup1: [1, 16], blocksGroup2: [0, 0], alignmentCenters: [] },
  { version: 2, size: 25, totalDataBytes: 28, ecPerBlock: 16, blocksGroup1: [1, 28], blocksGroup2: [0, 0], alignmentCenters: [6, 18] },
  { version: 3, size: 29, totalDataBytes: 44, ecPerBlock: 26, blocksGroup1: [1, 44], blocksGroup2: [0, 0], alignmentCenters: [6, 22] },
  { version: 4, size: 33, totalDataBytes: 64, ecPerBlock: 18, blocksGroup1: [2, 32], blocksGroup2: [0, 0], alignmentCenters: [6, 26] },
  { version: 5, size: 37, totalDataBytes: 86, ecPerBlock: 24, blocksGroup1: [2, 43], blocksGroup2: [0, 0], alignmentCenters: [6, 30] },
  { version: 6, size: 41, totalDataBytes: 108, ecPerBlock: 16, blocksGroup1: [4, 27], blocksGroup2: [0, 0], alignmentCenters: [6, 34] },
  { version: 7, size: 45, totalDataBytes: 124, ecPerBlock: 18, blocksGroup1: [4, 31], blocksGroup2: [0, 0], alignmentCenters: [6, 22, 38] },
  { version: 8, size: 49, totalDataBytes: 154, ecPerBlock: 22, blocksGroup1: [2, 38], blocksGroup2: [2, 39], alignmentCenters: [6, 24, 42] },
];

// Format info bits for EC Level M (00) with mask 0..7, BCH(15,5) XOR 0x5412
const FORMAT_BITS_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];
// Version info bits for Version 7 & 8 (Golay 18,6)
const VERSION_BITS: Record<number, number> = {
  7: 0x07c94,
  8: 0x085bc,
};

function chooseSpec(byteLen: number): QrVersionSpec {
  for (const spec of QR_SPECS_M) {
    // 4-bit mode + 8-bit char count + payload bytes
    if (byteLen + 2 <= spec.totalDataBytes) return spec;
  }
  return QR_SPECS_M[QR_SPECS_M.length - 1];
}

export interface QrMatrix {
  size: number;
  modules: boolean[][];
}

export function generateQrMatrix(text: string): QrMatrix {
  const bytes = new TextEncoder().encode(text);
  const spec = chooseSpec(bytes.length);
  const clampedBytes = bytes.slice(0, Math.max(1, spec.totalDataBytes - 2));

  // Build data bit stream: Mode 0100 (Byte), 8-bit length, payload, terminator, padding
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(clampedBytes.length, 8);
  for (const b of clampedBytes) pushBits(b, 8);

  const totalDataBits = spec.totalDataBytes * 8;
  const term = Math.min(4, totalDataBits - bits.length);
  pushBits(0, term);
  while (bits.length % 8 !== 0) bits.push(0);

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bits.length < totalDataBits) {
    pushBits(padBytes[padIdx % 2], 8);
    padIdx += 1;
  }

  const dataBytes = new Uint8Array(spec.totalDataBytes);
  for (let i = 0; i < spec.totalDataBytes; i++) {
    let val = 0;
    for (let b = 0; b < 8; b++) val = (val << 1) | bits[i * 8 + b];
    dataBytes[i] = val;
  }

  // Split into RS blocks & interleave
  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let offset = 0;
  for (const [count, len] of [spec.blocksGroup1, spec.blocksGroup2]) {
    for (let i = 0; i < count; i++) {
      const blk = dataBytes.slice(offset, offset + len);
      offset += len;
      dataBlocks.push(blk);
      ecBlocks.push(rsEncodeBlock(blk, spec.ecPerBlock));
    }
  }

  const codewords: number[] = [];
  const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
  for (let i = 0; i < maxDataLen; i++) {
    for (const blk of dataBlocks) {
      if (i < blk.length) codewords.push(blk[i]);
    }
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (const blk of ecBlocks) {
      codewords.push(blk[i]);
    }
  }

  const n = spec.size;
  const modules: boolean[][] = Array.from({ length: n }, () => Array(n).fill(false));
  const isFunc: boolean[][] = Array.from({ length: n }, () => Array(n).fill(false));

  const setFunc = (r: number, c: number, dark: boolean) => {
    if (r < 0 || r >= n || c < 0 || c >= n) return;
    modules[r][c] = dark;
    isFunc[r][c] = true;
  };

  // Finder patterns + separators
  const drawFinder = (r0: number, c0: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r < 0 || r >= n || c < 0 || c >= n) continue;
        const inBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        const inSep = dr === -1 || dr === 7 || dc === -1 || dc === 7;
        setFunc(r, c, !inSep && (inBorder || inCenter));
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Alignment patterns
  const centers = spec.alignmentCenters;
  for (const r of centers) {
    for (const c of centers) {
      if (isFunc[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(r + dr, c + dc, dist === 2 || dist === 0);
        }
      }
    }
  }

  // Reserve format info + dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setFunc(8, i, false);
      setFunc(i, 8, false);
    }
  }
  for (let i = 0; i < 8; i++) {
    setFunc(8, n - 1 - i, false);
    if (i < 7) setFunc(n - 1 - i, 8, false);
  }
  setFunc(n - 8, 8, true);

  // Version info for Version >= 7
  const vBits = VERSION_BITS[spec.version];
  if (vBits !== undefined) {
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >>> i) & 1) === 1;
      const a = Math.floor(i / 3);
      const b = n - 11 + (i % 3);
      setFunc(a, b, bit);
      setFunc(b, a, bit);
    }
  }

  // Place data bits in upward/downward zigzag with mask 0 ((r + c) % 2 === 0)
  const maskId = 0;
  let bitIdx = 0;
  const totalStreamBits = codewords.length * 8;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upward = ((n - 1 - right) >> 1) % 2 === 0;
    for (let step = 0; step < n; step++) {
      const r = upward ? n - 1 - step : step;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (isFunc[r][c]) continue;
        let bit = false;
        if (bitIdx < totalStreamBits) {
          bit = ((codewords[bitIdx >> 3] >>> (7 - (bitIdx & 7))) & 1) === 1;
        }
        bitIdx += 1;
        const invert = (r + c) % 2 === 0;
        modules[r][c] = invert ? !bit : bit;
      }
    }
  }

  // Write format info for mask 0, EC Level M
  const fmt = FORMAT_BITS_M[maskId];
  const fBit = (i: number) => ((fmt >>> i) & 1) === 1;
  for (let i = 0; i <= 5; i++) modules[8][i] = fBit(14 - i);
  modules[8][7] = fBit(8);
  modules[8][8] = fBit(7);
  modules[7][8] = fBit(6);
  for (let i = 0; i <= 5; i++) modules[5 - i][8] = fBit(5 - i);

  for (let i = 0; i <= 7; i++) modules[8][n - 1 - i] = fBit(i);
  for (let i = 0; i <= 6; i++) modules[n - 1 - i][8] = fBit(14 - i);

  return { size: n, modules };
}

export function qrMatrixToSvgPath(matrix: QrMatrix): string {
  const parts: string[] = [];
  for (let r = 0; r < matrix.size; r++) {
    for (let c = 0; c < matrix.size; c++) {
      if (matrix.modules[r][c]) {
        parts.push(`M${c},${r}h1v1h-1z`);
      }
    }
  }
  return parts.join('');
}

export function generateQrSvgPath(text: string): { size: number; version: number; pathD: string } {
  const matrix = generateQrMatrix(text);
  const version = Math.max(1, Math.round((matrix.size - 17) / 4));
  return {
    size: matrix.size,
    version,
    pathD: qrMatrixToSvgPath(matrix),
  };
}
