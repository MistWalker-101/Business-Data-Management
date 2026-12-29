"use client";

import ResetButton from "@/components/ResetButton";
import { panel } from "@/components/ui";
import { bankIndex, tidy, useBank, weekName } from "@/lib/bank";
import { resetBank, resetPaper, resetQuestions, useBankProgress } from "@/lib/bank-progress";
import { cards, modules } from "@/lib/content";
import { resetCards, resetLessons, resetProgress, resetQuickTests, useProgress } from "@/lib/progress";

type Row = { id: string; name: string; note: string; reset: () => void };

/** Every set that has progress in it, each with its own reset, and one for everything at the end. */
export default function ResetList() {
  const p = useProgress();
  const mine = useBankProgress();
  const { done, missed, draft, results, sets, run, saved } = mine;
  // The questions say which week and paper an answer belongs to. They are only needed once there is an answer.
  const touched = new Set([...Object.keys(done), ...Object.keys(missed), ...Object.keys(draft)]);
  const bank = useBank(touched.size > 0 || run !== null || Object.keys(results).length > 0);

  const lessons: Row[] = modules.flatMap((m) => {
    const ids = m.topics.map((t) => t.id);
    if (!ids.some((id) => p.done[id] || p.scores[id])) return [];
    const n = ids.filter((id) => p.done[id]).length;
    return [{ id: m.id, name: `Week ${m.id}: ${m.title}`, note: `${n} of ${ids.length} lessons done`, reset: () => resetLessons(ids) }];
  });
  const known = Object.keys(p.cards).length;
  if (known || Object.keys(p.missed).length) lessons.push({ id: "cards", name: "Flashcards", note: `${known} of ${cards.length} cards seen`, reset: resetCards });

  const questions: Row[] = !bank
    ? []
    : bankIndex.weeks.flatMap((w) => {
        const ids = bank.units.filter((u) => u.week.no === w.no).map((u) => u.k);
        const n = ids.filter((k) => done[k]).length;
        const score = Object.keys(sets).some((href) => new URLSearchParams(href.split("?")[1]).get("week") === w.no);
        if (!score && !ids.some((k) => touched.has(k))) return [];
        return [{ id: w.no, name: weekName(w), note: `${n} of ${w.count} answered`, reset: () => resetQuestions(ids, { week: w.no }) }];
      });

  const tests: Row[] = !bank
    ? []
    : bankIndex.papers.flatMap((x) => {
        const set = Object.entries(sets).find(([href]) => {
          const f = new URLSearchParams(href.split("?")[1]);
          return f.get("paper") === x.id && !f.get("week");
        })?.[1];
        const last = results[x.id] ?? set;
        const open = run?.paper === x.id;
        if (!last && !open) return [];
        const ids = bank.units.filter((u) => u.s === x.id).map((u) => u.k);
        return [{ id: x.id, name: x.name, note: open ? "Not finished" : `Last score ${tidy(last!.score)} / ${tidy(last!.total)}`, reset: () => resetPaper(x.id, ids) }];
      });
  if (p.mocks.length) tests.push({ id: "quick", name: "Quick tests", note: `${p.mocks.length} taken`, reset: resetQuickTests });

  const groups = [
    { title: "Lessons", text: "Clears the ticks and check scores.", rows: lessons },
    { title: "Questions", text: "Clears the answers, mistakes and score. Bookmarks stay.", rows: questions },
    { title: "Papers and tests", text: "Clears the score and the answers to that paper's questions.", rows: tests },
  ].filter((g) => g.rows.length);
  const any = groups.length > 0 || touched.size > 0 || Object.keys(saved).length > 0;

  return (
    <section aria-labelledby="reset">
      <h2 id="reset" className="font-display text-2xl sm:text-3xl">
        Start fresh
      </h2>
      <p className="mt-1 text-muted">{any ? "Reset one part and do it again. Everything else stays as it is." : "Nothing to reset yet. Each week or paper you start is listed here."}</p>
      {groups.map((g) => (
        <div key={g.title} className={`${panel} mt-4`}>
          <div className="border-b border-border px-5 py-3">
            <h3 className="font-semibold">{g.title}</h3>
            <p className="text-sm text-muted">{g.text}</p>
          </div>
          <ul className="divide-y divide-border">
            {g.rows.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-2.5">
                <span className="min-w-0 flex-1 basis-32">
                  <span className="block font-medium">{r.name}</span>
                  <span className="block text-sm tabular-nums text-muted">{r.note}</span>
                </span>
                <ResetButton what={r.name} onReset={r.reset} />
              </li>
            ))}
          </ul>
        </div>
      ))}
      {any && (
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 px-5">
          <p className="min-w-0 flex-1 basis-32 text-muted">Or clear everything, bookmarks too.</p>
          <ResetButton
            what="all progress"
            label="Reset all"
            onReset={() => {
              resetProgress();
              resetBank();
            }}
          />
        </div>
      )}
    </section>
  );
}
