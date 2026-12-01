"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Horizontally scrollable chip row with a fade on whichever edge still has more to scroll to. */
export default function ChipRow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: false, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setEdge({ start: el.scrollLeft > 4, end: max > 4 && el.scrollLeft < max - 4 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  return (
    <ul
      ref={ref}
      className="ca-chips"
      data-fade-start={edge.start ? "true" : "false"}
      data-fade-end={edge.end ? "true" : "false"}
    >
      {children}
    </ul>
  );
}
