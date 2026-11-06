"use client";

import { useEffect, useRef, useState } from "react";
import DoneMark from "@/components/DoneMark";

type Item = { id: string; title: string; lecture: string; module: string; moduleTitle: string };

const short = (lecture: string) => lecture.split(" ")[0];

/**
 * Sticky lesson navigation under the site header.
 * Desktop: a row of lesson labels. Phone: one "current lesson" button that opens a grouped list.
 * Either way, picking a lesson jumps to it, and the lesson being read is highlighted.
 */
export default function LessonBar({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLElement>(null);
  const top = useRef(0);

  // Keep --header-h / --bar-h current so the bar and the jump targets sit below the header.
  useEffect(() => {
    const header = document.querySelector("header");
    const bar = barRef.current;
    const root = document.documentElement;
    const measure = () => {
      const h = header?.offsetHeight ?? 56;
      const b = bar?.offsetHeight ?? 48;
      root.style.setProperty("--header-h", `${h}px`);
      root.style.setProperty("--bar-h", `${b}px`);
      top.current = h + b;
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (header) ro.observe(header);
    if (bar) ro.observe(bar);
    return () => ro.disconnect();
  }, []);

  // Highlight the last lesson whose top has scrolled past the bar.
  useEffect(() => {
    const update = () => {
      const sections = document.querySelectorAll<HTMLElement>("[data-lesson]");
      let current = items[0]?.id;
      for (const s of sections) {
        if (s.getBoundingClientRect().top - top.current - 24 <= 0) current = s.id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2 && sections.length) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    };
    // 18 sections: measuring on every scroll event is cheap and needs no animation frame.
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  // Desktop row: keep the active label visible inside its own horizontal scroll.
  useEffect(() => {
    const row = rowRef.current;
    const el = row?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!row || !el || row.offsetParent === null) return;
    row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  // Phone list: close on Escape or a tap outside the bar.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!barRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  const index = Math.max(0, items.findIndex((it) => it.id === active));
  const current = items[index];
  const modules = items.filter((it, i) => i === 0 || items[i - 1].module !== it.module);

  return (
    <div
      ref={barRef}
      className="sticky z-[5] -mx-4 border-b border-border bg-background/95 px-4 py-2 backdrop-blur"
      style={{ top: "var(--header-h, 56px)" }}
    >
      {/* Phone: current lesson + full list on tap */}
      <div className="sm:hidden">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="lesson-list"
          className="flex w-full items-center gap-2 rounded-md border border-border bg-panel px-3 py-2 text-left text-sm"
        >
          <span className="shrink-0 font-mono text-xs text-accent">{current && short(current.lecture)}</span>
          <span className="min-w-0 flex-1 truncate font-medium">{current?.title}</span>
          <span className="shrink-0 font-mono text-xs text-muted">
            {index + 1}/{items.length}
          </span>
          <svg
            viewBox="0 0 20 20"
            width="16"
            height="16"
            aria-hidden="true"
            className={`shrink-0 text-muted transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        {open && (
          <nav
              id="lesson-list"
              aria-label="Lessons"
              className="absolute left-4 right-4 mt-2 max-h-[65vh] overflow-y-auto rounded-lg border border-border bg-panel p-2 shadow-xl"
            >
              {modules.map((m) => (
                <div key={m.module} className="mb-1 last:mb-0">
                  <div className="px-2 pt-2 pb-1 font-mono text-[11px] uppercase tracking-wide text-accent">
                    Module {m.module} · {m.moduleTitle}
                  </div>
                  {items
                    .filter((it) => it.module === m.module)
                    .map((it) => {
                      const isActive = it.id === active;
                      return (
                        <a
                          key={it.id}
                          href={`#${it.id}`}
                          onClick={jump(it.id)}
                          aria-current={isActive ? "true" : undefined}
                          className={`flex items-baseline gap-2 rounded px-2 py-2 text-sm ${
                            isActive ? "bg-accent/15 font-semibold text-accent" : "hover:bg-border/60"
                          }`}
                        >
                          <span className="w-9 shrink-0 font-mono text-xs text-muted">{short(it.lecture)}</span>
                          <span className="flex-1">
                            {it.title}
                            <DoneMark topicId={it.id} />
                          </span>
                        </a>
                      );
                    })}
                </div>
              ))}
          </nav>
        )}
      </div>

      {/* Desktop: row of labels */}
      <nav
        ref={rowRef}
        aria-label="Lessons"
        className="hidden gap-1.5 overflow-x-auto text-xs [scrollbar-width:none] sm:flex [&::-webkit-scrollbar]:hidden"
      >
        {items.map((it, i) => {
          const isActive = it.id === active;
          const newModule = i > 0 && items[i - 1].module !== it.module;
          return (
            <a
              key={it.id}
              data-id={it.id}
              href={`#${it.id}`}
              onClick={jump(it.id)}
              aria-current={isActive ? "true" : undefined}
              title={`${it.lecture} · ${it.title}`}
              className={`shrink-0 whitespace-nowrap rounded px-2 py-1 transition-colors ${newModule ? "ml-3" : ""} ${
                isActive
                  ? "bg-accent/15 font-semibold text-accent ring-1 ring-accent"
                  : "text-muted hover:bg-border/60 hover:text-foreground"
              }`}
            >
              <span className="font-mono opacity-70">{short(it.lecture)}</span> {it.title}
              <DoneMark topicId={it.id} />
            </a>
          );
        })}
      </nav>
    </div>
  );
}
