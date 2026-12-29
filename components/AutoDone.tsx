"use client";

import { useEffect, useRef } from "react";
import { updateProgress } from "@/lib/progress";

const STAY = 1200; // how long the end has to be on screen, so a quick jump to the bottom does not count

/** Sits at the end of a lesson. Reaching it marks the lesson as done, so there is no button to press. */
export default function AutoDone({ topicId }: { topicId: string }) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!end.current) return;
    let timer = 0;
    const sight = new IntersectionObserver(([e]) => {
      window.clearTimeout(timer);
      if (e.isIntersecting) timer = window.setTimeout(() => updateProgress((p) => (p.done[topicId] ? p : { ...p, done: { ...p.done, [topicId]: true } })), STAY);
    });
    sight.observe(end.current);
    return () => {
      window.clearTimeout(timer);
      sight.disconnect();
    };
  }, [topicId]);
  return <div ref={end} aria-hidden="true" className="h-12" />;
}
