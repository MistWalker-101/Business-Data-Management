import OneLiner from "@/components/OneLiner";
import Quiz from "@/components/Quiz";
import DoneButton from "@/components/DoneButton";
import DoneMark from "@/components/DoneMark";
import Sandbox from "@/components/sandbox/Sandbox";
import Activities from "@/components/activities/Activities";
import { activities } from "@/lib/activities";
import Rich from "@/components/Rich";
import type { Topic } from "@/lib/content";

/**
 * One lesson, shown on its own page (app/lesson/[id]).
 * Wide screens (xl and up) put the notes beside the study aids (lists, table, worked example);
 * narrower screens stack them in the same reading order.
 */
export default function Lesson({ t }: { t: Topic }) {
  const practice = activities[t.id];
  const hasAside = !!(t.lists?.length || t.table || t.worked);

  return (
    <section className="space-y-6">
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
          <div
            className={`grid gap-6 ${
              hasAside ? "xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:items-start xl:gap-8" : ""
            }`}
          >
            <ul className="list-disc pl-5 space-y-3 text-base leading-relaxed">
              {t.points?.map((p, i) => (
                <li key={i}>
                  <Rich text={p} label />
                </li>
              ))}
            </ul>
            {hasAside && (
              <div className="min-w-0 space-y-6">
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
                  // Container queries: the table switches layout by the room its box has, not by the screen.
                  <div className="@container rounded-lg border border-border bg-panel">
                    <h4 className="font-mono text-xs text-accent uppercase px-4 pt-4 pb-2">{t.table.title}</h4>
                    {/* Narrow box: one card per row, each value labelled with its column */}
                    <div className="space-y-2 px-3 pb-3 @2xl:hidden">
                      {t.table.rows.map((r, i) => (
                        <div key={i} className="rounded-md border border-border bg-background/40 p-3 text-sm">
                          <div className="mb-1.5 font-semibold">
                            <Rich text={r[0]} />
                          </div>
                          <dl className="space-y-1">
                            {r.slice(1).map((c, j) => (
                              <div key={j} className="flex gap-2">
                                <dt className="w-20 shrink-0 font-mono text-[11px] uppercase leading-5 text-accent">
                                  {t.table!.head[j + 1]}
                                </dt>
                                <dd className="min-w-0 flex-1 text-muted">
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
              </div>
            )}
          </div>
          {t.sandbox && <Sandbox kind={t.sandbox} />}
          {practice && <Activities {...practice} />}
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
