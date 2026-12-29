"use client";

import { useState } from "react";
import { CartesianGrid, Line, LineChart, ReferenceDot, ResponsiveContainer, XAxis, YAxis } from "recharts";

const HOURS = 8; // one barista, one shift
const COFFEE_PER_HOUR = 20;
const MUFFIN_PER_HOUR = 10;

const output = (coffeeHours: number) => ({
  coffee: coffeeHours * COFFEE_PER_HOUR,
  muffin: (HOURS - coffeeHours) * MUFFIN_PER_HOUR,
});

// Every split of the shift is a point on this line: the most the cafe can make.
const LINE = Array.from({ length: HOURS + 1 }, (_, h) => output(h));

export default function OpportunityCost() {
  const [h, setH] = useState(4);
  const [mark, setMark] = useState<number | null>(null);
  const now = output(h);
  const was = mark === null ? null : output(mark);

  let verdict = "Slide the hours, then press Mark this point and slide again to see what each choice gives up.";
  if (was && mark !== h) {
    const dCoffee = now.coffee - was.coffee;
    const dMuffin = now.muffin - was.muffin;
    verdict =
      dCoffee > 0
        ? `From your marked point: ${dCoffee} more coffees, ${-dMuffin} fewer muffins. Each extra coffee costs ${(-dMuffin / dCoffee).toFixed(1)} muffin. That lost baking is the opportunity cost.`
        : `From your marked point: ${dMuffin} more muffins, ${-dCoffee} fewer coffees. Each extra muffin costs ${(-dCoffee / dMuffin).toFixed(0)} coffees. That lost brewing is the opportunity cost.`;
  } else if (was && mark === h) {
    verdict = "You are on the marked point. Move the slider to see what the change costs.";
  }

  return (
    <div className="space-y-4 rounded-xl border border-border bg-panel p-4">
      <div className="text-lg font-semibold">Sandbox: one barista, one shift</div>
      <p className="text-sm text-muted">
        In an {HOURS}-hour shift the barista makes {COFFEE_PER_HOUR} coffees an hour or {MUFFIN_PER_HOUR} muffins an hour. Every hour on one is an hour off the other.
      </p>
      <label className="block text-sm">
        <div className="flex justify-between">
          <span>Hours spent making coffee</span>
          <span className="text-sm tabular-nums text-muted">
            {h} coffee · {HOURS - h} muffin
          </span>
        </div>
        <input type="range" min={0} max={HOURS} value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
      </label>
      <div className="h-60">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={LINE} margin={{ top: 8, right: 12, bottom: 20, left: 0 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="coffee"
              domain={[0, HOURS * COFFEE_PER_HOUR]}
              tick={{ fill: "var(--muted)", fontSize: 11 }}
              label={{ value: "Coffees", position: "insideBottom", offset: -10, fill: "var(--muted)", fontSize: 11 }}
            />
            <YAxis
              type="number"
              domain={[0, HOURS * MUFFIN_PER_HOUR]}
              tick={{ fill: "var(--muted)", fontSize: 11 }}
              label={{ value: "Muffins", angle: -90, position: "insideLeft", fill: "var(--muted)", fontSize: 11 }}
            />
            <Line dataKey="muffin" stroke="var(--muted)" strokeWidth={2} dot={false} isAnimationActive={false} />
            {was && <ReferenceDot x={was.coffee} y={was.muffin} r={6} fill="var(--cafe)" stroke="var(--background)" />}
            <ReferenceDot x={now.coffee} y={now.muffin} r={6} fill="var(--accent)" stroke="var(--background)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm">
        Now: <b>{now.coffee}</b> coffees and <b>{now.muffin}</b> muffins
        {was && mark !== h && (
          <span className="text-muted">
            {" "}
            (marked: {was.coffee} and {was.muffin})
          </span>
        )}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setMark(h)} className="rounded border border-border px-3 py-1.5 text-sm transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent">
          Mark this point
        </button>
        {mark !== null && (
          <button type="button" onClick={() => setMark(null)} className="text-xs text-muted underline">
            Clear mark
          </button>
        )}
      </div>
      <p className="text-sm" aria-live="polite">
        {verdict}
      </p>
      <p className="text-xs text-muted">The line is everything the barista can make. A point on it is a choice; moving along it is the opportunity cost.</p>
    </div>
  );
}
