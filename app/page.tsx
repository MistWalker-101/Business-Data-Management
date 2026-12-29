import Link from "next/link";
import CourseIntro from "@/components/CourseIntro";
import HomeStart from "@/components/home/HomeStart";
import WeekProgress from "@/components/home/WeekProgress";
import Stall from "@/components/story/Stall";
import WelcomeProgress from "@/components/WelcomeProgress";
import Icon, { type IconName } from "@/components/Icon";
import { h2, page, panel } from "@/components/ui";
import bankIndex from "@/lib/bank-index.json";
import { cards } from "@/lib/content";
import { lessonLinks } from "@/lib/lessons";
import { lessonHref } from "@/lib/routes";
import { weeks } from "@/lib/weeks";

// Course facts from the official course page (see components/CourseIntro.tsx).
const facts = [
  { label: "Credits", value: "4" },
  { label: "Level", value: "Diploma" },
  { label: "Prerequisites", value: "None" },
  { label: "Coursework", value: "12 weeks" },
  { label: "Lessons here", value: String(lessonLinks.length) },
  { label: "Modules here", value: String(weeks.length) },
];

const practice: { href: string; icon: IconName; title: string; text: string }[] = [
  { href: "/questions", icon: "bank", title: "Question bank", text: `${bankIndex.total} questions, by week or as a timed paper` },
  { href: "/flashcards", icon: "cards", title: "Flashcards", text: `${cards.length} cards, one for each lesson` },
];

const card = `${panel} group relative flex h-full items-center gap-4 overflow-hidden p-4 transition-colors hover:border-cover dark:hover:border-thread`;

export default function Home() {
  return (
    <>
      <header className="cover on-cover relative bg-cover text-cover-ink">
        <div className={`${page} py-10 sm:py-14`}>
          <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
            <div>
              <h1 className="font-display text-5xl sm:text-6xl 2xl:text-7xl">Business Data Management</h1>
              <p className="mt-5 text-2xl font-semibold text-thread">Think like an economist.</p>
              <p className="mb-7 mt-2 max-w-[46ch] text-lg leading-relaxed">
                Constraints, trade-offs and incentives, explained in plain words for engineers, with everyday one-liners
                you will actually remember.
              </p>
              <HomeStart items={lessonLinks} />
            </div>
            <Stall />
          </div>
        </div>
      </header>

      <div className={`${page} space-y-12 py-10`}>
        <section aria-labelledby="learn">
          <h2 id="learn" className={h2}>
            Learn, week by week
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {weeks.map((w) => (
              <li key={w.id}>
                <Link href={lessonHref(w.first)} className={card}>
                  <span aria-hidden="true" className="w-10 shrink-0 text-center font-display text-4xl leading-none text-cover dark:text-thread">
                    {w.id}
                  </span>
                  <span className="min-w-0">
                    <span className="sr-only">Week {w.id}: </span>
                    <span className="block font-semibold leading-snug">{w.title}</span>
                    <span className="block text-sm text-muted">{w.topics.length} lessons</span>
                  </span>
                  <WeekProgress ids={w.topics.map((t) => t.id)} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="practise">
          <h2 id="practise" className={h2}>
            Practise
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {practice.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={card}>
                  <span className="grid w-10 shrink-0 place-items-center text-cover dark:text-thread">
                    <Icon name={p.icon} className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug">{p.title}</span>
                    <span className="block text-sm text-muted">{p.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <WelcomeProgress />

        <details className={`${panel} group`}>
          <summary className="flex list-none items-center justify-between gap-3 rounded-xl px-5 py-3.5 font-semibold [&::-webkit-details-marker]:hidden">
            About the course
            <Icon name="down" className="size-5 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <dl className="grid grid-cols-2 overflow-hidden border-t border-border sm:grid-cols-3 lg:grid-cols-6">
            {facts.map((f) => (
              <div key={f.label} className="-mb-px -mr-px border-b border-r border-border px-5 py-3.5">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="text-lg font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <CourseIntro />
          <p className="border-t border-border px-5 py-4 text-sm text-muted">
            BSMS2001 · IIT Madras BS · Data Science and Applications. Lectures L1.1 to L3.6 · L5.1 to L8.1. Created by{" "}
            <span className="font-medium text-foreground">Jashvanth J</span>.
          </p>
        </details>
      </div>
    </>
  );
}
