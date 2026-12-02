import fs from "node:fs";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import GithubSlugger from "github-slugger";
import { SCORE_DIMS, comparisonIndex } from "@/lib/nav";

const FILE = path.join(process.cwd(), "content", "teardown.md");

/** Site-wide hygiene: no personal email addresses or account names on the site. */
function sanitize(md: string) {
  return md
    .replace(/Google sign-up with [\w.+-]+@[\w.-]+/g, "Google sign-up with a personal account")
    .replace(/\(([\w.+-]+@gmail\.com)\)/g, "(personal account)")
    .replace(/`[\w.+-]+@gmail\.com`/g, "`personal account`")
    .replace(/[\w.+-]+@gmail\.com/g, "personal account");
}

/** Strip internal paths, process asides, and leftover punctuation after removals. */
export function clean(md: string) {
  let s = sanitize(md);
  s = s.replace(/\s*Re-done from the start \([^)]*\)\.\s*/g, " ");
  s = s.replace(/\s*\(left undone on purpose\)/g, "");
  s = s.replace(/\s*\(use `screens\/[^`]+`, not the earlier `screens\/[^`]+` set\)/g, "");
  // entire screenshot / key-frame inventory lines
  s = s.replace(/\*\*Screenshots:\*\*[^\n]*\n?/g, "");
  s = s.replace(/Key frames:\s*[^\n]*\n?/g, "");
  // recording / screenshot file paths (keep duration if present)
  s = s.replace(/Recording:\s*`recordings\/[^`]+`\s*(\([^)]+\))?/g, (_m, dur?: string) => (dur ? `Recording ${dur}` : "Recording"));
  s = s.replace(/`?(?:recordings|screens)\/[^\s`,)]+`?/g, "");
  s = s.replace(/The file saved as \s+is a mis-capture of the empty Connections page\./g,
    "A capture labelled as User Groups was a mis-capture of the empty Connections page and is not shown.");
  s = s.replace(/\(mis-capture:[^)]*\)/g, "");
  // tidy punctuation left by removals
  s = s.replace(/Recording:\s*,/g, "Recording,");
  s = s.replace(/[ \t]{2,}/g, " ");
  s = s.replace(/ +\n/g, "\n");
  s = s.replace(/\n{3,}/g, "\n\n");
  return s.trim();
}

