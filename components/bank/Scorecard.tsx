"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { btn, btnSubmit, panel } from "@/components/ui";
import { bankIndex, earned, grade, tidy, weekName, type Unit } from "@/lib/bank";
import { useBankProgress } from "@/lib/bank-progress";
import { bankHref } from "@/lib/routes";
import { VERDICT, circle } from "./Parts";

export const clock = (s: number) => {
  const t = Math.max(0, Math.floor(s));
  const two = (n: number) => String(n).padStart(2, "0");
  const h = Math.floor(t / 3600);
  return `${h ? `${h}:${two(Math.floor(t / 60) % 60)}` : Math.floor(t / 60)}:${two(t % 60)}`;
};

/** Asks once more before a set is handed in, and says what is still blank. */
export function AskSubmit({ what, answered, of, note = "", onCancel, onSubmit }: { what: string; answered: number; of: number; note?: string; onCancel: () => void; onSubmit: () => void }) {
  const left = of - answered;
  return (
    <div role="alertdialog" aria-label={`Submit ${what}?`} className="mx-4 my-3 flex flex-wrap items-center gap-3 rounded-xl bg-thread/25 px-4 py-3 sm:mx-6">
      <p className="mr-auto">
        {answered === 0 ? (
          "Answer at least one question first."
        ) : (
          <>
            <b>Submit {what}?</b> {answered} of {of} answered{left > 0 && `, ${left} left blank`}
            {note}.
          </>
        )}
      </p>
      <button type="button" onClick={onCancel} className={btn}>
        Keep going
      </button>
      {answered > 0 && (
        <button type="button" onClick={onSubmit} className={btnSubmit}>
          Submit
        </button>
      )}
    </div>
  );
}

type Mark = "right" | "wrong" | "part" | "shown" | "blank";

/** Which questions were right and which were not. It never gives an answer away, so nothing here opens. */
function Marks({ units, state }: { units: Unit[]; state: Mark[] }) {
  const { saved } = useBankProgress();
  return (
    <div>
      <h2 className="font-display text-2xl">Your questions</h2>
      <ol className="mt-4 flex flex-wrap gap-3">
        {units.map((q, i) => {
          const c = circle(state[i], false, !!saved[q.k]);
          return (
            <li key={q.k} className={`${c.className} pointer-events-none`}>
              {i + 1}
              <span className="sr-only">, {c.word}</span>
              {c.badge}
              {c.mark}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/**
 * The score of a set that was handed in: marks, how many were right, marks by week (or by topic when it is all one
 * week), and which questions were right. The answers themselves are never shown. `children` are the buttons for what to do next.
 */
export default function Scorecard({
  label,
  units,
  answers,
  shown = [],
  score,
  total,
  seconds,
  onLeave,
  children,
}: {
  label: string;
  units: Unit[];
  answers: Record<string, string[]>;
  shown?: string[];
  score: number;
  total: number;
  seconds?: number;
  onLeave?: () => void;
  children: React.ReactNode;
}) {
  const state: Mark[] = units.map((u) => (answers[u.k]?.length ? grade(u, answers[u.k]) : shown.includes(u.k) ? ("shown" as const) : ("blank" as const)));
  const count = (s: string) => state.filter((x) => x === s).length;
  const sum = (own: Unit[]) => ({ total: own.reduce((n, u) => n + u.m, 0), got: own.reduce((n, u) => n + earned(u, answers[u.k]), 0) });
  const oneWeek = new Set(units.map((u) => u.week.no)).size === 1;
  const rows = (
    oneWeek
      ? units[0].week.topics.map((t) => ({ id: t.id, name: t.name, to: bankHref({ topic: t.id }), ...sum(units.filter((u) => u.t === t.id)) }))
      : bankIndex.weeks.map((w) => ({ id: w.no, name: weekName(w), to: bankHref({ week: w.no }), ...sum(units.filter((u) => u.week.no === w.no)) }))
  ).filter((x) => x.total);
  const worst = rows.filter((x) => x.got < x.total).sort((a, b) => b.total - b.got - (a.total - a.got))[0];
  const pct = Math.round((score / total) * 100);
  const stat = [
    { label: "Correct", n: count("right"), v: VERDICT.right },
    { label: "Partly correct", n: count("part"), v: VERDICT.part },
    { label: "Incorrect", n: count("wrong"), v: VERDICT.wrong },
    ...(count("shown") ? [{ label: "Answer shown", n: count("shown"), v: VERDICT.shown }] : []),
    { label: "Not answered", n: count("blank"), v: VERDICT.blank },
  ];
  return (
    <section aria-label="Scorecard" className="space-y-8">
      <div className={`${panel} p-6`}>
        <div className="flex flex-wrap items-end gap-x-10 gap-y-5">
          <div className="mr-auto">
            <p className="text-muted">{label}</p>
            <p className="text-5xl font-semibold">
              {tidy(score)}
              <span className="text-2xl text-muted"> / {tidy(total)}</span>
              <span className="ml-4 text-2xl text-muted">{pct}%</span>
            </p>
          </div>
          <dl className="flex flex-wrap gap-x-8 gap-y-3">
            {stat.map((s) => (
              <div key={s.label}>
                <dt className="flex items-center gap-1.5 text-muted">
                  {s.v.icon && <Icon name={s.v.icon} className="size-4" />}
                  {s.label}
                </dt>
                <dd className="text-2xl font-semibold">{s.n}</dd>
              </div>
            ))}
            {seconds !== undefined && (
              <div>
                <dt className="text-muted">Time</dt>
                <dd className="text-2xl font-semibold">{clock(seconds)}</dd>
              </div>
            )}
          </dl>
        </div>
        <div aria-hidden="true" className="mt-5 h-2 overflow-hidden rounded-full bg-border">
          <div className="h-full rounded-full bg-good" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">{children}</div>
      </div>

      <Marks units={units} state={state} />

      <div className="max-w-3xl">
        <h2 className="font-display text-2xl">Marks by {oneWeek ? "topic" : "week"}</h2>
        {worst && rows.length > 1 && (
          <p className="mt-1">
            Most marks lost in {worst.name}: {tidy(worst.total - worst.got)}.{" "}
            <Link href={worst.to} onClick={onLeave} className="font-medium text-accent underline">
              Practise that part
            </Link>
          </p>
        )}
        <ul className="mt-4 space-y-3">
          {rows.map((x) => (
            <li key={x.id}>
              <div className="flex justify-between gap-3">
                <Link href={x.to} onClick={onLeave} className="hover:text-accent">
                  {x.name}
                </Link>
                <span className="shrink-0 tabular-nums">
                  {tidy(x.got)} / {tidy(x.total)}
                </span>
              </div>
              <div aria-hidden="true" className="mt-1 h-2 overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-s1" style={{ width: `${(x.got / x.total) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
