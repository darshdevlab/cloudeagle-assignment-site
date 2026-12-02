# Brand mark (swap this folder only)

All sidebar, monogram, and favicon artwork is read from here.
`src/lib/brand-mark.ts` is the only module components import.
`scripts/sync-brand-mark.mjs` (runs on `npm run build`) copies
`favicon-32.png` → `src/app/icon.png`, `apple-touch-180.png` →
`src/app/apple-icon.png`, and `favicon.ico` → `public/favicon.ico`.

## Replace these files for the new graphical logo

| File | Format | Size | Used for |
|---|---|---|---|
| `sidebar.png` | PNG, transparent | ≥800 px wide (2× for a 232 CSS px display; never shown below 120 CSS px). Keep the mark’s natural aspect ratio and set `sidebar.width` / `sidebar.height` in `src/lib/brand-mark.ts`. Ink/dark on transparent. No gold or yellow on white. | Desktop sidebar lockup (name and tagline stay live type). |
| `monogram-32.png` | PNG, transparent | 32×32 | Mobile header (24 to 32 px). A simple monogram or letterform, not a shrunken wide wordmark. |
| `favicon-16.png` | PNG, transparent or matte | 16×16 | 16 px favicon. |
| `favicon-32.png` | PNG, transparent or matte | 32×32 | 32 px favicon and `src/app/icon.png`. May match the monogram. |
| `apple-touch-180.png` | PNG | 180×180 (a solid light ground is fine) | Apple touch icon. |
| `favicon.ico` | ICO | 16 and 32 px layers | `/favicon.ico` |

Optional later: a 512×512 app/avatar icon is not wired up today.

Do not drop replacements into `public/brand/` (legacy seal and signature copies live there and are unused by the UI).
