"use client";

import { useProgress } from "@/lib/progress";

/** A thin line showing how much of a week is done. Empty weeks show nothing. */
export default function WeekProgress({ ids }: { ids: string[] }) {
  const { done } = useProgress();
  const n = ids.filter((id) => done[id]).length;
  if (!n) return null;
  return (
    <span role="img" aria-label={`${n} of ${ids.length} lessons done`} className="absolute inset-x-0 bottom-0 h-1 bg-border">
      <span className="block h-full bg-good" style={{ width: `${(n / ids.length) * 100}%` }} />
    </span>
  );
}
