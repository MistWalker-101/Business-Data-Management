"use client";

import { useState } from "react";
import { CartesianGrid, Line, LineChart, ReferenceDot, ResponsiveContainer, XAxis, YAxis } from "recharts";
import Predict, { type Prediction } from "@/components/activities/Predict";

const B = 10; // demand slope: each Rs 1 rise cuts quantity by 10
const C = 10; // supply slope: each Rs 1 rise adds 10 to quantity
const MAX_P = 14;

type Shifts = { d: number; s: number };

const PRICE_AND_QTY = ["Price up, quantity up", "Price up, quantity down", "Price down, quantity up", "Price down, quantity down"];

const PREDICTIONS: Prediction<Shifts>[] = [
  {
    setup: "Summer arrives and demand for ice cream shifts right. Supply stays the same. What happens to the equilibrium?",
    options: PRICE_AND_QTY,
    answer: 0,
    why: "More demand against the same supply pushes price and quantity both up.",
    apply: { d: 30, s: 0 },
  },
  {
    setup: "A health scare cuts demand for sugary drinks. Supply stays the same. What happens?",
    options: PRICE_AND_QTY,
    answer: 3,
    why: "Demand shifts left, so both price and quantity fall.",
    apply: { d: -30, s: 0 },
  },
  {
    setup: "Cheaper inputs let firms supply more at every price. Demand stays the same. What happens?",
    options: PRICE_AND_QTY,
    answer: 2,
    why: "Supply shifts right: the price falls and buyers buy more.",
    apply: { d: 0, s: 30 },
  },
  {
    setup: "Costs rise and firms supply less at every price. Demand stays the same. What happens?",
    options: PRICE_AND_QTY,
    answer: 1,
    why: "Supply shifts left: the price rises and the quantity falls.",
    apply: { d: 0, s: -30 },
  },
  {
    setup: "Demand and supply both shift right by the same amount. What happens?",
    options: ["Price up, quantity down", "Quantity up, price about the same", "Price down, quantity down", "Nothing changes"],
    answer: 1,
    why: "Both push quantity up. Demand pushes the price up and supply pushes it down, and equal shifts cancel out.",
    apply: { d: 30, s: 30 },
  },
];

function Slider({ label, value, set, min, max, hint }: { label: string; value: number; set: (n: number) => void; min: number; max: number; hint: string }) {
  return (
    <label className="block text-sm">
      <div className="flex justify-between">
        <span>{label}</span>
        <span className="text-sm tabular-nums text-muted">{value > 0 ? `+${value}` : value}</span>
      </div>
      <input type="range" min={min} max={max} value={value} onChange={(e) => set(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
      <div className="text-xs text-muted">{hint}</div>
    </label>
  );
}

export default function SupplyDemand() {
  const [dShift, setD] = useState(0);
  const [sShift, setS] = useState(0);

  const a = 100 + dShift; // Qd = a - B*P
  const s = -20 + sShift; // Qs = s + C*P
  const price = (a - s) / (B + C);
  const qty = a - B * price;

  const data = Array.from({ length: 101 }, (_, q) => {
    const dP = (a - q) / B;
    const sP = (q - s) / C;
    return {
      q,
      demand: dP >= 0 && dP <= MAX_P ? dP : null,
      supply: sP >= 0 && sP <= MAX_P ? sP : null,
    };
  });

  return (
    <div className="rounded-xl border border-border bg-panel p-4 space-y-4">
      <div className="text-lg font-semibold">Sandbox: supply and demand</div>
      <Predict
        items={PREDICTIONS}
        onReveal={({ d, s }) => {
          setD(d);
          setS(s);
        }}
        onNext={() => {
          setD(0);
          setS(0);
        }}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Demand shift" value={dShift} set={setD} min={-40} max={40} hint="Right = more buyers, hot summer. Left = a health scare." />
        <Slider label="Supply shift" value={sShift} set={setS} min={-40} max={40} hint="Right = cheaper inputs or better tech. Left = costs rise." />
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 12, bottom: 20, left: 0 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis type="number" dataKey="q" domain={[0, 100]} tick={{ fill: "var(--muted)", fontSize: 11 }} label={{ value: "Quantity", position: "insideBottom", offset: -10, fill: "var(--muted)", fontSize: 11 }} />
            <YAxis type="number" domain={[0, MAX_P]} tick={{ fill: "var(--muted)", fontSize: 11 }} label={{ value: "Price", angle: -90, position: "insideLeft", fill: "var(--muted)", fontSize: 11 }} />
            <Line dataKey="demand" stroke="var(--s1)" strokeWidth={2.5} dot={false} isAnimationActive={false} connectNulls={false} />
            <Line dataKey="supply" stroke="var(--s2)" strokeWidth={2.5} dot={false} isAnimationActive={false} connectNulls={false} />
            <ReferenceDot x={qty} y={price} r={6} fill="var(--accent)" stroke="var(--background)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm">
        <span className="mr-3 inline-flex items-center gap-1.5 before:h-0.5 before:w-4 before:bg-s1">Demand</span><span className="mr-3 inline-flex items-center gap-1.5 before:h-0.5 before:w-4 before:bg-s2">Supply</span><span className="font-semibold">Equilibrium</span>:
        price <b>{price.toFixed(2)}</b>, quantity <b>{qty.toFixed(0)}</b>
      </p>
      <p className="text-xs text-muted">
        Try it: slide demand right and watch price AND quantity rise. Slide supply right and watch price fall while quantity rises.
      </p>
    </div>
  );
}
