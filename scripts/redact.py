#!/usr/bin/env python3
"""Blur personal account details in research screenshots.

Reads originals from /workspace/cloudeagle/screens (never copied into the repo)
and writes redacted copies to /workspace/cloudeagle/screens-redacted, which
scripts/media.py then converts for the site.
"""
from __future__ import annotations

import os, re, subprocess, sys, json, tempfile
from pathlib import Path
from PIL import Image, ImageFilter, ImageDraw, ImageOps, ImageEnhance, ImageChops

SRC_MAP = {
    "fivetran": Path("/workspace/cloudeagle/screens/fivetran_v2"),
    "airbyte": Path("/workspace/cloudeagle/screens/airbyte"),
    "workato": Path("/workspace/cloudeagle/screens/workato"),
    "ampersand": Path("/workspace/cloudeagle/screens/ampersand"),
    "nango": Path("/workspace/cloudeagle/screens/nango"),
    "dlthub": Path("/workspace/cloudeagle/screens/dlthub"),
}
OUT = Path("/workspace/cloudeagle/screens-redacted")
SKIP = {"16_org_user_groups_license_gated"}

# Account-specific PII patterns are omitted from this public tree.
# Re-run redaction only against private research sources (outside this repo)
# with a private pattern list.
PII_RE = re.compile(r"(?!)")
EMAIL_RE = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
PLACEHOLDER_EMAIL = re.compile(r"(yourcompany|example|company|domain|email)\.com$", re.I)
NAME_RE = re.compile(r"(?!)")

ID_LABEL_RE = re.compile(r"(user\s*id|workspace\s*id|account\s*id|org(?:anisation|anization)?\s*id)", re.I)
UUID_RE = re.compile(r"\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b", re.I)
ID_VALUE_RE = re.compile(r"\b[0-9a-f]{6,}(?:-[0-9a-f]{3,})+\b", re.I)



def tesseract_path(path: Path, psm: int = 6) -> list[dict]:
    r = subprocess.run(
        ["tesseract", str(path), "stdout", "--psm", str(psm), "-l", "eng", "tsv"],
        capture_output=True, text=True, timeout=60,
    )
    rows = []
    lines = r.stdout.strip().splitlines()
    if len(lines) < 2:
        return rows
    head = lines[0].split("\t")
    for line in lines[1:]:
        parts = line.split("\t")
        if len(parts) < len(head):
            continue
        rec = dict(zip(head, parts))
        try:
            conf = float(rec.get("conf", "-1"))
            left, top, w, h = int(rec["left"]), int(rec["top"]), int(rec["width"]), int(rec["height"])
        except (KeyError, ValueError):
            continue
        text = rec.get("text", "").strip()
        if not text or conf < 0 or w <= 0 or h <= 0:
            continue
        rows.append({"text": text, "conf": conf, "x": float(left), "y": float(top), "w": float(w), "h": float(h)})
    return rows


def ocr_image(im: Image.Image | None = None, path: Path | None = None) -> list[dict]:
    rows = []
    if path is not None:
        rows.extend(tesseract_path(path, 6))
        rows.extend(tesseract_path(path, 11))
        return rows
    # fallback: write a plain JPEG (tesseract struggles with some preprocessed PNGs)
    assert im is not None
    with tempfile.NamedTemporaryFile(suffix=".jpg", delete=False) as f:
        tmp = Path(f.name)
    im.convert("RGB").save(tmp, quality=95)
    try:
        rows.extend(tesseract_path(tmp, 6))
        rows.extend(tesseract_path(tmp, 11))
    finally:
        try: tmp.unlink()
        except OSError: pass
    return rows


def is_placeholder_email(s: str) -> bool:
    m = EMAIL_RE.search(s)
    return bool(m and PLACEHOLDER_EMAIL.search(m.group(0)))


def is_pii_text(blob: str, spaced: str) -> bool:
    if PII_RE.search(blob) or PII_RE.search(spaced):
        return True
    for m in EMAIL_RE.finditer(blob + " " + spaced):
        if not is_placeholder_email(m.group(0)):
            return True
    if NAME_RE.search(spaced):
        return True
    if UUID_RE.search(blob):
        return True
    if ID_LABEL_RE.search(spaced) and ID_VALUE_RE.search(blob):
        return True
    return False


