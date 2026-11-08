"use client";

import Link from "next/link";
import { cards, modules } from "@/lib/content";
import { resetProgress } from "@/lib/progress";
import { lessonHref } from "@/lib/routes";
import { useReadiness } from "@/lib/readiness";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Where revision stands: the missed-card pile, recent mock tests, and the modules that need the most work. */
function Revision() {
  const { progress: p } = useReadiness();
  const missed = cards.filter((c) => p.missed[c.id]).length;
  const mocks = p.mocks;

  // Add up every kept mock test per module to find the weakest one.
  const totals: Record<string, { correct: number; total: number }> = {};
  for (const m of mocks) {
    for (const [id, v] of Object.entries(m.byModule)) {
      const t = (totals[id] ??= { correct: 0, total: 0 });
      t.correct += v.correct;
      t.total += v.total;
    }
  }
  const ranked = modules
    .filter((m) => totals[m.id])
    .map((m) => ({ m, pct: Math.round((totals[m.id].correct / totals[m.id].total) * 100) }))
    .sort((a, b) => a.pct - b.pct);

  return (
    <div className="rounded-lg border border-border bg-panel p-4">
      <h2 className="mb-3 font-semibold">Revision</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1 text-sm">
          <div className="font-mono text-xs uppercase text-accent">Flashcards</div>
          <p>
            <b>{missed}</b> in the missed pile
          </p>
          <Link href="/flashcards" className="text-accent underline">
            {missed > 0 ? "Review the missed cards" : "Open flashcards"}
          </Link>
        </div>
        <div className="space-y-1 text-sm">
          <div className="font-mono text-xs uppercase text-accent">Mock tests</div>
          {mocks.length === 0 ? (
            <p className="text-muted">None taken yet.</p>
          ) : (
            <ul className="space-y-0.5">
              {mocks.slice(0, 5).map((m) => (
                <li key={m.at} className="flex justify-between gap-3">
                  <span className="text-muted">{new Date(m.at).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                  <span className="font-mono text-xs">
                    {m.correct}/{m.total} · {Math.round((m.correct / m.total) * 100)}% · {clock(m.seconds)}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <Link href="/mock" className="text-accent underline">
            Take a mock test
          </Link>
        </div>
      </div>
      {ranked.length > 0 && (
        <p className="mt-4 text-sm">
          Weakest module across your tests:{" "}
          <b>
            Module {ranked[0].m.id}, {ranked[0].m.title}
          </b>{" "}
          ({ranked[0].pct}%).
        </p>
      )}
    </div>
  );
}

export default function ProgressView() {
  const { progress: p, doneCount, totalLessons, mastered, totalCards, readiness } = useReadiness();

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-accent bg-panel p-6 text-center">
        <div className="font-mono text-xs text-accent">READINESS</div>
        <p className="text-5xl font-semibold my-2">{readiness}%</p>
        <p className="text-sm text-muted">
          Lessons {doneCount}/{totalLessons} · Flashcards mastered {mastered}/{totalCards}
        </p>
        <div className="mt-3 h-2 rounded bg-border overflow-hidden">
          <div className="h-full bg-accent" style={{ width: `${readiness}%` }} />
        </div>
      </div>

      <Revision />

      <div className="space-y-6">
      {modules.map((m) => (
        <div key={m.id} className="rounded-lg border border-border bg-panel p-4">
          <h2 className="font-semibold mb-2">
            Module {m.id}: {m.title}
          </h2>
          <ul className="space-y-1 text-sm">
            {m.topics.map((t) => {
              const s = p.scores[t.id];
              return (
                <li key={t.id} className="flex justify-between gap-3">
                  <Link href={lessonHref(t.id)} className="hover:text-accent">
                    {p.done[t.id] ? "✓ " : "○ "}
                    {t.title}
                  </Link>
                  <span className="font-mono text-xs text-muted">{s ? `${s.correct}/${s.total}` : ""}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      </div>

      <button onClick={() => confirm("Erase all progress?") && resetProgress()} className="text-xs text-muted underline">
        Reset all progress
      </button>
    </div>
  );
}
