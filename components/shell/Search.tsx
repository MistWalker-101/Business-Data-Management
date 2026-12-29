"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { bankIndex, plain, useBank } from "@/lib/bank";
import type { LessonLink } from "@/lib/lessons";
import { bankHref, lessonHref } from "@/lib/routes";
import { applyNav } from "@/lib/theme";

const has = (text: string, words: string[]) => {
  const t = text.toLowerCase();
  return words.every((w) => t.includes(w));
};

/** Search over lessons, question topics and every question. Results drop down under the box as you type. */
export default function Search({ items, onReveal, onNavigate }: { items: LessonLink[]; onReveal: () => void; onNavigate: () => void }) {
  const box = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const bank = useBank(open);

  // The box may be inside a folded column or a closed drawer, so bring it out before putting the cursor in it.
  const reveal = useRef(() => {});
  useEffect(() => {
    reveal.current = () => {
      if (window.matchMedia("(min-width: 900px)").matches) applyNav(false);
      else onReveal();
      window.setTimeout(() => input.current?.focus(), 60);
    };
  });

  // "/" puts the cursor in the box. Pressing outside closes the results.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== "/" || (e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      reveal.current();
    };
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", away);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", away);
    };
  }, []);

  const close = () => {
    setOpen(false);
    setText("");
    input.current?.blur();
    onNavigate();
  };
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const lessons = (words.length ? items.filter((l) => has(`${l.title} ${l.summary} ${l.weekTitle} ${l.lecture}`, words)) : []).slice(0, 6);
  const topics = words.length
    ? bankIndex.weeks.flatMap((w) => w.topics.filter((t) => has(`${t.name} ${w.name}`, words)).map((t) => ({ ...t, week: w }))).slice(0, 4)
    : [];
  const matched = words.length && bank ? bank.units.filter((u) => has(u.text, words)) : [];
  const nothing = words.length > 0 && !!bank && !lessons.length && !topics.length && !matched.length;

  const row = "flex items-start gap-3 rounded-lg px-3 py-2 hover:bg-accent/10 focus-visible:bg-accent/10";
  const heading = "px-3 pb-1 pt-3 text-sm text-muted";
  return (
    <>
    <button type="button" onClick={() => reveal.current()} aria-label="Search" data-tip="Search" className="hidden h-9 w-10 place-items-center rounded-lg text-muted hover:bg-border/50 hover:text-foreground mini:grid">
      <Icon name="search" />
    </button>
    <form
      ref={box}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const first = box.current?.querySelector<HTMLAnchorElement>("#search-results a");
        if (!first) return;
        router.push(first.getAttribute("href")!);
        close();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !text) return;
        e.stopPropagation();
        setText("");
      }}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      className="relative min-w-0 flex-1 mini:hidden"
    >
      <div className="tile flex h-9 items-center gap-2.5 rounded-lg px-3 focus-within:outline-2 focus-within:outline-accent">
        <Icon name="search" className="size-[1.1rem] shrink-0 text-muted" />
        <input
          ref={input}
          type="text"
          value={text}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setText(e.target.value);
            setOpen(true);
          }}
          placeholder="Find a topic"
          aria-label="Search lessons and questions"
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
        />
        {text && (
          <button
            type="button"
            onClick={() => {
              setText("");
              input.current?.focus();
            }}
            aria-label="Clear search"
            className="-mr-1.5 grid size-7 place-items-center rounded-md text-muted hover:text-foreground"
          >
            <Icon name="close" className="size-4" />
          </button>
        )}
      </div>

      {open && words.length > 0 && (
        <div
          id="search-results"
          className="absolute inset-x-0 top-full z-50 mt-1.5 max-h-[min(30rem,70dvh)] overflow-y-auto rounded-xl border border-border bg-panel p-1.5 shadow-[0_12px_32px_-8px_rgb(40_10_25/0.35)] min-[900px]:right-auto min-[900px]:w-[30rem]"
        >
          {lessons.length > 0 && <h2 className={heading}>Lessons</h2>}
          {lessons.map((l) => (
            <Link key={l.id} href={lessonHref(l.id)} onClick={close} className={row}>
              <Icon name="book" className="mt-0.5 size-5 text-accent" />
              <span>
                <span className="block font-medium">{l.title}</span>
                <span className="block text-sm text-muted">Week {l.week}, {l.weekTitle}</span>
              </span>
            </Link>
          ))}
          {topics.length > 0 && <h2 className={heading}>Question topics</h2>}
          {topics.map((t) => (
            <Link key={t.id} href={bankHref({ topic: t.id })} onClick={close} className={row}>
              <Icon name="bank" className="mt-0.5 size-5 text-accent" />
              <span className="flex-1 font-medium">{t.name}</span>
              <span className="text-sm text-muted">{t.count} questions</span>
            </Link>
          ))}
          {matched.length > 0 && <h2 className={heading}>Questions</h2>}
          {matched.slice(0, 6).map((u) => (
            <Link key={u.k} href={bankHref({ topic: u.t, q: u.k })} onClick={close} className={row}>
              <span className="line-clamp-2 min-w-0 flex-1">{plain(u.b)}</span>
              <span className="shrink-0 text-sm text-muted">{u.paperName}</span>
            </Link>
          ))}
          {matched.length > 6 && (
            <Link href={bankHref({ find: text.trim() })} onClick={close} className={`${row} font-medium text-accent`}>
              Show all {matched.length} matching questions
            </Link>
          )}
          {words.length > 0 && !bank && <p className="px-3 py-3 text-muted">Loading questions…</p>}
          {nothing && <p className="px-3 py-4 text-muted">Nothing matches &ldquo;{text}&rdquo;. Try a shorter word.</p>}
        </div>
      )}
    </form>
    </>
  );
}
