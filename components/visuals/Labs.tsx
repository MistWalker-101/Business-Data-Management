"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { rs } from "@/lib/money";
import type { RatioKind } from "@/lib/visuals";
import { Choice, Slide } from "./kit";

/* ---------- Ratios ---------- */

type Input = { id: string; label: string; start: number; min: number; max: number; step: number };
type Output = {
  name: string;
  formula: string;
  of: (v: Record<string, number>) => number;
  show: (n: number) => string;
  max: number; // the end of the scale
  mark?: number; // the lecture's rule of thumb
  markText?: string;
  lowIsGood?: boolean;
};
const times = (n: number) => `${n.toFixed(n < 10 ? 2 : 1).replace(/\.?0+$/, "")} times`;
const toOne = (n: number) => `${n.toFixed(2).replace(/\.?0+$/, "")} to 1`;
const pct = (n: number) => `${n.toFixed(1).replace(/\.0$/, "")}%`;

const RATIOS: Record<RatioKind, { inputs: Input[]; outputs: Output[]; unit: (n: number) => string }> = {
  liquidity: {
    unit: (n) => `₹${n} lakh`,
    inputs: [
      { id: "ca", label: "Current assets", start: 400, min: 300, max: 800, step: 10 },
      { id: "inv", label: "Of which inventory", start: 150, min: 0, max: 300, step: 10 },
      { id: "cl", label: "Current liabilities", start: 250, min: 100, max: 500, step: 10 },
    ],
    outputs: [
      { name: "Current ratio", formula: "Current assets / current liabilities", of: (v) => v.ca / v.cl, show: toOne, max: 3, mark: 1.33, markText: "1.33 to 1" },
      { name: "Quick ratio", formula: "(Current assets − inventory) / current liabilities", of: (v) => (v.ca - v.inv) / v.cl, show: toOne, max: 3, mark: 1, markText: "about 1 to 1" },
    ],
  },
  solvency: {
    unit: (n) => `₹${n} crore`,
    inputs: [
      { id: "debt", label: "Long-term debt", start: 8, min: 0, max: 24, step: 1 },
      { id: "eq", label: "Equity", start: 4, min: 2, max: 12, step: 1 },
      { id: "pat", label: "Profit after tax", start: 3, min: 0, max: 10, step: 0.5 },
      { id: "int", label: "Interest", start: 1, min: 0.5, max: 5, step: 0.5 },
      { id: "dep", label: "Depreciation", start: 1, min: 0, max: 5, step: 0.5 },
    ],
    outputs: [
      { name: "Debt-equity", formula: "Long-term debt / equity", of: (v) => v.debt / v.eq, show: toOne, max: 6, mark: 2, markText: "about 2 to 1", lowIsGood: true },
      { name: "Interest coverage", formula: "(PAT + interest + depreciation) / interest", of: (v) => (v.pat + v.int + v.dep) / v.int, show: times, max: 10, mark: 2, markText: "2 to 3 times" },
    ],
  },
  efficiency: {
    unit: (n) => `₹${n}`,
    inputs: [
      { id: "sales", label: "Credit sales", start: 100, min: 50, max: 200, step: 10 },
      { id: "deb", label: "Average debtors", start: 20, min: 5, max: 50, step: 5 },
    ],
    outputs: [
      { name: "Debtors turnover", formula: "Credit sales / average debtors", of: (v) => v.sales / v.deb, show: times, max: 40 },
      { name: "Collection period", formula: "365 / debtors turnover", of: (v) => (365 * v.deb) / v.sales, show: (n) => `${n.toFixed(1).replace(/\.0$/, "")} days`, max: 365 },
    ],
  },
  profitability: {
    unit: (n) => `₹${n} lakh`,
    inputs: [
      { id: "pat", label: "Profit after tax", start: 1.5, min: 0, max: 4, step: 0.1 },
      { id: "sales", label: "Sales", start: 10, min: 5, max: 30, step: 1 },
      { id: "assets", label: "Total assets", start: 15, min: 10, max: 40, step: 1 },
      { id: "eq", label: "Shareholders' equity", start: 5, min: 4, max: 10, step: 0.5 },
    ],
    outputs: [
      { name: "Net profit margin", formula: "Profit after tax / sales", of: (v) => (v.pat / v.sales) * 100, show: pct, max: 60 },
      { name: "Return on assets", formula: "Profit after tax / total assets", of: (v) => (v.pat / v.assets) * 100, show: pct, max: 60 },
      { name: "Return on equity", formula: "Profit after tax / equity", of: (v) => (v.pat / v.eq) * 100, show: pct, max: 60, mark: 7, markText: "a 7% fixed deposit" },
    ],
  },
  market: {
    unit: (n) => `₹${n}`,
    inputs: [
      { id: "pat", label: "Profit after tax", start: 200, min: 50, max: 1000, step: 50 },
      { id: "price", label: "Market price per share", start: 40, min: 10, max: 100, step: 5 },
      { id: "div", label: "Dividend per share", start: 2, min: 0, max: 5, step: 0.5 },
    ],
    outputs: [
      { name: "Earnings per share", formula: "Profit after tax / 100 shares", of: (v) => v.pat / 100, show: (n) => `₹${n}`, max: 10 },
      { name: "Price to earnings", formula: "Market price / earnings per share", of: (v) => v.price / (v.pat / 100), show: times, max: 60 },
      { name: "Dividend yield", formula: "Dividend per share / market price", of: (v) => (v.div / v.price) * 100, show: pct, max: 20 },
    ],
  },
};

