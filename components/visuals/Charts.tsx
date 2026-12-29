import Icon from "@/components/Icon";
import type { BarGroup, Visual } from "@/lib/visuals";

type Of<K extends Visual["kind"]> = Extract<Visual, { kind: K }>;

/** Bars from one baseline, each with its value beside it. The one the lesson is about is blue. */
export function Bars({ groups }: { groups: BarGroup[] }) {
  return (
    <div className={`grid gap-x-10 gap-y-7 ${groups.length > 1 ? "md:grid-cols-2" : ""}`}>
      {groups.map((g, i) => {
        const max = Math.max(...g.bars.map((b) => b.value));
        const marked = g.bars.some((b) => b.strong);
        return (
          <div key={i}>
            {g.title && <h3 className="mb-2 font-semibold">{g.title}</h3>}
            <ul className="space-y-2">
              {g.bars.map((b) => (
                <li key={b.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-3">
                  <span className={`leading-tight ${b.strong ? "font-semibold" : ""}`}>{b.label}</span>
                  <span className="flex items-center gap-2.5">
                    {/* The value sits after the bar, so the longest bar leaves room for it. */}
                    <span className={`h-6 min-w-1 rounded-r ${b.strong || !marked ? "bg-s1" : "bg-muted/45"}`} style={{ width: `${(b.value / max) * 62}%` }} />
                    <span className={`leading-tight tabular-nums ${b.strong ? "font-semibold" : ""}`}>{b.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

const TONE = ["bg-s2", "bg-s3"];

/** Whole bars cut into parts, on one shared scale. */
export function Split({ rows }: Pick<Of<"split">, "rows">) {
  const sum = (r: (typeof rows)[number]) => r.parts.reduce((n, p) => n + p.value, 0);
  const max = Math.max(...rows.map(sum));
  return (
    <ul className="space-y-6">
      {rows.map((r) => (
        <li key={r.label}>
          <p className="mb-1.5">
            <span className="font-semibold">{r.label}</span>, revenue {r.total}
          </p>
          <div className="flex gap-0.5" style={{ width: `${(sum(r) / max) * 100}%` }}>
            {r.parts.map((p, i) => (
              <div key={p.label} style={{ flexGrow: p.value, flexBasis: 0 }} className="min-w-0">
                <div className={`h-8 ${TONE[i]} ${i === 0 ? "rounded-l" : ""} ${i === r.parts.length - 1 ? "rounded-r" : ""}`} />
                <p className="mt-1 text-sm leading-tight">
                  {p.label} <span className="block font-semibold tabular-nums">{p.text}</span>
                </p>
              </div>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A waterfall turned on its side: totals start at zero, and each deduction hangs from where the last bar ended. */
export function Bridge({ steps }: Pick<Of<"bridge">, "steps">) {
  const max = Math.max(...steps.map((s) => s.to));
  return (
    <ol className="space-y-1.5">
      {steps.map((s, i) => {
        const from = s.total ? 0 : steps[i - 1].to;
        const low = Math.min(from, s.to);
        const size = Math.abs(from - s.to);
        return (
          <li key={s.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)_3.5rem] items-center gap-3">
            <span className={`leading-tight ${s.total ? "font-semibold" : ""}`}>{s.label}</span>
            <span className="relative h-7 border-l border-muted/50">
              <span className={`absolute inset-y-0 min-w-1 rounded-r ${s.total ? "bg-s1" : "rounded-l bg-s2"}`} style={{ left: `${(low / max) * 100}%`, width: `${(size / max) * 100}%` }} />
            </span>
            <span className={`text-right tabular-nums ${s.total ? "font-semibold" : ""}`}>{s.total ? s.to.toLocaleString("en-IN") : `−${size.toLocaleString("en-IN")}`}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Named rows of stops joined by arrows. */
export function Chains({ rows }: Pick<Of<"chains">, "rows">) {
  return (
    <ul className="divide-y divide-border">
      {rows.map((r) => (
        <li key={r.label} className="py-4 first:pt-0 last:pb-0">
          <h3 className="mb-2 font-semibold">{r.label}</h3>
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
            {r.stops.map((s, i) => (
              <li key={i} className="flex items-center gap-2">
                {i > 0 && <Icon name="right" className="size-4 text-muted" />}
                <span className={`rounded-lg px-3 py-1.5 font-medium ${i === 0 ? "bg-cover text-cover-ink" : "tile"}`}>{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-muted">{r.note}</p>
        </li>
      ))}
    </ul>
  );
}

/** Events along a line of time; the first is where the entry belongs. The line stays clear of the dots. */
export function Timeline({ stops }: Pick<Of<"timeline">, "stops">) {
  return (
    <ol className="grid gap-y-6 sm:grid-cols-3">
      {stops.map((s, i) => (
        <li key={s.when} className="relative pl-8 sm:pl-0 sm:pr-5 sm:pt-9">
          <span aria-hidden="true" className={`absolute left-0 top-1 size-4 rounded-full border-[3px] ${i === 0 ? "border-cover bg-thread dark:border-thread dark:bg-cover" : "border-muted/50"}`} />
          {i < stops.length - 1 && <span aria-hidden="true" className="absolute left-6 right-2 top-[calc(0.75rem-1px)] h-0.5 rounded-full bg-border max-sm:hidden" />}
          <p className="font-semibold">{s.when}</p>
          <p>{s.what}</p>
          <p className={i === 0 ? "mt-1 font-semibold text-good" : "mt-1 text-muted"}>{s.record}</p>
        </li>
      ))}
    </ol>
  );
}

const MARKETS = [
  { name: "Monopoly", n: 1, who: "One seller", price: "The seller has the bargaining power", eg: "IRCTC for railway tickets" },
  { name: "Oligopoly", n: 4, who: "A few sellers", price: "Set by bargaining power", eg: "Indian telecom" },
  { name: "Perfect competition", n: 40, who: "Many sellers, same goods", price: "Set by market forces", eg: "Wheat sold by thousands of farmers" },
];

export function Sellers() {
  return (
    <ul className="grid gap-6 sm:grid-cols-3">
      {MARKETS.map((m) => (
        <li key={m.name}>
          <span aria-hidden="true" className="flex h-24 flex-wrap content-end items-end gap-1.5">
            {Array.from({ length: m.n }, (_, i) => (
              <span key={i} className={`rounded-full bg-s1 ${m.n === 1 ? "size-20" : m.n < 10 ? "size-9" : "size-3"}`} />
            ))}
          </span>
          <h3 className="mt-3 text-lg font-semibold">{m.name}</h3>
          <p>{m.who}</p>
          <p className="text-muted">{m.price}. {m.eg}.</p>
        </li>
      ))}
    </ul>
  );
}

/** Two boxes and what passes between them. */
export function Loop() {
  const box = "grid place-items-center rounded-xl bg-cover px-4 py-6 text-center text-lg font-semibold text-cover-ink";
  const lane = "flex items-center justify-center gap-2 text-center leading-tight";
  return (
    <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-[1fr_1.3fr_1fr]">
      <div className={box}>Households</div>
      <div className="flex flex-col justify-around gap-3">
        <p className={lane}>
          Sell their labour <Icon name="right" className="size-5 text-s1 max-sm:rotate-90" />
        </p>
        <p className={lane}>
          <Icon name="left" className="size-5 text-s2 max-sm:rotate-90" /> Pay them money
        </p>
      </div>
      <div className={box}>Firms</div>
    </div>
  );
}
