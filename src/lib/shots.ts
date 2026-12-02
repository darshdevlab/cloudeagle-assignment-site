import manifest from "@/content/screens.json";
import type { Shot } from "@/components/Gallery";
import { KEY_FRAMES, captionFor } from "@/lib/journey";

/** Distinctive, mid-tone key frames for the competitor index (not a blank docs header or a near-black signup). */
const COVER: Record<string, string> = {
  dlthub: "05_docs_rest_scaffold_secrets",
  nango: "08_catalog_loaded",
  ampersand: "15_ask_andi",
  workato: "12_connector_editor_source_code_and_test_console",
};

export function shotsFor(slug: string, keys: string[] = []): Shot[] {
  const items = (manifest as Record<string, { file: string; w: number; h: number; tw: number; th: number }[]>)[slug] ?? [];
  const keySet = keys.length ? keys : (KEY_FRAMES[slug] ?? []);
  return items.map((it) => ({
    src: `/media/screens/${slug}/${it.file}.webp`,
    thumb: `/media/screens/${slug}/${it.file}.thumb.webp`,
    w: it.w, h: it.h, tw: it.tw, th: it.th,
    step: /^(\d+[a-z]?)/.exec(it.file)?.[1] ?? "",
    caption: captionFor(slug, it.file),
    key: keySet.includes(it.file),
    file: it.file,
  }));
}

export function coverShot(slug: string, shots: (Shot & { file?: string })[]): Shot {
  const want = COVER[slug];
  const byFile = (name: string) => shots.find((s) => s.file === name || s.src.endsWith(`/${name}.webp`));
  return (want && byFile(want)) || shots.find((s) => s.key) || shots[3] || shots[0];
}
