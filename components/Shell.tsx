"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import NavLinks from "@/components/NavLinks";
import SideBar, { type LessonLink } from "@/components/SideBar";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * Page frame: header, lesson side bar and content. It lives in one client component because the
 * header's menu button and the side-bar drawer share the open/closed state.
 */
export default function Shell({ items, children }: { items: LessonLink[]; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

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

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-background print:hidden"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 h-[var(--header-h)] print:hidden">
        <div className="mx-auto h-full max-w-[110rem] px-2 pb-1 pt-2 sm:px-4">
        <nav
          aria-label="Primary"
          className="flex h-full items-center gap-x-1 rounded-xl border border-border bg-panel/80 px-3 text-[13px] backdrop-blur sm:gap-x-4 sm:px-4 sm:text-sm [&_a]:whitespace-nowrap"
        >
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close lesson list" : "Open lesson list"}
            aria-expanded={open}
            aria-controls="sidebar"
            className="mr-1 grid h-8 w-8 shrink-0 place-items-center rounded border border-border text-muted hover:text-foreground min-[900px]:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
          <Link href="/" className="mr-1 min-w-0 truncate font-mono font-semibold text-accent sm:mr-0">
            <span className="min-[480px]:hidden">BDM</span>
            <span className="max-[479px]:hidden">Business Data Management</span>
          </Link>
          <div className="hidden items-center gap-x-4 min-[900px]:flex">
            <NavLinks />
          </div>
          <span className="ml-auto" />
          <ThemeToggle />
        </nav>
        </div>
      </header>

      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-20 bg-black/40 min-[900px]:hidden print:hidden"
        />
      )}

      <div className="mx-auto grid w-full max-w-[110rem] flex-1 grid-cols-1 min-[900px]:grid-cols-[14.5rem_minmax(0,1fr)] min-[1200px]:grid-cols-[16rem_minmax(0,1fr)]">
        <SideBar items={items} open={open} onNavigate={() => setOpen(false)} />
        <main id="content" tabIndex={-1} className="w-full min-w-0 px-4 py-8 outline-none sm:px-6 min-[1200px]:px-10 2xl:px-14">{children}</main>
      </div>

      <footer className="border-t border-border px-4 py-6 text-center text-xs text-muted">
        <p>
          Business Data Management (BSMS2001) · Created by{" "}
          <span className="font-medium text-foreground">Jashvanth J</span>
        </p>
        <p className="mt-1">An unofficial study aid, not affiliated with or endorsed by IIT Madras.</p>
      </footer>
    </>
  );
}
