"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { bankIndex } from "@/lib/bank";
import type { LessonLink } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";
import { bankHref, lessonHref } from "@/lib/routes";
import DotList, { type Dot } from "./DotList";

/** `first` is the lesson a week opens at. */
export type WeekStop = { id: string; title: string; blurb: string; first: string };

/** Which week, and which lesson, this address belongs to. */
export function usePlace(items: LessonLink[], weeks: WeekStop[]) {
  const path = usePathname();
  const lesson = items.find((it) => lessonHref(it.id) === path);
  const week = weeks.find((w) => w.id === lesson?.week);
  return { lesson, week };
}

/** One week's lessons as stops for a DotList. */
export function useStops(items: LessonLink[]) {
  const { done } = useProgress();
  return (week: string): Dot[] =>
    items
      .filter((l) => l.week === week)
      .map((l) => ({ key: l.id, label: l.title, href: lessonHref(l.id), done: !!done[l.id] }));
}

const extra = "flex-1 rounded-lg px-2.5 py-1 text-center font-medium text-accent hover:bg-accent/10";

/**
 * The weeks as numbered circles joined by a line. A circle opens the week's first lesson, and drops down all of its
 * lessons under the pointer (or with the down arrow key). The week you are in is a pill with the lesson's name, which
 * fills as you read; it drops down the same way. On phones the pill opens the drawer.
 */
export default function WeekRoute({ items, weeks, onOpen }: { items: LessonLink[]; weeks: WeekStop[]; onOpen: () => void }) {
  const path = usePathname();
  const { lesson, week } = usePlace(items, weeks);
  const stops = useStops(items);
  const nav = useRef<HTMLElement>(null);
  const timer = useRef(0);
  const reading = lesson?.id;
  // Remembering the address closes the drop-down by itself when the page changes.
  const [drop, setDrop] = useState<{ id: string; path: string; pinned: boolean } | null>(null);
  const open = drop?.path === path ? drop.id : undefined;

  const later = (ms: number, then: () => void) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(then, ms);
  };
  const show = (id: string, pinned: boolean) => {
    window.clearTimeout(timer.current);
    setDrop({ id, path, pinned });
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    setDrop(null);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !nav.current?.contains(e.target as Node) && setDrop(null);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      nav.current?.querySelector<HTMLElement>("[data-top][aria-expanded=true]")?.focus();
      setDrop(null);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  useEffect(() => {
    const el = nav.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty("--read-so-far", reading && room > 0 ? String(Math.min(1, window.scrollY / room)) : "0");
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [reading]);

  const pill =
    "relative flex h-8 items-center gap-2 overflow-hidden rounded-full bg-white/15 px-3 font-semibold hover:bg-white/25 before:absolute before:inset-0 before:origin-left before:scale-x-[var(--read-so-far,0)] before:bg-white/15";
  const inside = week && (
    <>
      <b className="relative font-display text-xl font-normal leading-none text-thread">{week.id}</b>
      <span className="relative min-w-0 flex-1 truncate text-left leading-tight">{lesson?.title}</span>
      <Icon name="down" className={`relative size-4 transition-transform ${open === week.id ? "rotate-180" : ""}`} />
    </>
  );

  return (
    <nav ref={nav} aria-label="Weeks" className="flex min-w-0 max-[899px]:flex-1">
      {week && (
        <button type="button" onClick={onOpen} aria-label={`Week ${week.id}, ${lesson?.title}. Open the contents`} className={`${pill} w-full min-[900px]:hidden`}>
          {inside}
        </button>
      )}
      <ol className={`flex items-center ${week ? "max-[899px]:hidden" : "max-[899px]:mx-auto"}`}>
        {weeks.map((w, i) => {
          const list = stops(w.id);
          const full = list.every((l) => l.done);
          const on = open === w.id;
          const questions = bankIndex.weeks.find((b) => b.no === w.id)?.count;
          const arrow = (e: React.KeyboardEvent) => {
            if (e.key !== "ArrowDown") return;
            e.preventDefault();
            show(w.id, true);
          };
          return (
            <li key={w.id} className="flex items-center">
              {/* the line is only ever between two circles */}
              {i > 0 && <span aria-hidden="true" className="h-0.5 w-1 bg-cover-line sm:w-2.5" />}
              <div
                className="relative"
                onPointerEnter={(e) => e.pointerType === "mouse" && !on && later(open ? 60 : 140, () => show(w.id, false))}
                onPointerLeave={(e) => e.pointerType === "mouse" && !(on && drop?.pinned) && later(220, hide)}
                onPointerMove={() => on && window.clearTimeout(timer.current)}
              >
                {w.id === week?.id ? (
                  <button
                    type="button"
                    data-top
                    onClick={() => (on && drop?.pinned ? hide() : show(w.id, true))}
                    onKeyDown={arrow}
                    aria-expanded={on}
                    aria-label={`Week ${w.id}: ${w.title}. You are at ${lesson?.title}. Lessons in this week`}
                    className={`${pill} w-60 min-[1200px]:w-72`}
                  >
                    {inside}
                  </button>
                ) : (
                  <Link
                    href={lessonHref(w.first)}
                    data-top
                    onKeyDown={arrow}
                    aria-expanded={on}
                    aria-label={`Week ${w.id}, ${w.title}${full ? ", done" : ""}`}
                    className={`grid size-6 place-items-center rounded-full border-2 text-sm font-semibold leading-none sm:size-7 sm:text-base transition-colors hover:border-cover-ink hover:bg-cover-ink hover:text-cover ${
                      on ? "border-cover-ink bg-cover-ink text-cover" : full ? "border-thread text-thread" : "border-cover-line"
                    }`}
                  >
                    {w.id}
                  </Link>
                )}
                {on && (
                  // The gap above the sheet is padding, so the pointer can cross it without closing the sheet.
                  <div className="sheet absolute left-1/2 top-full z-50 w-[23rem] max-w-[calc(100vw-1.5rem)] -translate-x-1/2 pt-3 max-[899px]:hidden">
                    <div className="max-h-[calc(100dvh-var(--header-h)-1.5rem)] overflow-y-auto overscroll-contain rounded-xl bg-panel p-2 text-foreground shadow-[0_0_0_1px_var(--border),0_16px_40px_-12px_rgb(40_10_25/0.4)] [scrollbar-width:none]">
                      <p className="flex items-baseline justify-between gap-3 px-2.5 pb-1.5 pt-1 font-semibold">
                        {w.title}
                        <span className="shrink-0 text-sm font-normal tabular-nums text-muted">
                          {list.filter((l) => l.done).length} of {list.length} done
                        </span>
                      </p>
                      <DotList items={list} at={lesson?.id} onNavigate={hide} />
                      <div className="mt-1.5 flex gap-1 border-t border-border pt-1.5">
                        {questions && (
                          <Link href={bankHref({ week: w.id })} onClick={hide} className={extra}>
                            {questions} questions
                          </Link>
                        )}
                        <Link href={`/flashcards?week=${w.id}`} onClick={hide} className={extra}>
                          Flashcards
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
