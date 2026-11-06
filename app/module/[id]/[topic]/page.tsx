import Link from "next/link";
import { notFound } from "next/navigation";
import OneLiner from "@/components/OneLiner";
import Quiz from "@/components/Quiz";
import DoneButton from "@/components/DoneButton";
import Sandbox from "@/components/sandbox/Sandbox";
import { findModule, findTopic, modules } from "@/lib/content";

export function generateStaticParams() {
  return modules.flatMap((m) => m.topics.map((t) => ({ id: m.id, topic: t.id })));
}

export default async function TopicPage({ params }: { params: Promise<{ id: string; topic: string }> }) {
  const { id, topic } = await params;
  const m = findModule(id);
  const t = m && findTopic(m, topic);
  if (!m || !t) notFound();

  return (
    <article className="space-y-6">
      <div>
        <Link href="/" className="font-mono text-xs text-muted hover:text-accent">
          ← Module {m.id}: {m.title}
        </Link>
        <h1 className="mt-1 text-2xl font-semibold">{t.title}</h1>
        <p className="font-mono text-xs text-muted">Transcript {t.lecture}</p>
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
              <li key={i}>{p}</li>
            ))}
          </ul>
          {t.worked && (
            <div className="rounded-lg border border-border bg-panel p-4 text-sm">
              <div className="font-mono text-xs text-cafe mb-1">WORKED EXAMPLE</div>
              <p className="font-medium">{t.worked.problem}</p>
              <ol className="mt-2 list-decimal pl-5 space-y-1 text-muted">
                {t.worked.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>
          )}
          {t.sandbox && <Sandbox kind={t.sandbox} />}
          {t.takeaway && (
            <div className="rounded-lg border border-accent bg-panel p-5 text-center">
              <div className="font-mono text-xs text-accent mb-1">IN ONE LINE</div>
              <p className="text-xl font-semibold">{t.takeaway}</p>
            </div>
          )}
          {t.checks && (
            <section>
              <h2 className="font-semibold mb-3">Check yourself</h2>
              <Quiz questions={t.checks} scoreId={t.id} />
            </section>
          )}
          <DoneButton topicId={t.id} />
        </>
      )}
    </article>
  );
}
