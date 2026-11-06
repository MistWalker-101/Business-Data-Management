"use client";

import { useProgress } from "@/lib/progress";

export default function DoneMark({ topicId }: { topicId: string }) {
  const done = !!useProgress().done[topicId];
  return done ? <span className="text-accent"> ✓</span> : null;
}
