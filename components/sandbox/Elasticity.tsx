"use client";

import { useState } from "react";
import Predict, { type Prediction } from "@/components/activities/Predict";

const PRESETS = [
  { name: "Petrol", dp: 10, dq: -2 },
  { name: "Fancy latte", dp: 10, dq: -25 },
  { name: "Cone (unit)", dp: 10, dq: -10 },
];

type Change = { dp: number; dq: number };

const REVENUE = ["Revenue goes up", "Revenue goes down", "Revenue stays about the same"];

const PREDICTIONS: Prediction<Change>[] = [
  {
    setup: "Petrol gets 10% dearer and the quantity sold falls by only 2%. What happens to revenue?",
    options: REVENUE,
    answer: 0,
    why: "Demand is inelastic (0.2), so the higher price wins.",
    apply: { dp: 10, dq: -2 },
  },
  {
    setup: "A fancy latte gets 10% dearer and the quantity sold falls by 25%. What happens to revenue?",
    options: REVENUE,
    answer: 1,
    why: "Demand is elastic (2.5), so the lost buyers cost more than the higher price earns.",
    apply: { dp: 10, dq: -25 },
  },
  {
    setup: "An ice cream cone gets 10% dearer and the quantity sold falls by 10%. What happens to revenue?",
    options: REVENUE,
    answer: 2,
    why: "Elasticity is exactly 1, so the effects cancel. (The exact figure is 1.10 x 0.90 = 0.99, a tiny dip.)",
    apply: { dp: 10, dq: -10 },
  },
  {
    setup: "A streaming plan is made 10% cheaper and subscribers rise by 30%. What happens to revenue?",
    options: REVENUE,
    answer: 0,
    why: "Demand is elastic (3), so a price cut brings in more extra buyers than it loses per buyer.",
    apply: { dp: -10, dq: 30 },
  },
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
      <Predict
        items={PREDICTIONS}
        onReveal={(c) => {
          setDp(c.dp);
          setDq(c.dq);
        }}
        onNext={() => {
          setDp(10);
          setDq(-20);
        }}
      />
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
