"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import NavLinks from "@/components/NavLinks";
import { useProgress } from "@/lib/progress";
import { lessonHref } from "@/lib/routes";

export type LessonLink = { id: string; title: string; lecture: string; module: string; moduleTitle: string };

const short = (lecture: string) => lecture.split(" ")[0];

/**
 * Lesson side bar, grouped by module, with a ✓ on finished lessons. Each entry opens that lesson's page,
 * and the lesson you are on is highlighted. From 900px up it is a sticky column that is always visible;
 * below that it is a drawer that the header's menu button opens.
 */
export default function SideBar({
  items,
  open,
  onNavigate,
}: {
  items: LessonLink[];
  open: boolean;
  onNavigate: () => void;
}) {
  const path = usePathname();
  const { done } = useProgress();
  const boxRef = useRef<HTMLElement>(null);
  const activeId = items.find((it) => lessonHref(it.id) === path)?.id;

  // Keep the active lesson in view inside the side bar's own scroll.
  useEffect(() => {
    const box = boxRef.current;
    const el = box?.querySelector<HTMLElement>(`[data-id="${activeId}"]`);
    if (!box || !el) return;
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.top < b.top + 48 || r.bottom > b.bottom - 48) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.scrollTo({ top: box.scrollTop + r.top - b.top - b.height / 2, behavior: reduce ? "auto" : "smooth" });
    }
  }, [activeId]);

  const groups = items.reduce<{ module: string; title: string; lessons: LessonLink[] }[]>((acc, it) => {
    const last = acc[acc.length - 1];
    if (last && last.module === it.module) last.lessons.push(it);
    else acc.push({ module: it.module, title: it.moduleTitle, lessons: [it] });
    return acc;
  }, []);

  return (
    <aside
      id="sidebar"
      ref={boxRef}
      aria-label="Lessons"
      className={`fixed bottom-0 left-0 top-[var(--header-h)] z-30 w-[18rem] max-w-[85vw] overflow-y-auto border-r border-border bg-background px-3 pb-10 pt-4 transition-[transform,visibility] duration-200 motion-reduce:transition-none print:hidden min-[900px]:visible min-[900px]:sticky min-[900px]:bottom-auto min-[900px]:h-[calc(100dvh-var(--header-h))] min-[900px]:w-auto min-[900px]:max-w-none min-[900px]:translate-x-0 min-[900px]:self-start min-[900px]:shadow-none ${
        open ? "visible translate-x-0 shadow-xl" : "invisible -translate-x-full"
      }`}
    >
      {/* Phone drawer only: the header has no room for the page links there. */}
      <nav aria-label="Pages" className="mb-3 flex flex-wrap gap-1 border-b border-border pb-3 text-sm min-[900px]:hidden">
        <NavLinks onNavigate={onNavigate} />
      </nav>

      {groups.map((g) => (
        <nav key={g.module} aria-label={`Module ${g.module}`} className="mb-3">
          <div className="px-2 pb-1 font-mono text-[11px] uppercase tracking-wide text-accent">
            Module {g.module} · {g.title}
          </div>
          {g.lessons.map((it) => {
            const isActive = it.id === activeId;
            return (
              <Link
                key={it.id}
                href={lessonHref(it.id)}
                data-id={it.id}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-baseline gap-2 rounded-md px-2 py-1.5 text-sm leading-snug transition-colors ${
                  isActive ? "bg-accent/15 font-semibold text-accent" : "text-foreground hover:bg-border/60"
                }`}
              >
                <span className="w-9 shrink-0 font-mono text-xs text-muted">{short(it.lecture)}</span>
                <span className="min-w-0 flex-1">{it.title}</span>
                {done[it.id] && (
                  <span className="text-accent">
                    <span aria-hidden="true">✓</span>
                    <span className="sr-only"> done</span>
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      ))}
    </aside>
  );
}
