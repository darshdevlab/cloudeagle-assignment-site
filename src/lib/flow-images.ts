import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type FlowImageMeta = {
  src: string;
  width: number;
  height: number;
};

/** Build-time lookup for /public/prd/flows/*.png (or jpg/webp). Missing files are expected until FigJam exports are attached. */
export function getFlowImage(file: string): FlowImageMeta | null {
  const abs = join(process.cwd(), "public", "prd", "flows", file);
  if (!existsSync(abs)) return null;
  const buf = readFileSync(abs);
  const dim = readDim(buf);
  return {
    src: `/prd/flows/${file}`,
    width: dim?.w ?? 1600,
    height: dim?.h ?? 900,
  };
}

function readDim(buf: Buffer): { w: number; h: number } | null {
  if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  if (buf.length >= 30 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) break;
      const marker = buf[i + 1];
      const size = buf.readUInt16BE(i + 2);
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
      }
      i += 2 + size;
    }
  }
  if (buf.length >= 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const kind = buf.toString("ascii", 12, 16);
    if (kind === "VP8X") return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
    if (kind === "VP8 " && buf[20] === 0x9d && buf[21] === 0x01 && buf[22] === 0x2a) {
      return { w: buf.readUInt16LE(23) & 0x3fff, h: buf.readUInt16LE(25) & 0x3fff };
    }
    if (kind === "VP8L") {
      const bits = buf.readUInt32LE(21);
      return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  return null;
}
