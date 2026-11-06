"use client";

import { useSyncExternalStore } from "react";

export const THEMES = ["light", "dark", "reading"] as const;
export type Theme = (typeof THEMES)[number];

const KEY = "theme";

function isTheme(v: unknown): v is Theme {
  return typeof v === "string" && (THEMES as readonly string[]).includes(v);
}

/** The visitor's saved choice, or null while they have not picked one (then the system setting rules). */
function stored(): Theme | null {
  try {
    const v = localStorage.getItem(KEY);
    return isTheme(v) ? v : null;
  } catch {
    return null;
  }
}

/** Switch theme and remember it. */
export function applyTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem(KEY, t);
  } catch {}
}

function subscribe(cb: () => void) {
  // The <html data-theme> attribute is the source of truth; the inline script in layout.tsx sets it before paint.
  const observer = new MutationObserver(cb);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  // Until the visitor picks a theme, keep following the system light/dark setting live.
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const follow = () => {
    if (!stored()) document.documentElement.dataset.theme = media.matches ? "dark" : "light";
  };
  media.addEventListener("change", follow);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", follow);
  };
}

const getSnapshot = () => document.documentElement.dataset.theme ?? "";
const getServerSnapshot = () => "";

/** The active theme ("" during server render, before the page knows). */
export function useTheme(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