def merge_boxes(boxes: list[tuple[int,int,int,int]], gap: int = 18) -> list[tuple[int,int,int,int]]:
    if not boxes:
        return []
    boxes = sorted(boxes)
    out = [boxes[0]]
    for b in boxes[1:]:
        x1,y1,x2,y2 = b
        X1,Y1,X2,Y2 = out[-1]
        if x1 <= X2 + gap and y1 <= Y2 + gap and Y1 <= y2 + gap and X1 <= x2 + gap:
            out[-1] = (min(X1,x1), min(Y1,y1), max(X2,x2), max(Y2,y2))
        else:
            out.append(b)
    return out


def pad(box, W, H, px=14, py=8, left_extra=0):
    x1,y1,x2,y2 = box
    return (max(0, x1 - px - left_extra), max(0, y1 - py), min(W, x2 + px), min(H, y2 + py))


def word_hits(rows: list[dict], W: int, H: int) -> list[tuple[int,int,int,int]]:
    boxes = []
    lines: dict[int, list] = {}
    for r in rows:
        key = int(r["y"] / max(8, r["h"] * 0.75))
        lines.setdefault(key, []).append(r)
    for recs in lines.values():
        recs = sorted(recs, key=lambda r: r["x"])
        n = len(recs)
        for i in range(n):
            for j in range(i, min(n, i + 8)):
                if j > i and recs[j]["x"] - (recs[j-1]["x"] + recs[j-1]["w"]) > 44:
                    break
                chunk = "".join(r["text"] for r in recs[i:j+1])
                spaced = " ".join(r["text"] for r in recs[i:j+1])
                blob = chunk + " " + spaced
                if not is_pii_text(blob, spaced):
                    continue
                x1 = min(r["x"] for r in recs[i:j+1])
                y1 = min(r["y"] for r in recs[i:j+1])
                x2 = max(r["x"] + r["w"] for r in recs[i:j+1])
                y2 = max(r["y"] + r["h"] for r in recs[i:j+1])
                left_extra = 0
                if EMAIL_RE.search(blob):
                    left_extra = int(max(36, (y2 - y1) * 2.2))
                boxes.append(pad((int(x1), int(y1), int(x2), int(y2)), W, H, px=16, py=10, left_extra=left_extra))
    return merge_boxes(boxes, gap=20)


