"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { beadOf, bankIndex, useBank } from "@/lib/bank";
import { paperName, readFilter, titleOf } from "@/lib/bank-filter";
import { bankHref } from "@/lib/routes";

const pill = "flex h-8 min-w-0 items-center gap-2 rounded-full bg-white/15 px-3 font-semibold";

/** In the top bar while practising: the week, and which papers its questions come from. On phones the week opens the list. */
export default function BankPlace({ onOpen }: { onOpen: () => void }) {
  const f = readFilter(useSearchParams());
  const bank = useBank();
  const box = useRef<HTMLDivElement>(null);
  const here = bankHref({ ...f, q: undefined, topic: undefined });
  // Remembering the set closes the menu by itself when another one opens.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === here;

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpenAt(null);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenAt(null);
      box.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const week = bankIndex.weeks.find((w) => w.no === f.week);
  const inside = (
    <>
      {week && <b className="font-display text-xl font-normal leading-none text-thread">{beadOf(week)}</b>}
      <span className="truncate">{week ? week.name : titleOf(f)}</span>
    </>
  );
  // Only papers that have questions in this week.
  const papers = bankIndex.papers
    .map((p) => ({ ...p, n: bank ? bank.units.filter((u) => u.s === p.id && (!f.week || u.week.no === f.week)).length : 0 }))
    .filter((p) => p.n > 0);
  const row = (on: boolean) => `flex items-center justify-between gap-6 rounded-lg px-3 py-1.5 ${on ? "bg-cover/10 font-semibold dark:bg-thread/15" : "hover:bg-border/50"}`;

  return (
    <div className="flex min-w-0 items-center gap-2 max-[899px]:flex-1">
      <button type="button" onClick={onOpen} aria-label={`${titleOf(f)}. Choose another week`} className={`${pill} flex-1 min-[900px]:hidden`}>
        {inside}
        <Icon name="down" className="ml-auto size-4" />
      </button>
      <p className="flex min-w-0 items-center gap-2 px-2 font-semibold max-[899px]:hidden">{inside}</p>
      {(week || f.paper || (!f.view && !f.find && !f.concept)) && (
        <div ref={box} className="relative shrink-0">
          <button type="button" aria-expanded={open} aria-controls="paper-menu" title="Choose a paper" onClick={() => setOpenAt(open ? null : here)} className={`${pill} hover:bg-white/25`}>
            <Icon name="paper" className={`size-[1.15rem] sm:hidden ${f.paper ? "text-thread" : ""}`} />
            <span className="max-sm:sr-only">{paperName(f.paper) ?? "All papers"}</span>
            <Icon name="down" className={`size-4 max-sm:hidden transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          {open && (
            <div id="paper-menu" className="sheet absolute right-0 top-full z-50 w-60 pt-2.5">
              <ul className="rounded-xl bg-panel p-1.5 text-foreground shadow-[0_0_0_1px_var(--border),0_16px_40px_-12px_rgb(40_10_25/0.4)]">
                <li>
                  <Link href={bankHref({ week: f.week })} aria-current={!f.paper || undefined} className={row(!f.paper)}>
                    All papers <span className="font-normal tabular-nums text-muted">{week?.count ?? bankIndex.total}</span>
                  </Link>
                </li>
                {papers.map((p) => (
                  <li key={p.id}>
                    <Link href={bankHref({ week: f.week, paper: p.id })} aria-current={p.id === f.paper || undefined} className={row(p.id === f.paper)}>
                      {p.name} <span className="font-normal tabular-nums text-muted">{p.n}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
