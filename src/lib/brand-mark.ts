/**
 * Single source for the site mark and favicon set.
 *
 * Swap the mark by replacing files in public/brand/mark/, then update
 * sidebar.width/height if the aspect ratio changes, and run `npm run build`
 * (prebuild syncs app/icon, apple-icon, and public/favicon.ico). Do not edit
 * Lockup, Shell, or src/app/icon.png by hand.
 *
 * Current mark: graphical direction B (Darsh, 1 Dec 2026, 3:40 PM IST).
 * Light grounds use ink #2A2015; dark grounds use the official sig colour #F8F1E2
 * (same silhouette, never gold on the wordmark).
 */
export const brandMark = {
  /** Desktop sidebar mark. Displayed at up to 232 CSS px, never below 120. */
  sidebar: {
    src: "/brand/mark/sidebar.png",
    darkSrc: "/brand/mark/sidebar-dark.png",
    width: 1200,
    height: 584,
    displayMaxWidth: 232,
  },
  /** Mobile header monogram, 32 CSS px. Never a shrunken full wordmark. */
  monogram: {
    src: "/brand/mark/monogram-32.png",
    darkSrc: "/brand/mark/monogram-32-dark.png",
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
  sidebarDark: "sidebar-dark.png",
  monogram: "monogram-32.png",
  monogramDark: "monogram-32-dark.png",
  favicon16: "favicon-16.png",
  favicon32: "favicon-32.png",
  appleTouch: "apple-touch-180.png",
  faviconIco: "favicon.ico",
} as const;
