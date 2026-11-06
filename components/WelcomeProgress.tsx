"use client";

import Link from "next/link";
import { readyTopics } from "@/lib/content";
import { useReadiness } from "@/lib/readiness";
import { lessonHref } from "@/lib/routes";

/** Progress summary for the welcome page, with a button to the next lesson that is not done yet. */
export default function WelcomeProgress() {
  const { progress, doneCount, totalLessons, mastered, totalCards, readiness } = useReadiness();
  const next = readyTopics.find((t) => !progress.done[t.id]);

  return (
    <section aria-labelledby="progress-heading" className="rounded-xl border border-border bg-panel p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="progress-heading" className="font-mono text-xs uppercase tracking-wide text-accent">
          Your progress
        </h2>
        <Link href="/progress" className="text-xs text-muted hover:text-accent">
          Full breakdown →
        </Link>
      </div>

      <div className="mt-3 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-6">
        <div>
          <p className="text-5xl font-semibold leading-none">{readiness}%</p>
          <p className="mt-1 text-xs text-muted">readiness</p>
        </div>
        <div>
          <div
            role="progressbar"
            aria-label="Readiness"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={readiness}
            className="h-2 overflow-hidden rounded-full bg-border"
          >
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${readiness}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-muted">
            Lessons {doneCount}/{totalLessons} · Flashcards mastered {mastered}/{totalCards}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {next ? (
          <Link
            href={lessonHref(next.id)}
            className="rounded-md bg-foreground px-3 py-1.5 font-medium text-background hover:opacity-90"
          >
            {doneCount === 0 ? "Start" : "Continue"}: {next.title}
          </Link>
        ) : (
          <span className="text-muted">All lessons done. Nice work.</span>
        )}
        <span className="text-xs text-muted">Saved in this browser only.</span>
      </div>
    </section>
  );
}
