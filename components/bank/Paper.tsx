"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Cover from "@/components/Cover";
import Icon from "@/components/Icon";
import { setTurn } from "@/components/Swipe";
import { btn, btnPrimary, btnSubmit, page, panel } from "@/components/ui";
import { LETTERS, bankIndex, earned, grade, tidy, useBank, type Bank, type BankPaper } from "@/lib/bank";
import { setRun, updateBank, useBankProgress, type PaperResult, type PaperRun } from "@/lib/bank-progress";
import { bankHref } from "@/lib/routes";
import Area from "./Area";
import { Bar, Html, Loading, NumberStrip, Options, QuestionHead, useQuestionKeys } from "./Parts";
import Scorecard, { AskSubmit, clock } from "./Scorecard";

const MINUTES = [45, 60, 90, 120, 180, 0];
const patchRun = (fn: (r: PaperRun) => PaperRun) => updateBank((p) => (p.run ? { ...p, run: fn(p.run) } : p));

/** Mark the paper, file each answer in the question bank, and clear the run. */
function submitRun(bank: Bank, seconds: number, timeUp: boolean) {
  updateBank((p) => {
    const run = p.run;
    if (!run) return p;
    const units = run.units.map((k) => bank.byId.get(k)!);
    const done = { ...p.done };
    const missed = { ...p.missed };
    const draft = { ...p.draft };
    let score = 0;
    for (const u of units) {
      delete draft[u.k];
      const picked = run.answers[u.k] ?? [];
      score += earned(u, picked);
      if (!picked.length) {
        delete done[u.k];
        continue;
      }
      const v = grade(u, picked);
      done[u.k] = { v, p: picked, sealed: true };
      if (v === "right") delete missed[u.k];
      else missed[u.k] = true;
    }
    const result: PaperResult = {
      at: Date.now(),
      part: run.part,
      units: run.units,
      answers: run.answers,
      score,
      total: units.reduce((n, u) => n + u.m, 0),
      seconds: Math.round(seconds),
      timeUp,
    };
    return { ...p, done, missed, draft, results: { ...p.results, [run.paper]: result }, run: null };
  });
}

