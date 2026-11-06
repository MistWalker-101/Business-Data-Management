"use client";

import Link from "next/link";
import { modules } from "@/lib/content";
import { resetProgress } from "@/lib/progress";
import { lessonHref } from "@/lib/routes";
import { useReadiness } from "@/lib/readiness";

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

      <div className="grid items-start gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,24rem),1fr))]">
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
