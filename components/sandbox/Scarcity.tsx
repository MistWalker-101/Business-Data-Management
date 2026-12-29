"use client";

import { useState } from "react";

const WANTS = [
  { name: "Cinema night", price: 400 },
  { name: "Gym month", price: 700 },
  { name: "Dinner out", price: 900 },
  { name: "Online course", price: 1500 },
  { name: "New headphones", price: 1800 },
  { name: "New shoes", price: 2000 },
  { name: "Weekend trip", price: 2500 },
  { name: "Phone upgrade", price: 6000 },
];

const rs = (n: number) => `Rs ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

export default function Scarcity() {
  const [income, setIncome] = useState(3000);
  const [bought, setBought] = useState<Record<string, boolean>>({});

  const spent = WANTS.filter((w) => bought[w.name]).reduce((sum, w) => sum + w.price, 0);
  const left = income - spent;
  const unmet = WANTS.filter((w) => !bought[w.name]);

  function changeIncome(v: number) {
    setIncome(v);
    // A smaller budget than what you already spent: start the month again.
    if (spent > v) setBought({});
  }

  return (
    <div className="space-y-4 rounded-xl border border-border bg-panel p-4">
      <div className="text-lg font-semibold">Sandbox: a month of spending</div>
      <label className="block text-sm">
        <div className="flex justify-between">
          <span>Money to spend this month</span>
          <span className="text-sm tabular-nums text-muted">{rs(income)}</span>
        </div>
        <input
          type="range"
          min={1000}
          max={10000}
          step={500}
          value={income}
          onChange={(e) => changeIncome(Number(e.target.value))}
          className="w-full accent-[var(--accent)]"
        />
      </label>

      <div>
        <div className="mb-1 flex justify-between text-xs text-muted">
          <span>Spent {rs(spent)}</span>
          <span>Left {rs(left)}</span>
        </div>
        <div className="h-2 overflow-hidden rounded bg-border">
          <div className="h-full bg-accent transition-[width]" style={{ width: `${Math.min(100, (spent / income) * 100)}%` }} />
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {WANTS.map((w) => {
          const have = !!bought[w.name];
          const short = !have && w.price > left;
          return (
            <button
              key={w.name}
              type="button"
              aria-pressed={have}
              disabled={short}
              onClick={() => setBought((b) => ({ ...b, [w.name]: !b[w.name] }))}
              className={`flex items-center justify-between gap-3 rounded border px-3 py-2 text-left text-sm transition-colors ${
                have ? "border-accent bg-accent/15 font-semibold" : short ? "border-border opacity-50" : "border-border transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
              }`}
            >
              <span>
                {have && "✓ "}
                {w.name}
              </span>
              <span className="text-sm tabular-nums text-muted">{short ? `short by ${rs(w.price - left)}` : rs(w.price)}</span>
            </button>
          );
        })}
      </div>

      <p className="text-sm" aria-live="polite">
        Wants you could not afford: <b>{unmet.length}</b> of {WANTS.length}
        {unmet.length > 0 && <span className="text-muted"> ({rs(unmet.reduce((s, w) => s + w.price, 0))} of wishes)</span>}
        {unmet.length > 0 && left <= 0 && <span className="text-love"> · every rupee is spent, so each yes was a no to something else</span>}
      </p>
      <p className="text-xs text-muted">
        Buy things until you run out, then raise the budget. More money lets you afford more, but the list never runs out: unlimited wants meet scarce resources.
      </p>
    </div>
  );
}
