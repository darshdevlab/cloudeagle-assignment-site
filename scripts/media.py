#!/usr/bin/env python3
"""Convert redacted screenshots to WebP + thumbnails and write screens.json."""
import os, json
from PIL import Image

SRC = "/workspace/cloudeagle/screens-redacted"
# fallback only if a slug has not been redacted yet
SRC_FALLBACK = {
    "fivetran": "/workspace/cloudeagle/screens/fivetran_v2",
    "airbyte": "/workspace/cloudeagle/screens/airbyte",
    "workato": "/workspace/cloudeagle/screens/workato",
    "ampersand": "/workspace/cloudeagle/screens/ampersand",
    "nango": "/workspace/cloudeagle/screens/nango",
    "dlthub": "/workspace/cloudeagle/screens/dlthub",
}
SKIP = {"16_org_user_groups_license_gated"}
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "media", "screens")
manifest = {}
for slug in SRC_FALLBACK:
    d = os.path.join(SRC, slug)
    if not os.path.isdir(d) or not os.listdir(d):
        raise SystemExit(f"missing redacted screens for {slug} in {SRC}/{slug}. Run scripts/redact.py first.")
    o = os.path.join(OUT, slug); os.makedirs(o, exist_ok=True)
    items = []
    for f in sorted(os.listdir(d)):
        if not f.lower().endswith((".png", ".webp", ".jpg", ".jpeg")): continue
        base = os.path.splitext(f)[0]
        if base in SKIP: continue
        im = Image.open(os.path.join(d, f)).convert("RGB")
        full = im.copy(); full.thumbnail((1600, 99999), Image.LANCZOS)
        full.save(os.path.join(o, base + ".webp"), "WEBP", quality=80, method=6)
        th = im.copy(); th.thumbnail((640, 99999), Image.LANCZOS)
        th.save(os.path.join(o, base + ".thumb.webp"), "WEBP", quality=72, method=6)
        items.append({"file": base, "w": full.size[0], "h": full.size[1], "tw": th.size[0], "th": th.size[1]})
    manifest[slug] = items
json.dump(manifest, open(os.path.join(os.path.dirname(__file__), "..", "src", "content", "screens.json"), "w"), indent=1)
print({k: len(v) for k, v in manifest.items()})
