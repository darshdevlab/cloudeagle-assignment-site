/** Desktop popover placement: right, then left, then below, then above, then a corner. Never overlap the highlight if a fit exists. */

export type Rect = { top: number; left: number; right: number; bottom: number; width?: number; height?: number };

export type PlaceResult = {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  placement: "right" | "left" | "below" | "above" | "corner";
  overlap: number;
};

export const PLACE_GAP = 16;
export const PLACE_PAD = 16;
export const PREFERRED_WIDTH = 360;
export const MIN_WIDTH = 240;

export function overlapArea(a: Rect, b: Rect): number {
  const w = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const h = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  return w * h;
}

function clamp(n: number, lo: number, hi: number) {
  if (hi < lo) return lo;
  return Math.min(Math.max(n, lo), hi);
}

function box(left: number, top: number, width: number, height: number): Rect {
  return { left, top, right: left + width, bottom: top + height, width, height };
}

export function clampPlace(r: PlaceResult, vw: number, vh: number): PlaceResult {
  const maxW = Math.max(0, vw - 2 * PLACE_PAD);
  const width = Math.min(r.width, maxW);
  const maxHeight = Math.min(r.maxHeight, Math.max(0, vh - 2 * PLACE_PAD));
  const left = clamp(r.left, PLACE_PAD, Math.max(PLACE_PAD, vw - width - PLACE_PAD));
  const top = clamp(r.top, PLACE_PAD, Math.max(PLACE_PAD, vh - Math.min(maxHeight, vh - 2 * PLACE_PAD) - PLACE_PAD));
  return { ...r, left, top, width, maxHeight };
}

export function placePopover(
  target: Rect,
  popH: number,
  vw: number,
  vh: number,
  preferredW = PREFERRED_WIDTH,
): PlaceResult {
  const trySide = (side: "right" | "left"): PlaceResult | null => {
    const avail = side === "right" ? vw - PLACE_PAD - (target.right + PLACE_GAP) : target.left - PLACE_GAP - PLACE_PAD;
    if (avail < MIN_WIDTH) return null;
    const width = Math.min(preferredW, avail);
    const left = side === "right" ? target.right + PLACE_GAP : target.left - PLACE_GAP - width;
    const maxHeight = vh - 2 * PLACE_PAD;
    const height = Math.min(popH, maxHeight);
    const top = clamp(target.top, PLACE_PAD, vh - height - PLACE_PAD);
    const b = box(left, top, width, height);
    const overlap = overlapArea(b, target);
    if (overlap > 1) return null;
    return { top, left, width, maxHeight, placement: side, overlap: 0 };
  };

  const tryVert = (where: "below" | "above"): PlaceResult | null => {
    const width = Math.min(preferredW, vw - 2 * PLACE_PAD);
    const height = popH;
    let top: number;
    if (where === "below") {
      if (target.bottom + PLACE_GAP + height > vh - PLACE_PAD) return null;
      top = target.bottom + PLACE_GAP;
    } else {
      if (target.top - PLACE_GAP - height < PLACE_PAD) return null;
      top = target.top - PLACE_GAP - height;
    }
    const left = clamp(target.left, PLACE_PAD, vw - width - PLACE_PAD);
    const b = box(left, top, width, height);
    const overlap = overlapArea(b, target);
    if (overlap > 1) return null;
    return { top, left, width, maxHeight: height, placement: where, overlap: 0 };
  };

  const fitted = trySide("right") ?? trySide("left") ?? tryVert("below") ?? tryVert("above");
  if (fitted) return clampPlace(fitted, vw, vh);

  const width = Math.min(preferredW, vw - 2 * PLACE_PAD);
  const height = Math.min(popH, vh - 2 * PLACE_PAD);
  const corners = [
    { left: vw - width - PLACE_PAD, top: PLACE_PAD },
    { left: PLACE_PAD, top: PLACE_PAD },
    { left: vw - width - PLACE_PAD, top: vh - height - PLACE_PAD },
    { left: PLACE_PAD, top: vh - height - PLACE_PAD },
  ];
  let best: PlaceResult | null = null;
  for (const c of corners) {
    const b = box(c.left, c.top, width, height);
    const overlap = overlapArea(b, target);
    const cand: PlaceResult = { top: c.top, left: c.left, width, maxHeight: height, placement: "corner", overlap };
    if (!best || overlap < best.overlap) best = cand;
    if (overlap <= 1) break;
  }
  return clampPlace(best ?? { top: PLACE_PAD, left: PLACE_PAD, width, maxHeight: height, placement: "corner", overlap: 0 }, vw, vh);
}
