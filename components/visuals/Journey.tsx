"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { btn } from "@/components/ui";
import { rs } from "@/lib/money";
import { entries } from "@/lib/rohan";

const num = (n: number) => n.toLocaleString("en-IN");
const SHORT = ["Capital", "Loan", "Equipment", "Fruit", "Sales", "Rent", "Drawings"];

/** Where each account ends up, in the words of the statements in this lesson. */
const LANDS: Record<string, { in: "profit" | "balance"; line: string; side: string }> = {
  Cash: { in: "balance", line: "Cash", side: "Assets" },
  Equipment: { in: "balance", line: "Equipment", side: "Assets" },
  Capital: { in: "balance", line: "Capital", side: "Capital and liabilities" },
  Drawings: { in: "balance", line: "Less drawings", side: "Capital and liabilities" },
  "SBI loan": { in: "balance", line: "SBI loan", side: "Capital and liabilities" },
  "Supplier A": { in: "balance", line: "Supplier A", side: "Capital and liabilities" },
  "Raw materials": { in: "profit", line: "To Purchases", side: "Trading account, debit" },
  Sales: { in: "profit", line: "By Sales", side: "Trading account, credit" },
  Rent: { in: "profit", line: "To Rent", side: "Profit and loss, debit" },
};
/** The cash flow group, by entry. The fruit is bought on credit, so it has none. */
const FLOW = ["Financing", "Financing", "Investing", null, "Operating", "Operating", "Financing"];
/** Ratios whose formula uses a figure this entry changes. */
const RATIOS = [
  ["Current ratio", "Debt-equity", "Return on equity"],
  ["Current ratio", "Debt-equity"],
  ["Current ratio"],
  ["Current ratio", "Net profit margin"],
  ["Current ratio", "Net profit margin", "Return on equity"],
  ["Current ratio", "Net profit margin", "Return on equity"],
  ["Current ratio", "Debt-equity", "Return on equity"],
];

const LAST = 5; // stages: 0 it happens, 1 journal, 2 ledger, 3 trial balance, 4 statements, 5 analysis
const DR = "bg-s1";
const CR = "bg-s2";

/** One amount on its way through the books. The debit is always blue and the credit always amber. */
function Leg({ dr, children, amount, note }: { dr: boolean; children: React.ReactNode; amount: string; note?: string }) {
  return (
    <p className="flex items-stretch gap-2.5 rounded-lg bg-background p-1.5">
      <span aria-hidden="true" className={`w-1 shrink-0 rounded-full ${dr ? DR : CR}`} />
      <span className="min-w-0 flex-1 leading-5">
        {children}
        {note && <span className="block text-sm leading-5 text-muted">{note}</span>}
        <span className="block font-semibold tabular-nums">{amount}</span>
      </span>
    </p>
  );
}

function Station({ n, title, on, children, className = "" }: { n: number; title: string; on: boolean; children: React.ReactNode; className?: string }) {
  return (
    <li className={`flex flex-col rounded-xl border bg-panel p-2.5 transition-[border-color,opacity] duration-300 ${on ? "border-border" : "border-dashed border-border opacity-55"} ${className}`}>
      <h4 className="mb-2 flex items-center gap-2 font-semibold">
        <span aria-hidden="true" className={`grid size-6 shrink-0 place-items-center rounded-full text-sm leading-none transition-colors ${on ? "bg-cover text-cover-ink" : "bg-border text-muted"}`}>
          {n}
        </span>
        {title}
      </h4>
      <div className={`flex-1 space-y-1.5 ${on ? "settle" : "invisible"}`}>{children}</div>
    </li>
  );
}

/** The two strands between neighbouring stations: down on phones, across on wide screens. */
function Strands({ on, across = true }: { on: boolean; across?: boolean }) {
  return (
    <li aria-hidden="true" className={`flex justify-center gap-1.5 self-center ${across ? "h-6 lg:h-auto lg:w-6 lg:flex-col" : "h-6 lg:hidden"}`}>
      {[DR, CR].map((c, i) => (
        <span key={c} className={`relative w-0.5 overflow-hidden rounded-full bg-border ${across ? "lg:h-0.5 lg:w-full" : ""}`}>
          <span
            style={{ transitionDelay: `${i * 90}ms` }}
            className={`absolute inset-0 origin-top transition-transform duration-500 ${across ? "lg:origin-left" : ""} ${c} ${on ? "" : across ? "max-lg:scale-y-0 lg:scale-x-0" : "scale-y-0"}`}
          />
        </span>
      ))}
    </li>
  );
}

/** Wide screens only: the lines from the ledger and the trial balance down to the three statements. */
function Branches({ on, paths }: { on: boolean; paths: { from: number; to: number; tone?: string }[] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 44" preserveAspectRatio="none" className="hidden h-11 w-full lg:block">
      {paths.map((p, i) => {
        const d = `M${p.from} 0C${p.from} 26 ${p.to} 18 ${p.to} 44`;
        return (
          <g key={i} fill="none" strokeWidth="2">
            <path d={d} vectorEffect="non-scaling-stroke" className="stroke-border" />
            {p.tone && <path d={d} vectorEffect="non-scaling-stroke" className={`${p.tone} transition-opacity duration-500 ${on ? "" : "opacity-0"}`} />}
          </g>
        );
      })}
    </svg>
  );
}

