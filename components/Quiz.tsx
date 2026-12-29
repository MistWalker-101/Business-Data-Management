"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import Swipe, { setTurn } from "@/components/Swipe";
import { panel } from "@/components/ui";
import type { Question } from "@/lib/content";
import { saveScore } from "@/lib/progress";

/** One question. `bare` leaves out the box, for when it already sits in one. */
export function QuestionCard({ q, onResult, bare = false }: { q: Question; onResult: (ok: boolean) => void; bare?: boolean }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);

  function check(ok: boolean) {
    setChecked(ok);
    onResult(ok);
  }

  return (
    <div className={`space-y-3 ${bare ? "" : "rounded-xl border border-border bg-panel p-4"}`}>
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
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition-all duration-150 ${
                checked === null
                  ? "border-border hover:border-accent hover:bg-accent/10 active:scale-[0.98]"
                  : i === q.answer
                    ? "border-good bg-good/12 font-semibold ring-1 ring-good"
                    : picked === i
                      ? "border-love bg-love/12 font-semibold ring-1 ring-love"
                      : "border-border opacity-50"
              }`}
            >
              <span>{o}</span>
              {checked !== null && i === q.answer && <span className="text-good">✓</span>}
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
            className="w-40 rounded-lg border border-border bg-background px-3 py-1.5"
          />
          <button
            disabled={checked !== null || text.trim() === ""}
            onClick={() => check(Math.abs(parseFloat(text) - q.answer) <= (q.tolerance ?? 0.01))}
            className="rounded-lg bg-accent px-3 py-1.5 font-semibold text-panel disabled:opacity-40"
          >
            Check
          </button>
        </div>
      )}
      {checked !== null && (
        <p className={`${checked ? "text-good" : "text-love"}`}>
          {checked ? "Correct. " : "Not quite. "}
          <span className="text-muted">{q.why}</span>
        </p>
      )}
    </div>
  );
}

/**
 * Several questions in the space of one, with Previous and Next at the top right. All of them stay on the page, so an
 * answer is still there on the way back. `inOrder` opens a question only once the one before it is answered.
 */
export function QuestionPager({ questions, onResult, inOrder = false }: { questions: Question[]; onResult: (ok: boolean) => void; inOrder?: boolean }) {
  const [at, setAt] = useState(0);
  const [answered, setAnswered] = useState<Record<number, boolean>>({});
  const canBack = at > 0;
  const canNext = at < questions.length - 1 && (!inOrder || answered[at]);
  const go = (to: number) => {
    setTurn(to > at ? 1 : -1);
    setAt(to);
  };
  const arrow = "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium transition-colors disabled:opacity-40 sm:px-3";
  const quiet = "text-muted enabled:hover:bg-accent/12 enabled:hover:text-accent";

  return (
    <div className={`${panel} overflow-clip`}>
      <div className="flex items-center justify-between gap-2 border-b border-border py-1.5 pl-4 pr-1.5">
        <p aria-live="polite" className="whitespace-nowrap text-sm tabular-nums text-muted">
          Question <b className="font-semibold text-foreground">{at + 1}</b> of {questions.length}
        </p>
        {questions.length > 1 && (
          <div className="flex gap-1 print:hidden">
            <button type="button" disabled={!canBack} onClick={() => go(at - 1)} className={`${arrow} ${quiet}`}>
              <Icon name="left" className="size-4" /> Previous
            </button>
            {/* Next is the thing to press once this question is answered. */}
            <button
              type="button"
              disabled={!canNext}
              title={inOrder && !answered[at] ? "Answer this question first" : undefined}
              onClick={() => go(at + 1)}
              className={`${arrow} ${canNext && answered[at] ? "bg-accent text-panel hover:bg-[color-mix(in_srgb,var(--accent)_70%,var(--foreground))]" : quiet}`}
            >
              Next <Icon name="right" className="size-4" />
            </button>
          </div>
        )}
      </div>
      <Swipe
        inside
        prev={canBack ? { label: `Question ${at}`, go: () => go(at - 1) } : undefined}
        next={canNext ? { label: `Question ${at + 2}`, go: () => go(at + 1) } : undefined}
      >
        {questions.map((q, i) => (
          <div key={i} className={`p-4 ${i === at ? "turn" : "hidden print:block"}`}>
            <QuestionCard
              bare
              q={q}
              onResult={(ok) => {
                setAnswered((a) => ({ ...a, [i]: true }));
                onResult(ok);
              }}
            />
          </div>
        ))}
      </Swipe>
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
    <div className="space-y-3">
      <QuestionPager questions={questions} onResult={record} />
      <p className="tabular-nums text-muted">
        Score: {correct} / {answered} answered ({questions.length} total)
      </p>
    </div>
  );
}
