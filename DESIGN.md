# DESIGN.md — CloudEagle assignment site (design step)

**Concept: "the evidence dossier."** A neutral analyst report, not a marketing site. It reads like a well-set research brief: serif headlines, sans body, mono numerals. Every page shows where it sits in the argument, and every claim points to a source or a dated hands-on trial. **Signature elements:** (1) a numbered section spine (01–09) with a segmented reading-progress bar, (2) a "Lesson for CloudEagle" verdict panel at the top of each teardown, (3) a numbered step-by-step evidence strip of real screenshots with key frames marked. No gradients, no illustration, no SVG art. Icons come from Lucide (a UI icon set).

**Reader:** the CloudEagle hiring panel (Senior PM). The job of every page is to let them judge the reasoning in a 3-second scan and verify it in 30.

## Type
| Role | Face | Size / line height |
|---|---|---|
| Display, H1–H2 | Source Serif 4 600 | H1 `clamp(2.1rem → 3.6rem)` / 1.08; H2 1.62rem / 1.2 |
| Body, UI | IBM Plex Sans 400/500/600 | 16.5px / 1.6 (18px at ≥1920px). Measure 68ch |
| Numerals, eyebrows, tags | IBM Plex Mono 400/500 | 12px, eyebrows +0.08em caps; the 12px floor applies to all text, including status tags |

The scale ratio is about 1.3. Weight contrast comes from serif headlines against sans body, never from extra sizes.

## Colour (light, neutral)
| Token | Hex | Job | Contrast |
|---|---|---|---|
| `paper` / `surface` / `sunk` | `#f6f5f1` / `#fff` / `#efede7` | page / reading surfaces / wells and table headers | — |
| `ink` | `#15171c` | text, primary "Next" button | 17.9:1 on white |
| `ink-2` | `#474c56` | secondary text | 8.6:1 white, 7.4:1 sunk |
| `ink-3` | `#5f6470` | meta, numerals, form borders | 5.9:1 white, 5.1:1 sunk |
| `accent` (ledger teal) | `#0b5f59` | links, active nav, progress, "Yes" | 7.5:1 white |
| `accent-soft` | `#e2efec` | verdict panel, human-gate tag | accent-ink text 9.2:1 |
| `caution` / `caution-soft` | `#7a4300` / `#f8ecd9` | "Draft", "Partial", gated | 6.8:1 |
| `focus` | `#1f5fd6` | 2px focus ring with a 2px offset | 5.3:1 on paper |

There is one accent. Status is always given in text as well as colour (Yes / No / Partial / Draft / Outline).

## Spacing and layout
- Base unit 4px. Rhythm: 8 / 12 / 16 / 24 / 32 / 56 / 64. Section gaps are 56–64px; a section break is a rule, not a card.
- **≥1024:** a 296px sticky sidebar, then the content column (max 1240px, centred), then a 232px sticky "On this page" rail from 1280px. The whole frame is capped at 1760px and centred, so a 2560px screen shows a balanced frame, not a stretched one.
- **768:** no sidebar. A top bar with a menu button opens the drawer. The on-page TOC is a disclosure.
- **390:** the same model as 768 in a single column. Tap targets are at least 44px. The comparison table turns into one card per dimension, with a sticky "Jump to dimension" select and product filters.

## Components (built, in `src/components`)
Shell (skip link, sticky breadcrumb top bar with a 2px scroll-progress line), Sidebar (section spine, status labels, a sub-list for the active section, visited ticks, segmented reading progress), Drawer (focus trap, Esc, focus returns to the trigger), Toc (scroll-spy) and MobileToc, PageHeader with a facts strip, verdict panel, Video (poster, `preload="none"`, WebM then MP4, a text alternative link), Gallery (numbered steps, key-frame tags, "show all N", and a lightbox with arrow keys, Esc and a focus trap), Comparison (sticky header and first column, product-group filter, a phone card view), PrevNext (numbered "page X of 18"), prose styles for the rendered teardown, and the human-gate tag.

## Navigation model
- The reading order is one flat list of 18 pages: 01, then the 11 pages of 02, then 03–09. The sidebar, "Page X of 18", the progress segments and Previous/Next all come from `src/lib/nav.ts`, so the Back button is never needed.
- The active section expands to show its subsections. The current page gets a teal bar, and visited pages get a tick (stored in localStorage, nothing sent anywhere).
- Within a page, the right rail (desktop) or disclosure (phone) lists the parts, numbered the same way as the headings.
- Section statuses are honest: **Ready** (02), **Draft** (01), **Outline** (03–09). There is no fixed date for sections 3–9 or for the full site.

## Content pipeline
`content/teardown.md` is the single source for Section 2. `src/lib/teardown.ts` splits it by `## ` heading into per-competitor chunks and renders it with remark/rehype (GFM tables, slugs, an auto TOC). It also extracts the snapshot, lesson, key frames and the comparison table, and strips personal email addresses at render. Sections 1 and 3–9 will be MDX files under `content/` (`@next/mdx`). Screenshots are converted to WebP at 1600px plus 640px thumbnails (`scripts/media.py`, screenshots (Airbyte shot 16 dropped) converted to WebP). Videos are 1280×800 with no audio, MP4 (faststart) plus WebM with a poster each (`scripts/video.sh`, about 6.7 MB per format).

## Stack (confirmed)
- **Next.js 15 App Router, `output: "export"`** (fully static, SSG). It's fast, has no server, and works with Vercel Deployment Protection.
- **Tailwind CSS v4** with CSS-variable tokens (above) in `globals.css`.
- **MDX** (`@next/mdx`) for the authored sections. Section 2 renders from the existing markdown.
- **Vercel Blob** for the walkthrough videos and posters, served through `NEXT_PUBLIC_MEDIA_BASE`, with local `/media` during development. Hobby includes 1 GB storage and 10 GB transfer a month, and our total is about 14 MB. **Free tier only: if the Vercel team isn't on Hobby, or Blob would need anything paid, the build stops and Darsh is asked.** No YouTube.
- Vercel hosting as a private preview first with Vercel Authentication. The production domain `cloudeagle-assignment.darshdave.com` is set up only after Darsh approves in his own words.
- Architecture diagrams will be added later as Figma exports; none are generated in code.
- QA: Playwright with axe-core (WCAG 2.2 A/AA) and an overflow sweep (`scripts/qa.py`), plus design shots (`scripts/shots.py`).

## References
Refero and Mobbin both returned "paid plan required", so they were not used. The patterns come from public docs and report sites: Stripe Docs (three-column docs, right rail), Linear Method (editorial typesetting), Vercel docs (breadcrumb top bar and drawer), Tailwind docs (sub-nav under the active section), and the Increment and Stripe Press long-form layouts (serif display with sans body). Avoided: the centred hero with three cards, purple AI gradients, cards around every paragraph, and Inter-only type.
