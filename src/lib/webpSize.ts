import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// Reads a WebP's pixel size from its header (VP8, VP8L or VP8X) at build time.
// Returns null when the file is missing or not a WebP.
export function webpSize(publicPath: string): { w: number; h: number } | null {
  try {
    const b = readFileSync(join(process.cwd(), 'public', publicPath));
    if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null;
    const chunk = b.toString('ascii', 12, 16);
    if (chunk === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === 'VP8X') return { w: b.readUIntLE(24, 3) + 1, h: b.readUIntLE(27, 3) + 1 };
  } catch {}
  return null;
}
