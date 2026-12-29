"use client";

import Icon from "@/components/Icon";
import { btn, btnPrimary } from "@/components/ui";

/** A named slider with its value on the right. */
export function Slide({ label, value, min, max, step = 1, show, onChange }: { label: string; value: number; min: number; max: number; step?: number; show: string; onChange: (n: number) => void }) {
  return (
    <label className="block">
      <span className="flex justify-between gap-3">
        {label} <span className="font-semibold tabular-nums">{show}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={show}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--at": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
        className="slider slider-page w-full"
      />
    </label>
  );
}

/** A row of choices where exactly one is on. */
export function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: readonly { id: T; label: string }[]; value: T; onChange: (id: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={o.id === value}
          onClick={() => onChange(o.id)}
          className={`rounded-lg px-3 py-1.5 font-medium transition-colors ${o.id === value ? "bg-accent text-panel" : "tile hover:text-accent"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Back and Next through numbered steps, with every step one press away. */
export function Stepper({ count, at, onGo, last }: { count: number; at: number; onGo: (i: number) => void; last?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" disabled={at === 0} onClick={() => onGo(at - 1)} className={btn}>
        <Icon name="left" className="size-4" /> Back
      </button>
      <ol className="flex flex-1 flex-wrap justify-center gap-1.5">
        {Array.from({ length: count }, (_, i) => {
          const name = last && i === count - 1 ? last : String(i + 1);
          return (
            <li key={i}>
              <button
                type="button"
                aria-current={i === at ? "step" : undefined}
                aria-label={name === last ? last : `Step ${name}`}
                onClick={() => onGo(i)}
                className={`h-8 min-w-8 rounded-full px-2.5 font-semibold leading-none ${i === at ? "bg-cover text-cover-ink" : i < at ? "bg-good/15 text-good" : "tile"}`}
              >
                {name}
              </button>
            </li>
          );
        })}
      </ol>
      <button type="button" disabled={at === count - 1} onClick={() => onGo(at + 1)} className={btnPrimary}>
        Next <Icon name="right" className="size-4" />
      </button>
    </div>
  );
}
