"use client";

import { useState } from "react";

const HOURS = 8;
// Coffees and muffins each person makes in an hour.
const ASHA = { coffee: 20, muffin: 8 };
const RAVI = { coffee: 10, muffin: 10 };

// Opportunity cost of one coffee, in muffins.
const ASHA_COST = ASHA.muffin / ASHA.coffee; // 0.4
const RAVI_COST = RAVI.muffin / RAVI.coffee; // 1

const make = (who: { coffee: number; muffin: number }, coffeeHours: number) => ({
  coffee: who.coffee * coffeeHours,
  muffin: who.muffin * (HOURS - coffeeHours),
});

const BASE = (() => {
  const a = make(ASHA, HOURS / 2);
  const r = make(RAVI, HOURS / 2);
  return { coffee: a.coffee + r.coffee, muffin: a.muffin + r.muffin };
})();

function Hours({ name, value, set, who }: { name: string; value: number; set: (n: number) => void; who: { coffee: number; muffin: number } }) {
  const out = make(who, value);
  return (
    <label className="block rounded border border-border p-3 text-sm">
      <div className="flex justify-between">
        <span className="font-semibold">{name}</span>
        <span className="text-sm tabular-nums text-muted">
          {value} h coffee · {HOURS - value} h muffin
        </span>
      </div>
      <div className="text-xs text-muted">
        {who.coffee} coffees or {who.muffin} muffins an hour
      </div>
      <input
        type="range"
        min={0}
        max={HOURS}
        value={value}
        aria-label={`${name}: hours making coffee`}
        onChange={(e) => set(Number(e.target.value))}
        className="mt-2 w-full accent-[var(--accent)]"
      />
      <div className="text-xs">
        Makes <b>{out.coffee}</b> coffees and <b>{out.muffin}</b> muffins
      </div>
    </label>
  );
}

export default function Specialisation() {
  const [a, setA] = useState(HOURS / 2);
  const [r, setR] = useState(HOURS / 2);

  const oa = make(ASHA, a);
  const or = make(RAVI, r);
  const coffee = oa.coffee + or.coffee;
  const muffin = oa.muffin + or.muffin;
  const better = coffee >= BASE.coffee && muffin >= BASE.muffin && (coffee > BASE.coffee || muffin > BASE.muffin);
  const worse = coffee <= BASE.coffee && muffin <= BASE.muffin && (coffee < BASE.coffee || muffin < BASE.muffin);

  return (
    <div className="space-y-4 rounded-xl border border-border bg-panel p-4">
      <div className="text-lg font-semibold">Sandbox: who should make what?</div>
      <p className="text-sm text-muted">
        Asha and Ravi each work {HOURS} hours. Split their hours between coffee and muffins, and watch the total the cafe makes.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Hours name="Asha" value={a} set={setA} who={ASHA} />
        <Hours name="Ravi" value={r} set={setR} who={RAVI} />
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setA(HOURS / 2);
            setR(HOURS / 2);
          }}
          className="rounded border border-border px-3 py-1.5 text-sm transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
        >
          Everyone does a bit of both
        </button>
        <button
          type="button"
          onClick={() => {
            setA(HOURS);
            setR(0);
          }}
          className="rounded border border-border px-3 py-1.5 text-sm transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
        >
          Asha: all coffee · Ravi: all muffins
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded border border-border p-3 text-center">
          <div className="text-xs text-muted">Coffees (even split: {BASE.coffee})</div>
          <div className="text-3xl font-semibold">{coffee}</div>
          <div className={`text-sm ${coffee >= BASE.coffee ? "text-good" : "text-love"}`}>
            {coffee - BASE.coffee >= 0 ? "+" : ""}
            {coffee - BASE.coffee}
          </div>
        </div>
        <div className="rounded border border-border p-3 text-center">
          <div className="text-xs text-muted">Muffins (even split: {BASE.muffin})</div>
          <div className="text-3xl font-semibold">{muffin}</div>
          <div className={`text-sm ${muffin >= BASE.muffin ? "text-good" : "text-love"}`}>
            {muffin - BASE.muffin >= 0 ? "+" : ""}
            {muffin - BASE.muffin}
          </div>
        </div>
      </div>
      <p className="text-sm" aria-live="polite">
        {better
          ? "More coffees AND more muffins than splitting evenly. That is the gain from specialising."
          : worse
            ? "Fewer of both than the even split. Try giving each person the job they are relatively best at."
            : "A trade-off against the even split: you gain one and lose the other."}
      </p>
      <p className="text-xs text-muted">
        One coffee costs Asha {ASHA_COST} muffin of lost baking and costs Ravi {RAVI_COST}. Whoever gives up less should make it, so Asha brews and Ravi bakes.
      </p>
    </div>
  );
}
