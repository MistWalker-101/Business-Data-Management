"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Swipe, { type Side } from "@/components/Swipe";
import { Html, SharedNote, Zoomable } from "./Parts";

const KEY = "bdm-split";
const clamp = (n: number) => Math.min(70, Math.max(30, n));

/** The bar between the two sides. Drag it, or use the left and right arrow keys, to give one side more room. */
function Divider() {
  const bar = useRef<HTMLDivElement>(null);
  const set = (n: number, keep = true) => {
    const at = clamp(n);
    bar.current?.parentElement?.style.setProperty("--split", `${at}%`);
    bar.current?.setAttribute("aria-valuenow", String(Math.round(at)));
    if (keep)
      try {
        localStorage.setItem(KEY, String(at));
      } catch {}
  };
  useLayoutEffect(() => {
    let at = 0;
    try {
      at = Number(localStorage.getItem(KEY));
    } catch {}
    set(at || 50, false);
  }, []);
  return (
    <div
      ref={bar}
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label="Resize the two sides"
      aria-valuemin={30}
      aria-valuemax={70}
      onPointerDown={(e) => {
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const r = e.currentTarget.parentElement!.getBoundingClientRect();
        set(((e.clientX - r.left) / r.width) * 100);
      }}
      onDoubleClick={() => set(50)}
      onKeyDown={(e) => {
        const by = e.key === "ArrowLeft" ? -2 : e.key === "ArrowRight" ? 2 : 0;
        if (by) set(Number(e.currentTarget.getAttribute("aria-valuenow")) + by);
      }}
      className="group relative row-span-2 hidden w-px cursor-col-resize touch-none bg-border lg:block"
    >
      <span className="absolute inset-y-0 -left-2 w-4" />
      <span className="absolute left-1/2 top-1/2 h-14 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-border transition-colors group-hover:bg-accent group-active:bg-accent" />
    </div>
  );
}

/**
 * The question area, for practice and for timed papers. On wide screens it fills the window: the case text (or the
 * question) on the left, the answer side on the right, each with its own scroll, and the buttons always in reach.
 * Feedback comes on the left, in view: under the question, or above the case text. On phones it is one column that you swipe through; a question with a case has two tabs, the case and the question.
 */
export default function Area({
  id,
  top,
  shared,
  question,
  options,
  feedback,
  bar,
  prev,
  next,
}: {
  id: string;
  top: React.ReactNode;
  shared?: { id: string; html: string; used: number[] };
  question: React.ReactNode;
  options: React.ReactNode;
  feedback?: React.ReactNode;
  bar: React.ReactNode;
  prev?: Side;
  next?: Side;
}) {
  // A new case opens on its text. Later questions of the same case stay on the question.
  const [tab, setTab] = useState<{ sh?: string; on: "case" | "question" }>({ on: "case" });
  const on = !shared ? "question" : tab.sh === shared.id ? tab.on : "case";
  const open = (to: "case" | "question") => {
    setTab({ sh: shared?.id, on: to });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // When an answer has just been marked, bring its feedback into view, on whichever side it is shown.
  const left = useRef<HTMLElement>(null);
  const wideCard = useRef<HTMLDivElement>(null);
  const phoneCard = useRef<HTMLDivElement>(null);
  const marked = !!feedback;
  const cased = !!shared;
  const was = useRef({ id, marked });
  useEffect(() => {
    const fresh = was.current.id === id && !was.current.marked;
    was.current = { id, marked };
    if (!marked) return;
    const behavior = fresh && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant";
    if (wideCard.current?.offsetParent && left.current) {
      const card = wideCard.current.getBoundingClientRect();
      const box = left.current.getBoundingClientRect();
      if (cased) left.current.scrollTo({ top: 0, behavior });
      else if (fresh && card.bottom > box.bottom) left.current.scrollBy({ top: Math.min(card.bottom - box.bottom + 20, card.top - box.top - 12), behavior });
    } else if (fresh && phoneCard.current?.offsetParent) {
      const below = phoneCard.current.getBoundingClientRect().top - window.innerHeight * 0.4;
      if (below > 0) window.scrollBy({ top: below, behavior });
    }
  }, [id, marked, cased]);

  const pane = "min-w-0 px-4 py-5 sm:px-6 lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-color:var(--border)_transparent] lg:[scrollbar-width:thin]";
  const tabs = shared && (
    <div role="group" aria-label="Show" className="grid grid-cols-2 gap-1 border-t border-border p-1.5 lg:hidden">
      {(["case", "question"] as const).map((t) => (
        <button key={t} type="button" aria-pressed={on === t} onClick={() => open(t)} className={`rounded-lg py-1.5 font-medium transition-colors ${on === t ? "bg-cover text-cover-ink" : "text-muted hover:bg-hover hover:text-foreground"}`}>
          {t === "case" ? "Read the case" : "Question"}
        </button>
      ))}
    </div>
  );
  return (
    <Zoomable className="flex min-h-[calc(100dvh-var(--header-h))] flex-col bg-panel min-[900px]:bg-rail lg:h-[calc(100dvh-var(--header-h))]">
      <div data-full className="sheet-top sticky top-[var(--header-h)] z-[9] border-b border-border bg-panel lg:static">
        {top}
        {tabs}
      </div>
      <Swipe
        className="flex min-h-0 flex-1 flex-col overflow-x-clip bg-panel"
        prev={prev}
        next={shared && on === "case" ? { label: "To the question", go: () => open("question") } : next}
      >
        <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[minmax(0,var(--split,50%))_auto_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)_auto]">
          {shared ? (
            <section key={shared.id} ref={left} aria-label="Shared information" className={`${pane} row-span-2 ${on === "case" ? "" : "max-lg:hidden"}`}>
              {feedback && (
                <div ref={wideCard} className="mb-6 max-lg:hidden">
                  {feedback}
                </div>
              )}
              <SharedNote used={shared.used} />
              <Html html={shared.html} />
            </section>
          ) : (
            <section key={id} ref={left} aria-label="Question" className={`${pane} turn row-span-2 max-lg:pb-0`}>
              {question}
              {feedback && (
                <div ref={wideCard} className="mt-6 max-lg:hidden">
                  {feedback}
                </div>
              )}
            </section>
          )}
          <Divider />
          <div key={`answer-${id}`} className={`${pane} turn max-lg:flex-1 ${on === "question" ? "" : "max-lg:hidden"}`}>
            {shared && <div className="mb-6">{question}</div>}
            {options}
            {feedback && (
              <div ref={phoneCard} className="mt-5 lg:hidden">
                {feedback}
              </div>
            )}
          </div>
        </div>
      </Swipe>
      {bar}
    </Zoomable>
  );
}
