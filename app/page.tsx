import Link from "next/link";
import CourseIntro from "@/components/CourseIntro";
import DoneMark from "@/components/DoneMark";
import WelcomeProgress from "@/components/WelcomeProgress";
import { modules } from "@/lib/content";
import { lessonHref } from "@/lib/routes";

// Course facts from the official course page (see components/CourseIntro.tsx).
const facts = [
  { label: "Credits", value: "4" },
  { label: "Level", value: "Diploma" },
  { label: "Prerequisites", value: "None" },
  { label: "Coursework", value: "12 weeks" },
];

export default function Home() {
  const items = modules.flatMap((m) => m.topics.map((t) => ({ id: t.id, title: t.title })));
  const glance = [...facts, { label: "Lessons here", value: String(items.length) }, { label: "Modules here", value: String(modules.length) }];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section className="grid gap-8 rounded-2xl border border-border bg-linear-to-br from-accent/10 via-panel to-panel px-5 py-10 sm:px-10 sm:py-14 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] xl:items-center xl:gap-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            BSMS2001 · IIT Madras BS · Data Science and Applications
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl 2xl:text-6xl">
            Business Data Management
          </h1>
          <p className="mt-3 text-xl font-medium text-accent sm:text-2xl">Think like an economist.</p>
          <p className="mt-4 max-w-2xl text-muted">
            Constraints, trade-offs and incentives, explained in plain words for engineers, with everyday one-liners
            you will actually remember.
          </p>
          <p className="mt-5 text-sm text-muted">
            Created by <span className="font-medium text-foreground">Jashvanth J</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link
              href={lessonHref(items[0].id)}
              className="rounded-md bg-foreground px-4 py-2 font-medium text-background hover:opacity-90"
            >
              Start learning
            </Link>
            <Link href="/flashcards" className="rounded-md border border-border px-4 py-2 font-medium hover:bg-border/60">
              Flashcards
            </Link>
          </div>
          <p className="mt-6 font-mono text-xs text-muted">Phase 1 · Lectures L1.1 to L3.6</p>
        </div>

        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-2">
          {glance.map((f) => (
            <div key={f.label} className="rounded-lg border border-border bg-panel/70 p-4">
              <dt className="font-mono text-xs uppercase text-muted">{f.label}</dt>
              <dd className="mt-1 text-xl font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] xl:items-start">
        <WelcomeProgress />
        <CourseIntro />
      </div>

      <section aria-labelledby="lessons-heading" className="space-y-4">
        <div>
          <h2 id="lessons-heading" className="font-mono text-xs uppercase tracking-wide text-accent">
            Lessons
          </h2>
          <p className="mt-1 text-sm text-muted">
            One lesson per page. Pick one here or in the side bar, then use Next at the bottom to carry on.
          </p>
        </div>
        <div className="grid items-start gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr))]">
          {modules.map((m) => (
            <div key={m.id} className="rounded-xl border border-border bg-panel p-5">
              <div className="font-mono text-xs text-accent">MODULE {m.id}</div>
              <h3 className="text-xl font-semibold">{m.title}</h3>
              <p className="text-sm text-muted">{m.blurb}</p>
              <ul className="mt-3 divide-y divide-border">
                {m.topics.map((t) => (
                  <li key={t.id}>
                    <Link href={lessonHref(t.id)} className="flex items-baseline gap-3 py-2 text-sm hover:text-accent">
                      <span className="w-9 shrink-0 font-mono text-xs text-muted">{t.lecture.split(" ")[0]}</span>
                      <span className="min-w-0 flex-1">
                        {t.title}
                        <DoneMark topicId={t.id} />
                      </span>
                      {!t.ready && <span className="shrink-0 font-mono text-xs text-muted">soon</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
