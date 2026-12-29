import { stories } from "@/lib/stories";
import { Scene } from "./Figure";

/** A short picture story that sets up the lesson. Lessons without one show nothing. */
export default function StoryStrip({ topicId }: { topicId: string }) {
  const story = stories[topicId];
  if (!story) return null;
  return (
    <section id="story" aria-labelledby="story-title" className="scroll-mt-20">
      <h2 id="story-title" className="font-display text-2xl sm:text-3xl">
        {story.title}
      </h2>
      <ol className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,13.5rem),1fr))] border-y border-border bg-panel sm:rounded-xl sm:border-x">
        {story.panels.map((p, i) => (
          <li key={i} className="flex flex-col border-border p-4 not-last:max-sm:border-b sm:not-last:border-r">
            <div className="ui flex min-h-13 items-end justify-center">
              {p.say && (
                <p className="relative rounded-2xl border-2 border-foreground px-3 py-1 text-center text-sm font-medium leading-snug after:absolute after:-bottom-2 after:left-1/2 after:size-3 after:-translate-x-1/2 after:rotate-45 after:border-b-2 after:border-r-2 after:border-foreground after:bg-panel">
                  {p.say}
                </p>
              )}
            </div>
            <Scene items={p.scene} label={p.alt} className="settle mt-1.5" />
            <p className="mt-3 leading-snug">{p.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
