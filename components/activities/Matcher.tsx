"use client";

import { useState } from "react";

export type Target = { id: string; label: string; hint?: string };
export type Chip = { id: string; text: string; target: string };

/**
 * Drag-and-match. Works three ways: drag a chip onto a box, or tap a chip and then tap a box
 * (touch and keyboard), or tab to a chip, press Enter, tab to a box and press Enter.
 * `single` gives every box room for one chip (matching terms to meanings); otherwise a box takes many (sorting).
 */
export default function Matcher({
  title,
  intro,
  targets,
  chips,
  single = false,
}: {
  title: string;
  intro?: string;
  targets: Target[];
  chips: Chip[];
  single?: boolean;
}) {
  const [place, setPlace] = useState<Record<string, string | null>>({});
  const [sel, setSel] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const pool = chips.filter((c) => !place[c.id]);
  const right = chips.filter((c) => place[c.id] === c.target).length;
  const allPlaced = pool.length === 0;

  function put(chipId: string, targetId: string) {
    if (checked) return;
    setPlace((prev) => {
      const next = { ...prev };
      if (single) for (const c of chips) if (next[c.id] === targetId) next[c.id] = null; // the old occupant goes back to the pool
      next[chipId] = targetId;
      return next;
    });
    setSel(null);
  }

  function pickUp(chipId: string) {
    if (checked) return;
    setPlace((prev) => ({ ...prev, [chipId]: null }));
    setSel(chipId);
  }

  function tryAgain() {
    setPlace((prev) => {
      const next = { ...prev };
      for (const c of chips) if (next[c.id] !== c.target) next[c.id] = null; // right ones stay
      return next;
    });
    setChecked(false);
    setSel(null);
  }

  function startOver() {
    setPlace({});
    setChecked(false);
    setSel(null);
  }

  const chipCls = (c: Chip, placed: boolean) => {
    const base = "rounded-full border px-3 py-1.5 text-left text-sm leading-snug transition-colors";
    if (checked && placed) return `${base} ${place[c.id] === c.target ? "border-good bg-good/12" : "border-love bg-love/15"}`;
    if (sel === c.id) return `${base} border-accent bg-accent/20 ring-2 ring-accent`;
    return `${base} border-border bg-background transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent`;
  };

  const chipButton = (c: Chip, placed: boolean) => (
    <button
      key={c.id}
      type="button"
      draggable={!checked}
      aria-pressed={sel === c.id}
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", c.id);
        e.dataTransfer.effectAllowed = "move";
        setSel(c.id);
      }}
      onDragEnd={() => setSel(null)}
      onClick={() => {
        if (checked) return;
        if (placed) pickUp(c.id);
        else setSel((s) => (s === c.id ? null : c.id));
      }}
      className={chipCls(c, placed)}
    >
      {c.text}
      {checked && placed && (place[c.id] === c.target ? <span className="text-good"> ✓</span> : <span className="text-love"> ✗</span>)}
    </button>
  );

  return (
    <div className="space-y-4 rounded-xl border border-border bg-panel p-4">
      <div>
        <div className="text-lg font-semibold">{title}</div>
        {intro && <p className="mt-1 text-sm text-muted">{intro}</p>}
        <p className="mt-1 text-xs text-muted">Drag each item to its place, or tap an item and then tap where it belongs.</p>
      </div>

      {/* items still to place */}
      <div className="flex min-h-11 flex-wrap gap-2 rounded-md border border-dashed border-border p-2" aria-label="Items to place">
        {pool.length === 0 ? <span className="px-1 py-1.5 text-sm text-muted">All placed.</span> : pool.map((c) => chipButton(c, false))}
      </div>

      <div className={single ? "grid gap-3 md:grid-cols-2" : "grid gap-3 sm:grid-cols-2 xl:grid-cols-3"}>
        {targets.map((t) => {
          const inside = chips.filter((c) => place[c.id] === t.id);
          return (
            <div
              key={t.id}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
              }}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/plain");
                if (id) put(id, t.id);
              }}
              className={`rounded-md border bg-background/40 p-3 ${sel && !checked ? "border-accent/70" : "border-border"}`}
            >
              <button
                type="button"
                disabled={!sel || checked}
                onClick={() => sel && put(sel, t.id)}
                className="block w-full text-left disabled:cursor-default"
                aria-label={sel && !checked ? `Place the selected item in ${t.label}` : t.label}
              >
                <span className={single ? "text-sm" : "font-semibold"}>{t.label}</span>
                {t.hint && <span className="block text-xs text-muted">{t.hint}</span>}
              </button>
              <div className={`mt-2 flex min-h-10 flex-wrap gap-2 rounded border border-dashed border-border/70 p-1.5 ${single ? "" : "min-h-16"}`}>
                {inside.length === 0 ? <span className="px-1 py-1 text-xs text-muted">{single ? "Drop the term here" : "Drop items here"}</span> : inside.map((c) => chipButton(c, true))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3" aria-live="polite">
        {!checked ? (
          <button
            type="button"
            disabled={!allPlaced}
            onClick={() => setChecked(true)}
            className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-background disabled:opacity-40"
          >
            Check my answers
          </button>
        ) : (
          <>
            <span className={`text-sm font-medium ${right === chips.length ? "text-good" : "text-foreground"}`}>
              {right === chips.length ? `All ${chips.length} right. Nicely done.` : `${right} of ${chips.length} right. The ✗ ones are in the wrong place.`}
            </span>
            {right !== chips.length && (
              <button type="button" onClick={tryAgain} className="rounded border border-border px-3 py-1.5 text-sm transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent">
                Fix the wrong ones
              </button>
            )}
          </>
        )}
        {(checked || pool.length < chips.length) && (
          <button type="button" onClick={startOver} className="text-xs text-muted underline">
            Start over
          </button>
        )}
      </div>
    </div>
  );
}
