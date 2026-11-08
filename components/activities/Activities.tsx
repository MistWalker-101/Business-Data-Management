"use client";

import type { TopicActivities } from "@/lib/activities";
import CaseExplorer from "./CaseExplorer";
import Matcher from "./Matcher";
import Scenarios from "./Scenarios";

/** Everything under "Practise it" for one lesson: drills first, then scenarios, then case walkthroughs. */
export default function Activities({ drills, scenarios, cases }: TopicActivities) {
  return (
    <section className="space-y-4" aria-labelledby="practise-heading">
      <h4 id="practise-heading" className="font-semibold">
        Practise it
      </h4>
      <div className="grid gap-4">
        {drills?.map((d) =>
          d.kind === "sort" ? (
            <Matcher
              key={d.title}
              title={d.title}
              intro={d.intro}
              targets={d.buckets}
              chips={d.items.map((it, i) => ({ id: `i${i}`, text: it.text, target: it.bucket }))}
            />
          ) : (
            <Matcher
              key={d.title}
              title={d.title}
              intro={d.intro}
              single
              targets={d.pairs.map((p, i) => ({ id: `m${i}`, label: p.meaning }))}
              chips={d.pairs.map((p, i) => ({ id: `t${i}`, text: p.term, target: `m${i}` }))}
            />
          ),
        )}
        {scenarios && scenarios.length > 0 && <Scenarios items={scenarios} />}
        {cases?.map((c) => (
          <CaseExplorer key={c.title} c={c} />
        ))}
      </div>
    </section>
  );
}
