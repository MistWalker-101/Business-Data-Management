"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { bankIndex, useBank } from "@/lib/bank";
import { readFilter } from "@/lib/bank-filter";
import { useBankProgress } from "@/lib/bank-progress";
import type { LessonLink } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";
import { bankHref } from "@/lib/routes";
import DotList from "./DotList";
import Search from "./Search";
import { usePlace, useStops, type WeekStop } from "./WeekRoute";
import { places } from "./places";
import { useTip } from "./useTip";

/** An open week is one white sheet: its name, and what is inside it. Nothing in it is drawn past the sheet's edge. */
const sheet = (on: boolean) => `rounded-xl transition-[background-color,box-shadow] duration-300 ${on ? "tile mini:bg-transparent mini:shadow-none" : ""}`;
const group = "mb-1.5 px-2.5 text-sm text-muted mini:hidden";
const weekRow = "flex w-full items-start gap-1.5 rounded-xl py-1.5 pr-2 text-left transition-colors";

/**
 * Every week, folded to one row, with its lessons under it. The week being read is open; anywhere else it is the
 * week you are up to, so there is always a lesson to go to.
 */
function Weeks({ items, weeks, onNavigate }: { items: LessonLink[]; weeks: WeekStop[]; onNavigate: () => void }) {
  const path = usePathname();
  const { lesson, week } = usePlace(items, weeks);
  const stops = useStops(items);
  const { done } = useProgress();
  const upTo = (items.find((l) => !done[l.id]) ?? items[0]).week;
  const start = week?.id ?? upTo;
  // A week opened by hand stays open until the page changes.
  const [pick, setPick] = useState<{ path: string; id?: string }>();
  const open = pick?.path === path ? pick.id : start;
  return (
    <nav aria-label="Weeks and lessons" className="mt-5">
      <p className={group}>Lessons</p>
      <ol className="space-y-0.5">
        {weeks.map((w) => {
          const list = stops(w.id);
          const on = open === w.id;
          const n = list.filter((l) => l.done).length;
          return (
            <li key={w.id} className={sheet(on)}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`rail-week-${w.id}`}
                onClick={() => setPick({ path, id: on ? undefined : w.id })}
                className={`${weekRow} ${on ? "font-semibold" : "hover:bg-border/50"}`}
              >
                <span className="grid h-6 w-10 shrink-0 place-items-center">
                  <span
                    className={`grid size-6 place-items-center rounded-full text-sm font-semibold leading-none ${
                      n === list.length ? "bg-good text-panel" : on ? "bg-cover text-cover-ink" : "tile"
                    }`}
                  >
                    {w.id}
                  </span>
                </span>
                <span className="min-w-0 flex-1 py-0.5 leading-5">
                  <span className="sr-only">Week {w.id}: </span>
                  {w.title}
                </span>
                {n > 0 && (
                  <span className="py-0.5 text-sm font-normal leading-5 tabular-nums text-muted">
                    {n}/{list.length}
                  </span>
                )}
                <Icon name="down" className={`mt-1 size-4 text-muted transition-transform ${on ? "rotate-180" : ""}`} />
              </button>
              <div id={`rail-week-${w.id}`} className="fold" data-open={on}>
                <div>
                  <div className="px-1 pb-1.5">
                    <DotList at={lesson?.id} onNavigate={onNavigate} items={list} />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * The question bank's own list, in place of the lessons: every week as W1, W2 and so on with its number of questions,
 * and the topics of the open one. The highlight follows the question on screen. Folded, only the W tiles are left.
 */
function BankWeeks({ onNavigate }: { onNavigate: () => void }) {
  const here = usePathname().startsWith("/questions/practice");
  const f = readFilter(useSearchParams());
  const bank = useBank(here);
  const { done, missed, saved } = useBankProgress();
  const answered = new Map<string, number>();
  if (bank) for (const u of bank.units) if (done[u.k]) answered.set(u.week.no, (answered.get(u.week.no) ?? 0) + 1);
  const topic = (f.q && bank?.byId.get(f.q)?.t) || f.topic;
  const plain = here && !f.week && !f.view && !f.paper && !f.find && !f.concept;
  const sets: { label: string; icon: IconName; href: string; n: number; on: boolean }[] = [
    { label: "All", icon: "stack", href: bankHref(), n: bankIndex.total, on: plain },
    { label: "Mistakes", icon: "retry", href: bankHref({ view: "mistakes" }), n: Object.keys(missed).length, on: here && f.view === "mistakes" },
    { label: "Saved", icon: "bookmark", href: bankHref({ view: "bookmarks" }), n: Object.keys(saved).length, on: here && f.view === "bookmarks" },
  ];
  return (
    <nav aria-label="Weeks in the question bank" className="mt-5 mini:border-t mini:border-border mini:pt-4">
      <p className={group}>Questions</p>
      <ul className="mb-4 grid grid-cols-3 gap-1.5 mini:hidden">
        {sets.map((s) => (
          <li key={s.label}>
            <Link
              href={s.href}
              onClick={onNavigate}
              aria-current={s.on ? "page" : undefined}
              className={`block rounded-lg px-1 py-1.5 text-center transition-colors ${s.on ? "bg-cover text-cover-ink" : "tile hover:text-accent"}`}
            >
              <span className="flex items-center justify-center gap-1.5 font-semibold tabular-nums leading-5">
                <Icon name={s.icon} className="size-3.5" />
                {s.n}
              </span>
              <span className={`block text-xs leading-4 ${s.on ? "" : "text-muted"}`}>{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <ol className="space-y-0.5">
        {bankIndex.weeks.map((w) => {
          const on = here && f.week === w.no;
          const n = answered.get(w.no) ?? 0;
          const week = w.label.startsWith("Week");
          return (
            <li key={w.no} className={sheet(on)}>
              <Link
                href={bankHref({ week: w.no })}
                onClick={onNavigate}
                data-tip={week ? `${w.label}: ${w.name}` : w.name}
                data-tip-mini
                aria-current={on ? "page" : undefined}
                data-here={(on && !topic) || undefined}
                className={`${weekRow} mini:w-10 mini:pr-0 ${on ? "font-semibold" : "hover:bg-border/50"}`}
              >
                <span className="grid h-6 w-10 shrink-0 place-items-center">
                  <span className={`grid h-6 min-w-8 place-items-center rounded-md px-1 text-[0.8125rem] font-semibold leading-none ${on ? "bg-cover text-cover-ink" : n === w.count ? "bg-good text-panel" : "tile"}`}>
                    {week ? `W${w.no}` : <Icon name={w.no === "13" ? "grid" : "clock"} className="size-4" />}
                  </span>
                </span>
                <span className="min-w-0 flex-1 py-0.5 leading-5 mini:sr-only">{w.name}</span>
                <span className="py-0.5 text-sm font-normal leading-5 tabular-nums text-muted mini:hidden">{n > 0 ? `${n}/${w.count}` : w.count}</span>
              </Link>
              <div className="fold mini:hidden" data-open={on}>
                <div>
                  <div className="px-1 pb-1.5">
                    <DotList
                      at={on ? topic : undefined}
                      onNavigate={onNavigate}
                      items={w.topics.map((t) => ({ key: t.id, label: t.name, href: bankHref({ topic: t.id }), note: String(t.count) }))}
                    />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * The side column: search, the parts of the site, and under them every week with its lessons, or, in the question
 * bank, with its questions. From 900px up
 * it folds down to icons; on phones it is a drawer.
 */
export default function Rail({
  items,
  weeks,
  open,
  onOpen,
  onNavigate,
}: {
  items: LessonLink[];
  weeks: WeekStop[];
  open: boolean;
  onOpen: () => void;
  onNavigate: () => void;
}) {
  const path = usePathname();
  const box = useRef<HTMLDivElement>(null);
  const { on: tipOn, tip } = useTip();

  // Keep the current lesson in view inside the column's own scroll.
  useEffect(() => {
    const el = box.current?.querySelector<HTMLElement>("[data-here]");
    if (!box.current || !el) return;
    const b = box.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.top < b.top + 60 || r.bottom > b.bottom - 60) box.current.scrollTop += r.top - b.top - b.height / 3;
  }, [path]);

  return (
    <aside
      id="rail"
      aria-label="Contents"
      {...tipOn}
      className={`fixed inset-y-0 left-0 z-50 flex w-[19rem] max-w-[86vw] flex-col pt-3 transition-[transform,visibility,width] duration-200 max-[899px]:bg-background print:hidden min-[900px]:visible min-[900px]:sticky min-[900px]:top-[var(--header-h)] min-[900px]:z-20 min-[900px]:bg-rail min-[900px]:h-[calc(100dvh-var(--header-h))] min-[900px]:w-[var(--rail-w)] min-[900px]:max-w-none min-[900px]:translate-x-0 ${
        open ? "visible translate-x-0" : "invisible -translate-x-full"
      }`}
    >
      <div className="flex items-center gap-2 px-3 pb-2">
        <Search items={items} onReveal={onOpen} onNavigate={onNavigate} />
        <button type="button" onClick={onNavigate} aria-label="Close contents" className="grid size-9 shrink-0 place-items-center rounded-lg hover:bg-border/60 min-[900px]:hidden">
          <Icon name="close" />
        </button>
      </div>

      <div ref={box} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 pb-8 pt-0.5 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] mini:[scrollbar-width:none]">
        <nav aria-label="Main">
          <ul className="space-y-0.5">
            {places.map((p) => {
              const on = p.match(path);
              return (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    data-tip={p.label}
                    onClick={onNavigate}
                    aria-current={on ? "page" : undefined}
                    className={`flex h-9 items-center gap-1.5 rounded-lg pr-2.5 transition-colors mini:w-10 mini:pr-0 ${
                      on ? "tile font-semibold" : "text-muted hover:bg-border/50 hover:text-foreground"
                    }`}
                  >
                    <span className="grid w-10 shrink-0 place-items-center">
                      <Icon name={p.icon} className={`size-[1.15rem] ${on ? "text-cover dark:text-thread" : ""}`} />
                    </span>
                    <span className="flex-1 mini:sr-only">{p.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {path.startsWith("/questions") ? (
          // The query string is only known in the browser, so this part waits for it.
          <Suspense fallback={null}>
            <BankWeeks onNavigate={onNavigate} />
          </Suspense>
        ) : (
          <div className="mini:hidden">
            <Weeks items={items} weeks={weeks} onNavigate={onNavigate} />
          </div>
        )}
      </div>
      {tip}
    </aside>
  );
}
