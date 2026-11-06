"use client";

import { cards, readyTopics } from "@/lib/content";
import { useProgress } from "@/lib/progress";

/** Progress numbers shared by the welcome page and the progress page, so both always agree. */
export function useReadiness() {
  const progress = useProgress();
  const doneCount = readyTopics.filter((t) => progress.done[t.id]).length;
  const mastered = cards.filter((c) => (progress.cards[c.id] ?? 1) === 3).length;
  // Readiness: lessons 70%, flashcards 30%.
  const readiness = Math.round(
    (doneCount / readyTopics.length) * 70 + (mastered / Math.max(cards.length, 1)) * 30,
  );
  return { progress, doneCount, totalLessons: readyTopics.length, mastered, totalCards: cards.length, readiness };
}
