import { Check, Minus, X } from "lucide-react";

export type StatusKind = "Yes" | "No" | "Partial" | "n/a";

const STYLES: Record<StatusKind, { cls: string; Icon: typeof Check; word: string }> = {
  Yes: { cls: "bg-tint text-success ring-1 ring-inset ring-success/35", Icon: Check, word: "Yes" },
  Partial: { cls: "bg-caution-soft text-caution ring-1 ring-inset ring-caution/35", Icon: Minus, word: "Partial" },
  No: { cls: "bg-surface text-ink-2 ring-1 ring-inset ring-rule-strong", Icon: X, word: "No" },
  "n/a": { cls: "bg-surface text-ink-3 ring-1 ring-inset ring-rule", Icon: Minus, word: "n/a" },
};

export default function StatusTag({ status, className = "" }: { status: StatusKind; className?: string }) {
  const { cls, Icon, word } = STYLES[status];
  return (
    <span className={`num inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 text-[12px] font-medium leading-none ${cls} ${className}`}>
      <Icon size={11} strokeWidth={2.5} aria-hidden />
      {word}
    </span>
  );
}
