/**
 * Keep SHOW_FULL_SITE and vercel.json redirects in sync.
 * Static export has no Next server, so hidden routes are 308'd in vercel.json.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const flags = readFileSync(join(root, "src/lib/site-flags.ts"), "utf8");
const m = flags.match(/export const SHOW_FULL_SITE = (true|false);/);
if (!m) {
  console.error("check-hidden-redirects: could not read SHOW_FULL_SITE");
  process.exit(1);
}
const showFull = m[1] === "true";
const vercel = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8"));
const redirects = Array.isArray(vercel.redirects) ? vercel.redirects : [];
const hidden = redirects.filter((r) => r.destination === "/start" && r.statusCode === 308);
const required = [
  "/competitors",
  "/competitors/:path*",
  "/problem",
  "/solution",
  "/safeguards",
  "/architecture",
  "/design-system",
  "/simulation",
  "/roadmap",
  "/competitors.txt",
  "/problem.txt",
  "/media/:path*",
];

if (showFull) {
  if (hidden.length) {
    console.error(
      "check-hidden-redirects: SHOW_FULL_SITE is true, but vercel.json still 308s to /start. Remove those redirects.",
    );
    process.exit(1);
  }
  console.log("check-hidden-redirects: full site, no hidden-route redirects.");
} else {
  const sources = new Set(hidden.map((r) => r.source));
  const missing = required.filter((s) => !sources.has(s));
  if (missing.length) {
    console.error("check-hidden-redirects: missing 308s in vercel.json:", missing.join(", "));
    process.exit(1);
  }
  console.log(`check-hidden-redirects: ${hidden.length} hidden-route 308s in vercel.json.`);
}
