"use client";

import { useState } from "react";

export type Prediction<T> = {
  setup: string; // the situation, in one or two sentences
  options: string[];
  answer: number; // index into options
  why: string;
  apply: T; // handed to onReveal so the widget can show what really happens
};

/**
 * "Predict first": the student commits to a guess, then the widget above moves to show the real result.
 * Guessing before seeing is what makes the result stick.
 */
export default function Predict<T>({
  items,
  onReveal,
  onNext,
}: {
  items: Prediction<T>[];
  onReveal: (apply: T) => void;
  onNext?: () => void; // called when the next prediction starts, so the widget can go back to its starting point
}) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [right, setRight] = useState(0);
  const [tried, setTried] = useState(0);
  const p = items[i];

  function lockIn() {
    if (pick === null) return;
    setRevealed(true);
    setTried((n) => n + 1);
    if (pick === p.answer) setRight((n) => n + 1);
    onReveal(p.apply);
  }

  function next() {
    setI((i + 1) % items.length);
    setPick(null);
    setRevealed(false);
    onNext?.();
  }

  return (
    <div className="space-y-3 rounded-md border border-dashed border-accent/60 p-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-semibold">Predict first</span>
        <span className="text-sm tabular-nums text-muted">
          {i + 1} of {items.length}
        </span>
      </div>
      <p className="text-sm font-medium">{p.setup}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {p.options.map((o, k) => {
          const state = !revealed
            ? pick === k
              ? "border-accent bg-accent/15 font-semibold"
              : "border-border transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
            : k === p.answer
              ? "border-accent bg-accent/20 font-semibold"
              : pick === k
                ? "border-love bg-love/15"
                : "border-border opacity-50";
          return (
            <button
              key={k}
              type="button"
              disabled={revealed}
              aria-pressed={pick === k}
              onClick={() => setPick(k)}
              className={`rounded border px-3 py-2 text-left text-sm transition-colors ${state}`}
            >
              {o}
              {revealed && k === p.answer && <span className="text-good"> ✓</span>}
              {revealed && pick === k && k !== p.answer && <span className="text-love"> ✗</span>}
            </button>
          );
        })}
      </div>
      {!revealed ? (
        <button
          type="button"
          disabled={pick === null}
          onClick={lockIn}
          className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-background disabled:opacity-40"
        >
          Lock in my prediction
        </button>
      ) : (
        <div className="space-y-2" aria-live="polite">
          <p className={`text-sm ${pick === p.answer ? "text-good" : "text-love"}`}>
            {pick === p.answer ? "Spot on. " : "Not quite. "}
            <span className="text-muted">{p.why} The graph above now shows it.</span>
          </p>
          <button type="button" onClick={next} className="rounded border border-border px-3 py-1.5 text-sm transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent">
            Next prediction
          </button>
        </div>
      )}
      {tried > 0 && (
        <p className="text-sm tabular-nums text-muted">
          Predictions right: {right} / {tried}
        </p>
      )}
    </div>
  );
}
