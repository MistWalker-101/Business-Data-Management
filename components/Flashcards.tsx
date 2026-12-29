"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/Icon";
import Swipe, { setTurn } from "@/components/Swipe";
import { btn, btnPrimary, panel } from "@/components/ui";
import { cards, modules } from "@/lib/content";
import { rateCard, useProgress } from "@/lib/progress";

type Mode = "all" | "missed";
type Session = { mode: Mode; queue: string[]; total: number; knew: number; again: number };

const byId = new Map(cards.map((c) => [c.id, c]));
const weekOf = new Map(modules.flatMap((m) => m.topics.map((t) => [t.id, m.id] as const)));

/** How far ahead a missed card is put back, so it returns soon but not straight away. */
const COMES_BACK_AFTER = 3;

export default function Flashcards() {
  const progress = useProgress();
  const asked = useSearchParams().get("week");
  const [week, setWeek] = useState(modules.some((m) => m.id === asked) ? asked : null);
  const [flipped, setFlipped] = useState(false);
  const [session, setSession] = useState<Session | null>(null);

  const deck = week ? cards.filter((c) => weekOf.get(c.id) === week) : cards;
  const boxOf = (id: string) => progress.cards[id] ?? 1;
  const mastered = deck.filter((c) => boxOf(c.id) === 3).length;
  const missed = deck.filter((c) => progress.missed[c.id]);

  function start(mode: Mode) {
    // Weakest first: box 1 before box 2 before box 3. Ties keep lesson order.
    const pool = mode === "missed" ? missed : [...deck].sort((a, b) => boxOf(a.id) - boxOf(b.id));
    if (pool.length === 0) return;
    setFlipped(false);
    setSession({ mode, queue: pool.map((c) => c.id), total: pool.length, knew: 0, again: 0 });
  }

  function answer(knew: boolean) {
    if (!session) return;
    const [id, ...rest] = session.queue;
    rateCard(id, knew);
    setTurn(knew ? -1 : 1);
    // A missed card goes back a few places so it comes round again in this session.
    const queue = knew ? rest : [...rest.slice(0, COMES_BACK_AFTER), id, ...rest.slice(COMES_BACK_AFTER)];
    setFlipped(false);
    setSession({ ...session, queue, knew: session.knew + (knew ? 1 : 0), again: session.again + (knew ? 0 : 1) });
  }

  // ---- start screen -------------------------------------------------------
  if (!session) {
    const chip = (on: boolean) => `h-9 rounded-lg border px-3.5 ${on ? "border-accent bg-accent/10 font-semibold ring-1 ring-accent" : "border-border bg-panel transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"}`;
    return (
      <div className="space-y-6">
        <div role="group" aria-label="Week" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!week} onClick={() => setWeek(null)} className={chip(!week)}>
            All weeks
          </button>
          {modules.map((m) => (
            <button key={m.id} type="button" title={m.title} aria-pressed={week === m.id} onClick={() => setWeek(m.id)} className={chip(week === m.id)}>
              Week {m.id}
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => start("all")} className={`${panel} p-5 text-left transition-colors hover:border-accent`}>
            <span className="flex items-center justify-between gap-3 text-lg font-semibold">
              Study all cards <span className="tabular-nums text-muted">{deck.length}</span>
            </span>
            <span className="mt-1 block text-muted">Weakest cards first. A card you miss comes back a few cards later until you get it.</span>
          </button>
          <button
            type="button"
            disabled={missed.length === 0}
            onClick={() => start("missed")}
            className={`${panel} p-5 text-left transition-colors enabled:hover:border-accent disabled:text-muted`}
          >
            <span className="flex items-center justify-between gap-3 text-lg font-semibold">
              Review missed cards <span className="tabular-nums text-muted">{missed.length}</span>
            </span>
            <span className="mt-1 block text-muted">
              {missed.length === 0 ? "Nothing missed yet. Cards you press Again on land here until you get them right." : "Just the cards you have missed, until the pile is empty."}
            </span>
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div aria-hidden="true" className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
            <div className="h-full rounded-full bg-good" style={{ width: `${(mastered / deck.length) * 100}%` }} />
          </div>
          <p className="tabular-nums text-muted">
            Mastered {mastered} / {deck.length}
          </p>
        </div>
      </div>
    );
  }

  // ---- finished -----------------------------------------------------------
  const currentId = session.queue[0];
  if (!currentId) {
    return (
      <div className={`${panel} space-y-4 p-8 text-center`} aria-live="polite">
        <p className="text-muted">Session done</p>
        <p className="font-display text-4xl">
          {session.total} {session.total === 1 ? "card" : "cards"} cleared
        </p>
        <p className="text-muted">
          {session.knew} Got it, {session.again} Again, {missed.length} left in the missed pile
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => setSession(null)} className={btnPrimary}>
            Back to start
          </button>
          {missed.length > 0 && (
            <button type="button" onClick={() => start("missed")} className={btn}>
              Review {missed.length} missed
            </button>
          )}
        </div>
      </div>
    );
  }

  // ---- a card -------------------------------------------------------------
  const current = byId.get(currentId)!;
  const flip = { label: "Turn over", go: () => setFlipped(true) };
  const cleared = session.total - session.queue.length;
  const face = "col-start-1 row-start-1 flex min-h-72 flex-col justify-center rounded-xl p-6 [backface-visibility:hidden] sm:p-10";
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div aria-hidden="true" className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
          <div className="h-full rounded-full bg-good transition-[width]" style={{ width: `${(cleared / session.total) * 100}%` }} />
        </div>
        <p className="tabular-nums text-muted">
          {session.queue.length} to go, box {boxOf(current.id)} of 3
        </p>
        <button type="button" onClick={() => setSession(null)} className="text-muted underline underline-offset-4 hover:text-foreground">
          End session
        </button>
      </div>
      <Swipe prev={flipped ? { label: "Got it", go: () => answer(true) } : flip} next={flipped ? { label: "Again", go: () => answer(false) } : flip}>
      <button key={`${currentId}-${session.knew + session.again}`} type="button" onClick={() => setFlipped((f) => !f)} aria-label={flipped ? "Turn the card back" : "Flip the card"} className="turn block w-full text-left [perspective:90rem]">
        <span className={`grid transition-transform duration-500 [transform-style:preserve-3d] ${flipped ? "[transform:rotateX(180deg)]" : ""}`}>
          <span aria-hidden={flipped} className={`${face} items-center bg-cover text-center text-cover-ink`}>
            <span className="text-cover-soft">Define it in your head</span>
            <span className="mt-2 font-display text-4xl sm:text-5xl">{current.front}</span>
            <span className="mt-6 text-cover-soft">Tap to flip</span>
          </span>
          <span aria-hidden={!flipped} className={`${face} border border-border bg-panel [transform:rotateX(180deg)]`}>
            <span className="text-xl leading-relaxed">{current.definition}</span>
            <span className="mt-5 rounded-lg bg-thread/20 px-4 py-3 text-lg leading-snug">{current.remember}</span>
          </span>
        </span>
      </button>
      </Swipe>
      <p className="hidden text-center text-muted [@media(pointer:coarse)]:block">{flipped ? "Swipe right if you knew it, left if not" : "Tap or swipe to turn it over"}</p>
      <div className={`flex gap-3 ${flipped ? "" : "invisible"}`}>
        <button type="button" onClick={() => answer(false)} className={`${btn} min-h-11 flex-1`}>
          <Icon name="retry" className="size-4 text-love" /> Again
        </button>
        <button type="button" onClick={() => answer(true)} className={`${btnPrimary} min-h-11 flex-1`}>
          <Icon name="check" className="size-4" /> Got it
        </button>
      </div>
    </div>
  );
}
