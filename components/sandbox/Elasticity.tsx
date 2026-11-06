"use client";

import { useState } from "react";

const PRESETS = [
  { name: "Petrol", dp: 10, dq: -2 },
  { name: "Fancy latte", dp: 10, dq: -25 },
  { name: "Cone (unit)", dp: 10, dq: -10 },
];

export default function Elasticity() {
  const [dp, setDp] = useState(10); // % change in price
  const [dq, setDq] = useState(-20); // % change in quantity

  const e = dp === 0 ? 0 : Math.abs(dq / dp);
  const label = e > 1 ? "Elastic" : e < 1 ? "Inelastic" : "Unit elastic";

  // Start: price 100, quantity 100, revenue 10,000.
  const oldRev = 100 * 100;
  const newRev = 100 * (1 + dp / 100) * 100 * (1 + dq / 100);
  const delta = newRev - oldRev;

  return (
    <div className="rounded-lg border border-border bg-panel p-4 space-y-4">
      <div className="font-mono text-xs text-accent">SANDBOX: ELASTICITY AND REVENUE</div>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button key={p.name} onClick={() => { setDp(p.dp); setDq(p.dq); }} className="rounded border border-border px-2 py-1 text-xs text-muted hover:text-foreground">
            {p.name}
          </button>
        ))}
      </div>
      <label className="block text-sm">
        <div className="flex justify-between"><span>Price change</span><span className="font-mono text-xs text-muted">{dp}%</span></div>
        <input type="range" min={-30} max={30} value={dp} onChange={(e) => setDp(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
      </label>
      <label className="block text-sm">
        <div className="flex justify-between"><span>Quantity change</span><span className="font-mono text-xs text-muted">{dq}%</span></div>
        <input type="range" min={-60} max={60} value={dq} onChange={(e) => setDq(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded border border-border p-3 text-center">
          <div className="text-xs text-muted">Elasticity = |{dq}%| / |{dp}%|</div>
          <div className="text-3xl font-semibold">{e.toFixed(2)}</div>
          <div className="text-sm text-accent">{dp === 0 ? "Move the price slider" : label}</div>
        </div>
        <div className="rounded border border-border p-3 text-center">
          <div className="text-xs text-muted">Revenue (starts at 10,000)</div>
          <div className="text-3xl font-semibold">{Math.round(newRev).toLocaleString()}</div>
          <div className={`text-sm ${delta >= 0 ? "text-accent" : "text-love"}`}>
            {delta >= 0 ? "+" : ""}
            {Math.round(delta).toLocaleString()}
          </div>
        </div>
      </div>
      <p className="text-xs text-muted">
        Try it: raise the price 10% and cut the quantity by only 2% (inelastic): revenue goes UP. Cut quantity by 25% (elastic): revenue goes DOWN.
      </p>
    </div>
  );
}
