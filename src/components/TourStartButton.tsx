"use client";

import { ArrowRight } from "lucide-react";
import { useTour } from "./Tour";

export default function TourStartButton() {
  const { start } = useTour();
  return (
    <button
      type="button"
      onClick={(e) => start(e.currentTarget)}
      className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 font-sans text-base font-semibold text-on-primary hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:h-12 lg:w-auto"
    >
      Take the tour of the assignment
      <ArrowRight size={18} aria-hidden />
    </button>
  );
}
