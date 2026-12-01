"""Design screenshots. Run: /workspace/pwvenv/bin/python scripts/shots.py [base]"""
import sys, os
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4310"
OUT = os.path.join(os.path.dirname(__file__), "..", "design-shots")
VISITED = '["/","/competitors","/competitors/airbyte"]'

def page_for(b, w, h, mobile=False):
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if mobile else 1, is_mobile=mobile, has_touch=mobile)
    ctx.add_init_script(f"localStorage.setItem('ce-visited', '{VISITED}')")
    return ctx.new_page()

def go(p, path):
    p.goto(BASE + path, wait_until="networkidle"); p.wait_for_timeout(400)

def load_lazy_images(p, selector="#teardowns img"):
    """Full-page shots miss loading=lazy images that sit below the first viewport."""
    p.evaluate("""async (sel) => {
      const imgs = [...document.querySelectorAll(sel)];
      imgs.forEach(img => { img.loading = 'eager'; });
      for (const img of imgs) img.scrollIntoView();
      await Promise.all(imgs.map(img => img.complete && img.naturalWidth ? Promise.resolve() : new Promise((res) => {
        img.onload = res; img.onerror = res; setTimeout(res, 4000);
      })));
      window.scrollTo(0, 0);
    }""", selector)
    p.wait_for_timeout(300)

def shot(p, name, full=False):
    p.screenshot(path=os.path.join(OUT, name), full_page=full); print(name)

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    # (a) shell + nav
    p = page_for(b, 1440, 900); go(p, "/competitors/fivetran"); shot(p, "a1-shell-desktop-1440.png")
    p.mouse.wheel(0, 2600); p.wait_for_timeout(500); shot(p, "a2-shell-desktop-1440-scrolled-toc.png")
    p = page_for(b, 2560, 1440); go(p, "/competitors/fivetran"); shot(p, "a3-shell-desktop-2560.png")
    p = page_for(b, 768, 1024, True); go(p, "/competitors/fivetran"); shot(p, "a4-shell-tablet-768.png")
    p = page_for(b, 390, 844, True); go(p, "/competitors/fivetran"); shot(p, "a5-mobile-390-drawer-closed.png")
    p.get_by_role("button", name="Open contents").click(); p.wait_for_timeout(300); shot(p, "a6-mobile-390-drawer-open.png")
    p.keyboard.press("Escape"); p.locator("summary", has_text="On this page").click(); p.wait_for_timeout(200); shot(p, "a7-mobile-390-on-page-toc-open.png")
    # (b) index
    p = page_for(b, 1440, 900); go(p, "/competitors"); load_lazy_images(p); shot(p, "b1-competitor-index-1440-full.png", True)
    p = page_for(b, 390, 844, True); go(p, "/competitors"); load_lazy_images(p); shot(p, "b2-competitor-index-390-full.png", True)
    # (c) competitor page
    p = page_for(b, 1440, 900); go(p, "/competitors/fivetran"); shot(p, "c1-fivetran-1440-full.png", True)
    p.locator("#flow").scroll_into_view_if_needed(); p.wait_for_timeout(300)
    p.get_by_role("button", name="Open step 03").click(); p.wait_for_timeout(500); shot(p, "c2-fivetran-lightbox-1440.png")
    p = page_for(b, 390, 844, True); go(p, "/competitors/fivetran"); shot(p, "c3-fivetran-390-full.png", True)
    # (d) comparison
    p = page_for(b, 1440, 900); go(p, "/competitors/comparison"); shot(p, "d1-comparison-1440.png")
    p.locator("[role=region][aria-label^=Comparison]").evaluate("e => { e.scrollLeft = 900; e.scrollTop = 520 }"); p.wait_for_timeout(200); shot(p, "d2-comparison-1440-scrolled-sticky.png")
    p = page_for(b, 390, 844, True); go(p, "/competitors/comparison"); shot(p, "d3-comparison-390.png"); shot(p, "d4-comparison-390-full.png", True)
    p.get_by_role("button", name="Docs-to-connector builders").click(); p.wait_for_timeout(200); shot(p, "d5-comparison-390-filter-builders.png")
    # extras
    p = page_for(b, 1440, 900); go(p, "/"); shot(p, "e1-start-here-1440-full.png", True)
    p = page_for(b, 1440, 900); go(p, "/competitors/market-gaps"); shot(p, "e2-market-gaps-1440.png")
    b.close()