/** Split long prose paragraphs so none runs more than four sentences. */
function shortenParagraphs(md: string) {
  return md.split("\n").map((line) => {
    if (!line.trim()) return line;
    if (/^(\s*[-*|>]|#{1,6}\s|\s*\d+\.\s)/.test(line) || line.includes("|")) return line;
    const parts = line.split(/(?<=[.!?])\s+(?=[A-Z“"])/);
    if (parts.length <= 4) return line;
    const chunks: string[] = [];
    for (let i = 0; i < parts.length; i += 4) chunks.push(parts.slice(i, i + 4).join(" "));
    return chunks.join("\n\n");
  }).join("\n");
}

function stripMd(s: string) {
  return s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^[-*]\s+/, "")
    .replace(/^\d+\.\s+/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function wordList(text: string) {
  return (stripMd(text).match(/[A-Za-z0-9][A-Za-z0-9''’.-]*/g) ?? []);
}

function wordCount(text: string) {
  return wordList(text).length;
}

/** Visible words in markdown, ignoring tables (those stay in the open). */
export function visibleWords(md: string) {
  const noTables = md.replace(/(^|\n)(?:\|[^\n]*\n)+/g, "\n");
  return wordCount(noTables);
}

function splitSentences(text: string) {
  const plain = text.replace(/\s+/g, " ").trim();
  if (!plain) return [] as string[];
  const out: string[] = [];
  const re = /(.+?(?:(?<!\d)[.!?][”"]?(?=\s+(?:[A-Z“"‘(]|[-*]\s|\d+\.\s)|\s*$)|$))/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(plain))) {
    const s = m[1].trim();
    if (s) out.push(s);
  }
  return out.length ? out : [plain];
}

function firstSentence(text: string) {
  const plain = stripMd(text);
  const m = /^.+?(?<!\d)[.!?][”"]?(?=\s|$)/.exec(plain);
  return (m?.[0] ?? plain).trim();
}

function polishTakeaway(s: string) {
  let t = s.trim();
  if (/^[a-z]/.test(t)) {
    const q = /“([^”]+[.!]?)”|"([^"]+[.!?]?)"/.exec(s);
    const quoted = q?.[1] ?? q?.[2];
    if (quoted) t = quoted.trim();
  }
  const stripped = /[:;]\s*$/.test(t);
  t = t.replace(/[:;]\s*$/, "");
  if (stripped && t && !/[.!?]$/.test(t)) t += ".";
  return t;
}

function isTableBlock(p: string) {
  return /^\s*\|/.test(p) || /\|[-:]+\|/.test(p);
}

function isInventory(p: string) {
  return /^\*\*Screenshots/.test(p) || /^Key frames:/.test(p) || /^Recording:/.test(p) || p.startsWith("#");
}

function isCitationIntro(p: string) {
  const s = stripMd(p);
  return /^(Official sequence|From the official)\b/i.test(s) && /:\s*$/.test(s);
}

function isWorkflowLabel(p: string) {
  return /^\*\*Workflow seen/i.test(p) || /^Workflow seen\b/i.test(stripMd(p));
}

function isMovedProse(p: string) {
  const s = stripMd(p);
  return /^(Hands-on|Safeguards observed|Gated \/ paywalled|Gated\b|Limits\b|Caveat\b)/i.test(s)
    || /^\*\*(Hands-on|Safeguards observed|Gated|Caveat|Limits)\b/i.test(p);
}

/** One-sentence takeaway taken only from the section's existing text. */
export function takeawayFrom(sectionMd: string) {
  const pitch = /\|?\s*\*?\*?Pitch\*?\*?\s*\|\s*(.+?)\s*\|/.exec(sectionMd);
  if (pitch) return stripMd(pitch[1]);
  const paras = sectionMd.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);

  const skip = (p: string) => isTableBlock(p) || isInventory(p) || p.startsWith("#") || isCitationIntro(p);

  for (const p of paras) {
    if (skip(p) || isMovedProse(p) || isWorkflowLabel(p)) continue;
    if (/^\d+\.\s/.test(p) || /^[-*]\s/.test(p) || /\n\d+\.\s/.test(p) || /\n[-*]\s/.test(p)) continue;
    const sentence = polishTakeaway(firstSentence(p));
    if (sentence && sentence !== "1.") return sentence;
  }

  for (const p of paras) {
    if (!/^\*\*Caveat/i.test(p) && !/^Caveat\b/i.test(stripMd(p))) continue;
    const t = p.replace(/^\*\*Caveat[^*]*\*\*:?\s*/i, "").replace(/^Caveat[^:]*:\s*/i, "");
    const sentence = polishTakeaway(firstSentence(t));
    if (sentence) return sentence;
  }

  const official = firstOfficialItems(sectionMd);
  if (official.length) {
    const sents = splitSentences(stripMd(official[official.length - 1]));
    if (sents.length) {
      const strong = sents.find((s) => /\bpaus|not live|until released|stay offline|human starts\b/i.test(s));
      const mid = [...sents].reverse().find((s) => /\bproduction|release|review|validate|limit\b/i.test(s));
      const hit = strong ?? mid ?? (sents.length >= 2 ? sents[1] : sents[0]);
      if (hit) return polishTakeaway(firstSentence(hit));
    }
  }

  for (const p of paras) {
    if (!/^(Limits\b|\*\*Limits\b)/i.test(p) && !/^Limits the official page states:/i.test(stripMd(p))) continue;
    const t = p.replace(/^Limits the official page states:\s*/i, "").replace(/^\*\*Limits[^*]*\*\*:?\s*/i, "");
    const sentence = polishTakeaway(firstSentence(t));
    if (sentence) return sentence;
  }

  for (const p of paras) {
    if (!/^\*\*Safeguards observed/i.test(p) && !/^Safeguards observed/i.test(stripMd(p))) continue;
    const t = p.replace(/^\*\*Safeguards observed\.?\*\*\s*/i, "").replace(/^Safeguards observed\.?\s*/i, "");
    const sentence = polishTakeaway(firstSentence(t));
    if (sentence) return sentence;
  }

  if (official.length) {
    const sentence = polishTakeaway(firstSentence(official[0]));
    if (sentence && sentence !== "1.") return sentence;
  }

  for (const p of paras) {
    if (skip(p)) continue;
    const sentence = polishTakeaway(firstSentence(p.split("\n")[0]));
    if (sentence && sentence !== "1.") return sentence;
  }
  return "";
}

type MdBlock =
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "prose"; text: string };

