import Link from "next/link";
import Activities from "@/components/activities/Activities";
import Icon from "@/components/Icon";
import OneLiner from "@/components/OneLiner";
import OnThisPage from "@/components/OnThisPage";
import Quiz from "@/components/Quiz";
import Rich from "@/components/Rich";
import Sandbox from "@/components/sandbox/Sandbox";
import StoryStrip from "@/components/story/StoryStrip";
import { btnPrimary, panel } from "@/components/ui";
import Picture from "@/components/visuals/Picture";
import { activities } from "@/lib/activities";
import type { Topic } from "@/lib/content";
import { partsOf } from "@/lib/lesson-parts";
import { lessonQuestions } from "@/lib/lesson-questions";
import { PART_LABEL } from "@/lib/parts";
import { visuals } from "@/lib/visuals";

const heading = "font-display text-2xl sm:text-3xl";
const part = "scroll-mt-20";

/** A list that folds. It starts open, so nothing in the notes is hidden until the reader folds it. */
function Fold({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details open className={`${panel} group`}>
      <summary className="flex list-none items-center justify-between gap-3 rounded-xl px-5 py-3.5 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
        {title}
        <Icon name="down" className="size-5 text-muted transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-border px-5 py-4">{children}</div>
    </details>
  );
}

function Compare({ table }: { table: NonNullable<Topic["table"]> }) {
  return (
    // Container queries: the table switches layout by the room its box has, not by the screen.
    <div className={`@container ${panel} overflow-hidden`}>
      <h3 className="px-5 pb-2 pt-4 text-lg font-semibold">{table.title}</h3>
      {/* Narrow box: one block per row, each value labelled with its column */}
      <div className="divide-y divide-border border-t border-border @2xl:hidden">
        {table.rows.map((r, i) => (
          <div key={i} className="px-5 py-3">
            <div className="mb-1 font-semibold">
              <Rich text={r[0]} />
            </div>
            <dl className="space-y-1">
              {r.slice(1).map((c, j) => (
                <div key={j} className="flex gap-3">
                  <dt className="w-24 shrink-0 text-muted">{table.head[j + 1]}</dt>
                  <dd className="min-w-0 flex-1">
                    <Rich text={c} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      {/* Roomy box: the real table */}
      <div className="hidden overflow-x-auto @2xl:block">
        <table className="w-full">
          <thead>
            <tr className="border-y border-border bg-background text-left">
              {table.head.map((h) => (
                <th key={h} className="whitespace-nowrap px-5 py-2.5 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, i) => (
              <tr key={i} className="border-b border-border align-top last:border-0">
                {r.map((c, j) => (
                  <td key={j} className={`min-w-32 px-5 py-2.5 leading-snug ${j === 0 ? "font-medium" : ""}`}>
                    <Rich text={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** The body of one lesson: read, see an example, try it, then check yourself. */
export default function Lesson({ t, weekId, cardWeek }: { t: Topic; weekId: string; cardWeek: boolean }) {
  if (!t.ready) {
    return (
      <p className="rounded-xl border border-dashed border-border p-5 text-muted">
        Full lesson coming soon: one-liners, worked numericals and checks are being written from the transcript.
      </p>
    );
  }
  const practice = activities[t.id];
  const exam = lessonQuestions(t.id);
  const parts = partsOf(t).map((id) => ({ id, label: PART_LABEL[id] }));
  const picture = visuals[t.id];

  return (
    <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_9rem]">
      <article className="min-w-0 space-y-12">
        <StoryStrip topicId={t.id} />
        <section id="notes" aria-label="Notes" className={`${part} space-y-6`}>
          {t.oneLiner && <OneLiner {...t.oneLiner} />}
          {t.analogy && (
            <div className="rounded-xl bg-accent/8 px-5 py-4">
              <span className="font-semibold text-accent">Engineer view </span>
              {t.analogy}
            </div>
          )}
          <ul className="max-w-[72ch] list-disc space-y-3.5 pl-5 text-lg leading-relaxed marker:text-cover dark:marker:text-thread">
            {t.points?.map((p, i) => (
              <li key={i} className="pl-1">
                <Rich text={p} label />
              </li>
            ))}
          </ul>
        </section>

        {picture && <Picture v={picture} />}

        {(t.lists?.length || t.table) && (
          <section id="details" aria-label="In detail" className={`${part} space-y-4`}>
            {t.lists?.map((l) => (
              <Fold key={l.title} title={l.title}>
                <ul className="max-w-[76ch] list-disc space-y-2.5 pl-5 leading-relaxed marker:text-muted">
                  {l.items.map((it, i) => (
                    <li key={i}>
                      <Rich text={it} label />
                    </li>
                  ))}
                </ul>
              </Fold>
            ))}
            {t.table && <Compare table={t.table} />}
          </section>
        )}

        {t.worked && (
          <section id="example" aria-labelledby="h-example" className={part}>
            <h2 id="h-example" className={heading}>
              Worked example
            </h2>
            <div className={`${panel} mt-4 overflow-hidden`}>
              <p className="bg-thread/15 px-5 py-4 text-lg font-medium leading-relaxed">{t.worked.problem}</p>
              <ol className="space-y-3 px-5 py-4">
                {t.worked.steps.map((s, i) => (
                  <li key={i} className="flex gap-3.5 leading-relaxed">
                    <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent/12 text-sm font-semibold text-accent">
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <Rich text={s} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {t.sandbox && (
          <section id="try" aria-labelledby="h-try" className={part}>
            <h2 id="h-try" className={`${heading} mb-4`}>
              Try it
            </h2>
            <Sandbox kind={t.sandbox} />
          </section>
        )}

        {practice && (
          <div id="practise" className={part}>
            <Activities {...practice} />
          </div>
        )}

        {t.takeaway && (
          <section aria-label="In one line" className="rounded-xl bg-cover px-6 py-7 text-cover-ink">
            <p className="text-cover-soft">In one line</p>
            <p className="mt-1 text-2xl font-semibold leading-snug [&_mark]:bg-thread [&_mark]:text-thread-ink [&_strong]:text-cover-ink">
              <Rich text={t.takeaway} />
            </p>
          </section>
        )}

        {t.checks && (
          <section id="check" aria-labelledby="h-check" className={part}>
            <h2 id="h-check" className={`${heading} mb-4`}>
              Check yourself
            </h2>
            <Quiz questions={t.checks} scoreId={t.id} />
          </section>
        )}

        {(exam || cardWeek) && (
          <section id="exam" aria-labelledby="h-exam" className={`${part} ${panel} flex flex-wrap items-center gap-x-6 gap-y-4 p-5`}>
            <div className="min-w-56 flex-1">
              <h2 id="h-exam" className="text-lg font-semibold">
                {exam ? "See how the exam asks this" : "Keep this week fresh"}
              </h2>
              <p className="text-muted">
                {exam
                  ? `${exam.count} ${exam.count === 1 ? "question" : "questions"} on this topic from past papers, mocks and quick practice.`
                  : "Go over this week's flashcards or its exam questions."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href={exam ? exam.href : `/questions/practice?week=${weekId}`} className={btnPrimary}>
                Practise questions
              </Link>
              <Link href={`/flashcards?week=${weekId}`} className="py-1.5 font-medium text-accent underline underline-offset-4">
                Flashcards
              </Link>
            </div>
          </section>
        )}
      </article>
      <OnThisPage parts={parts} />
    </div>
  );
}
