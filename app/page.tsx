import Link from "next/link";
import DoneMark from "@/components/DoneMark";
import { modules } from "@/lib/content";

export default function Home() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight">Think like an economist.</h1>
        <p className="mt-2 text-muted max-w-2xl">
          Business Data Management for engineers: constraints, trade-offs and incentives, explained in plain words with
          everyday one-liners you will actually remember.
        </p>
        <p className="mt-2 font-mono text-xs text-accent">Phase 1: lectures L1.1 to L3.6 (DMU) · prep for Quiz 1</p>
      </section>
      <div className="grid gap-4">
        {modules.map((m) => (
          <div key={m.id} className="rounded-lg border border-border bg-panel p-5">
            <h2 className="text-lg font-semibold">
              Module {m.id}: {m.title}
            </h2>
            <p className="text-sm text-muted mb-3">{m.blurb}</p>
            <ul className="grid gap-1 sm:grid-cols-2">
              {m.topics.map((t) => (
                <li key={t.id}>
                  <Link href={`/module/${m.id}/${t.id}`} className="text-sm hover:text-accent">
                    {t.title}
                    <DoneMark topicId={t.id} />
                    <span className="font-mono text-xs text-muted">
                      {" "}
                      {t.lecture}
                      {t.ready ? "" : " · soon"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
