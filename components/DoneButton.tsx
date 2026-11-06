"use client";

import { toggleDone, useProgress } from "@/lib/progress";

export default function DoneButton({ topicId }: { topicId: string }) {
  const done = !!useProgress().done[topicId];
  return (
    <button
      onClick={() => toggleDone(topicId)}
      className={`rounded border px-3 py-1.5 text-sm font-medium ${
        done ? "border-accent bg-accent text-background" : "border-border text-muted hover:text-foreground"
      }`}
    >
      {done ? "Done ✓ (click to undo)" : "Mark lesson as done"}
    </button>
  );
}
