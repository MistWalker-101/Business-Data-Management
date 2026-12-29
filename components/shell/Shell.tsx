"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Credit from "@/components/Credit";
import Icon from "@/components/Icon";
import type { LessonLink } from "@/lib/lessons";
import { applyNav, openForWeek, useMiniNav } from "@/lib/theme";
import BankPlace from "./BankPlace";
import DisplayMenu from "./DisplayMenu";
import Logo from "./Logo";
import Rail from "./Rail";
import WeekRoute, { usePlace, type WeekStop } from "./WeekRoute";
import { places } from "./places";

/** Page frame: a slim red bar with the weeks, the side column under it, the page, and a tab bar on phones. */
export default function Shell({ items, weeks, children }: { items: LessonLink[]; weeks: WeekStop[]; children: React.ReactNode }) {
  const path = usePathname();
  const mini = useMiniNav();
  const { week } = usePlace(items, weeks);
  const [open, setOpen] = useState(false);
  const bank = path.startsWith("/questions");

  // Each new week starts with the side column open. Folding it lasts until the next week.
  useEffect(() => {
    if (week) openForWeek(week.id);
  }, [week]);

  // While the phone drawer is open: Escape closes it and the page behind it does not scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 900px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const iconButton = "grid h-8 w-10 shrink-0 place-items-center rounded-lg transition-colors hover:bg-white/15";

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-foreground focus:px-3 focus:py-2 focus:font-medium focus:text-background print:hidden"
      >
        Skip to content
      </a>

      <header className="on-cover sticky top-0 z-40 flex h-[var(--header-h)] items-center gap-2 bg-cover px-3 text-cover-ink shadow-[0_-2px_0_var(--cover)] print:hidden">
        <div className="flex min-w-0 items-center gap-1.5 min-[900px]:flex-1">
          {/* The logo is centred over the side column's icons. */}
          <Link href="/" title="Home" aria-label="Business Data Management, home" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg">
            <Logo className="size-7" />
          </Link>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open contents" aria-expanded={open} aria-controls="rail" className={`${iconButton} min-[900px]:hidden`}>
            <Icon name="menu" />
          </button>
          <button
            type="button"
            onClick={() => applyNav(!mini)}
            aria-label={mini ? "Unfold the side column" : "Fold the side column"}
            title={mini ? "Unfold the side column" : "Fold the side column"}
            aria-expanded={!mini}
            aria-controls="rail"
            className={`${iconButton} max-[899px]:hidden`}
          >
            <Icon name="rail" />
          </button>
          <span className="truncate font-semibold max-[1099px]:hidden">Business Data Management</span>
        </div>
        {/* The weeks are in the same place on every page. Only the question bank lists its own down the side. */}
        {path.startsWith("/questions/practice") ? (
          <Suspense fallback={null}>
            <BankPlace onOpen={() => setOpen(true)} />
          </Suspense>
        ) : (
          !bank && <WeekRoute items={items} weeks={weeks} onOpen={() => setOpen(true)} />
        )}
        <div className={`flex justify-end min-[900px]:flex-1 ${week || path.startsWith("/questions/practice") ? "" : "max-[899px]:ml-auto"}`}>
          <DisplayMenu />
        </div>
      </header>

      <div className="min-[900px]:grid min-[900px]:grid-cols-[auto_minmax(0,1fr)]">
        <Rail items={items} weeks={weeks} open={open} onOpen={() => setOpen(true)} onNavigate={() => setOpen(false)} />
        {open && <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-[45] bg-black/50 min-[900px]:hidden" />}
        <main id="content" tabIndex={-1} className="flex min-h-[calc(100dvh-var(--header-h))] min-w-0 flex-col outline-none">
          {children}
        </main>
      </div>
      <Credit />

      <nav aria-label="Main, bottom bar" className="tabbar fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-border bg-panel pb-[env(safe-area-inset-bottom)] text-muted print:hidden min-[900px]:hidden">
        {places.map((p) => {
          const on = p.match(path);
          return (
            <Link key={p.href} href={p.href} aria-current={on ? "page" : undefined} className={`flex h-14 flex-col items-center justify-center gap-0.5 text-xs ${on ? "font-semibold text-cover dark:text-thread" : ""}`}>
              <Icon name={p.icon} />
              {p.short}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
