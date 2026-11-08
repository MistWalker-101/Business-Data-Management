"use client";

import { useState } from "react";
import Predict, { type Prediction } from "@/components/activities/Predict";
import { Bar, BarChart, Cell, CartesianGrid, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts";

const TU = [0, 10, 18, 22, 22, 19]; // total happiness after 0..5 lattes
const MU = TU.slice(1).map((t, i) => t - TU[i]); // 10, 8, 4, 0, -3

const PREDICTIONS: Prediction<number>[] = [
  {
    setup: "You drink latte #1, then latte #2. Does #2 add more or less happiness than #1?",
    options: ["More", "Less", "The same"],
    answer: 1,
    why: "Latte #1 adds 10 and #2 adds only 8: each one gives less than the last.",
    apply: 2,
  },
  {
    setup: "You are about to drink latte #4. What does it add to your total happiness?",
    options: ["Another big boost", "Nothing: the total stays at 22", "It makes you less happy", "Exactly 8 again"],
    answer: 1,
    why: "The total was 22 after three lattes and is still 22, so latte #4 adds 0.",
    apply: 4,
  },
  {
    setup: "You force down latte #5. What happens to your total happiness?",
    options: ["It rises a lot", "It rises a little", "It falls", "It stays exactly the same"],
    answer: 2,
    why: "The total drops from 22 to 19, so latte #5 adds -3. Past a point, more hurts.",
    apply: 5,
  },
];

export default function Utility() {
  const [n, setN] = useState(3);
  const data = MU.slice(0, n).map((mu, i) => ({ latte: `#${i + 1}`, mu }));
  const last = MU[n - 1];

  return (
    <div className="rounded-lg border border-border bg-panel p-4 space-y-4">
      <div className="font-mono text-xs text-accent">SANDBOX: LATTES AND HAPPINESS</div>
      <Predict items={PREDICTIONS} onReveal={setN} onNext={() => setN(3)} />
      <label className="block text-sm">
        <div className="flex justify-between"><span>Lattes drunk</span><span className="font-mono text-xs text-muted">{n}</span></div>
        <input type="range" min={1} max={5} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
      </label>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, bottom: 4, left: 0 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="latte" tick={{ fill: "var(--muted)", fontSize: 11 }} />
            <YAxis domain={[-5, 12]} tick={{ fill: "var(--muted)", fontSize: 11 }} />
            <ReferenceLine y={0} stroke="var(--muted)" />
            <Bar dataKey="mu" isAnimationActive={false}>
              {data.map((d, i) => (
                <Cell key={i} fill={d.mu < 0 ? "var(--love)" : "var(--accent)"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm">
        Total happiness: <b>{TU[n]}</b> · Latte #{n} added: <b>{last}</b>
        {last <= 0 && <span className="text-love"> · time to stop!</span>}
      </p>
      <p className="text-xs text-muted">Each bar is the EXTRA happiness from one more latte. The bars shrink: that is diminishing marginal utility.</p>
    </div>
  );
}