function Setup({ paper, bank, other }: { paper: BankPaper; bank: Bank; other?: string }) {
  const [part, setPart] = useState(paper.parts.length > 1 ? paper.parts[0].id : "all");
  const [minutes, setMinutes] = useState(paper.marks <= 25 ? 45 : 90);
  const choices = [
    ...(paper.parts.length > 1 ? paper.parts.map((p, i) => ({ id: p.id, label: `Exam length, set ${i + 1}`, count: p.count, marks: p.marks })) : []),
    { id: "all", label: "Everything", count: paper.count, marks: paper.marks },
  ];
  const start = () => {
    const units = bank.units.filter((u) => u.s === paper.id && (part === "all" || u.pd === part)).sort((a, b) => a.p - b.p);
    setRun({ paper: paper.id, part, units: units.map((u) => u.k), minutes, used: 0, at: 0, answers: {}, flagged: [] });
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const chip = (on: boolean) => `rounded-lg border px-4 py-2 text-left ${on ? "border-accent bg-accent/10 font-semibold ring-1 ring-accent" : "border-border transition-colors hover:bg-hover/50"}`;
  return (
    <section aria-label="Start this paper" className={`${panel} max-w-3xl space-y-6 p-6`}>
      {choices.length > 1 && (
        <fieldset>
          <legend className="mb-2 font-semibold">Questions</legend>
          <div className="flex flex-wrap gap-2.5">
            {choices.map((c) => (
              <button key={c.id} type="button" aria-pressed={part === c.id} onClick={() => setPart(c.id)} className={chip(part === c.id)}>
                {c.label}
                <span className="block text-sm font-normal text-muted">
                  {c.count} questions, {tidy(c.marks)} marks
                </span>
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend className="mb-2 font-semibold">Time</legend>
        <div className="flex flex-wrap gap-2.5">
          {MINUTES.map((m) => (
            <button key={m} type="button" aria-pressed={minutes === m} onClick={() => setMinutes(m)} className={chip(minutes === m)}>
              {m ? `${m} min` : "No limit"}
            </button>
          ))}
        </div>
      </fieldset>
      {other && <p className="rounded-lg bg-thread/20 px-4 py-3">You have an unfinished paper: {other}. Starting this one replaces it.</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={start} className={btnPrimary}>
          Start paper
        </button>
        <Link href={bankHref({ paper: paper.id })} className={btn}>
          Practise without the clock
        </Link>
      </div>
      <p className="text-muted">When you submit you see your score, not the answers. If you leave midway the clock stops, and you can continue later.</p>
    </section>
  );
}

function Running({ run, bank, name }: { run: PaperRun; bank: Bank; name: string }) {
  const [used, setUsed] = useState(run.used);
  const [asking, setAsking] = useState(false);
  const usedRef = useRef(run.used);
  const limit = run.minutes * 60;

  const submit = useCallback(
    (timeUp: boolean) => {
      submitRun(bank, usedRef.current, timeUp);
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    [bank],
  );
  useEffect(() => {
    let last = Date.now();
    let ticks = 0;
    const keep = () => patchRun((r) => ({ ...r, used: usedRef.current }));
    const id = window.setInterval(() => {
      const now = Date.now();
      usedRef.current += (now - last) / 1000;
      last = now;
      if (limit && usedRef.current >= limit) {
        usedRef.current = limit;
        submit(true);
        return;
      }
      setUsed(usedRef.current);
      if (++ticks % 5 === 0) keep();
    }, 1000);
    window.addEventListener("pagehide", keep);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("pagehide", keep);
      keep();
    };
  }, [limit, submit]);

  const at = run.at;
  const u = bank.byId.get(run.units[at])!;
  const picked = run.answers[u.k] ?? [];
  const flagged = run.flagged.includes(u.k);
  const answered = run.units.filter((k) => run.answers[k]?.length).length;
  const go = (i: number) => {
    if (i < 0 || i >= run.units.length || i === at) return;
    setTurn(i > at ? 1 : -1);
    patchRun((r) => ({ ...r, at: i }));
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const pick = (p: string[]) => patchRun((r) => ({ ...r, answers: { ...r.answers, [u.k]: p } }));
  useQuestionKeys({
    prev: () => go(at - 1),
    next: () => go(at + 1),
    pick: (l) => LETTERS.indexOf(l) < u.o.length && pick(u.x ? (picked.includes(l) ? picked.filter((x) => x !== l) : [...picked, l].sort()) : [l]),
  });

  const sharing = run.units.flatMap((k, i) => (u.sh && bank.byId.get(k)!.sh === u.sh ? [i + 1] : []));
  const remaining = limit ? limit - used : used;
  return (
    <Area
      id={u.k}
      shared={u.sh ? { id: u.sh, html: bank.shared[u.sh], used: sharing } : undefined}
      question={
        <>
          <QuestionHead u={u} n={at + 1} of={run.units.length} exam />
          <Html html={u.b} className="text-lg" />
        </>
      }
      options={<Options u={u} picked={picked} onPick={pick} />}
      prev={at > 0 ? { label: `Question ${at}`, go: () => go(at - 1) } : undefined}
      next={at < run.units.length - 1 ? { label: `Question ${at + 2}`, go: () => go(at + 1) } : undefined}
      top={
        <>
        <div className="flex items-center gap-3 px-4 pt-3 sm:px-6">
          <h1 className="mr-auto text-lg font-semibold">{name}</h1>
          <span role="timer" title={limit ? "Time left" : "Time used"} className={`flex items-center gap-2 text-lg font-semibold tabular-nums ${limit && remaining <= 300 ? "text-love" : ""}`}>
            <Icon name="clock" /> {clock(remaining)}
          </span>
          <button type="button" onClick={() => setAsking(true)} className={btnSubmit}>
            Submit paper
          </button>
        </div>
        {asking && (
          <AskSubmit
            what="this paper"
            answered={answered}
            of={run.units.length}
            note={run.flagged.length > 0 ? `, ${run.flagged.length} marked for review` : ""}
            onCancel={() => setAsking(false)}
            onSubmit={() => submit(false)}
          />
        )}
        <NumberStrip pills={run.units.map((k) => ({ id: k, state: run.answers[k]?.length ? "answered" : "blank", flag: run.flagged.includes(k) }))} at={at} onGo={go} />
        </>
      }
      bar={
      <Bar>
        <button type="button" disabled={at === 0} onClick={() => go(at - 1)} className={btn}>
          <Icon name="left" className="size-4" /> <span className="max-sm:sr-only">Previous</span>
        </button>
        <div className="flex gap-2 sm:gap-3">
          <button
            type="button"
            aria-pressed={flagged}
            onClick={() => patchRun((r) => ({ ...r, flagged: flagged ? r.flagged.filter((k) => k !== u.k) : [...r.flagged, u.k] }))}
            className={`${btn} ${flagged ? "border-thread bg-thread/25" : ""}`}
          >
            <Icon name="flag" className="size-4" /> {flagged ? "Marked" : "Mark for review"}
          </button>
          <button type="button" disabled={!picked.length} onClick={() => pick([])} className={btn}>
            Clear
          </button>
        </div>
        {at === run.units.length - 1 ? (
          <button type="button" onClick={() => setAsking(true)} className={btnSubmit}>
            Submit
          </button>
        ) : (
          <button type="button" onClick={() => go(at + 1)} className={btnPrimary}>
            <span className="max-sm:sr-only">Next</span> <Icon name="right" className="size-4" />
          </button>
        )}
      </Bar>
      }
    />
  );
}

function Result({ r, bank }: { r: PaperResult; bank: Bank }) {
  const units = r.units.map((k) => bank.byId.get(k)!);
  return (
    <Scorecard
      label={r.timeUp ? "Submitted when time ran out" : "Your last score"}
      units={units}
      answers={r.answers}
      score={r.score}
      total={r.total}
      seconds={r.seconds}
    >
      <a href="#again" className={btn}>
        Start again
      </a>
    </Scorecard>
  );
}

/** One paper: choose a length and time, take it, see the result. An unfinished paper picks up where it stopped. */
export default function Paper({ id }: { id: string }) {
  const paper = bankIndex.papers.find((p) => p.id === id)!;
  const bank = useBank();
  const { run, results } = useBankProgress();
  if (!bank) return <Loading />;
  if (run?.paper === id) return <Running run={run} bank={bank} name={paper.name} />;
  const result = results[id];
  return (
    <>
      <Cover>
        <h1 className="font-display text-4xl sm:text-5xl">{paper.name}</h1>
        <p className="mt-3 text-lg">
          {paper.count} questions, {tidy(paper.marks)} marks
          {paper.kind === "paper" ? ", from the End Term exam" : paper.kind === "mock" ? ", a full practice paper" : ", short questions from every week"}
        </p>
      </Cover>
      <div className={`${page} space-y-10 py-10`}>
      {result && <Result r={result} bank={bank} />}
      <div className="space-y-4">
        {result && <h2 id="again" className="scroll-mt-20 font-display text-2xl">Take it again</h2>}
        <Setup paper={paper} bank={bank} other={run ? bankIndex.papers.find((p) => p.id === run.paper)?.name : undefined} />
      </div>
      </div>
    </>
  );
}