function blocksOf(md: string): MdBlock[] {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const blocks: MdBlock[] = [];
  let i = 0;
  const pushProse = (text: string) => {
    const t = text.trim();
    if (t) blocks.push({ kind: "prose", text: t });
  };
  while (i < lines.length) {
    if (!lines[i].trim()) { i++; continue; }
    if (/^\d+\.\s/.test(lines[i]) || /^[-*]\s/.test(lines[i])) {
      const ordered = /^\d+\.\s/.test(lines[i]);
      const items: string[] = [];
      const startRe = ordered ? /^\d+\.\s/ : /^[-*]\s/;
      while (i < lines.length) {
        if (!startRe.test(lines[i])) break;
        let item = lines[i].replace(startRe, "");
        i++;
        while (
          i < lines.length
          && lines[i].trim()
          && !/^\d+\.\s/.test(lines[i])
          && !/^[-*]\s/.test(lines[i])
          && !/^\*\*[A-Z]/.test(lines[i])
          && !/^#{1,6}\s/.test(lines[i])
        ) {
          item += " " + lines[i].trim();
          i++;
        }
        items.push(item.trim());
      }
      blocks.push({ kind: "list", ordered, items });
      continue;
    }
    const chunk = [lines[i]];
    i++;
    while (
      i < lines.length
      && lines[i].trim()
      && !/^\d+\.\s/.test(lines[i])
      && !/^[-*]\s/.test(lines[i])
    ) {
      chunk.push(lines[i]);
      i++;
    }
    pushProse(chunk.join("\n"));
  }
  return blocks;
}

function firstOfficialItems(md: string) {
  const blocks = blocksOf(md);
  for (const b of blocks) {
    if (b.kind === "prose" && isWorkflowLabel(b.text)) return [];
    if (b.kind === "list" && b.ordered) return b.items;
  }
  return [];
}

function dropTrailingLinks(s: string) {
  return s.replace(/(?:\s*\((?:\s*\[[^\]]+\]\(https?:[^)]+\)\s*,?)+\s*\))+\s*$/g, "").trim();
}

