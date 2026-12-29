"use client";

import { useState } from "react";
import { rs } from "@/lib/money";
import { Choice, Slide } from "./kit";

/** The plot shared by the graphs here: 460 x 280, with room for the axis names. */
const W = 460;
const H = 280;
const L = 54;
const R = 16;
const T = 16;
const B = 48;
const grid = "stroke-border";
const label = "fill-muted text-[15px]";

function Frame({ xs, ys, x, y, xName, yName, name, children }: { xs: [number, string][]; ys: [number, string][]; x: (n: number) => number; y: (n: number) => number; xName: string; yName: string; name: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={name} className="h-auto w-full max-w-[34rem]">
      {ys.map(([n, t]) => (
        <g key={n}>
          <line x1={L} x2={W - R} y1={y(n)} y2={y(n)} className={grid} />
          <text x={L - 8} y={y(n) + 4} textAnchor="end" className={label}>
            {t}
          </text>
        </g>
      ))}
      {xs.map(([n, t]) => (
        <text key={n} x={x(n)} y={H - B + 18} textAnchor="middle" className={label}>
          {t}
        </text>
      ))}
      <path d={`M${L} ${T}V${H - B}H${W - R}`} fill="none" className="stroke-muted" strokeWidth="1.5" />
      <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" className={label}>
        {xName}
      </text>
      <text x={L + 6} y={T + 4} className={label}>
        {yName}
      </text>
      {children}
    </svg>
  );
}

const SCHEDULE = [
  [0.5, 10],
  [1, 8],
  [1.5, 6],
  [2, 4],
  [3, 0],
];

