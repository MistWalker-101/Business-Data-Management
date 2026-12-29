"use client";

import { useSyncExternalStore } from "react";

/*
 * How the page looks for this visitor: page colour, reading size and whether the side rail is folded.
 * All three live as attributes on <html>, set before first paint by the inline script in app/layout.tsx,
 * so there is no flash and no hydration mismatch. The attributes are the source of truth.
 */

export const THEMES = ["light", "dark", "reading"] as const;
export type Theme = (typeof THEMES)[number];

/** Reading sizes in percent. */
export const SIZES = [80, 90, 100, 110, 125, 140] as const;

const KEYS = { theme: "theme", size: "bdm-size", nav: "bdm-nav", week: "bdm-nav-week" } as const;

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

function storedTheme(): boolean {
  try {
    return (THEMES as readonly string[]).includes(localStorage.getItem(KEYS.theme) ?? "");
  } catch {
    return false;
  }
}

export function applyTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  save(KEYS.theme, t);
}

export function applySize(size: number) {
  document.documentElement.dataset.size = String(size);
  document.documentElement.style.setProperty("--read", String(size / 100));
  save(KEYS.size, String(size));
}

export function applyNav(mini: boolean) {
  document.documentElement.dataset.nav = mini ? "mini" : "full";
  save(KEYS.nav, mini ? "mini" : "full");
}

/** Unfold the side column when a week is opened that is not the last one read. */
export function openForWeek(week: string) {
  try {
    if (localStorage.getItem(KEYS.week) === week) return;
  } catch {}
  save(KEYS.week, week);
  applyNav(false);
}

function subscribe(cb: () => void) {
  const observer = new MutationObserver(cb);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-size", "data-nav"] });
  // Until the visitor picks a page colour, keep following the system light/dark setting live.
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const follow = () => {
    if (!storedTheme()) document.documentElement.dataset.theme = media.matches ? "dark" : "light";
  };
  media.addEventListener("change", follow);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", follow);
  };
}

/** The active page colour ("" during server render, before the page knows). */
export const useTheme = () =>
  useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme ?? "",
    () => "",
  );

/** The reading size in percent. */
export const useSize = () =>
  useSyncExternalStore(
    subscribe,
    () => Number(document.documentElement.dataset.size ?? 100),
    () => 100,
  );

/** True while the side rail is folded down to its beads. */
export const useMiniNav = () =>
  useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.nav === "mini",
    () => false,
  );
