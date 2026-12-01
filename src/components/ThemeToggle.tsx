"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect } from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme-script";

function syncToggle(btn: HTMLElement, dark: boolean) {
  btn.setAttribute("aria-label", dark ? "Switch to Light theme" : "Switch to Dark theme");
}

function applyTheme(next: "light" | "dark") {
  const root = document.documentElement;
  root.setAttribute("data-theme", next);
  root.style.colorScheme = next;
  document.querySelectorAll<HTMLElement>("[data-theme-toggle]").forEach((b) => syncToggle(b, next === "dark"));
}

export default function ThemeToggle() {
  useLayoutEffect(() => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    document.querySelectorAll<HTMLElement>("[data-theme-toggle]").forEach((b) => syncToggle(b, dark));
  }, []);

  return (
    <button
      type="button"
      className="theme-toggle"
      data-theme-toggle
      aria-label="Switch to Dark theme"
      onClick={() => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          /* ignore */
        }
      }}
    >
      <Moon size={20} strokeWidth={1.75} className="theme-icon-moon" aria-hidden />
      <Sun size={20} strokeWidth={1.75} className="theme-icon-sun" aria-hidden />
      <span className="theme-label theme-label-to-dark">Dark</span>
      <span className="theme-label theme-label-to-light">Light</span>
    </button>
  );
}
