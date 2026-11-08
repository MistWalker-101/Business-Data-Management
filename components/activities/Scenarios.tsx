"use client";

import { useState } from "react";
import type { Scenario } from "@/lib/activities";
import { QuestionCard } from "@/components/Quiz";
import MiniCurve from "./MiniCurve";

function Run({ s }: { s: Scenario }) {
  const [answered, setAnswered] = useState(0);
  const [right, setRight] = useState(0);
  const done = answered === s.steps.length;

  return (
    <div className="space-y-4">
      <p className="rounded-md border-l-4 border-cafe bg-background/40 p-3 text-sm leading-relaxed">{s.story}</p>
      <div className="space-y-3">
        {s.steps.slice(0, answered + 1).map((q, i) => (
          <QuestionCard
            key={i}
            q={q}
            onResult={(ok) => {
              setAnswered((n) => n + 1);
              if (ok) setRight((n) => n + 1);
            }}
          />
        ))}
      </div>
      {done && (
        <div className="grid items-center gap-4 rounded-md border border-accent bg-background/40 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]" aria-live="polite">
          <div>
            <div className="font-mono text-xs text-accent">
              SCENARIO DONE · {right} / {s.steps.length} RIGHT
            </div>
            <p className="mt-1 text-sm leading-relaxed">{s.outcome}</p>
          </div>
          {s.curve && <MiniCurve spec={s.curve} />}
        </div>
      )}
    </div>
  );
}

/** Short business cases the student works through one question at a time. */
export default function Scenarios({ items }: { items: Scenario[] }) {
  const [i, setI] = useState(0);
  const s = items[i];

  return (
    <div className="space-y-4 rounded-lg border border-border bg-panel p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="font-mono text-xs uppercase text-accent">Scenario problems</div>
          <h4 className="mt-1 font-semibold">{s.title}</h4>
        </div>
        {items.length > 1 && (
          <div className="flex items-center gap-1" role="group" aria-label="Choose a scenario">
            {items.map((it, k) => (
              <button
                key={it.title}
                type="button"
                aria-label={`Scenario ${k + 1}: ${it.title}`}
                aria-current={k === i ? "true" : undefined}
                onClick={() => setI(k)}
                className={`h-8 min-w-8 rounded border px-2 font-mono text-xs ${
                  k === i ? "border-accent bg-accent/15 font-semibold text-accent" : "border-border text-muted hover:border-accent"
                }`}
              >
                {k + 1}
              </button>
            ))}
          </div>
        )}
      </div>
      <Run key={i} s={s} />
    </div>
  );
}
