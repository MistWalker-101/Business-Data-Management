"use client";

import Link from "next/link";
import Icon, { type IconName } from "@/components/Icon";
import { btn, h2, panel } from "@/components/ui";
import { bankIndex, beadOf, tidy, useBank } from "@/lib/bank";
import { useBankProgress } from "@/lib/bank-progress";
import { bankHref, paperHref } from "@/lib/routes";

export default function BankHome() {
  const bank = useBank(); // so practice opens at once
  const { done, missed, saved, results, run } = useBankProgress();
  const answeredIn = (week: string) => (bank ? bank.units.filter((u) => u.week.no === week && done[u.k]).length : 0);

  const mine: { href: string; icon: IconName; label: string; n: number }[] = [
    { href: bankHref({ view: "mistakes" }), icon: "retry", label: "Mistakes", n: Object.keys(missed).length },
    { href: bankHref({ view: "bookmarks" }), icon: "bookmark", label: "Saved", n: Object.keys(saved).length },
  ];
  const running = run && bankIndex.papers.find((p) => p.id === run.paper);

  return (
    <div className="space-y-12">
      {running && (
        <Link href={paperHref(running.id)} className="flex items-center gap-3 rounded-xl bg-thread px-5 py-4 font-semibold text-thread-ink">
          <Icon name="clock" /> You have an unfinished paper: {running.name}
          <span className="ml-auto flex items-center gap-2">
            Continue <Icon name="right" />
          </span>
        </Link>
      )}

      <section aria-labelledby="by-week">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
          <h2 id="by-week" className={`${h2} mr-auto max-sm:w-full`}>
            Pick a week
          </h2>
          <div className="flex flex-wrap gap-2">
            {mine.map(
              (x) =>
                x.n > 0 && (
                  <Link key={x.label} href={x.href} className={btn}>
                    <Icon name={x.icon} className="size-4" /> {x.label} <span className="tabular-nums text-muted">{x.n}</span>
                  </Link>
                ),
            )}
            <Link href={bankHref()} className={btn}>
              All questions
            </Link>
          </div>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {bankIndex.weeks.map((w) => {
            const n = answeredIn(w.no);
            return (
              <li key={w.no}>
                <Link href={bankHref({ week: w.no })} className={`${panel} relative flex h-full items-center gap-4 overflow-hidden px-4 py-3.5 transition-colors hover:border-cover dark:hover:border-thread`}>
                  <span aria-hidden="true" className="w-9 shrink-0 text-center font-display text-3xl leading-none text-cover dark:text-thread">
                    {beadOf(w)}
                  </span>
                  <span className="min-w-0 flex-1">
                    {w.label.startsWith("Week") && <span className="sr-only">{w.label}: </span>}
                    <span className="block font-semibold leading-snug">{w.name}</span>
                    <span className="block text-sm text-muted">
                      {n > 0 ? `${n} of ${w.count} answered` : `${w.count} questions`}
                    </span>
                  </span>
                  {n > 0 && (
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-border">
                      <span className="block h-full bg-good" style={{ width: `${(n / w.count) * 100}%` }} />
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="by-paper">
        <h2 id="by-paper" className={h2}>
          Papers and mocks
        </h2>
        <p className="mt-1 text-muted">Take one against the clock, or go through it at your own pace.</p>
        <ul className={`${panel} mt-4 divide-y divide-border`}>
          {bankIndex.papers.map((p) => (
            <li key={p.id}>
              <Link href={paperHref(p.id)} className="flex items-center gap-4 px-5 py-3.5 hover:text-accent">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{p.name}</span>
                  <span className="block text-sm text-muted">
                    {p.count} questions, {tidy(p.marks)} marks
                  </span>
                </span>
                {results[p.id] && (
                  <span className="text-right text-sm text-muted">
                    Last score{" "}
                    <b className="text-foreground">
                      {tidy(results[p.id].score)} / {tidy(results[p.id].total)}
                    </b>
                  </span>
                )}
                <Icon name="right" className="size-4 text-muted" />
              </Link>
            </li>
          ))}
          <li>
            <Link href="/mock" className="flex items-center gap-4 px-5 py-3.5 hover:text-accent">
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">Quick test from the lessons</span>
                <span className="block text-sm text-muted">10, 15 or 20 mixed questions against the clock</span>
              </span>
              <Icon name="right" className="size-4 text-muted" />
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
