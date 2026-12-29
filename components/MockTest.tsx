"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { modules } from "@/lib/content";
import { answerText, draw, isRight, mockPool, type MockAnswer, type MockItem } from "@/lib/mock";
import { saveMock, useProgress } from "@/lib/progress";
import { lessonHref } from "@/lib/routes";

type Run = { qs: MockItem[]; answers: MockAnswer[]; startedAt: number; endsAt: number };
type Outcome = {
  rows: { item: MockItem; answer: MockAnswer; ok: boolean }[];
  correct: number;
  seconds: number;
  timedOut: boolean;
  byModule: Record<string, { correct: number; total: number }>;
};

const COUNTS = [10, 15, 20];
const PACES = [
  { label: "Relaxed", seconds: 90 },
  { label: "Exam pace", seconds: 60 },
  { label: "Sprint", seconds: 40 },
];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function MockTest() {
  const progress = useProgress();
  const [phase, setPhase] = useState<"setup" | "running" | "result">("setup");
  const [count, setCount] = useState(10);
  const [pace, setPace] = useState(60);
  const [scope, setScope] = useState<"all" | "done">("all");
  const [run, setRun] = useState<Run | null>(null);
  const [idx, setIdx] = useState(0);
  const [now, setNow] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [onlyWrong, setOnlyWrong] = useState(true);

  // The timer and the submit button both need the latest run, so it is mirrored into a ref.
  const runRef = useRef<Run | null>(null);
  const finished = useRef(false);
  useEffect(() => {
    runRef.current = run;
  }, [run]);

  const donePool = mockPool.filter((m) => progress.done[m.topicId]);
  const pool = scope === "done" ? donePool : mockPool;
  const size = Math.min(count, pool.length);

  const finish = useCallback((timedOut: boolean) => {
    const r = runRef.current;
    if (!r || finished.current) return;
    finished.current = true;
    const rows = r.qs.map((item, i) => ({ item, answer: r.answers[i], ok: isRight(item.q, r.answers[i]) }));
    const byModule: Outcome["byModule"] = {};
    for (const row of rows) {
      const m = (byModule[row.item.moduleId] ??= { correct: 0, total: 0 });
      m.total += 1;
      if (row.ok) m.correct += 1;
    }
    const correct = rows.filter((x) => x.ok).length;
    const seconds = Math.min(Math.round((Date.now() - r.startedAt) / 1000), Math.round((r.endsAt - r.startedAt) / 1000));
    saveMock({ at: Date.now(), correct, total: rows.length, seconds, byModule });
    setOutcome({ rows, correct, seconds, timedOut, byModule });
    setPhase("result");
    setConfirming(false);
  }, []);

  useEffect(() => {
    if (phase !== "running") return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (runRef.current && t >= runRef.current.endsAt) finish(true);
    }, 500);
    return () => window.clearInterval(id);
  }, [phase, finish]);

  function start() {
    const qs = draw(pool, size);
    if (qs.length === 0) return;
    const t = Date.now();
    finished.current = false;
    const next: Run = { qs, answers: qs.map(() => null), startedAt: t, endsAt: t + qs.length * pace * 1000 };
    runRef.current = next;
    setRun(next);
    setIdx(0);
    setNow(t);
    setConfirming(false);
    setOutcome(null);
    setPhase("running");
  }

  function setAnswer(i: number, v: MockAnswer) {
    setRun((r) => {
      if (!r) return r;
      const answers = [...r.answers];
      answers[i] = v;
      const next = { ...r, answers };
      runRef.current = next; // keep the ref current for a timer tick that lands before the next render
      return next;
    });
  }

  // ---- setup ----------------------------------------------------------------
  if (phase === "setup") {
    const last = progress.mocks[0];
    return (
      <div className="space-y-6">
        <div className="space-y-5 rounded-xl border border-border bg-panel p-5">
          <fieldset>
            <legend className="mb-2 font-semibold">How many questions?</legend>
            <div className="flex flex-wrap gap-2">
              {COUNTS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={count === c}
                  onClick={() => setCount(c)}
                  className={`rounded-lg border px-4 py-1.5 ${count === c ? "border-accent bg-accent/15 font-semibold text-accent" : "border-border transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-semibold">Pace</legend>
            <div className="flex flex-wrap gap-2">
              {PACES.map((p) => (
                <button
                  key={p.seconds}
                  type="button"
                  aria-pressed={pace === p.seconds}
                  onClick={() => setPace(p.seconds)}
                  className={`rounded-lg border px-4 py-1.5 ${pace === p.seconds ? "border-accent bg-accent/15 font-semibold text-accent" : "border-border transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"}`}
                >
                  {p.label} <span className="text-sm font-normal text-muted"> {p.seconds}s each</span>
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-semibold">Questions from</legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={scope === "all"}
                onClick={() => setScope("all")}
                className={`rounded-lg border px-4 py-1.5 ${scope === "all" ? "border-accent bg-accent/15 font-semibold text-accent" : "border-border transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"}`}
              >
                Every lesson <span className="text-sm font-normal text-muted"> {mockPool.length} questions</span>
              </button>
              <button
                type="button"
                disabled={donePool.length === 0}
                aria-pressed={scope === "done"}
                onClick={() => setScope("done")}
                className={`rounded-lg border px-4 py-1.5 disabled:pointer-events-none disabled:opacity-40 ${scope === "done" ? "border-accent bg-accent/15 font-semibold text-accent" : "border-border transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"}`}
              >
                Lessons I have finished <span className="text-sm font-normal text-muted"> {donePool.length} questions</span>
              </button>
            </div>
          </fieldset>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              disabled={size === 0}
              onClick={start}
              className="rounded-lg bg-accent px-5 py-1.5 font-semibold text-panel disabled:opacity-40"
            >
              Start the test
            </button>
            <span className="text-sm text-muted">
              {size} questions · {clock(size * pace)} on the clock
              {size < count && size > 0 && " (that is all there are)"}
            </span>
          </div>
        </div>

        {last && (
          <p className="text-sm text-muted">
            Last attempt: <b className="text-foreground">{last.correct} / {last.total}</b> in {clock(last.seconds)}. Your history is on the{" "}
            <Link href="/progress" className="underline hover:text-accent">
              progress page
            </Link>
            .
          </p>
        )}
      </div>
    );
  }

  // ---- running --------------------------------------------------------------
  if (phase === "running" && run) {
    const item = run.qs[idx];
    const q = item.q;
    const ans = run.answers[idx];
    const left = Math.max(0, Math.ceil((run.endsAt - now) / 1000));
    const total = Math.round((run.endsAt - run.startedAt) / 1000);
    const unanswered = run.answers.filter((a) => a === null || a === "").length;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-panel px-4 py-3">
          <span className="font-semibold tabular-nums">
            Question {idx + 1} / {run.qs.length}
          </span>
          <span role="timer" className={`text-lg tabular-nums font-semibold ${left <= total * 0.2 ? "text-love" : ""}`}>
            {clock(left)}
          </span>
        </div>

        <div className="space-y-4 rounded-xl border border-border bg-panel p-5">
          <p className="text-lg font-medium">{q.q}</p>
          {q.kind === "mcq" ? (
            <div className="grid gap-2 md:grid-cols-2">
              {q.options.map((o, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={ans === i}
                  onClick={() => setAnswer(idx, i)}
                  className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    ans === i ? "border-accent bg-accent/15 font-semibold ring-1 ring-accent" : "border-border transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          ) : (
            <input
              value={typeof ans === "string" ? ans : ""}
              onChange={(e) => setAnswer(idx, e.target.value)}
              inputMode="decimal"
              aria-label="Your answer"
              placeholder="Type a number"
              className="w-48 rounded border border-border bg-background px-3 py-2 text-sm"
            />
          )}
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Jump to a question">
          {run.qs.map((_, i) => {
            const a = run.answers[i];
            const has = a !== null && a !== "";
            return (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Question ${i + 1}${has ? ", answered" : ", not answered"}`}
                aria-current={i === idx ? "step" : undefined}
                className={`h-9 min-w-9 rounded-lg border px-1 text-sm tabular-nums ${
                  i === idx ? "border-accent ring-2 ring-accent" : "border-border"
                } ${has ? "bg-accent/20 text-foreground" : "text-muted"}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button type="button" disabled={idx === 0} onClick={() => setIdx(idx - 1)} className="rounded-lg border border-border bg-panel px-4 py-1.5 transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent disabled:pointer-events-none disabled:opacity-40">
              Previous
            </button>
            <button
              type="button"
              disabled={idx === run.qs.length - 1}
              onClick={() => setIdx(idx + 1)}
              className="rounded-lg border border-border bg-panel px-4 py-1.5 transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent disabled:pointer-events-none disabled:opacity-40"
            >
              Next
            </button>
          </div>
          {!confirming ? (
            <button type="button" onClick={() => (unanswered === 0 ? finish(false) : setConfirming(true))} className="rounded-lg bg-accent px-4 py-1.5 font-semibold text-panel">
              Submit test
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-sm" aria-live="polite">
              <span>{unanswered} unanswered. Submit anyway?</span>
              <button type="button" onClick={() => finish(false)} className="rounded-lg bg-accent px-3 py-1.5 font-semibold text-panel">
                Yes, submit
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="rounded-lg border border-border px-3 py-1.5 transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent">
                Keep going
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ---- result ---------------------------------------------------------------
  if (!outcome) return null;
  const pct = Math.round((outcome.correct / outcome.rows.length) * 100);
  const mods = modules
    .filter((m) => outcome.byModule[m.id])
    .map((m) => ({ m, ...outcome.byModule[m.id], pct: Math.round((outcome.byModule[m.id].correct / outcome.byModule[m.id].total) * 100) }));
  const weakest = mods.length > 1 ? [...mods].sort((a, b) => a.pct - b.pct)[0] : null;
  const revisit = [...new Map(outcome.rows.filter((r) => !r.ok).map((r) => [r.item.topicId, r.item.topicTitle])).entries()];
  const shown = outcome.rows.map((r, i) => ({ ...r, n: i + 1 })).filter((r) => !onlyWrong || !r.ok);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-panel p-6 text-center" aria-live="polite">
        <div className="font-semibold text-muted">{outcome.timedOut ? "Time up" : "Test submitted"}</div>
        <p className="my-2 text-5xl font-semibold">
          {outcome.correct} / {outcome.rows.length}
        </p>
        <p className="text-sm text-muted">
          {pct}% · {clock(outcome.seconds)} used
        </p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-border">
          <div className="h-full bg-good" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-panel p-4">
        <h2 className="mb-3 font-semibold">By week</h2>
        <ul className="space-y-3">
          {mods.map(({ m, correct, total, pct: p }) => (
            <li key={m.id}>
              <div className="flex justify-between gap-3 text-sm">
                <span>
                  Week {m.id}: {m.title}
                </span>
                <span className="text-sm tabular-nums text-muted">
                  {correct}/{total} · {p}%
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-border">
                <div className={`h-full ${p < 50 ? "bg-love" : "bg-good"}`} style={{ width: `${p}%` }} />
              </div>
            </li>
          ))}
        </ul>
        {weakest && weakest.pct < 100 && (
          <p className="mt-4 text-sm">
            Weakest area: <b>Week {weakest.m.id}, {weakest.m.title}</b> ({weakest.pct}%).
          </p>
        )}
        {revisit.length > 0 && (
          <div className="mt-3 text-sm">
            <span className="text-muted">Revisit: </span>
            {revisit.map(([id, title], i) => (
              <span key={id}>
                {i > 0 && ", "}
                <Link href={lessonHref(id)} className="underline hover:text-accent">
                  {title}
                </Link>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold">Review</h2>
          <button type="button" onClick={() => setOnlyWrong((v) => !v)} className="text-xs text-muted underline">
            {onlyWrong ? "Show every question" : "Show only the ones I missed"}
          </button>
        </div>
        {shown.length === 0 && <p className="rounded-xl border border-border bg-panel p-4 text-good">Every question right. Nothing to review.</p>}
        <div className="grid items-start gap-3 xl:grid-cols-2">
          {shown.map((r) => (
            <div key={r.n} className="space-y-2 rounded-xl border border-border bg-panel p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm tabular-nums text-muted">
                  {r.n}. {r.item.topicTitle}
                </span>
                <span className={r.ok ? "text-good" : "text-love"}>{r.ok ? "✓ Right" : "✗ Missed"}</span>
              </div>
              <p className="font-medium">{r.item.q.q}</p>
              {!r.ok && (
                <p>
                  <span className="text-muted">Your answer: </span>
                  {r.answer === null || r.answer === "" ? "no answer" : r.item.q.kind === "mcq" ? r.item.q.options[r.answer as number] : String(r.answer)}
                </p>
              )}
              <p>
                <span className="text-muted">Correct answer: </span>
                {answerText(r.item.q)}
              </p>
              <p className="text-muted">{r.item.q.why}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={start} className="rounded-lg bg-accent px-4 py-1.5 font-semibold text-panel">
          Take another test
        </button>
        <button
          type="button"
          onClick={() => {
            setPhase("setup");
            setOutcome(null);
          }}
          className="rounded-lg border border-border bg-panel px-4 py-1.5 transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
        >
          Change settings
        </button>
      </div>
    </div>
  );
}
