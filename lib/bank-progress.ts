"use client";

import { useSyncExternalStore } from "react";
import type { Verdict } from "@/lib/bank";

/* What the visitor has done in the question bank. Kept apart from lesson progress, in this browser only. */

const KEY = "bdm-bank-v1";

export type Answer = { v: Verdict | "shown"; p: string[] };
export type PaperResult = {
  at: number;
  part: string; // "all" or one sitting's id
  units: string[];
  answers: Record<string, string[]>;
  score: number;
  total: number;
  seconds: number;
  timeUp: boolean;
};
/** A timed paper that has been started and not submitted. */
export type PaperRun = {
  paper: string;
  part: string;
  units: string[];
  minutes: number; // 0 = no limit
  used: number; // seconds on the clock so far
  at: number; // position of the question on screen
  answers: Record<string, string[]>;
  flagged: string[];
};
export type BankProgress = {
  done: Record<string, Answer>;
  missed: Record<string, true>;
  saved: Record<string, true>;
  results: Record<string, PaperResult>; // latest result per paper
  run: PaperRun | null;
  list: boolean; // show questions as a list instead of one at a time
};

const EMPTY: BankProgress = { done: {}, missed: {}, saved: {}, results: {}, run: null, list: false };
let cache: BankProgress | null = null;
const listeners = new Set<() => void>();

function get(): BankProgress {
  if (cache) return cache;
  cache = EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) cache = { ...EMPTY, ...(JSON.parse(raw) as Partial<BankProgress>) };
  } catch {}
  return cache;
}
export function updateBank(fn: (p: BankProgress) => BankProgress) {
  cache = fn(get());
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {}
  listeners.forEach((l) => l());
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
export const useBankProgress = () => useSyncExternalStore(subscribe, get, () => EMPTY);

const without = <T>(o: Record<string, T>, k: string) => {
  const next = { ...o };
  delete next[k];
  return next;
};

/** Record an answer. A wrong one joins the mistakes; getting it right later takes it out. */
export function recordAnswer(id: string, v: Answer["v"], picked: string[]) {
  updateBank((p) => ({
    ...p,
    done: { ...p.done, [id]: { v, p: picked } },
    missed: v === "right" ? without(p.missed, id) : v === "shown" ? p.missed : { ...p.missed, [id]: true },
  }));
}
export const clearAnswer = (id: string) => updateBank((p) => ({ ...p, done: without(p.done, id) }));
export const toggleSaved = (id: string) =>
  updateBank((p) => ({ ...p, saved: p.saved[id] ? without(p.saved, id) : { ...p.saved, [id]: true } }));
export const setListView = (list: boolean) => updateBank((p) => ({ ...p, list }));
export const setRun = (run: PaperRun | null) => updateBank((p) => ({ ...p, run }));
export const resetBank = () => updateBank(() => EMPTY);
