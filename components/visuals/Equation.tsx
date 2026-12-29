"use client";

import { useState } from "react";
import { rs, signed } from "@/lib/money";
import type { Event, Move } from "@/lib/visuals";
import { Choice, Stepper } from "./kit";

const sum = (list: [string, number][]) => list.reduce((n, [, v]) => n + v, 0);

/** Assets on one line, liabilities plus equity on the other. After every step both lines are the same length. */
export function Equation({ moves }: { moves: Move[] }) {
  const [at, setAt] = useState(0);
  const upTo = (n: number) =>
    moves.slice(0, n + 1).reduce((t, m) => ({ a: t.a + sum(m.assets), l: t.l + sum(m.liabilities), e: t.e + sum(m.equity) }), { a: 0, l: 0, e: 0 });
  const now = upTo(at);
  const max = Math.max(...moves.map((_, i) => upTo(i).a));
  const move = moves[at];
  const columns = [
    { name: "Assets", list: move.assets, total: now.a, tone: "bg-s1" },
    { name: "Liabilities", list: move.liabilities, total: now.l, tone: "bg-s2" },
    { name: "Equity", list: move.equity, total: now.e, tone: "bg-s3" },
  ];
  const width = (n: number) => ({ width: `${(n / max) * 100}%` });
  const bar = "block h-8 transition-[width] duration-500";
  return (
    <div className="space-y-6">
      <p aria-live="polite" className="min-h-14 text-xl font-semibold leading-snug">
        {at + 1}. {move.text}
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {columns.map((c) => (
          <div key={c.name} className="rounded-lg bg-background p-3.5">
            <h3 className="flex items-center gap-2 font-semibold">
              <span aria-hidden="true" className={`size-3 rounded-sm ${c.tone}`} /> {c.name}
            </h3>
            {c.list.length ? (
              <ul className="mt-1 tabular-nums">
                {c.list.map(([name, v]) => (
                  <li key={name} className="flex justify-between gap-3">
                    {name} <span className="whitespace-nowrap font-semibold">{signed(v)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-muted">No change</p>
            )}
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <p className="flex justify-between gap-3">
          Assets <b className="tabular-nums">{rs(now.a)}</b>
        </p>
        <span aria-hidden="true" className={`${bar} rounded bg-s1`} style={width(now.a)} />
        <span aria-hidden="true" className="flex gap-0.5">
          <span className={`${bar} rounded-l bg-s2`} style={width(now.l)} />
          <span className={`${bar} rounded-r bg-s3`} style={width(now.e)} />
        </span>
        <p className="flex justify-between gap-3">
          <span>
            Liabilities <b className="tabular-nums">{rs(now.l)}</b> + equity <b className="tabular-nums">{rs(now.e)}</b>
          </span>
          <b className="tabular-nums">{rs(now.l + now.e)}</b>
        </p>
      </div>
      <Stepper count={moves.length} at={at} onGo={setAt} />
    </div>
  );
}

/** One event, and the lines it changes in each of the three statements. */
export function Trace({ events }: { events: Event[] }) {
  const [name, setName] = useState(events[0].name);
  const e = events.find((v) => v.name === name)!;
  const cards = [
    { title: "Income statement", lines: e.income },
    { title: "Balance sheet", lines: e.balance },
    { title: "Cash flow statement", lines: e.cash },
  ];
  return (
    <div className="space-y-5">
      <Choice label="Event" options={events.map((v) => ({ id: v.name, label: v.name }))} value={name} onChange={setName} />
      <div aria-live="polite" className="grid gap-3 md:grid-cols-3">
        {cards.map((c) => (
          <div key={c.title} className={`rounded-lg border p-4 ${c.lines.length ? "border-border bg-background" : "border-dashed border-border"}`}>
            <h3 className="mb-2 border-b border-border pb-2 font-semibold">{c.title}</h3>
            {c.lines.length ? (
              <ul className="space-y-1 tabular-nums">
                {c.lines.map(([label, v]) => (
                  <li key={label} className="flex justify-between gap-3">
                    {label} <b className="whitespace-nowrap">{signed(v)}</b>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">Nothing to record</p>
            )}
          </div>
        ))}
      </div>
      <p className="text-lg">{e.note}</p>
    </div>
  );
}
