"use client";

import { useEffect, useRef, useState } from "react";
import DoneMark from "@/components/DoneMark";

type Item = { id: string; title: string; lecture: string; module: string };

/**
 * Sticky row of lesson labels under the site header. Clicking a label jumps to that
 * lesson; the label of the lesson being read is highlighted as you scroll.
 */
export default function LessonBar({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const barRef = useRef<HTMLDivElement>(null);
  const top = useRef(0);

  // Keep --header-h / --bar-h current so the bar and the jump targets sit below the header.
  useEffect(() => {
    const header = document.querySelector("header");
    const bar = barRef.current;
    const root = document.documentElement;
    const measure = () => {
      const h = header?.offsetHeight ?? 56;
      root.style.setProperty("--header-h", `${h}px`);
      root.style.setProperty("--bar-h", `${bar?.offsetHeight ?? 48}px`);
      top.current = h + (bar?.offsetHeight ?? 48);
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
    // 17 sections: measuring on every scroll event is cheap and needs no animation frame.
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  // Keep the active label visible inside the bar's own horizontal scroll.
  useEffect(() => {
    const el = barRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    const row = el?.parentElement;
    if (!el || !row) return;
    const left = el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2;
    row.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  return (
    <div
      ref={barRef}
      className="sticky z-[5] -mx-4 border-b border-border bg-background/90 px-4 py-2 backdrop-blur"
      style={{ top: "var(--header-h, 56px)" }}
    >
      <nav aria-label="Lessons" className="flex gap-1.5 overflow-x-auto pb-1 text-xs [scrollbar-width:thin]">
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
              className={`shrink-0 whitespace-nowrap rounded px-2 py-1 transition-colors ${
                newModule ? "ml-3" : ""
              } ${
                isActive
                  ? "bg-accent/15 font-semibold text-accent ring-1 ring-accent"
                  : "text-muted hover:bg-border/60 hover:text-foreground"
              }`}
            >
              <span className="font-mono opacity-70">{it.lecture.split(" ")[0]}</span> {it.title}
              <DoneMark topicId={it.id} />
            </a>
          );
        })}
      </nav>
    </div>
  );
}
