"use client";

import { useSyncExternalStore } from "react";
import type { Verdict } from "@/lib/bank";

/* What the visitor has done in the question bank. Kept apart from lesson progress, in this browser only. */

const KEY = "bdm-bank-v1";

/** `sealed`: handed in with a whole week or paper. It counts as answered, but the question stays closed and its answer is not shown. */
export type Answer = { v: Verdict | "shown"; p: string[]; sealed?: true };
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
/** The score of a practice set (a week, or a paper without the clock) that was submitted. */
export type SetScore = { at: number; name: string; score: number; total: number };
export type BankProgress = {
  done: Record<string, Answer>;
  missed: Record<string, true>;
  saved: Record<string, true>;
  results: Record<string, PaperResult>; // latest result per paper
  run: PaperRun | null;
  draft: Record<string, string[]>; // picked while practising, not checked yet
  sets: Record<string, SetScore>; // latest score per practice set, by its address
  list: boolean; // show questions as a list instead of one at a time
};

const EMPTY: BankProgress = { done: {}, missed: {}, saved: {}, results: {}, run: null, draft: {}, sets: {}, list: false };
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

/** The answer to show for a question: one that was checked on its own, never one that was handed in with a set. */
export const opened = (p: BankProgress, id: string): Answer | undefined => (p.done[id]?.sealed ? undefined : p.done[id]);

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
    draft: without(p.draft, id),
    missed: v === "right" ? without(p.missed, id) : v === "shown" ? p.missed : { ...p.missed, [id]: true },
  }));
}
export const clearAnswer = (id: string) => updateBank((p) => ({ ...p, done: without(p.done, id), draft: without(p.draft, id) }));
export const setDraft = (id: string, picked: string[]) => updateBank((p) => ({ ...p, draft: picked.length ? { ...p.draft, [id]: picked } : without(p.draft, id) }));
export const toggleSaved = (id: string) =>
  updateBank((p) => ({ ...p, saved: p.saved[id] ? without(p.saved, id) : { ...p.saved, [id]: true } }));
export const setListView = (list: boolean) => updateBank((p) => ({ ...p, list }));
export const setRun = (run: PaperRun | null) => updateBank((p) => ({ ...p, run }));
/** `p` without the answers to these questions, and without the scores of the week or paper they make up. Bookmarks stay. */
function cleared(p: BankProgress, ids: string[], of: { week?: string; paper?: string }): BankProgress {
  const gone = new Set(ids);
  const keep = <T>(o: Record<string, T>) => Object.fromEntries(Object.entries(o).filter(([k]) => !gone.has(k)));
  const sets = Object.fromEntries(
    Object.entries(p.sets).filter(([href]) => {
      const f = new URLSearchParams(href.split("?")[1]);
      return of.week ? f.get("week") !== of.week : f.get("paper") !== of.paper;
    }),
  );
  return { ...p, done: keep(p.done), missed: keep(p.missed), draft: keep(p.draft), sets };
}
/** Start one week of questions again. */
export const resetQuestions = (ids: string[], of: { week: string }) => updateBank((p) => cleared(p, ids, of));
/** Start one paper again: its score and an unfinished try go too. */
export const resetPaper = (paper: string, ids: string[]) =>
  updateBank((p) => ({ ...cleared(p, ids, { paper }), results: without(p.results, paper), run: p.run?.paper === paper ? null : p.run }));
export const resetBank = () => updateBank(() => EMPTY);
