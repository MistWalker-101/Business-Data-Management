"use client";

import { useState } from "react";
import { cards } from "@/lib/content";
import { rateCard, useProgress } from "@/lib/progress";

export default function Flashcards() {
  const progress = useProgress();
  const [flipped, setFlipped] = useState(false);
  const [skip, setSkip] = useState(0);

  // Leitner-lite: lowest box first (box 1 = needs work). Skip rotates through ties.
  const boxOf = (id: string) => progress.cards[id] ?? 1;
  const ordered = [...cards].sort((a, b) => boxOf(a.id) - boxOf(b.id));
  const mastered = cards.filter((c) => boxOf(c.id) === 3).length;
  const current = ordered[skip % ordered.length];

  function answer(knew: boolean) {
    rateCard(current.id, knew);
    setFlipped(false);
    setSkip((s) => s + 1);
  }

  return (
    <div className="space-y-4">
      <p className="font-mono text-sm text-muted">
        Mastered {mastered} / {cards.length} · box {boxOf(current.id)} of 3
      </p>
      <button
        onClick={() => setFlipped((f) => !f)}
        className="block w-full min-h-56 rounded-lg border border-border bg-panel p-6 text-left"
      >
        {!flipped ? (
          <div className="flex min-h-44 flex-col items-center justify-center text-center">
            <div className="font-mono text-xs text-accent mb-2">DEFINE IT IN YOUR HEAD</div>
            <p className="text-2xl font-semibold">{current.front}</p>
            <p className="mt-4 text-sm text-muted">Tap to flip</p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-lg leading-relaxed">{current.definition}</p>
            <p className="border-t border-border pt-3 text-sm text-accent">{current.remember}</p>
          </div>
        )}
      </button>
      {flipped && (
        <div className="flex gap-3">
          <button onClick={() => answer(false)} className="flex-1 rounded border border-love px-3 py-2 text-sm text-love">
            Again
          </button>
          <button onClick={() => answer(true)} className="flex-1 rounded bg-accent px-3 py-2 text-sm font-medium text-background">
            Got it
          </button>
        </div>
      )}
    </div>
  );
}
