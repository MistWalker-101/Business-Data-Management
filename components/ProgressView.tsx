"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { btn, panel } from "@/components/ui";
import { bankIndex, tidy } from "@/lib/bank";
import { resetBank, useBankProgress } from "@/lib/bank-progress";
import { cards, modules } from "@/lib/content";
import { resetProgress } from "@/lib/progress";
import { useReadiness } from "@/lib/readiness";
import { bankHref, lessonHref, paperHref } from "@/lib/routes";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const day = (t: number) => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

function Bar({ part, className = "" }: { part: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`block h-1.5 overflow-hidden rounded-full bg-border ${className}`}>
      <span className="block h-full rounded-full bg-good" style={{ width: `${part * 100}%` }} />
    </span>
  );
}

export default function ProgressView() {
  const { progress: p, doneCount, totalLessons, mastered, totalCards, readiness } = useReadiness();
  const { done, missed, results } = useBankProgress();
  const answered = Object.keys(done).length;
  const mistakes = Object.keys(missed).length;
  const missedCards = cards.filter((c) => p.missed[c.id]).length;

  // Every finished test in one list: timed papers and quick tests, newest first.
  const tests = [
    ...bankIndex.papers.flatMap((x) => (results[x.id] ? [{ at: results[x.id].at, name: x.name, href: paperHref(x.id), score: results[x.id].score, total: results[x.id].total, seconds: results[x.id].seconds }] : [])),
    ...p.mocks.map((m) => ({ at: m.at, name: "Quick test", href: "/mock", score: m.correct, total: m.total, seconds: m.seconds })),
  ].sort((a, b) => b.at - a.at);

  // Add up every kept quick test per week to find the weakest one.
  const totals: Record<string, { correct: number; total: number }> = {};
  for (const m of p.mocks) {
    for (const [id, v] of Object.entries(m.byModule)) {
      const t = (totals[id] ??= { correct: 0, total: 0 });
      t.correct += v.correct;
      t.total += v.total;
    }
  }
  const weakest = modules
    .filter((m) => totals[m.id])
    .map((m) => ({ m, pct: Math.round((totals[m.id].correct / totals[m.id].total) * 100) }))
    .sort((a, b) => a.pct - b.pct)[0];

  const parts = [
    { label: "Lessons", n: doneCount, of: totalLessons, link: null },
    { label: "Flashcards mastered", n: mastered, of: totalCards, link: missedCards ? { href: "/flashcards", text: `Review ${missedCards} missed` } : null },
    { label: "Questions answered", n: answered, of: bankIndex.total, link: mistakes ? { href: bankHref({ view: "mistakes" }), text: `Open ${mistakes} ${mistakes === 1 ? "mistake" : "mistakes"}` } : null },
  ];

  return (
    <div className="space-y-10">
      <section aria-label="Overall" className={`${panel} grid overflow-hidden lg:grid-cols-[14rem_1fr]`}>
        <div className="border-border p-6 max-lg:border-b lg:border-r">
          <p className="text-muted">Readiness</p>
          <p className="mt-1 font-display text-6xl">{readiness}%</p>
        </div>
        <dl className="grid sm:grid-cols-3 sm:divide-x sm:divide-border">
          {parts.map((x) => (
            <div key={x.label} className="p-6 max-sm:border-b max-sm:border-border max-sm:last:border-0">
              <dt className="text-muted">{x.label}</dt>
              <dd className="mt-1">
                <span className="text-2xl font-semibold tabular-nums">{x.n}</span>
                <span className="tabular-nums text-muted"> / {x.of}</span>
                <Bar part={x.n / x.of} className="mt-3" />
                {x.link && (
                  <Link href={x.link.href} className="mt-3 inline-block text-accent underline underline-offset-4">
                    {x.link.text}
                  </Link>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="tests">
        <h2 id="tests" className="font-display text-2xl sm:text-3xl">
          Tests
        </h2>
        {tests.length === 0 ? (
          <p className="mt-2 text-muted">
            None taken yet. Start with a{" "}
            <Link href="/questions" className="text-accent underline underline-offset-4">
              timed paper from the question bank
            </Link>
            .
          </p>
        ) : (
          <ul className={`${panel} mt-4 divide-y divide-border`}>
            {tests.slice(0, 8).map((t) => (
              <li key={`${t.name}-${t.at}`}>
                <Link href={t.href} className="flex flex-wrap items-center gap-x-6 px-5 py-3 hover:text-accent">
                  <span className="flex-1 font-semibold">{t.name}</span>
                  <span className="text-muted">{day(t.at)}</span>
                  <span className="tabular-nums text-muted">{clock(t.seconds)}</span>
                  <span className="w-24 text-right font-semibold tabular-nums">
                    {tidy(t.score)} / {tidy(t.total)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {weakest && (
          <p className="mt-3">
            Weakest week across your quick tests:{" "}
            <Link href={lessonHref(weakest.m.topics[0].id)} className="font-semibold text-accent underline underline-offset-4">
              Week {weakest.m.id}, {weakest.m.title}
            </Link>{" "}
            ({weakest.pct}%).
          </p>
        )}
      </section>

      <section aria-labelledby="weeks">
        <h2 id="weeks" className="font-display text-2xl sm:text-3xl">
          Week by week
        </h2>
        <div className="mt-4 space-y-3">
          {modules.map((m) => {
            const n = m.topics.filter((t) => p.done[t.id]).length;
            return (
              <details key={m.id} className={`${panel} group`}>
                <summary className="flex list-none items-center gap-4 rounded-xl px-5 py-3.5 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="w-6 text-center font-display text-2xl leading-none text-cover dark:text-thread">
                    {m.id}
                  </span>
                  <span className="min-w-0 flex-1 font-semibold">
                    <span className="sr-only">Week {m.id}: </span>
                    {m.title}
                  </span>
                  <Bar part={n / m.topics.length} className="w-28 max-sm:hidden" />
                  <span className="w-12 text-right tabular-nums text-muted">
                    {n}/{m.topics.length}
                  </span>
                  <Icon name="down" className="size-5 text-muted transition-transform group-open:rotate-180" />
                </summary>
                <ul className="border-t border-border px-5 py-2">
                  {m.topics.map((t) => {
                    const s = p.scores[t.id];
                    return (
                      <li key={t.id}>
                        <Link href={lessonHref(t.id)} className="flex items-center gap-3 py-1.5 hover:text-accent">
                          <span className={`grid size-5 shrink-0 place-items-center rounded-full ${p.done[t.id] ? "bg-good text-panel" : "border-2 border-border"}`}>
                            {p.done[t.id] && <Icon name="check" className="size-3 [stroke-width:3]" />}
                          </span>
                          <span className="flex-1">
                            {t.title}
                            {p.done[t.id] && <span className="sr-only">, done</span>}
                          </span>
                          {s && (
                            <span className="text-sm tabular-nums text-muted">
                              Check: {s.correct}/{s.total}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          })}
        </div>
      </section>

      <button
        type="button"
        onClick={() => {
          if (!confirm("Erase all progress?")) return;
          resetProgress();
          resetBank();
        }}
        className={btn}
      >
        Reset all progress
      </button>
    </div>
  );
}
