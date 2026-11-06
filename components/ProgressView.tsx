"use client";

import Link from "next/link";
import { cards, modules, readyTopics } from "@/lib/content";
import { resetProgress, useProgress } from "@/lib/progress";

export default function ProgressView() {
  const p = useProgress();
  const doneCount = readyTopics.filter((t) => p.done[t.id]).length;
  const mastered = cards.filter((c) => (p.cards[c.id] ?? 1) === 3).length;
  const quiz = p.scores["quiz1"];

  // Readiness: lessons 40%, flashcards 20%, best Quiz 1 score 40%.
  const readiness = Math.round(
    (doneCount / readyTopics.length) * 40 +
      (mastered / Math.max(cards.length, 1)) * 20 +
      (quiz ? (quiz.correct / quiz.total) * 40 : 0),
  );

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-accent bg-panel p-6 text-center">
        <div className="font-mono text-xs text-accent">QUIZ 1 READINESS</div>
        <p className="text-5xl font-semibold my-2">{readiness}%</p>
        <p className="text-sm text-muted">
          Lessons {doneCount}/{readyTopics.length} · Flashcards mastered {mastered}/{cards.length} ·{" "}
          {quiz ? `Best Quiz 1 ${quiz.correct}/${quiz.total}` : "Quiz 1 not taken"}
        </p>
        <div className="mt-3 h-2 rounded bg-border overflow-hidden">
          <div className="h-full bg-accent" style={{ width: `${readiness}%` }} />
        </div>
      </div>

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
                  <Link href={`/module/${m.id}/${t.id}`} className="hover:text-accent">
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

      <button onClick={() => confirm("Erase all progress?") && resetProgress()} className="text-xs text-muted underline">
        Reset all progress
      </button>
    </div>
  );
}
