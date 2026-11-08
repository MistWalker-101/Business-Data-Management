"use client";

import { useState } from "react";
import { cards } from "@/lib/content";
import { rateCard, useProgress } from "@/lib/progress";

type Mode = "all" | "missed";
type Session = { mode: Mode; queue: string[]; total: number; knew: number; again: number };

const byId = new Map(cards.map((c) => [c.id, c]));

/** How far ahead a missed card is put back, so it returns soon but not straight away. */
const COMES_BACK_AFTER = 3;

export default function Flashcards() {
  const progress = useProgress();
  const [flipped, setFlipped] = useState(false);
  const [session, setSession] = useState<Session | null>(null);

  const boxOf = (id: string) => progress.cards[id] ?? 1;
  const mastered = cards.filter((c) => boxOf(c.id) === 3).length;
  const missedIds = cards.filter((c) => progress.missed[c.id]).map((c) => c.id);

  function start(mode: Mode) {
    // Weakest first: box 1 before box 2 before box 3. Ties keep lesson order.
    const pool = mode === "missed" ? cards.filter((c) => progress.missed[c.id]) : [...cards].sort((a, b) => boxOf(a.id) - boxOf(b.id));
    if (pool.length === 0) return;
    setFlipped(false);
    setSession({ mode, queue: pool.map((c) => c.id), total: pool.length, knew: 0, again: 0 });
  }

  function answer(knew: boolean) {
    if (!session) return;
    const [id, ...rest] = session.queue;
    rateCard(id, knew);
    // A missed card goes back a few places so it comes round again in this session.
    const queue = knew ? rest : [...rest.slice(0, COMES_BACK_AFTER), id, ...rest.slice(COMES_BACK_AFTER)];
    setFlipped(false);
    setSession({ ...session, queue, knew: session.knew + (knew ? 1 : 0), again: session.again + (knew ? 0 : 1) });
  }

  // ---- start screen -------------------------------------------------------
  if (!session) {
    return (
      <div className="space-y-4">
        <p className="font-mono text-sm text-muted">
          Mastered {mastered} / {cards.length} · {missedIds.length} in the missed pile
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => start("all")} className="rounded-lg border border-accent bg-panel p-5 text-left hover:bg-accent/10">
            <div className="font-semibold">Study all cards</div>
            <p className="mt-1 text-sm text-muted">Weakest cards first. A card you miss comes back a few cards later until you get it.</p>
          </button>
          <button
            type="button"
            disabled={missedIds.length === 0}
            onClick={() => start("missed")}
            className="rounded-lg border border-border bg-panel p-5 text-left hover:border-accent disabled:opacity-50 disabled:hover:border-border"
          >
            <div className="font-semibold">Review missed cards ({missedIds.length})</div>
            <p className="mt-1 text-sm text-muted">
              {missedIds.length === 0 ? "Nothing missed yet. Cards you press Again on land here until you get them right." : "Just the cards you have missed, until the pile is empty."}
            </p>
          </button>
        </div>
      </div>
    );
  }

  // ---- finished -----------------------------------------------------------
  const currentId = session.queue[0];
  if (!currentId) {
    return (
      <div className="space-y-4 rounded-lg border border-accent bg-panel p-6 text-center" aria-live="polite">
        <div className="font-mono text-xs text-accent">SESSION DONE</div>
        <p className="text-2xl font-semibold">
          {session.total} {session.total === 1 ? "card" : "cards"} cleared
        </p>
        <p className="text-sm text-muted">
          {session.knew} Got it · {session.again} Again · {missedIds.length} left in the missed pile
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => setSession(null)} className="rounded bg-accent px-4 py-2 text-sm font-medium text-background">
            Back to start
          </button>
          {missedIds.length > 0 && (
            <button type="button" onClick={() => start("missed")} className="rounded border border-border px-4 py-2 text-sm hover:border-accent">
              Review {missedIds.length} missed
            </button>
          )}
        </div>
      </div>
    );
  }

  // ---- a card -------------------------------------------------------------
  const current = byId.get(currentId)!;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-sm text-muted">
          {session.mode === "missed" ? "Missed cards" : "All cards"} · {session.queue.length} to go · box {boxOf(current.id)} of 3
        </p>
        <button type="button" onClick={() => setSession(null)} className="text-xs text-muted underline">
          End session
        </button>
      </div>
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="block min-h-56 w-full rounded-lg border border-border bg-panel p-6 text-left"
      >
        {!flipped ? (
          <div className="flex min-h-44 flex-col items-center justify-center text-center">
            <div className="mb-2 font-mono text-xs text-accent">DEFINE IT IN YOUR HEAD</div>
            <p className="text-2xl font-semibold">{current.front}</p>
            <p className="mt-4 text-sm text-muted">Tap to flip</p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-lg leading-relaxed">{current.definition}</p>
            <p className="border-t border-border pt-3 text-sm text-accent">{current.remember}</p>
          </div>
        )}
      </button>
      {flipped && (
        <div className="flex gap-3">
          <button type="button" onClick={() => answer(false)} className="flex-1 rounded border border-love px-3 py-2 text-sm text-love">
            Again
          </button>
          <button type="button" onClick={() => answer(true)} className="flex-1 rounded bg-accent px-3 py-2 text-sm font-medium text-background">
            Got it
          </button>
        </div>
      )}
    </div>
  );
}
