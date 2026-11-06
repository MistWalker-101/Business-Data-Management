"use client";

import { useSyncExternalStore } from "react";

const KEY = "bdm-progress-v1";

export type Progress = {
  done: Record<string, boolean>; // topicId -> completed
  scores: Record<string, { correct: number; total: number }>; // topicId (or "quiz1") -> best score
  cards: Record<string, number>; // cardId -> Leitner box 1..3
};

const EMPTY: Progress = { done: {}, scores: {}, cards: {} };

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
    return { ...p, cards: { ...p.cards, [cardId]: knew ? Math.min(3, box + 1) : 1 } };
  });
}