function dropAsidesAndPaths(s: string) {
  let t = dropTrailingLinks(s);
  t = t.replace(/\[([^\]]+)\]\(https?:[^)]+\)/g, "$1");
  t = t.replace(/`([^`]+)`/g, (_m, code: string) => {
    if (code.includes("/") && code.split("/").filter(Boolean).length > 1 && !/^\/[A-Za-z0-9-]+$/.test(code)) return "";
    if (/\s/.test(code) && /\b(pip|uvx|uv|npx|npm|apt|pnpm)\b/.test(code)) return "";
    if (/[<>]/.test(code)) return "`" + code + "`";
    return code;
  });
  t = t.replace(/\s*\(([^)]*)\)/g, (m, inner: string) => {
    if (/^HTTP\s*\d+/i.test(inner) || /^(NEW|BETA|beta|partial)$/i.test(inner)) return m;
    return "";
  });
  t = t.replace(/:\s*\./g, ".");
  t = t.replace(/[ \t]{2,}/g, " ").replace(/\s+([.,;:])/g, "$1").replace(/\s+\u2014/g, " \u2014").trim();
  return t;
}

function cutToWords(sentence: string, max: number) {
  if (wordCount(sentence) <= max) return sentence.trim();
  const clauses = sentence.split(/(?<=[;:\u2014.\u2013])\s+/);
  let acc = "";
  let n = 0;
  const take = (piece: string) => {
    const w = wordCount(piece);
    if (!acc) {
      if (w <= max) { acc = piece.trim(); n = w; return true; }
      const commas = piece.split(/(?<=,)\s+/);
      let a = "";
      let c = 0;
      for (const part of commas) {
        const pw = wordCount(part);
        if (!a) {
          if (pw <= max) { a = part.trim(); c = pw; continue; }
          const tokens = part.split(/(\s+)/);
          let t = "";
          let tw = 0;
          for (const tok of tokens) {
            const nw = wordCount(tok);
            if (!nw) { if (t) t += tok; continue; }
            if (tw + nw > max) break;
            t += tok;
            tw += nw;
          }
          a = t.trim();
          c = tw;
          break;
        }
        if (c + pw <= max) { a += (a.endsWith(",") ? " " : " ") + part.trim(); c += pw; }
        else break;
      }
      acc = a;
      n = c;
      return false;
    }
    if (n + w <= max) { acc = `${acc} ${piece.trim()}`; n += w; return true; }
    return false;
  };
  for (const c of clauses) {
    if (!take(c)) break;
  }
  const cut = acc.trim().replace(/[,;:]+$/, "");
  return extendHanging(sentence, cut, max + 4);
}

const HANGING = new Set(["a","an","the","in","on","of","for","to","via","and","or","per","with","from","by","into","than","that","this","its","their","affected","custom","each","any","no","not","as"]);

function extendHanging(original: string, cut: string, max: number) {
  if (!cut) return cut;
  const all = wordList(original);
  const used = wordList(cut);
  if (!used.length || used.length >= all.length) return cut;
  const prefix = used.every((w, i) => all[i]?.toLowerCase() === w.toLowerCase());
  if (!prefix) return cut;
  let n = used.length;
  const out = used.slice();
  while (n < all.length && n < max && HANGING.has(out[out.length - 1].toLowerCase())) {
    out.push(all[n]);
    n++;
  }
  if (out.length === used.length) return cut;
  const extra = all.slice(used.length, out.length).join(" ");
  return `${cut} ${extra}`.trim();
}

const STEP_WORD_TARGET = 15;
const STEP_WORD_KEEP = 18;
const PART_WORD_LIMIT = 200;

function compactItem(rawItem: string): { visible: string; rest: string } {
  const original = dropTrailingLinks(rawItem.trim());
  const cleaned = dropAsidesAndPaths(original);
  if (!cleaned) return { visible: original, rest: "" };
  if (wordCount(cleaned) <= STEP_WORD_KEEP) {
    return { visible: boldAction(cleaned), rest: remainderText(original, cleaned) };
  }
  const sents = splitSentences(cleaned);
  const picked: string[] = [];
  let count = 0;
  for (const sent of sents) {
    const w = wordCount(sent);
    if (!picked.length) {
      if (w <= STEP_WORD_KEEP) {
        picked.push(sent);
        count = w;
        if (count >= STEP_WORD_TARGET) break;
        continue;
      }
      picked.push(cutToWords(sent, STEP_WORD_KEEP));
      count = wordCount(picked[0]);
      break;
    }
    if (count + w <= STEP_WORD_KEEP) {
      picked.push(sent);
      count += w;
      if (count >= STEP_WORD_TARGET) break;
      continue;
    }
    break;
  }
  const visible = boldAction(picked.join(" ").replace(/\s*[\u2014\u2013-]\s*$/, ""));
  return { visible, rest: remainderText(original, picked.join(" ")) };
}

function boldAction(line: string) {
  const sents = splitSentences(line.trim());
  if (!sents.length) return line;
  const act = sents[0].replace(/\*\*/g, "").trim();
  const bold = `**${act.replace(/[.]$/, "")}.**`;
  const tail = sents.slice(1).join(" ");
  return tail ? `${bold} ${tail}` : bold;
}

function remainderText(original: string, visiblePlain: string) {
  const used = dropAsidesAndPaths(stripMd(visiblePlain));
  const orig = dropTrailingLinks(original.trim());
  if (!used) return orig;
  const leftover: string[] = [];
  const usedWords = wordList(used).map((w) => w.toLowerCase());
  const usedStr = usedWords.join(" ");
  for (const s of splitSentences(orig)) {
    const cleaned = dropAsidesAndPaths(s);
    if (!cleaned) continue;
    if (used.includes(cleaned) || usedStr.includes(wordList(cleaned).join(" ").toLowerCase())) continue;
    if (cleaned.startsWith(used)) {
      const tail = cleaned.slice(used.length).replace(/^[\s.,;:\u2014\u2013-]+/, "").trim();
      if (tail) leftover.push(tail);
      continue;
    }
    const sentWords = wordList(cleaned);
    let cutAt = -1;
    for (let k = sentWords.length; k >= 3; k--) {
      const prefix = sentWords.slice(0, k).join(" ").toLowerCase();
      if (usedStr.endsWith(prefix)) { cutAt = k; break; }
    }
    if (cutAt > 0 && cutAt < sentWords.length) {
      leftover.push(sentWords.slice(cutAt).join(" "));
      continue;
    }
    leftover.push(s);
  }
  const asides: string[] = [];
  for (const m of orig.matchAll(/`[^`]+`|\(([^)]*)\)/g)) {
    const token = m[0];
    const inner = m[1] ?? "";
    if (token.startsWith("(") && (/^HTTP\s*\d+/i.test(inner) || /^(NEW|BETA|beta|partial)$/i.test(inner))) continue;
    if (leftover.some((s) => s.includes(token) || (inner && s.includes(inner)))) continue;
    const tplain = dropAsidesAndPaths(token);
    if (tplain && used.includes(tplain)) continue;
    asides.push(token);
  }
  return [...asides, ...leftover].join(" ").trim();
}