export function Demand() {
  const [at, setAt] = useState(1);
  const [p, q] = SCHEDULE[at];
  const x = (n: number) => L + (n / 11) * (W - L - R);
  const y = (n: number) => H - B - (n / 3.5) * (H - T - B);
  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <Frame name={`Demand curve sloping down. At price ${p}, buyers want ${q} cones.`} xName="Cones wanted" yName="Price" x={x} y={y} xs={[0, 2, 4, 6, 8, 10].map((n) => [n, String(n)])} ys={[1, 2, 3].map((n) => [n, String(n)])}>
        <path d={"M" + SCHEDULE.map(([a, b]) => `${x(b)} ${y(a)}`).join("L")} fill="none" className="stroke-s1" strokeWidth="2.5" />
        <path d={`M${L} ${y(p)}H${x(q)}V${H - B}`} fill="none" className="stroke-foreground" strokeWidth="1.5" strokeDasharray="4 4" />
        {SCHEDULE.map(([a, b], i) => (
          <circle key={a} cx={x(b)} cy={y(a)} r={i === at ? 8 : 4.5} className={i === at ? "fill-thread stroke-cover" : "fill-s1 stroke-panel"} strokeWidth={i === at ? 3 : 2} />
        ))}
        <text x={x(8.6)} y={y(1.02)} className="fill-foreground text-[16px] font-semibold">
          Demand
        </text>
      </Frame>
      <div className="space-y-4">
        <Slide label="Price of a cone" min={0} max={SCHEDULE.length - 1} value={at} show={String(p)} onChange={setAt} />
        <table className="w-full text-center tabular-nums">
          <thead>
            <tr className="border-b border-border">
              <th className="py-1 font-semibold">Price</th>
              <th className="py-1 font-semibold">Cones wanted</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map(([a, b], i) => (
              <tr key={a} className={`border-b border-border last:border-0 ${i === at ? "bg-thread/25 font-semibold" : ""}`}>
                <td className="py-1">{a}</td>
                <td className="py-1">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const SUPPLY = [
  { id: "elastic", label: "Elastic", ends: [1, 3.6, 9, 6.4], text: "A small price change brings a big change in the quantity supplied.", eg: "Clothing makers ramping up for the festive season" },
  { id: "inelastic", label: "Inelastic", ends: [4, 1, 6, 9], text: "The quantity supplied barely moves.", eg: "Farm output in the short term" },
  { id: "unit", label: "Unit elastic", ends: [1, 1, 9, 9], text: "Price and quantity change by the same percentage.", eg: "A 10% price change brings a 10% supply change" },
  { id: "flat", label: "Perfectly elastic", ends: [0, 5, 9.5, 5], text: "Any quantity at one fixed price, and none below it.", eg: "Commodity trading on thin margins" },
  { id: "fixed", label: "Perfectly inelastic", ends: [5, 0, 5, 9.5], text: "Supply is fixed whatever the price.", eg: "Paintings by a deceased artist" },
] as const;

export function Supply() {
  const [id, setId] = useState<(typeof SUPPLY)[number]["id"]>("elastic");
  const s = SUPPLY.find((v) => v.id === id)!;
  const x = (n: number) => L + (n / 10) * (W - L - R);
  const y = (n: number) => H - B - (n / 10) * (H - T - B);
  return (
    <div className="space-y-5">
      <Choice label="Type of supply" options={SUPPLY} value={id} onChange={setId} />
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Frame name={`${s.label} supply. ${s.text}`} xName="Quantity supplied" yName="Price" x={x} y={y} xs={[]} ys={[]}>
          {SUPPLY.map((v) => (
            <line key={v.id} x1={x(v.ends[0])} y1={y(v.ends[1])} x2={x(v.ends[2])} y2={y(v.ends[3])} className={v.id === id ? "stroke-s2" : "stroke-border"} strokeWidth={v.id === id ? 3.5 : 1.5} strokeLinecap="round" />
          ))}
        </Frame>
        <div aria-live="polite">
          <h3 className="text-xl font-semibold">{s.label}</h3>
          <p className="mt-1">{s.text}</p>
          <p className="mt-2 text-muted">{s.eg}.</p>
        </div>
      </div>
    </div>
  );
}

const STRAIGHT = [11000, 9000, 7000, 5000, 3000, 1000];
const REDUCING = Array.from({ length: 6 }, (_, i) => Math.round(10000 * 0.8 ** i));

export function Depreciation() {
  const [year, setYear] = useState(1);
  const x = (n: number) => L + 14 + (n / 5) * (W - L - R - 34);
  const y = (n: number) => H - B - (n / 12000) * (H - T - B);
  const lines = [
    { name: "Straight line", rule: "₹2,000 every year", data: STRAIGHT, stroke: "stroke-s1", fill: "fill-s1", bg: "bg-s1" },
    { name: "Written down value", rule: "20% of what is left", data: REDUCING, stroke: "stroke-s2", fill: "fill-s2", bg: "bg-s2" },
  ];
  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <Frame
        name="Book value by year. Straight line falls evenly from 11,000 to 1,000. Written down value falls from 10,000 to 3,277, quickly at first."
        xName="End of year"
        yName="Book value (₹)"
        x={x}
        y={y}
        xs={[0, 1, 2, 3, 4, 5].map((n) => [n, n ? String(n) : "Start"])}
        ys={[3000, 6000, 9000].map((n) => [n, n.toLocaleString("en-IN")])}
      >
        <line x1={x(year)} x2={x(year)} y1={T + 12} y2={H - B} className="stroke-foreground" strokeDasharray="4 4" />
        {lines.map((l) => (
          <g key={l.name}>
            <path d={"M" + l.data.map((v, i) => `${x(i)} ${y(v)}`).join("L")} fill="none" className={l.stroke} strokeWidth="2.5" />
            {l.data.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={i === year ? 6.5 : 4} className={`${l.fill} stroke-panel`} strokeWidth="2" />
            ))}
          </g>
        ))}
        {/* Wide strips to press or point at, one per year */}
        {STRAIGHT.map((_, i) => (
          <rect key={i} x={x(i) - 38} y={T} width="76" height={H - T - B} fill="transparent" onPointerEnter={() => setYear(i)} onClick={() => setYear(i)} />
        ))}
      </Frame>
      <div className="space-y-4">
        <Slide label="End of year" min={0} max={5} value={year} show={year ? String(year) : "Start"} onChange={setYear} />
        {lines.map((l) => (
          <div key={l.name}>
            <p className="flex items-center gap-2 font-semibold">
              <span aria-hidden="true" className={`h-1 w-5 rounded-full ${l.bg}`} /> {l.name}
            </p>
            <p className="text-sm text-muted">{l.rule}</p>
            <p className="tabular-nums">
              Worth <b>{rs(l.data[year])}</b>
              {year > 0 && <>, down {rs(l.data[year - 1] - l.data[year])} this year</>}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
