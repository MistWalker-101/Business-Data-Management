import OneLiner from "@/components/OneLiner";
import Quiz from "@/components/Quiz";
import DoneButton from "@/components/DoneButton";
import DoneMark from "@/components/DoneMark";
import Sandbox from "@/components/sandbox/Sandbox";
import Rich from "@/components/Rich";
import type { Topic } from "@/lib/content";

/** One lesson, rendered as a section of the single scrolling page. Its id is the jump target. */
export default function Lesson({ t }: { t: Topic }) {
  return (
    <section
      id={t.id}
      data-lesson
      className="space-y-6 border-t border-border pt-8"
      style={{ scrollMarginTop: "calc(var(--header-h, 56px) + var(--bar-h, 48px) + 12px)" }}
    >
      <div>
        <p className="font-mono text-xs text-muted">Transcript {t.lecture}</p>
        <h3 className="mt-1 text-2xl font-semibold">
          {t.title}
          <DoneMark topicId={t.id} />
        </h3>
        <p className="mt-2 text-muted">{t.summary}</p>
      </div>
      {!t.ready ? (
        <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted">
          Full lesson coming soon: one-liners, worked numericals and checks are being written from the transcript.
        </p>
      ) : (
        <>
          {t.oneLiner && <OneLiner {...t.oneLiner} />}
          {t.analogy && (
            <div className="rounded-lg border-l-4 border-accent bg-panel p-4 text-sm">
              <span className="font-mono text-xs text-accent">ENGINEER VIEW </span>
              {t.analogy}
            </div>
          )}
          <ul className="list-disc pl-5 space-y-3 text-base leading-relaxed">
            {t.points?.map((p, i) => (
              <li key={i}>
                <Rich text={p} label />
              </li>
            ))}
          </ul>
          {t.lists?.map((l) => (
            <div key={l.title} className="rounded-lg border border-border bg-panel p-4">
              <h4 className="font-mono text-xs text-accent mb-2 uppercase">{l.title}</h4>
              <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed">
                {l.items.map((it, i) => (
                  <li key={i}>
                    <Rich text={it} label />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {t.table && (
            <div className="rounded-lg border border-border bg-panel">
              <h4 className="font-mono text-xs text-accent uppercase px-4 pt-4 pb-2">{t.table.title}</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left">
                      {t.table.head.map((h) => (
                        <th key={h} className="px-4 py-2 font-semibold whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.table.rows.map((r, i) => (
                      <tr key={i} className="border-b border-border last:border-0 align-top">
                        {r.map((c, j) => (
                          <td key={j} className={`px-4 py-2 ${j === 0 ? "font-medium" : "text-muted"} min-w-32`}>
                            <Rich text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {t.worked && (
            <div className="rounded-lg border border-border bg-panel p-4 text-sm">
              <div className="font-mono text-xs text-cafe mb-1">WORKED EXAMPLE</div>
              <p className="font-medium">{t.worked.problem}</p>
              <ol className="mt-2 list-decimal pl-5 space-y-1 text-muted">
                {t.worked.steps.map((s, i) => (
                  <li key={i}>
                    <Rich text={s} />
                  </li>
                ))}
              </ol>
            </div>
          )}
          {t.sandbox && <Sandbox kind={t.sandbox} />}
          {t.takeaway && (
            <div className="rounded-lg border border-accent bg-panel p-5 text-center">
              <div className="font-mono text-xs text-accent mb-1">IN ONE LINE</div>
              <p className="text-xl font-semibold">
                <Rich text={t.takeaway} />
              </p>
            </div>
          )}
          {t.checks && (
            <div>
              <h4 className="font-semibold mb-3">Check yourself</h4>
              <Quiz questions={t.checks} scoreId={t.id} />
            </div>
          )}
          <DoneButton topicId={t.id} />
        </>
      )}
    </section>
  );
}
