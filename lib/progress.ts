"use client";

import { useSyncExternalStore } from "react";

const KEY = "bdm-progress-v1";

export type Progress = {
  done: Record<string, boolean>; // topicId -> completed
  scores: Record<string, { correct: number; total: number }>; // topicId -> best score
  cards: Record<string, number>; // cardId -> Leitner box 1..3
  missed: Record<string, boolean>; // cardId -> true while the card sits in the "missed" pile
  mocks: MockResult[]; // most recent mock tests, newest first
};

/** One finished mock test. `byModule` is keyed by module id. */
export type MockResult = {
  at: number; // finished at (ms since epoch)
  correct: number;
  total: number;
  seconds: number; // time actually used
  byModule: Record<string, { correct: number; total: number }>;
};

const EMPTY: Progress = { done: {}, scores: {}, cards: {}, missed: {}, mocks: [] };

let cache: Progress | null = null;
const listeners = new Set<() => void>();

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...EMPTY, ...(JSON.parse(raw) as Partial<Progress>) };
  } catch {}
  return EMPTY;
}

function getSnapshot(): Progress {
  if (cache === null) cache = read();
  return cache;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function updateProgress(fn: (p: Progress) => Progress) {
  const next = fn(getSnapshot());
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

export function resetProgress() {
  updateProgress(() => EMPTY);
}

const drop = <T>(o: Record<string, T>, ids: string[]) => {
  const gone = new Set(ids);
  return Object.fromEntries(Object.entries(o).filter(([k]) => !gone.has(k)));
};

/** Start some lessons again: their ticks and check scores go, everything else stays. */
export const resetLessons = (ids: string[]) => updateProgress((p) => ({ ...p, done: drop(p.done, ids), scores: drop(p.scores, ids) }));
export const resetCards = () => updateProgress((p) => ({ ...p, cards: {}, missed: {} }));
export const resetQuickTests = () => updateProgress((p) => ({ ...p, mocks: [] }));

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

export function saveScore(id: string, correct: number, total: number) {
  updateProgress((p) => {
    const prev = p.scores[id];
    if (prev && prev.correct / prev.total >= correct / total) return p;
    return { ...p, scores: { ...p.scores, [id]: { correct, total } } };
  });
}

export function toggleDone(topicId: string) {
  updateProgress((p) => ({ ...p, done: { ...p.done, [topicId]: !p.done[topicId] } }));
}

export function rateCard(cardId: string, knew: boolean) {
  updateProgress((p) => {
    const box = p.cards[cardId] ?? 1;
    const missed = { ...p.missed };
    if (knew) delete missed[cardId];
    else missed[cardId] = true;
    return { ...p, cards: { ...p.cards, [cardId]: knew ? Math.min(3, box + 1) : 1 }, missed };
  });
}

const MOCKS_KEPT = 10;

export function saveMock(result: MockResult) {
  updateProgress((p) => ({ ...p, mocks: [result, ...p.mocks].slice(0, MOCKS_KEPT) }));
}
