import Lesson from "@/components/Lesson";
import LessonBar from "@/components/LessonBar";
import { modules } from "@/lib/content";

export default function Home() {
  const items = modules.flatMap((m) =>
    m.topics.map((t) => ({ id: t.id, title: t.title, lecture: t.lecture, module: m.id })),
  );

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight">Think like an economist.</h1>
        <p className="mt-2 text-muted max-w-2xl">
          Business Data Management for engineers: constraints, trade-offs and incentives, explained in plain words with
          everyday one-liners you will actually remember.
        </p>
        <p className="mt-2 font-mono text-xs text-accent">Phase 1: lectures L1.1 to L3.6 (DMU)</p>
      </section>

      <LessonBar items={items} />

      {modules.map((m) => (
        <div key={m.id} className="space-y-8">
          <div className="rounded-lg border border-border bg-panel p-5">
            <div className="font-mono text-xs text-accent">MODULE {m.id}</div>
            <h2 className="text-xl font-semibold">{m.title}</h2>
            <p className="text-sm text-muted">{m.blurb}</p>
          </div>
          {m.topics.map((t) => (
            <Lesson key={t.id} t={t} />
          ))}
        </div>
      ))}
    </div>
  );
}