/** One entry followed all the way: journal, ledger, trial balance, the three statements and the ratios. */
export default function Journey() {
  const [at, setAt] = useState(0);
  const [stage, setStage] = useState(LAST);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(
      () => {
        setStage((s) => Math.min(LAST, s + 1));
        if (stage + 1 >= LAST) setPlaying(false);
      },
      stage === 0 ? 700 : 1000,
    );
    return () => window.clearTimeout(id);
  }, [playing, stage]);

  const play = (i: number) => {
    setAt(i);
    setStage(0);
    setPlaying(true);
  };

  const e = entries[at];
  const legs = [
    { dr: true, account: e.dr, other: e.cr },
    { dr: false, account: e.cr, other: e.dr },
  ];
  const landing = (where: "profit" | "balance") => legs.filter((l) => LANDS[l.account].in === where);
  const profit = landing("profit");
  const cashLeg = legs.find((l) => l.account === "Cash");
  const amount = num(e.amount);
  const tone = (dr: boolean) => (dr ? "stroke-s1" : "stroke-s2");
  // Two strands to the same card run side by side.
  const lines = (where: "profit" | "balance", to: number) => {
    const own = landing(where);
    return own.length ? own.map((l) => ({ from: 87.5 + (l.dr ? -0.4 : 0.4), to: to + (own.length > 1 ? (l.dr ? -0.4 : 0.4) : 0), tone: tone(l.dr) })) : [{ from: 87.5, to, tone: undefined }];
  };

  return (
    <div>
      <div role="group" aria-label="Which entry to follow" className="flex flex-wrap gap-2">
        {SHORT.map((s, i) => (
          <button key={s} type="button" aria-pressed={i === at} onClick={() => play(i)} className={`rounded-lg px-3 py-1.5 font-medium transition-colors ${i === at ? "bg-accent text-panel" : "tile hover:text-accent"}`}>
            {s}
          </button>
        ))}
      </div>
      <div className="mb-4 mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-muted">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className={`h-1 w-5 rounded-full ${DR}`} /> Debit
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className={`h-1 w-5 rounded-full ${CR}`} /> Credit
        </span>
        <span className="mr-auto">Every entry has both, for the same amount.</span>
        <button type="button" disabled={playing} onClick={() => play(at)} className={btn}>
          <Icon name="retry" className="size-4" /> Play again
        </button>
      </div>

      <ol key={at} className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
        <Station n={1} title="It happens" on>
          <p className="leading-snug">{e.text}</p>
        </Station>
        <Strands on={stage >= 1} />
        <Station n={2} title="Journal" on={stage >= 1}>
          {legs.map((l) => (
            <Leg key={l.account} dr={l.dr} amount={amount}>
              {l.dr ? `${l.account} A/c Dr.` : `To ${l.account} A/c`}
            </Leg>
          ))}
        </Station>
        <Strands on={stage >= 2} />
        <Station n={3} title="Ledger" on={stage >= 2}>
          {legs.map((l) => (
            <Leg key={l.account} dr={l.dr} amount={amount} note={`${l.dr ? "To" : "By"} ${l.other}`}>
              {l.account} A/c
            </Leg>
          ))}
        </Station>
        <Strands on={stage >= 3} />
        <Station n={4} title="Trial balance" on={stage >= 3}>
          <p className="leading-snug">The balance of every ledger account is listed, this entry&apos;s two among them.</p>
          <p className="flex items-center gap-1.5 font-medium text-good">
            <Icon name="check" className="size-4" /> Debits equal credits
          </p>
        </Station>
      </ol>

      <Branches key={`b${at}`} on={stage >= 4} paths={[{ from: 62.5, to: 16.6, tone: cashLeg && tone(cashLeg.dr) }, ...lines("profit", 50), ...lines("balance", 83.4)]} />

      <ol key={`s${at}`} start={5} className="flex flex-col lg:grid lg:grid-cols-3 lg:gap-4">
        <Strands on={stage >= 4} across={false} />
        <Station n={5} title="Cash flow" on={stage >= 4} className="max-lg:mb-3">
          {cashLeg ? (
            <Leg dr={cashLeg.dr} amount={cashLeg.dr ? `+${amount}` : `(${amount})`} note={`${FLOW[at]} activity`}>
              {cashLeg.dr ? "Cash comes in" : "Cash goes out"}
            </Leg>
          ) : (
            <p className="text-muted">Nothing here yet. No cash moves until the supplier is paid.</p>
          )}
        </Station>
        <Station n={6} title="Profit and loss" on={stage >= 4} className="max-lg:mb-3">
          {profit.length ? (
            profit.map((l) => (
              <Leg key={l.account} dr={l.dr} amount={amount} note={LANDS[l.account].side}>
                {LANDS[l.account].line}
              </Leg>
            ))
          ) : (
            <p className="text-muted">Nothing here. It is neither an income nor an expense.</p>
          )}
        </Station>
        <Station n={7} title="Balance sheet" on={stage >= 4}>
          {landing("balance").map((l) => (
            <Leg key={l.account} dr={l.dr} amount={l.account === "Drawings" || (l.account === "Cash" && !l.dr) ? `(${amount})` : amount} note={LANDS[l.account].side}>
              {LANDS[l.account].line}
            </Leg>
          ))}
          {profit.length > 0 && <p className="text-sm leading-5 text-muted">Its other half arrives through net profit, which is added to capital.</p>}
        </Station>
      </ol>

      <div key={`a${at}`}>
        <Branches on={stage >= 5} paths={[16.6, 50, 83.4].map((from) => ({ from, to: 50, tone: "stroke-cover dark:stroke-thread" }))} />
        <ol start={8} className="flex flex-col">
          <Strands on={stage >= 5} across={false} />
          <Station n={8} title="Analysis" on={stage >= 5}>
            <div className="flex flex-wrap items-center gap-2">
              <span>Ratios that move because of this {rs(e.amount)}:</span>
              {RATIOS[at].map((r) => (
                <span key={r} className="rounded-full bg-thread/30 px-3 py-0.5 font-medium">
                  {r}
                </span>
              ))}
            </div>
          </Station>
        </ol>
      </div>
    </div>
  );
}
