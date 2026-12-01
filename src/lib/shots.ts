import manifest from "@/content/screens.json";
import type { Shot } from "@/components/Gallery";

const WORDS: Record<string, string> = { sdk: "SDK", ai: "AI", api: "API", apis: "APIs", oauth: "OAuth", jwt: "JWT", saml: "SAML", ide: "IDE", dev: "dev", prod: "prod", env: "env", rest: "REST", gh: "GitHub", org: "org", cli: "CLI", rbac: "RBAC", airo: "AIRO", andi: "Andi", calendly: "Calendly", google: "Google", github: "GitHub", dlt: "dlt", v2: "v2", "403": "403", moreinfo: "more info" };

/** Distinctive, mid-tone key frames for the competitor index (not a blank docs header or a near-black signup). */
const COVER: Record<string, string> = {
  dlthub: "05_docs_rest_scaffold_secrets",
  nango: "08_catalog_loaded",
  ampersand: "15_ask_andi",
};

export function caption(file: string) {
  const words = file.replace(/^\d+[a-z]?_/, "").split("_").map((w) => WORDS[w] ?? w);
  const s = words.join(" ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function shotsFor(slug: string, keys: string[] = []): Shot[] {
  const items = (manifest as Record<string, { file: string; w: number; h: number; tw: number; th: number }[]>)[slug] ?? [];
  return items.map((it) => ({
    src: `/media/screens/${slug}/${it.file}.webp`,
    thumb: `/media/screens/${slug}/${it.file}.thumb.webp`,
    w: it.w, h: it.h, tw: it.tw, th: it.th,
    step: /^(\d+[a-z]?)/.exec(it.file)?.[1] ?? "",
    caption: caption(it.file),
    key: keys.includes(it.file),
    file: it.file,
  }));
}

export function coverShot(slug: string, shots: (Shot & { file?: string })[]): Shot {
  const want = COVER[slug];
  const byFile = (name: string) => shots.find((s) => s.file === name || s.src.endsWith(`/${name}.webp`));
  return (want && byFile(want)) || shots.find((s) => s.key) || shots[3] || shots[0];
}