def paint_bars(im: Image.Image, boxes: list[tuple[int,int,int,int]]) -> Image.Image:
    """Opaque rounded bars sampled from nearby pixels so text cannot be read."""
    if not boxes:
        return im
    out = im.convert("RGB")
    draw = ImageDraw.Draw(out)
    W, H = out.size
    for x1,y1,x2,y2 in boxes:
        if x2 - x1 < 2 or y2 - y1 < 2:
            continue
        # sample colour from just outside the box
        sx = min(W-1, max(0, x1 - 4))
        sy = min(H-1, max(0, y1 - 4))
        fill = out.getpixel((sx, sy))
        # darken slightly so the bar is clearly a redaction, not faint text
        fill = tuple(max(0, int(c * 0.82)) for c in fill)
        r = max(2, min(8, (y2-y1)//3))
        draw.rounded_rectangle((x1,y1,x2,y2), radius=r, fill=fill)
    return out


def leftover_pii(im: Image.Image) -> tuple[str, list[dict]]:
    rows = ocr_image(im=im)
    text = " ".join(r["text"] for r in rows)
    return text, rows



def find_purple_badges(im: Image.Image) -> list[tuple[int,int,int,int]]:
    """Workato-style purple initial logos."""
    rgb = im.convert("RGB")
    w, h = rgb.size
    px = rgb.load()
    visited = [[False]*((w+3)//3) for _ in range((h+3)//3)]
    boxes = []
    def is_purple(x,y):
        r,g,b = px[x,y]
        return b > 90 and b > r + 15 and b > g + 30 and r > 50 and r > g
    for y in range(0, h, 3):
        for x in range(0, w, 3):
            gy, gx = y//3, x//3
            if visited[gy][gx] or not is_purple(x,y):
                continue
            stack = [(x,y)]
            visited[gy][gx] = True
            xs, ys = [x], [y]
            while stack:
                cx, cy = stack.pop()
                for nx in range(cx-6, cx+9, 3):
                    for ny in range(cy-6, cy+9, 3):
                        if 0 <= nx < w and 0 <= ny < h:
                            ngy, ngx = ny//3, nx//3
                            if not visited[ngy][ngx] and is_purple(nx, ny):
                                visited[ngy][ngx] = True
                                stack.append((nx, ny))
                                xs.append(nx); ys.append(ny)
            if len(xs) < 80:
                continue
            x1, y1, x2, y2 = min(xs), min(ys), max(xs), max(ys)
            bw, bh = x2-x1, y2-y1
            if bh < 28 or bw < 28:
                continue
            aspect = bw / max(1, bh)
            if 0.6 <= aspect <= 1.6 and bw < w*0.25 and bh < h*0.25:
                boxes.append((max(0,x1-8), max(0,y1-8), min(w,x2+8), min(h,y2+8)))
    return boxes

def redact_image(src: Path, dest: Path) -> dict:
    im = Image.open(src).convert("RGB")
    W, H = im.size
    rows = ocr_image(path=src)
    boxes = word_hits(rows, W, H)
    # Letter avatars (a 'D' or 'P' in a compact badge) when the page already has account PII
    if boxes:
        for r in rows:
            txt = r["text"].strip()
            if txt not in {"D", "P", "DD"}:
                continue
            if r["h"] < 12 or r["w"] < 8:
                continue
            aspect = r["w"] / max(1, r["h"])
            if 0.4 <= aspect <= 2.2:
                x1,y1,x2,y2 = int(r["x"]), int(r["y"]), int(r["x"]+r["w"]), int(r["y"]+r["h"])
                pad_v = int(max(10, r["h"] * 0.55))
                pad_h = int(max(10, r["w"] * 0.55))
                boxes.append(pad((x1,y1,x2,y2), W, H, px=pad_h, py=pad_v))
        boxes = merge_boxes(boxes, gap=20)
    boxes = merge_boxes(boxes + find_purple_badges(im), gap=20)
    red = paint_bars(im, boxes)
    # verification: if PII still readable, expand and paint again
    for _ in range(2):
        text, vrows = leftover_pii(red)
        more = word_hits(vrows, W, H)
        # also search raw concatenated text for known strings and map to any leftover word boxes
        if not more and not (PII_RE.search(text) or (EMAIL_RE.search(text) and not is_placeholder_email(text))):
            break
        if more:
            boxes = merge_boxes(boxes + more, gap=20)
            red = paint_bars(im, boxes)
        else:
            break
    dest.parent.mkdir(parents=True, exist_ok=True)
    suffix = dest.suffix.lower()
    if suffix in {".jpg", ".jpeg"}:
        red.save(dest, quality=92)
    elif suffix == ".webp":
        red.save(dest, "WEBP", quality=90, method=6)
    else:
        red.save(dest)
    return {"file": src.name, "boxes": boxes, "n": len(boxes)}


def main():
    slugs = sys.argv[1:] or list(SRC_MAP)
    report = {}
    for slug in slugs:
        srcdir = SRC_MAP[slug]
        outdir = OUT / slug
        outdir.mkdir(parents=True, exist_ok=True)
        items = []
        for f in sorted(srcdir.iterdir()):
            if f.suffix.lower() not in {".png", ".webp", ".jpg", ".jpeg"}:
                continue
            if f.stem in SKIP:
                print(f"skip {slug}/{f.name} (dropped)", flush=True)
                continue
            dest = outdir / f.name
            info = redact_image(f, dest)
            items.append(info)
            print(f"{slug}/{f.name}: {info['n']} regions", flush=True)
        report[slug] = items
    Path("/tmp/redact-report.json").write_text(json.dumps(report, indent=2))
    print("wrote /tmp/redact-report.json", flush=True)

if __name__ == "__main__":
    main()
