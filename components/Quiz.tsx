"use client";

import { useState } from "react";
import type { Question } from "@/lib/content";
import { saveScore } from "@/lib/progress";

export function QuestionCard({ q, onResult }: { q: Question; onResult: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);

  function check(ok: boolean) {
    setChecked(ok);
    onResult(ok);
  }

  return (
    <div className="rounded-lg border border-border bg-panel p-4 space-y-3">
      <p className="font-medium">{q.q}</p>
      {q.kind === "mcq" ? (
        <div className="space-y-2">
          {q.options.map((o, i) => (
            <button
              key={i}
              disabled={checked !== null}
              onClick={() => {
                setPicked(i);
                check(i === q.answer);
              }}
              className={`flex w-full items-center justify-between rounded border px-3 py-2 text-left text-sm transition-all duration-150 ${
                checked === null
                  ? "border-border hover:border-accent hover:bg-accent/10 active:scale-[0.98]"
                  : i === q.answer
                    ? "border-accent bg-accent/20 font-semibold ring-2 ring-accent"
                    : picked === i
                      ? "border-love bg-love/15 font-semibold ring-2 ring-love"
                      : "border-border opacity-50"
              } ${picked === i ? "scale-[1.02]" : ""}`}
            >
              <span>{o}</span>
              {checked !== null && i === q.answer && <span className="text-accent">✓</span>}
              {checked !== null && picked === i && i !== q.answer && <span className="text-love">✗</span>}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={checked !== null}
            inputMode="decimal"
            placeholder="Your answer"
            className="rounded border border-border bg-background px-3 py-1.5 text-sm w-40"
          />
          <button
            disabled={checked !== null || text.trim() === ""}
            onClick={() => check(Math.abs(parseFloat(text) - q.answer) <= (q.tolerance ?? 0.01))}
            className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-background disabled:opacity-40"
          >
            Check
          </button>
        </div>
      )}
      {checked !== null && (
        <p className={`text-sm ${checked ? "text-accent" : "text-love"}`}>
          {checked ? "Correct. " : "Not quite. "}
          <span className="text-muted">{q.why}</span>
        </p>
      )}
    </div>
  );
}

export default function Quiz({ questions, scoreId }: { questions: Question[]; scoreId?: string }) {
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);

  function record(ok: boolean) {
    const nextAnswered = answered + 1;
    const nextCorrect = correct + (ok ? 1 : 0);
    setAnswered(nextAnswered);
    setCorrect(nextCorrect);
    if (scoreId && nextAnswered === questions.length) saveScore(scoreId, nextCorrect, questions.length);
  }

  return (
    <div className="space-y-4">
      <div className="grid items-start gap-4 xl:grid-cols-2">
        {questions.map((q, i) => (
          <QuestionCard key={i} q={q} onResult={record} />
        ))}
      </div>
      <p className="font-mono text-sm text-muted">
        Score: {correct} / {answered} answered ({questions.length} total)
      </p>
    </div>
  );
}