function compactPart(heading: string, rawBody: string, cleaned: string) {
  const takeaway = takeawayFrom(clean(rawBody));
  const sources = sourcesOf(rawBody);
  const notes = evidenceBits(rawBody, cleaned);
  const isWorkflow = /\bUser workflow\b/i.test(heading);
  const nonTable = visibleWords(cleaned);
  const pageEst = nonTable + wordCount(takeaway) + wordCount(heading.replace(/^\d+\.\s*/, "")) + 1;
  const needsCompact = isWorkflow || (!/\bPricing and business numbers\b/i.test(heading) && pageEst >= PART_WORD_LIMIT);
  if (!needsCompact) {
    return { takeaway, bodyMd: shortenParagraphs(cleaned), evidenceMd: "", sources, notes };
  }

  const blocks = blocksOf(cleaned);
  const official = firstOfficialItems(cleaned);
  const visible: string[] = [];
  const evidence: string[] = [];
  let sawWorkflowLabel = false;
  let usedOfficial = false;
  let usedFallbackList = false;

  for (const b of blocks) {
    if (b.kind === "prose") {
      if (isWorkflowLabel(b.text)) {
        sawWorkflowLabel = true;
        evidence.push(b.text);
        continue;
      }
      if (isCitationIntro(b.text) || isMovedProse(b.text) || isInventory(b.text)) {
        evidence.push(b.text);
        continue;
      }
      if (isTableBlock(b.text)) {
        visible.push(b.text);
        continue;
      }
      // Keep a short opening claim in the open; longer leftover prose goes to Evidence.
      if (!sawWorkflowLabel && !usedOfficial && wordCount(b.text) <= 40) {
        const sameAsTakeaway = stripMd(b.text).replace(/[:;]\s*$/, "") === takeaway.replace(/[:;]\s*$/, "");
        if (sameAsTakeaway) evidence.push(b.text);
        else visible.push(b.text);
      } else {
        evidence.push(b.text);
      }
      continue;
    }

    const isOfficial = Boolean(b.ordered && !sawWorkflowLabel && !usedOfficial && official.length && b.items[0] === official[0]);
    const isFallback = b.ordered && official.length === 0 && !usedFallbackList && (sawWorkflowLabel || isWorkflow);

    if (isOfficial || isFallback) {
      if (isOfficial) usedOfficial = true;
      if (isFallback) usedFallbackList = true;
      const compacted = b.items.map((item, i) => {
        const { visible: line, rest } = compactItem(item);
        return { n: i + 1, line, rest, full: dropTrailingLinks(item) };
      });
      const listMd = compacted.map((x) => `${x.n}. ${x.line}`).join("\n");
      visible.push(listMd);
      const leftovers = compacted.filter((x) => x.rest);
      if (leftovers.length) {
        evidence.push(leftovers.map((x) => `${x.n}. ${x.rest}`).join("\n"));
      }
      continue;
    }

    {
      // Other lists (Workflow seen after official steps, or long bullet parts).
      if (isWorkflow && (sawWorkflowLabel || usedOfficial)) {
        evidence.push(b.items.map((item, i) => `${b.ordered ? `${i + 1}.` : "-"} ${item}`).join("\n"));
        continue;
      }
      const compacted = b.items.map((item, i) => {
        const { visible: line, rest } = compactItem(item);
        return { n: i + 1, line, rest, bullet: b.ordered ? `${i + 1}.` : "-" };
      });
      visible.push(compacted.map((x) => `${x.bullet} ${x.line}`).join("\n"));
      const leftovers = compacted.filter((x) => x.rest);
      if (leftovers.length) {
        evidence.push(leftovers.map((x) => `${x.bullet} ${x.rest}`).join("\n"));
      }
    }
  }

  return {
    takeaway,
    bodyMd: visible.join("\n\n").trim(),
    evidenceMd: evidence.join("\n\n").trim(),
    sources,
    notes,
  };
}

