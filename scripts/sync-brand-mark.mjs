#!/usr/bin/env node
/**
 * Copy the canonical mark folder into the Next.js / browser favicon locations
 * so a logo swap is only public/brand/mark/* (+ sidebar width/height in
 * src/lib/brand-mark.ts if the aspect ratio changes).
 */
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const mark = join(root, "public/brand/mark");
const copies = [
  [join(mark, "favicon-32.png"), join(root, "src/app/icon.png")],
  [join(mark, "apple-touch-180.png"), join(root, "src/app/apple-icon.png")],
  [join(mark, "favicon.ico"), join(root, "public/favicon.ico")],
];

for (const [from, to] of copies) {
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log(`sync-brand-mark: ${from.replace(root + "/", "")} -> ${to.replace(root + "/", "")}`);
}
