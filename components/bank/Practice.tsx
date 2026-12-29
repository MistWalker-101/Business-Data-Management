"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import Cover from "@/components/Cover";
import Icon from "@/components/Icon";
import { setTurn, type Side } from "@/components/Swipe";
import { btn, btnPrimary, btnSubmit, page } from "@/components/ui";
import { LETTERS, bankIndex, earned, grade, useBank, type Bank, type Unit } from "@/lib/bank";
import { paperName, readFilter, titleOf } from "@/lib/bank-filter";
import { clearAnswer, opened, recordAnswer, setDraft, setListView, updateBank, useBankProgress, type BankProgress } from "@/lib/bank-progress";
import { bankHref, type BankFilter } from "@/lib/routes";
import Area from "./Area";
import { Bar, Feedback, Html, Loading, NumberStrip, Options, QuestionHead, SharedNote, Zoomable, useQuestionKeys } from "./Parts";
import Scorecard, { AskSubmit } from "./Scorecard";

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

type Card = { answers: Record<string, string[]>; shown: string[]; score: number; total: number; q?: string; topic?: string };

/** Only a week or a paper is handed in as a whole. All questions, mistakes, bookmarks and searches are checked one by one. */
const canSubmit = (f: BankFilter) => !!(f.week || f.paper) && !f.view && !f.find && !f.concept;

/**
 * Mark everything that was picked, keep the score, and give back what the scorecard needs. Every question of the set is
 * then closed again, so opening it later does not give its answer away.
 */
function submitSet(set: Unit[], f: BankFilter, name: string): Card {
  const card: Card = { answers: {}, shown: [], score: 0, total: set.reduce((n, u) => n + u.m, 0) };
  updateBank((p) => {
    const done = { ...p.done };
    const missed = { ...p.missed };
    const draft = { ...p.draft };
    for (const u of set) {
      const checked = opened(p, u.k);
      const picked = draft[u.k];
      if (checked) {
        if (checked.v === "shown") card.shown.push(u.k);
        else card.answers[u.k] = checked.p;
        done[u.k] = { ...checked, sealed: true };
      } else if (picked?.length) {
        const v = grade(u, picked);
        card.answers[u.k] = picked;
        done[u.k] = { v, p: picked, sealed: true };
        if (v === "right") delete missed[u.k];
        else missed[u.k] = true;
      }
      delete draft[u.k];
      card.score += earned(u, card.answers[u.k]);
    }
    const sets = { ...p.sets, [bankHref({ week: f.week, paper: f.paper })]: { at: Date.now(), name, score: card.score, total: card.total } };
    return { ...p, done, missed, draft, sets };
  });
  return card;
}

