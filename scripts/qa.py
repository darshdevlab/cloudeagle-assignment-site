"""axe-core (WCAG 2.2 A/AA) + horizontal overflow sweep. Run: /workspace/pwvenv/bin/python scripts/qa.py"""
import json, os, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4310"
ROOT = os.path.join(os.path.dirname(__file__), "..")
AXE = open(os.path.join(ROOT, "node_modules/axe-core/axe.min.js")).read()
PAGES = ["/", "/competitors", "/competitors/fivetran", "/competitors/airbyte", "/competitors/workato", "/competitors/ampersand", "/competitors/nango", "/competitors/dlthub", "/competitors/adjacent", "/competitors/comparison", "/competitors/market-gaps", "/problem", "/roadmap"]
WIDTHS = [(390, 844, True), (768, 1024, True), (1440, 900, False), (2560, 1440, False)]
TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]
def axe(p):
    p.add_script_tag(content=AXE)
    r = p.evaluate("async (t) => { const r = await axe.run(document, { runOnly: { type: 'tag', values: t } }); return { v: r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, t: v.nodes.slice(0,3).map(x => x.target.join(' ')) })), passes: r.passes.length, incomplete: r.incomplete.map(i => ({id: i.id, n: i.nodes.length})) } }", TAGS)
    return r
results = {"axe": [], "overflow": []}
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/google-chrome")
    for w, h, m in WIDTHS:
        ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=m, has_touch=m)
        p = ctx.new_page()
        for path in PAGES:
            p.goto(BASE + path, wait_until="networkidle")
            ov = p.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            results["overflow"].append({"w": w, "path": path, "overflow_px": ov})
            if w in (390, 1440):
                r = axe(p); results["axe"].append({"w": w, "path": path, **r})
        # states: drawer open, lightbox open, details open
        if w == 390:
            p.goto(BASE + "/competitors/fivetran", wait_until="networkidle")
            p.get_by_role("button", name="Open contents").click(); p.wait_for_timeout(200)
            results["axe"].append({"w": w, "path": "/competitors/fivetran [drawer open]", **axe(p)})
        if w == 1440:
            p.goto(BASE + "/competitors/fivetran", wait_until="networkidle")
            p.get_by_role("button", name="Open step 03").click(); p.wait_for_timeout(300)
            results["axe"].append({"w": w, "path": "/competitors/fivetran [lightbox open]", **axe(p)})
            p.goto(BASE + "/competitors", wait_until="networkidle")
            p.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")
            results["axe"].append({"w": w, "path": "/competitors [evidence expanded]", **axe(p)})
        ctx.close()
    b.close()
json.dump(results, open(os.path.join(ROOT, "qa", "qa-results.json"), "w"), indent=1)
viol = [(r["w"], r["path"], v["id"], v["impact"], v["n"], v["t"]) for r in results["axe"] for v in r["v"]]
print("axe runs:", len(results["axe"]), "violations:", len(viol))
for v in viol: print("  ", v)
inc = {}
for r in results["axe"]:
    for i in r["incomplete"]: inc[i["id"]] = inc.get(i["id"], 0) + i["n"]
print("needs-review (incomplete):", inc)
bad = [o for o in results["overflow"] if o["overflow_px"] > 0]
print("overflow cells:", len(results["overflow"]), "with sideways scroll:", bad)
