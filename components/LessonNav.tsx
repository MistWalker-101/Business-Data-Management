import Link from "next/link";
import { lessonHref } from "@/lib/routes";

type Stop = { id: string; title: string };

const card = "group block rounded-lg border bg-panel p-4 transition-colors hover:border-accent";

/**
 * Bottom-of-lesson navigation. Previous goes back (the first lesson goes back to the welcome page);
 * Next goes on (the last lesson points to the flashcards).
 */
export default function LessonNav({ prev, next }: { prev?: Stop; next?: Stop }) {
  return (
    <nav aria-label="Lesson navigation" className="grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
      {prev ? (
        <Link href={lessonHref(prev.id)} rel="prev" className={`${card} border-border`}>
          <span className="font-mono text-xs text-muted">← Previous</span>
          <span className="mt-1 block font-medium group-hover:text-accent">{prev.title}</span>
        </Link>
      ) : (
        <Link href="/" className={`${card} border-border`}>
          <span className="font-mono text-xs text-muted">← Back</span>
          <span className="mt-1 block font-medium group-hover:text-accent">Welcome</span>
        </Link>
      )}
      {next ? (
        <Link href={lessonHref(next.id)} rel="next" className={`${card} border-accent sm:text-right`}>
          <span className="font-mono text-xs text-accent">Next →</span>
          <span className="mt-1 block font-medium group-hover:text-accent">{next.title}</span>
        </Link>
      ) : (
        <Link href="/flashcards" className={`${card} border-accent sm:text-right`}>
          <span className="font-mono text-xs text-accent">Last lesson done →</span>
          <span className="mt-1 block font-medium group-hover:text-accent">Review with flashcards</span>
        </Link>
      )}
    </nav>
  );
}
