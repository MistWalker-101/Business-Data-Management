"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/Icon";
import { setTurn, type Side } from "@/components/Swipe";
import { btn, btnPrimary } from "@/components/ui";
import { LETTERS, bankIndex, grade, useBank, type Bank, type Unit } from "@/lib/bank";
import { paperName, readFilter, titleOf } from "@/lib/bank-filter";
import { clearAnswer, recordAnswer, setListView, useBankProgress, type BankProgress } from "@/lib/bank-progress";
import { bankHref, type BankFilter } from "@/lib/routes";
import Area from "./Area";
import { Bar, Feedback, Html, Loading, NumberStrip, Options, QuestionHead, SharedNote, Zoomable, useQuestionKeys } from "./Parts";

function choose(bank: Bank, f: BankFilter, mine: BankProgress): Unit[] {
  const words = (f.find ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  const concepts = f.concept?.split("|");
  const list = bank.units.filter(
    (u) =>
      (!f.week || u.week.no === f.week) &&
      (!f.paper || u.s === f.paper) &&
      (!concepts || u.c.some((c) => concepts.includes(c))) &&
      (f.view !== "mistakes" || mine.missed[u.k]) &&
      (f.view !== "bookmarks" || mine.saved[u.k]) &&
      words.every((w) => u.text.includes(w)),
  );
  // One paper on its own reads in the order it was printed.
  return f.paper && !f.week ? list.sort((a, b) => a.p - b.p) : list;
}

const EMPTY_TEXT: Record<string, [string, string]> = {
  mistakes: ["No mistakes right now", "A question you get wrong comes here on its own, and leaves once you answer it right."],
  bookmarks: ["Nothing saved yet", "Press the bookmark on any question to keep it here for revision."],
  other: ["No questions match", "Try another week in the side column, or another paper at the top."],
};

/** Which questions of the set use a case, counted from 1. */
const usedBy = (set: Unit[], sh: string) => set.flatMap((u, i) => (u.sh === sh ? [i + 1] : []));

/** What the button past either end of a week says. */
const shortName = (w: (typeof bankIndex.weeks)[number]) => (w.label.startsWith("Week") ? `W${w.no}` : w.label);

function Runner({ bank, filter }: { bank: Bank; filter: BankFilter }) {
  const mine = useBankProgress();
  // The set is fixed when it opens, so a mistake does not vanish the moment it is put right.
  const [set] = useState(() => choose(bank, filter, mine));
  const [draft, setDraft] = useState<Record<string, string[]>>({});
  // The address holds the place, so the side column can follow it and a reload comes back to it.
  const at = Math.max(0, set.findIndex((u) => (filter.q ? u.k === filter.q : u.t === filter.topic)));
  const u: Unit | undefined = set[at];

  const pick = (q: Unit, p: string[]) => setDraft((d) => ({ ...d, [q.k]: p }));
  const check = (q: Unit) => draft[q.k]?.length && recordAnswer(q.k, grade(q, draft[q.k]), draft[q.k]);
  const again = (q: Unit) => {
    clearAnswer(q.k);
    pick(q, []);
  };
  const go = (i: number) => {
    if (i < 0 || i >= set.length || i === at) return;
    setTurn(i > at ? 1 : -1);
    window.history.replaceState(null, "", bankHref({ ...filter, topic: undefined, q: set[i].k }));
    if (mine.list) document.getElementById(`q-${set[i].k}`)?.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  };
  useQuestionKeys({
    prev: () => go(at - 1),
    next: () => go(at + 1),
    pick: (l) => {
      if (!u || mine.list || mine.done[u.k] || LETTERS.indexOf(l) >= u.o.length) return;
      const now = draft[u.k] ?? [];
      pick(u, u.x ? (now.includes(l) ? now.filter((x) => x !== l) : [...now, l].sort()) : [l]);
    },
  });

  const paper = paperName(filter.paper);
  const title = (
    <h1 className="sr-only">
      {titleOf(filter)}
      {paper && `, ${paper}`}
    </h1>
  );

  if (!u) {
    const [head, text] = EMPTY_TEXT[filter.view ?? "other"];
    return (
      <div className="px-6 py-20 text-center">
        {title}
        <h2 className="text-xl font-semibold">{head}</h2>
        <p className="mt-1 text-muted">{text}</p>
        <Link href={filter.paper ? bankHref({ ...filter, paper: undefined, q: undefined }) : bankHref()} className={`${btn} mt-5`}>
          {filter.paper ? "Show every paper" : "Show all questions"}
        </Link>
      </div>
    );
  }

  const top = (
    <div className="flex items-center">
      {title}
      <NumberStrip
        pills={set.map((q, i) => ({ id: q.k, state: mine.done[q.k]?.v ?? "blank", gap: i > 0 && (q.t !== set[i - 1].t || q.sh !== set[i - 1].sh) && !(filter.paper && !filter.week) }))}
        at={at}
        onGo={go}
      />
      {/* The same height and roundness as the numbers, behind a line, so it reads as the end of the row. */}
      <div className="flex shrink-0 items-center self-stretch border-l border-border px-2 sm:px-4">
        <button
          type="button"
          onClick={() => setListView(!mine.list)}
          title={mine.list ? "Show one question at a time" : "Show all questions in a list"}
          aria-label={mine.list ? "One by one" : "List view"}
          className="flex h-9 min-w-9 items-center justify-center gap-2 rounded-full px-2 text-sm font-medium text-muted transition-colors hover:bg-accent/12 hover:text-accent sm:px-3"
        >
          <Icon name={mine.list ? "pager" : "stack"} />
          <span className="max-sm:hidden">{mine.list ? "One by one" : "List view"}</span>
        </button>
      </div>
    </div>
  );
  const buttons = (q: Unit) =>
    mine.done[q.k] ? (
      <button type="button" onClick={() => again(q)} className={btn}>
        <Icon name="retry" className="size-4" /> Try again
      </button>
    ) : (
      <>
        <button type="button" disabled={!draft[q.k]?.length} onClick={() => check(q)} className={btnPrimary}>
          Check answer
        </button>
        <button type="button" onClick={() => recordAnswer(q.k, "shown", [])} className={btn}>
          Show answer
        </button>
      </>
    );

  if (mine.list) {
    return (
      <Zoomable>
        <div className="sheet-top sticky top-[var(--header-h)] z-[9] border-b border-border bg-panel">{top}</div>
        <ol className="mx-auto max-w-[54rem] space-y-6 px-4 py-6 sm:px-6">
          {set.map((q, i) => {
            const opens = q.sh && set[i - 1]?.sh !== q.sh;
            return (
              <li key={q.k} id={`q-${q.k}`} className="scroll-mt-32 [contain-intrinsic-size:auto_36rem] [content-visibility:auto]">
                {q.sh && opens && (
                  <section aria-label="Shared information" className="mb-6 rounded-xl border border-border bg-panel p-5">
                    <SharedNote used={usedBy(set, q.sh)} />
                    <Html html={bank.shared[q.sh]} />
                  </section>
                )}
                <article aria-label={`Question ${i + 1}`} className="rounded-xl border border-border bg-panel p-5">
                  <QuestionHead u={q} n={i + 1} of={set.length} />
                  <Html html={q.b} className="mb-5 text-lg" />
                  <Options u={q} picked={draft[q.k] ?? []} answer={mine.done[q.k]} onPick={(p) => pick(q, p)} />
                  <div className="mt-4 flex flex-wrap gap-3">{buttons(q)}</div>
                  {mine.done[q.k] && <Feedback u={q} answer={mine.done[q.k]} bank={bank} />}
                </article>
              </li>
            );
          })}
        </ol>
      </Zoomable>
    );
  }

  const answer = mine.done[u.k];
  // Past either end of a week is the week beside it.
  const w = filter.week && !filter.paper && !filter.view && !filter.find && !filter.concept ? bankIndex.weeks.findIndex((x) => x.no === filter.week) : -1;
  const before = w > 0 ? bankIndex.weeks[w - 1] : undefined;
  const after = w >= 0 ? bankIndex.weeks[w + 1] : undefined;
  const side = (i: number): Side | undefined => (set[i] ? { label: `Question ${i + 1}`, go: () => go(i) } : undefined);

  return (
    <Area
      id={u.k}
      top={top}
      shared={u.sh ? { id: u.sh, html: bank.shared[u.sh], used: usedBy(set, u.sh) } : undefined}
      question={
        <>
          <QuestionHead u={u} n={at + 1} of={set.length} />
          <Html html={u.b} className="text-lg" />
        </>
      }
      options={
        <>
          <Options u={u} picked={draft[u.k] ?? []} answer={answer} onPick={(p) => pick(u, p)} />
          {answer && <Feedback u={u} answer={answer} bank={bank} />}
        </>
      }
      prev={side(at - 1)}
      next={side(at + 1)}
      bar={
        <Bar>
          {at === 0 && before ? (
            <Link href={bankHref({ week: before.no })} aria-label={`Previous week, ${before.name}`} className={btn}>
              <Icon name="left" className="size-4" /> {shortName(before)}
            </Link>
          ) : (
            <button type="button" disabled={at === 0} onClick={() => go(at - 1)} className={btn}>
              <Icon name="left" className="size-4" /> <span className="max-sm:sr-only">Previous</span>
            </button>
          )}
          <div className="flex gap-1.5 sm:gap-3">{buttons(u)}</div>
          {at === set.length - 1 && after ? (
            <Link href={bankHref({ week: after.no })} aria-label={`Next week, ${after.name}`} className={answer ? btnPrimary : btn}>
              {shortName(after)} <Icon name="right" className="size-4" />
            </Link>
          ) : (
            <button type="button" disabled={at === set.length - 1} onClick={() => go(at + 1)} className={answer ? btnPrimary : btn}>
              <span className="max-sm:sr-only">Next</span> <Icon name="right" className="size-4" />
            </button>
          )}
        </Bar>
      }
    />
  );
}

export default function Practice() {
  const filter = readFilter(useSearchParams());
  const bank = useBank();
  if (!bank) return <Loading />;
  // Another week, paper or search is a new set. Another question of the same set is not.
  const { week, paper, view, concept, find } = filter;
  return <Runner key={JSON.stringify([week, paper, view, concept, find])} bank={bank} filter={filter} />;
}
