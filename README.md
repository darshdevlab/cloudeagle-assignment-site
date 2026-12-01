# CloudEagle assignment site

The public site for the CloudEagle Senior PM assignment: an AI-generated integration builder, published at [cloudeagle-assignment.darshdave.com](https://cloudeagle-assignment.darshdave.com).

This is a Next.js 15 static export with Tailwind v4, MDX and remark. Section 2 (the competitor teardowns) is wired to real content. Sections 3–9 are shells for now.

```bash
pnpm install
python3 scripts/redact.py     # blur account details in screenshots (writes outside the repo)
python3 scripts/media.py      # redacted screenshots -> public/media/screens (WebP)
./scripts/video.sh            # walkthroughs -> public/media/video (MP4 + WebM + poster)
pnpm build                    # static export to ./out
npx serve out -l 4310
/path/to/python scripts/shots.py   # design screenshots -> design-shots/
/path/to/python scripts/qa.py      # axe + overflow -> qa/qa-results.json
```

`public/media/` holds the redacted screenshots and walkthroughs that ship with the static export (about 21 MB). It is rebuilt from the source research folder (outside this repo) with `scripts/redact.py`, `scripts/media.py` and `scripts/video.sh`. Only redacted assets are committed. `NEXT_PUBLIC_MEDIA_BASE` can still point videos at an external host, but it is not required for go-live. See `DESIGN.md` for the design system and stack, and `GO-LIVE.md` for production steps (run only after Darsh approves in his own words).