/** Pull markdown links into a sources list for the Evidence disclosure. */
function sourcesOf(md: string) {
  const seen = new Set<string>();
  const out: { href: string; label: string }[] = [];
  for (const m of md.matchAll(/\[([^\]]+)\]\((https?:[^)]+)\)/g)) {
    if (seen.has(m[2])) continue;
    seen.add(m[2]);
    out.push({ href: m[2], label: m[1] });
  }
  return out;
}

function evidenceBits(raw: string, cleaned: string) {
  const bits: string[] = [];
  const rec = /Recording:\s*`recordings\/[^`]+`\s*(\([^)]+\))?/.exec(raw) ?? /Recording\s*(\([^)]+\))/.exec(cleaned);
  if (rec) {
    const dur = rec[1] ? ` ${rec[1]}` : "";
    bits.push(`Hands-on walkthrough recording${dur}, free tier, 1 December 2026.`);
  }
  const shot = /\*\*Screenshots:\*\*\s*([^\n]+)/.exec(raw);
  if (shot) {
    const n = (shot[1].match(/screens\//g) ?? []).length;
    if (n) bits.push(`${n} screens from the 1 December 2026 trial.`);
  }
  return bits;
}

let cache: Record<string, string> | null = null;
export function chunks() {
  if (cache) return cache;
  const md = sanitize(fs.readFileSync(FILE, "utf8"));
  const parts = md.split(/^## /m).slice(1);
  cache = {};
  for (const p of parts) {
    const nl = p.indexOf("\n");
    cache[p.slice(0, nl).trim()] = p.slice(nl + 1);
  }
  return cache;
}
export function chunk(prefix: string) {
  const c = chunks();
  const key = Object.keys(c).find((k) => k.startsWith(prefix));
  if (!key) throw new Error(`No teardown section ${prefix}`);
  return { title: key, body: c[key] };
}

export type TocEntry = { id: string; title: string; depth: number; num?: string };

export type Part = {
  id: string;
  num?: string;
  title: string;
  takeaway: string;
  bodyMd: string;
  evidence: { sources: { href: string; label: string }[]; notes: string[]; bodyMd: string };
};

/** Split a competitor body into the numbered parts, cleaned for display. */
export function partsOf(md: string): Part[] {
  const rawParts = md.split(/^(?=### )/m).filter((p) => p.trim());
  const slugger = new GithubSlugger();
  const out: Part[] = [];
  for (const raw of rawParts) {
    const m = /^###\s+(.+)\n([\s\S]*)$/.exec(raw.trim() + "\n");
    if (!m) continue;
    const heading = m[1].trim();
    // Lesson is rendered as the verdict panel, not as a body part.
    if (/^12\.\s+Lesson/.test(heading)) continue;
    const rawBody = m[2];
    let body = clean(rawBody);
    // Snapshot table is already summarised in the page header / takeaway.
    if (/^1\.\s+Snapshot/.test(heading)) {
      body = body.replace(/^(\|[^\n]*\n)+/, "").trim();
    }
    const packed = compactPart(heading, rawBody, body);
    const text = heading.replace(/^\d+\.\s*/, "");
    const n = /^(\d+)\.\s/.exec(heading)?.[1];
    const titleForId = heading.replace(/\*\*|`/g, "").trim();
    out.push({
      id: slugger.slug(titleForId),
      num: n?.padStart(2, "0"),
      title: text,
      takeaway: packed.takeaway,
      bodyMd: packed.bodyMd,
      evidence: { sources: packed.sources, notes: packed.notes, bodyMd: packed.evidenceMd },
    });
  }
  return out;
}

