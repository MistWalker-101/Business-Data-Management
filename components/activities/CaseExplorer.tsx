"use client";

import { useState } from "react";
import type { CaseStudy } from "@/lib/activities";
import { QuestionCard } from "@/components/Quiz";
import MiniCurve from "./MiniCurve";

/** A case study told one step at a time, with a question to answer before moving on. */
export default function CaseExplorer({ c }: { c: CaseStudy }) {
  const [i, setI] = useState(0);
  const [cleared, setCleared] = useState<Record<number, boolean>>({});
  const step = c.steps[i];
  const last = i === c.steps.length - 1;
  const canGo = !step.ask || cleared[i];

  return (
    <div className="space-y-4 rounded-xl border border-border bg-panel p-4">
      <div>
        <div className="text-lg font-semibold">Case walkthrough</div>
        <h4 className="mt-1 font-semibold">{c.title}</h4>
        <p className="mt-1 text-sm text-muted">{c.intro}</p>
      </div>

      <ol className="flex gap-1.5" aria-label="Steps">
        {c.steps.map((s, k) => (
          <li key={k} className="flex-1">
            <button
              type="button"
              disabled={k > i}
              onClick={() => setI(k)}
              aria-label={`Step ${k + 1}: ${s.title}`}
              aria-current={k === i ? "step" : undefined}
              className={`block h-2 w-full rounded-full ${k === i ? "bg-accent" : k < i ? "bg-accent/50 hover:bg-accent/70" : "bg-border"}`}
            />
          </li>
        ))}
      </ol>

      {/* key: restart the graph animation and the question for each step */}
      <div key={i} className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
        <div className="space-y-3">
          <div>
            <div className="text-sm tabular-nums text-muted">
              STEP {i + 1} OF {c.steps.length}
            </div>
            <h5 className="font-semibold">{step.title}</h5>
          </div>
          <p className="text-sm leading-relaxed">{step.text}</p>
          {step.ask && <QuestionCard q={step.ask} onResult={() => setCleared((prev) => ({ ...prev, [i]: true }))} />}
        </div>
        {step.curve && <MiniCurve spec={step.curve} />}
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={i === 0}
          onClick={() => setI(i - 1)}
          className="rounded border border-border px-3 py-1.5 text-sm transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent disabled:pointer-events-none disabled:opacity-40"
        >
          Back
        </button>
        {last ? (
          <button type="button" onClick={() => setI(0)} className="rounded border border-border px-3 py-1.5 text-sm transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent">
            Read it again
          </button>
        ) : (
          <button
            type="button"
            disabled={!canGo}
            onClick={() => setI(i + 1)}
            className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-background disabled:opacity-40"
          >
            {canGo ? "Next step" : "Answer to continue"}
          </button>
        )}
      </div>
    </div>
  );
}