function Runner({ bank, filter }: { bank: Bank; filter: BankFilter }) {
  const mine = useBankProgress();
  // The set is fixed when it opens, so a mistake does not vanish the moment it is put right.
  const [set] = useState(() => choose(bank, filter, mine));
  const { draft } = mine;
  const whole = canSubmit(filter);
  const [asking, setAsking] = useState(false);
  // The scorecard, until another question or topic is opened.
  const [card, setCard] = useState<Card | null>(null);
  useLayoutEffect(() => {
    if (card) window.scrollTo({ top: 0, behavior: "instant" });
  }, [card]);
  // The address holds the place, so the side column can follow it and a reload comes back to it.
  const at = Math.max(0, set.findIndex((u) => (filter.q ? u.k === filter.q : u.t === filter.topic)));
  const u: Unit | undefined = set[at];

  const pick = (q: Unit, p: string[]) => setDraft(q.k, p);
  const check = (q: Unit) => draft[q.k]?.length && recordAnswer(q.k, grade(q, draft[q.k]), draft[q.k]);
  const seen = (q: Unit) => opened(mine, q.k);
  const again = (q: Unit) => clearAnswer(q.k);
  const answered = set.filter((q) => (seen(q) ? seen(q)!.v !== "shown" : draft[q.k]?.length)).length;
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
      if (!u || mine.list || seen(u) || LETTERS.indexOf(l) >= u.o.length) return;
      const now = draft[u.k] ?? [];
      pick(u, u.x ? (now.includes(l) ? now.filter((x) => x !== l) : [...now, l].sort()) : [l]);
    },
  });

  const paper = paperName(filter.paper);
  const name = filter.paper && !filter.week ? paper! : `${titleOf(filter)}${paper ? `, ${paper}` : ""}`;
  const title = <h1 className="sr-only">{name}</h1>;

  const submit = () => {
    setAsking(false);
    setCard({ ...submitSet(set, filter, name), q: filter.q, topic: filter.topic });
  };
  const restart = () => {
    setCard(null);
    go(0);
  };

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

  // Past either end of a week is the week beside it.
  const w = filter.week && !filter.paper && !filter.view && !filter.find && !filter.concept ? bankIndex.weeks.findIndex((x) => x.no === filter.week) : -1;
  const before = w > 0 ? bankIndex.weeks[w - 1] : undefined;
  const after = w >= 0 ? bankIndex.weeks[w + 1] : undefined;

  if (card && card.q === filter.q && card.topic === filter.topic) {
    return (
      <>
        <Cover>
          <h1 className="font-display text-4xl sm:text-5xl">{name}</h1>
        </Cover>
        <div className={`${page} py-10`}>
          <Scorecard label="Your score" units={set} answers={card.answers} shown={card.shown} score={card.score} total={card.total} onLeave={() => setCard(null)}>
            <button type="button" onClick={restart} className={btn}>
              Start again
            </button>
            {after && (
              <Link href={bankHref({ week: after.no })} className={btnPrimary}>
                Next: {after.label}
              </Link>
            )}
          </Scorecard>
        </div>
      </>
    );
  }

  const top = (
    <>
    <div className="flex items-center">
      {title}
      <NumberStrip
        pills={set.map((q, i) => ({ id: q.k, state: seen(q)?.v ?? (draft[q.k]?.length ? "answered" : "blank"), saved: !!mine.saved[q.k], gap: i > 0 && (q.t !== set[i - 1].t || q.sh !== set[i - 1].sh) && !(filter.paper && !filter.week) }))}
        at={at}
        onGo={go}
      />
      {/* The same height as the numbers, behind a line, so it reads as the end of the row. */}
      <div className="flex shrink-0 items-center gap-2 self-stretch border-l border-border px-2 sm:gap-3 sm:px-4">
        {/* A phone has room for one: the layout it would change to. */}
        <div role="group" aria-label="Layout" className="flex h-9 overflow-hidden rounded-xl border border-border">
          {([[false, "columns", "One question at a time"], [true, "rows", "All questions in a list"]] as const).map(([list, icon, label]) => {
            const on = mine.list === list;
            return (
              <button
                key={icon}
                type="button"
                aria-pressed={on}
                aria-label={label}
                title={label}
                onClick={() => setListView(list)}
                className={`grid w-10 place-items-center transition-colors ${on ? "bg-foreground/10 max-sm:hidden" : "text-muted hover:bg-hover hover:text-foreground"}`}
              >
                <Icon name={icon} />
              </button>
            );
          })}
        </div>
        {whole && (
          <button type="button" onClick={() => setAsking(true)} title="Submit every question here and see your score" className={btnSubmit}>
            Submit
          </button>
        )}
      </div>
    </div>
    {asking && <AskSubmit what="all your answers" answered={answered} of={set.length} onCancel={() => setAsking(false)} onSubmit={submit} />}
    </>
  );
  const buttons = (q: Unit) =>
    seen(q) ? (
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
                  <Options u={q} picked={draft[q.k] ?? []} answer={seen(q)} onPick={(p) => pick(q, p)} />
                  <div className="mt-4 flex flex-wrap gap-3">{buttons(q)}</div>
                  {seen(q) && <Feedback u={q} answer={seen(q)!} bank={bank} className="mt-5" />}
                </article>
              </li>
            );
          })}
        </ol>
        {whole && (
        <p className="pb-8 text-center">
          <button
            type="button"
            onClick={() => setAsking(true)}
            className={btnSubmit}
          >
            Submit all answers
          </button>
        </p>
        )}
      </Zoomable>
    );
  }

  const answer = seen(u);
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
      options={<Options u={u} picked={draft[u.k] ?? []} answer={answer} onPick={(p) => pick(u, p)} />}
      feedback={answer && <Feedback u={u} answer={answer} bank={bank} />}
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
          {whole && at === set.length - 1 ? (
            <button type="button" onClick={() => setAsking(true)} className={btnSubmit}>
              Submit all
            </button>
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
