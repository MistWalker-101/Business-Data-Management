"use client";

import Link from "next/link";
import { panel } from "@/components/ui";
import { useReadiness } from "@/lib/readiness";

/** One line of progress for the home page. It appears once there is something to show. */
export default function WelcomeProgress() {
  const { doneCount, totalLessons, mastered, totalCards, readiness } = useReadiness();
  if (doneCount + mastered === 0) return null;
  return (
    <Link href="/progress" className={`${panel} flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 transition-colors hover:border-accent`}>
      <span className="font-semibold">Your progress</span>
      <span role="progressbar" aria-label="Readiness" aria-valuemin={0} aria-valuemax={100} aria-valuenow={readiness} className="h-2 min-w-40 flex-1 overflow-hidden rounded-full bg-border">
        <span className="block h-full rounded-full bg-good" style={{ width: `${readiness}%` }} />
      </span>
      <span className="font-semibold tabular-nums">{readiness}% ready</span>
      <span className="text-muted">
        Lessons {doneCount}/{totalLessons}, flashcards mastered {mastered}/{totalCards}
      </span>
    </Link>
  );
}
