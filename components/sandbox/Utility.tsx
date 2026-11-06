"use client";

import { useState } from "react";
import { Bar, BarChart, Cell, CartesianGrid, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts";

const TU = [0, 10, 18, 22, 22, 19]; // total happiness after 0..5 lattes
const MU = TU.slice(1).map((t, i) => t - TU[i]); // 10, 8, 4, 0, -3

export default function Utility() {
  const [n, setN] = useState(3);
  const data = MU.slice(0, n).map((mu, i) => ({ latte: `#${i + 1}`, mu }));
  const last = MU[n - 1];

  return (
    <div className="rounded-lg border border-border bg-panel p-4 space-y-4">
      <div className="font-mono text-xs text-accent">SANDBOX: LATTES AND HAPPINESS</div>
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
