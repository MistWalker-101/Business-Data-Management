"use client";

import { useLayoutEffect, useRef, useState } from "react";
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
 * On phones it is one column that you swipe through; a question with a case has two tabs, the case and the question.
 */
export default function Area({
  id,
  top,
  shared,
  question,
  options,
  bar,
  prev,
  next,
}: {
  id: string;
  top: React.ReactNode;
  shared?: { id: string; html: string; used: number[] };
  question: React.ReactNode;
  options: React.ReactNode;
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
  const pane = "min-w-0 px-4 py-5 sm:px-6 lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-color:var(--border)_transparent] lg:[scrollbar-width:thin]";
  const tabs = shared && (
    <div role="group" aria-label="Show" className="grid grid-cols-2 gap-1 border-t border-border p-1.5 lg:hidden">
      {(["case", "question"] as const).map((t) => (
        <button key={t} type="button" aria-pressed={on === t} onClick={() => open(t)} className={`rounded-lg py-1.5 font-medium transition-colors ${on === t ? "bg-cover text-cover-ink" : "text-muted hover:bg-accent/12 hover:text-accent"}`}>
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
            <section key={shared.id} aria-label="Shared information" className={`${pane} row-span-2 ${on === "case" ? "" : "max-lg:hidden"}`}>
              <SharedNote used={shared.used} />
              <Html html={shared.html} />
            </section>
          ) : (
            <section key={id} aria-label="Question" className={`${pane} turn row-span-2 max-lg:pb-0`}>
              {question}
            </section>
          )}
          <Divider />
          <div key={`answer-${id}`} className={`${pane} turn max-lg:flex-1 ${on === "question" ? "" : "max-lg:hidden"}`}>
            {shared && <div className="mb-6">{question}</div>}
            {options}
          </div>
        </div>
      </Swipe>
      {bar}
    </Zoomable>
  );
}
