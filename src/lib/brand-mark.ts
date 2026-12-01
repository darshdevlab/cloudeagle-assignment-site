/**
 * Single source for the site mark and favicon set.
 *
 * To swap the logo (Creative's new graphical mark, expected ~5 PM IST
 * 1 Dec 2026): replace the files in public/brand/mark/ listed below,
 * update the width/height on `sidebar` if the aspect ratio changes,
 * then run `npm run build` (prebuild syncs app/icon, apple-icon, and
 * public/favicon.ico from this folder). Do not edit Lockup, Shell, or
 * src/app/icon.png by hand.
 *
 * Current files are the signature proposal (in review / rejected as the
 * raw mark). Visuals are unchanged until those files are replaced.
 */
export const brandMark = {
  /** Desktop sidebar mark. Displayed at up to 232 CSS px, never below 120. */
  sidebar: {
    src: "/brand/mark/sidebar.png",
    width: 800,
    height: 343,
    displayMaxWidth: 232,
  },
  /** Mobile header monogram, 32 CSS px. Never a shrunken full wordmark. */
  monogram: {
    src: "/brand/mark/monogram-32.png",
    width: 32,
    height: 32,
  },
  favicon16: { src: "/brand/mark/favicon-16.png", width: 16, height: 16 },
  favicon32: { src: "/brand/mark/favicon-32.png", width: 32, height: 32 },
  appleTouch: { src: "/brand/mark/apple-touch-180.png", width: 180, height: 180 },
  faviconIco: { src: "/brand/mark/favicon.ico" },
} as const;

/** Repo-relative paths under public/brand/mark, used by the sync script. */
export const brandMarkFiles = {
  dir: "public/brand/mark",
  sidebar: "sidebar.png",
  monogram: "monogram-32.png",
  favicon16: "favicon-16.png",
  favicon32: "favicon-32.png",
  appleTouch: "apple-touch-180.png",
  faviconIco: "favicon.ico",
} as const;