export function RatioLab({ ratio }: { ratio: RatioKind }) {
  const { inputs, outputs, unit } = RATIOS[ratio];
  const [v, setV] = useState(() => Object.fromEntries(inputs.map((i) => [i.id, i.start])));
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <div className="space-y-3">
        {inputs.map((i) => (
          <Slide key={i.id} label={i.label} min={i.min} max={i.max} step={i.step} value={v[i.id]} show={unit(v[i.id])} onChange={(n) => setV({ ...v, [i.id]: n })} />
        ))}
      </div>
      <dl className="space-y-6">
        {outputs.map((o) => {
          const n = o.of(v);
          const fine = o.mark === undefined || (o.lowIsGood ? n <= o.mark : n >= o.mark - 0.001);
          return (
            <div key={o.name}>
              <dt className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">{o.name}</span>
                <span className="text-2xl font-semibold tabular-nums">{o.show(n)}</span>
              </dt>
              <dd>
                <span aria-hidden="true" className="relative mt-1.5 block h-3 rounded-full bg-border">
                  <span className="absolute inset-y-0 left-0 rounded-full bg-s1 transition-[width]" style={{ width: `${Math.min(100, (n / o.max) * 100)}%` }} />
                  {o.mark !== undefined && <span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(o.mark / o.max) * 100}%` }} />}
                </span>
                <span className="mt-1.5 flex flex-wrap justify-between gap-x-4 text-sm">
                  <span className="text-muted">{o.formula}</span>
                  {o.mark !== undefined && (
                    <span className={`flex items-center gap-1 font-medium ${fine ? "text-good" : "text-love"}`}>
                      <Icon name={fine ? "check" : "cross"} className="size-4" />
                      {fine ? (o.lowIsGood ? "Within" : "Meets") : o.lowIsGood ? "Above" : "Below"} {o.markText}
                    </span>
                  )}
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

/* ---------- Stock ---------- */

const RULES = [
  { id: "fifo", label: "FIFO", text: "Oldest leaves first" },
  { id: "lifo", label: "LIFO", text: "Newest leaves first" },
  { id: "average", label: "Weighted average", text: "Every unit costs the average" },
] as const;

export function Inventory() {
  const [rule, setRule] = useState<(typeof RULES)[number]["id"]>("fifo");
  const [sold, setSold] = useState(150);
  // 10 blocks bought at 5, then 20 at 7
  const gone = sold / 10;
  const blocks = Array.from({ length: 30 }, (_, i) => ({ price: i < 10 ? 5 : 7, out: rule === "fifo" ? i < gone : rule === "lifo" ? i >= 30 - gone : false }));
  const all = 1900;
  const cogs = rule === "average" ? (all / 300) * sold : blocks.reduce((n, b) => n + (b.out ? b.price * 10 : 0), 0);
  const result = [
    { name: "Cost of goods sold", value: cogs, tone: "bg-s2" },
    { name: "Closing inventory", value: all - cogs, tone: "bg-s1" },
  ];
  return (
    <div className="space-y-6">
      <div className="grid items-end gap-x-10 gap-y-4 md:grid-cols-2">
        <Choice label="Rule" options={RULES} value={rule} onChange={setRule} />
        <Slide label="Units sold, out of 300" min={0} max={300} step={10} value={sold} show={String(sold)} onChange={setSold} />
      </div>
      <div className="flex flex-wrap gap-x-8 gap-y-4">
        {[
          { name: "Opening, ₹5 each", from: 0, to: 10 },
          { name: "Bought, ₹7 each", from: 10, to: 30 },
        ].map((lot) => (
          <div key={lot.name}>
            <p className="mb-1.5 font-medium">{lot.name}</p>
            <div aria-hidden="true" className="grid w-fit grid-flow-col grid-rows-5 gap-1">
              {blocks.slice(lot.from, lot.to).map((b, i) => (
                <span
                  key={i}
                  className={`grid h-7 w-9 place-items-center rounded text-sm font-semibold transition-colors ${b.out ? "border border-dashed border-muted/60 text-muted" : "bg-s1 text-panel"}`}
                >
                  {b.price}
                </span>
              ))}
            </div>
          </div>
        ))}
        <p className="max-w-52 self-center text-muted">
          {RULES.find((r) => r.id === rule)!.text}.{" "}
          {rule === "average" ? "₹1,900 / 300 units = about ₹6.33 each, so no block is picked out." : "Dashed blocks have been sold."}
        </p>
      </div>
      <div aria-live="polite">
        <div aria-hidden="true" className="flex h-8 gap-0.5">
          {result.map((r) => (
            <span key={r.name} className={`${r.tone} transition-[flex-grow] first:rounded-l last:rounded-r`} style={{ flexGrow: r.value, flexBasis: 0 }} />
          ))}
        </div>
        <div className="mt-2 flex flex-wrap justify-between gap-x-6">
          {result.map((r) => (
            <p key={r.name} className="flex items-center gap-2">
              <span aria-hidden="true" className={`size-3 rounded-sm ${r.tone}`} /> {r.name} <b className="tabular-nums">{rs(r.value)}</b>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Rent ---------- */

const PAID = [
  { id: "up", label: "Paid the week up front" },
  { id: "not", label: "Has not paid yet" },
] as const;

export function Rent() {
  const [paid, setPaid] = useState<(typeof PAID)[number]["id"]>("up");
  const [day, setDay] = useState(1);
  const used = day * 300;
  const left = 2100 - used;
  return (
    <div className="space-y-5">
      <div className="grid items-end gap-x-10 gap-y-4 md:grid-cols-2">
        <Choice label="Payment" options={PAID} value={paid} onChange={setPaid} />
        <Slide label="End of day" min={1} max={7} value={day} show={String(day)} onChange={setDay} />
      </div>
      <div aria-hidden="true" className="grid grid-cols-7 gap-1">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className={`grid h-12 place-items-center rounded font-semibold transition-colors ${i < day ? "bg-s2 text-panel" : paid === "up" ? "bg-s1 text-panel" : "border border-dashed border-muted/60 text-muted"}`}>
            300
          </span>
        ))}
      </div>
      <div aria-live="polite" className="grid gap-4 sm:grid-cols-2">
        <p>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3 rounded-sm bg-s2" /> Rent expense so far
          </span>
          <b className="text-2xl tabular-nums">{rs(used)}</b>
        </p>
        <p>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className={`size-3 rounded-sm ${paid === "up" ? "bg-s1" : "bg-s2"}`} />
            {paid === "up" ? "Prepaid expense, an asset" : "Outstanding expense, a liability"}
          </span>
          <b className="text-2xl tabular-nums">{rs(paid === "up" ? left : used)}</b>
        </p>
      </div>
    </div>
  );
}

/* ---------- Buying steps ---------- */

const STEPS = ["Problem recognition", "General description of need", "Product specifications", "Supplier search", "Proposals", "Supplier selection", "Order routine", "Performance review"];
const SITUATIONS = [
  { id: "straight", label: "Straight rebuy", from: 7, maybe: 6, text: "Inexpensive, or bought often. Do steps 7 and 8, or 6 to 8." },
  { id: "modified", label: "Modified rebuy", from: 9, maybe: 1, text: "The same product with changes. If the changes cost a lot, usually all 8 steps." },
  { id: "new", label: "New task", from: 1, maybe: 1, text: "Expensive, and bought for the first time. All 8 steps." },
] as const;

export function Situations() {
  const [id, setId] = useState<(typeof SITUATIONS)[number]["id"]>("straight");
  const s = SITUATIONS.find((v) => v.id === id)!;
  return (
    <div className="space-y-5">
      <Choice label="Buying situation" options={SITUATIONS} value={id} onChange={setId} />
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STEPS.map((name, i) => {
          const n = i + 1;
          const state = n >= s.from ? "do" : n >= s.maybe ? "maybe" : "skip";
          return (
            <li
              key={name}
              className={`flex min-h-20 flex-col justify-between rounded-lg border p-3 leading-tight transition-colors ${
                state === "do" ? "border-cover bg-cover text-cover-ink" : state === "maybe" ? "border-dashed border-accent" : "border-border text-muted"
              }`}
            >
              <span className="flex justify-between">
                <b>{n}</b>
                <span className="text-sm">{state === "do" ? "Do" : state === "maybe" ? "Depends" : "Skip"}</span>
              </span>
              {name}
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="text-lg">
        {s.text}
      </p>
    </div>
  );
}
