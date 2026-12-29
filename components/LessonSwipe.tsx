"use client";

import { useRouter } from "next/navigation";
import Swipe from "@/components/Swipe";

type Stop = { href: string; title: string };

/** Swiping a lesson on a phone turns to the lesson before or after, like a page. */
export default function LessonSwipe({ prev, next, children }: { prev: Stop; next: Stop; children: React.ReactNode }) {
  const router = useRouter();
  return (
    <Swipe leaves prev={{ label: prev.title, go: () => router.push(prev.href) }} next={{ label: next.title, go: () => router.push(next.href) }}>
      {children}
    </Swipe>
  );
}