/** Render markdown, shifting headings up one level (### -> h2) and returning a TOC. */
export async function render(md: string, opts: { shift?: number } = {}) {
  const shift = opts.shift ?? 1;
  const body = shortenParagraphs(clean(md))
    .replace(/^(#{3,6}) /gm, (_m, h: string) => "#".repeat(Math.max(2, h.length - shift)) + " ")
    .replace(/^---\s*$/gm, "");
  const slugger = new GithubSlugger();
  const toc: TocEntry[] = [];
  for (const line of body.split("\n")) {
    const m = /^(#{2,3}) (.+)$/.exec(line);
    if (m) {
      const text = m[2].replace(/\*\*|`|\[|\]\([^)]*\)/g, "").trim();
      const n = /^(\d+)\.\s/.exec(text)?.[1];
      toc.push({ id: slugger.slug(text), title: text.replace(/^\d+\.\s*/, ""), depth: m[1].length, num: n?.padStart(2, "0") });
    }
  }
  const file = await unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeSlug).use(rehypeStringify).process(body);
  const html = String(file)
    .replace(/<a href="http/g, '<a target="_blank" rel="noopener noreferrer" href="http')
    .replace(/<table>/g, '<div class="table-wrap" tabindex="0" role="region" aria-label="Table"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/(<h[23] id="[^"]+">)(\d+)\.\s/g, (_m, open: string, n: string) => `${open}<span class="hnum">${n.padStart(2, "0")}</span>`);
  return { html, toc };
}

/** Pull the Snapshot "Pitch" / "Company" rows from a full teardown. */
export function snapshot(md: string) {
  const row = (k: string) => new RegExp(`\\|\\s*\\*\\*${k}\\*\\*\\s*\\|\\s*(.+?)\\s*\\|`).exec(md)?.[1]?.replace(/\*\*/g, "");
  return { product: row("Product"), company: row("Company"), launch: row("Launch"), pitch: row("Pitch") };
}

export function lesson(md: string) {
  const m = /### 12\. Lesson for CloudEagle\s+([\s\S]+?)(\n#|$)/.exec(md);
  return m?.[1].trim().replace(/\*\*/g, "");
}

/** Key frames named in the teardown's hands-on write-up. */
export function keyFrames(md: string) {
  const m = /Key frames:([^\n]+)/.exec(md);
  if (!m) return [] as string[];
  return [...m[1].matchAll(/screens\/[\w_]+\/([\w-]+)\.(?:png|webp)/g)].map((x) => x[1]);
}

/** Parse the side-by-side summary table. */
export function comparison() {
  const { body } = chunk("13. Side-by-side");
  const intro = body.split("\n").find((l) => l.startsWith("Ratings"))!;
  const lines = body.split("\n").filter((l) => l.startsWith("|"));
  const cells = (l: string) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  const head = cells(lines[0]).slice(1);
  const rows = lines.slice(2).map((l) => { const c = cells(l); return { label: c[0].replace(/\*\*/g, ""), values: c.slice(1) }; });
  return { intro, head, rows };
}

export type ScoreCell = { label: string; status?: "Yes" | "No" | "Partial" | "n/a"; rest: string };

/** 5 to 6 key dimensions for a competitor, using only comparison-table wording. */
export function scorecard(slug: string): ScoreCell[] {
  const { rows } = comparison();
  const i = comparisonIndex[slug];
  if (i === undefined) return [];
  return SCORE_DIMS.map((label) => {
    const row = rows.find((r) => r.label === label);
    const raw = (row?.values[i] ?? "").replace(/\*\*/g, "").trim();
    const m = /^(Yes|No|Partial|n\/a)\b\s*(.*)$/s.exec(raw);
    if (m) return { label, status: m[1] as ScoreCell["status"], rest: m[2].replace(/^[()]/, "").replace(/\)$/, "").trim() };
    return { label, rest: raw };
  });
}
