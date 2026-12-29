"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import { btnThread } from "@/components/ui";
import type { LessonLink } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";
import { lessonHref } from "@/lib/routes";

/** One button: the next lesson that is not done. */
export default function HomeStart({ items }: { items: LessonLink[] }) {
  const { done } = useProgress();
  const next = items.find((l) => !done[l.id]);
  const started = items.some((l) => done[l.id]);
  return (
    <Link href={next ? lessonHref(next.id) : "/questions"} className={btnThread}>
      {!next ? "All lessons done. Practise questions" : started ? `Continue: ${next.title}` : "Start learning"}
      <Icon name="right" />
    </Link>
  );
}
