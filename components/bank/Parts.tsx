"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { btn } from "@/components/ui";
import { LETTERS, loadBank, plain, tidy, useBankFailed, type Bank, type Unit, type Verdict } from "@/lib/bank";
import { toggleSaved, useBankProgress, type Answer } from "@/lib/bank-progress";
import { bankHref } from "@/lib/routes";

export const VERDICT: Record<Answer["v"] | "blank", { icon: IconName | null; word: string; tone: string }> = {
  right: { icon: "check", word: "Correct", tone: "border-good bg-good/12 text-good" },
  wrong: { icon: "cross", word: "Incorrect", tone: "border-love bg-love/12 text-love" },
  part: { icon: "part", word: "Partly correct", tone: "border-cafe bg-cafe/12 text-cafe" },
  shown: { icon: "eye", word: "Answer shown", tone: "border-border bg-border/50 text-muted" },
  blank: { icon: null, word: "Not answered", tone: "border-border text-muted" },
};

/** Question text. The HTML comes from our own bank.json and was checked by scripts/import-bank.mjs. */
export function Html({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`qt ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
const Inline = ({ html }: { html: string }) => <span className="qt min-w-0 flex-1" dangerouslySetInnerHTML={{ __html: html }} />;

export function Loading() {
  const failed = useBankFailed();
  return failed ? (
    <div className="px-6 py-20 text-center">
      <h2 className="text-xl font-semibold">The questions did not load</h2>
      <p className="mt-1 text-muted">Check your connection, then try again.</p>
      <button type="button" onClick={loadBank} className={`${btn} mt-4`}>
        Try again
      </button>
    </div>
  ) : (
    <p className="px-6 py-20 text-center text-muted">Loading questions…</p>
  );
}

/** Wrap question text in this: pressing a picture opens it large. */
export function Zoomable({ children, className }: { children: React.ReactNode; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [pic, setPic] = useState<{ src: string; alt: string } | null>(null);
  useEffect(() => {
    if (pic) dialog.current?.showModal();
  }, [pic]);
  return (
    <div
      className={className}
      onClick={(e) => {
        const el = e.target;
        if (el instanceof HTMLImageElement && el.closest(".qt")) setPic({ src: el.src, alt: el.alt });
      }}
    >
      {children}
      <dialog
        ref={dialog}
        aria-label="Picture"
        onClose={() => setPic(null)}
        onClick={() => dialog.current?.close()}
        className="m-auto max-h-[92vh] max-w-[94vw] cursor-zoom-out rounded-xl bg-white p-3 backdrop:bg-black/70"
      >
        {/* A static export has no image server, and these files are already small. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {pic && <img src={pic.src} alt={pic.alt} className="h-auto max-h-[86vh] w-[min(68rem,90vw)] object-contain" />}
        <button type="button" className="sr-only">
          Close picture
        </button>
      </dialog>
    </div>
  );
}

/** "Question 4", where it is from, its marks and the bookmark. */
export function QuestionHead({ u, n, of, exam = false }: { u: Unit; n: number; of?: number; exam?: boolean }) {
  const saved = !!useBankProgress().saved[u.k];
  return (
    <div className="mb-3 flex items-center gap-3">
      <h2 className="text-lg font-semibold">
        Question {n}
        {of && <span className="font-normal text-muted"> / {of}</span>}
      </h2>
      {!exam && <span className="text-muted">{u.paperName}</span>}
      <span className="ml-auto text-muted">
        {tidy(u.m)} {u.m === 1 ? "mark" : "marks"}
      </span>
      {!exam && (
        <button
          type="button"
          onClick={() => toggleSaved(u.k)}
          aria-pressed={saved}
          aria-label="Bookmark this question"
          title={saved ? "Remove bookmark" : "Bookmark"}
          className={`-mr-2 grid size-9 place-items-center rounded-lg transition-colors hover:bg-accent/12 hover:text-accent ${saved ? "text-cover dark:text-thread [&_path]:fill-thread" : "text-muted"}`}
        >
          <Icon name="bookmark" />
        </button>
      )}
    </div>
  );
}

/** The line over a case text: which questions use it, such as "Questions 1 to 3, 7". */
export function SharedNote({ used }: { used: number[] }) {
  const runs: [number, number][] = [];
  for (const n of used) {
    const last = runs[runs.length - 1];
    if (last && last[1] === n - 1) last[1] = n;
    else runs.push([n, n]);
  }
  const text = runs.map(([a, b]) => (a === b ? `${a}` : b === a + 1 ? `${a}, ${b}` : `${a} to ${b}`)).join(", ");
  return (
    <p className="mb-4 rounded-lg bg-background px-3.5 py-2 text-muted">
      Shared information for{" "}
      <b className="font-semibold text-foreground">
        {used.length === 1 ? "Question" : "Questions"} {text}
      </b>
    </p>
  );
}

/** The options. Once `answer` is given the right and wrong ones are marked and nothing can be pressed. */
export function Options({ u, picked, answer, onPick }: { u: Unit; picked: string[]; answer?: Answer; onPick: (picked: string[]) => void }) {
  const many = !!u.x;
  const chosen = answer ? answer.p : picked;
  return (
    <div>
      {!answer && <p className="mb-2 text-muted">{many ? "Select all that are correct" : "Select one"}</p>}
      <div role={many ? "group" : "radiogroup"} aria-label="Options" className="space-y-2.5">
        {u.o.map((o, i) => {
          const l = LETTERS[i];
          const on = chosen.includes(l);
          const right = !!answer && u.r.includes(l);
          const wrong = !!answer && on && !right;
          return (
            <button
              key={l}
              type="button"
              role={many ? "checkbox" : "radio"}
              aria-checked={on}
              disabled={!!answer}
              onClick={() => onPick(many ? (on ? picked.filter((x) => x !== l) : [...picked, l].sort()) : [l])}
              className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                right
                  ? "border-good bg-good/10"
                  : wrong
                    ? "border-love bg-love/10"
                    : on
                      ? "border-accent bg-accent/10 ring-1 ring-accent"
                      : answer
                        ? "border-border"
                        : "border-border bg-panel hover:border-accent hover:bg-accent/8"
              }`}
            >
              <span
                className={`grid size-6 shrink-0 place-items-center text-sm font-semibold ${many ? "rounded-md" : "rounded-full"} ${
                  right ? "bg-good text-panel" : wrong ? "bg-love text-panel" : on ? "bg-accent text-panel" : "border border-border text-muted"
                }`}
              >
                {right ? <Icon name="check" className="size-4" /> : wrong ? <Icon name="cross" className="size-4" /> : l}
              </span>
              <Inline html={o} />
              {(right || wrong) && (
                <span className={`shrink-0 text-sm font-medium ${right ? "text-good" : "text-love"}`}>{right ? (on ? "Correct" : "Right answer") : "Your answer"}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** The verdict, the worked answer, and where to go for more of the same. */
export function Feedback({ u, answer, bank }: { u: Unit; answer: Answer; bank: Bank }) {
  const v = VERDICT[answer.v];
  const more = u.c.filter((c) => (bank.concepts.get(c) ?? 0) > 1);
  return (
    <section aria-label="Explanation" className="mt-5 overflow-hidden rounded-xl border border-border bg-panel">
      <p role="status" className={`flex items-center gap-2 border-b px-4 py-2.5 font-semibold ${v.tone}`}>
        {v.icon && <Icon name={v.icon} />}
        {v.word}
        {answer.v !== "shown" && (
          <span className="ml-auto font-medium">
            {answer.v === "part" ? `${answer.p.length} of ${u.r.length} right options` : `${answer.v === "right" ? tidy(u.m) : 0} / ${tidy(u.m)}`}
          </span>
        )}
      </p>
      <div className="space-y-3 px-4 py-4">
        <h3 className="text-lg font-semibold leading-snug">{u.ti}</h3>
        <p>
          Answer: <b>{[...u.r].join(", ")}</b>
          {u.r.length === 1 && <> {plain(u.o[LETTERS.indexOf(u.r)])}</>}
        </p>
        <Html html={u.w} />
        {u.nt && (
          <p className="rounded-lg bg-thread/20 px-3.5 py-2.5 leading-relaxed">
            <b>Dhyan do.</b> <span dangerouslySetInnerHTML={{ __html: u.nt }} />
          </p>
        )}
        {(more.length > 0 || u.sim.length > 0) && (
          <div className="space-y-2 border-t border-border pt-3">
            {more.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {more.map((c) => (
                  <Link key={c} href={bankHref({ concept: c })} className="rounded-full border border-border px-3 py-1 text-sm transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent">
                    {c}, {bank.concepts.get(c)} questions
                  </Link>
                ))}
              </div>
            )}
            {u.sim.map((k) => {
              const s = bank.byId.get(k)!;
              return (
                <Link key={k} href={bankHref({ topic: s.t, q: k })} className="flex items-start gap-2 text-accent hover:underline">
                  <Icon name="right" className="mt-1 size-4" />
                  <span>
                    Similar question, {s.paperName}: <span className="text-muted">{plain(s.b).slice(0, 90)}…</span>
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

/** `gap` starts a new group: the next topic, or the next case. */
export type Pill = { id: string; state: Verdict | "shown" | "answered" | "blank"; flag?: boolean; gap?: boolean };
/** The row of question numbers. Scrolls sideways and keeps the current one in view. */
export function NumberStrip({ pills, at, onGo }: { pills: Pill[]; at: number; onGo: (i: number) => void }) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = row.current;
    if (!box) return;
    const centre = () => {
      const el = box.children[at] as HTMLElement | undefined;
      if (el) box.scrollLeft = el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2;
    };
    centre();
    const watch = new ResizeObserver(centre);
    watch.observe(box);
    return () => watch.disconnect();
  }, [at]);
  // The row has no scrollbar, so an ordinary mouse wheel moves it sideways until it reaches an end.
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      const before = el.scrollLeft;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) el.scrollLeft += e.deltaY;
      if (el.scrollLeft !== before) e.preventDefault();
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  return (
    <div ref={row} role="group" aria-label="Questions" className="relative flex min-w-0 flex-1 gap-1.5 overflow-x-auto px-4 py-2 [mask-image:linear-gradient(to_right,transparent,#000_1rem,#000_calc(100%-1rem),transparent)] [scrollbar-width:none] sm:px-6">
      {pills.map((p, i) => {
        const v = p.state === "answered" ? null : VERDICT[p.state];
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onGo(i)}
            aria-current={i === at ? "step" : undefined}
            aria-label={`Question ${i + 1}, ${v ? v.word.toLowerCase() : "answered"}${p.flag ? ", marked for review" : ""}`}
            className={`relative flex h-9 min-w-9 shrink-0 items-center justify-center gap-0.5 rounded-full border px-1.5 text-sm font-semibold tabular-nums transition-colors ${p.gap ? "ml-4 before:absolute before:-left-3 before:h-5 before:w-px before:bg-border" : ""} ${
              i === at ? "border-cover bg-cover text-cover-ink" : `hover:border-accent hover:bg-accent/20 hover:text-accent ${v ? v.tone : "border-accent bg-accent/12 text-accent"}`
            }`}
          >
            {i + 1}
            {v?.icon && <Icon name={v.icon} className="size-3" />}
            {p.flag && <span aria-hidden="true" className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-background bg-thread" />}
          </button>
        );
      })}
    </div>
  );
}

/** Left and right arrow keys move between questions; letters pick an option. */
export function useQuestionKeys(on: { prev: () => void; next: () => void; pick: (letter: string) => void }) {
  const latest = useRef(on);
  useEffect(() => {
    latest.current = on;
  });
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]")) return;
      if ((e.target as HTMLElement).closest?.("input, select, textarea, [role=separator]")) return;
      if (e.key === "ArrowLeft") latest.current.prev();
      else if (e.key === "ArrowRight") latest.current.next();
      else if (/^[a-f]$/i.test(e.key)) latest.current.pick(e.key.toUpperCase());
      else return;
      e.preventDefault();
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
}

/** The buttons of the question screens, always in reach at the bottom. */
export function Bar({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-10 border-t border-border bg-panel pb-[env(safe-area-inset-bottom)] lg:static">
      <div className="flex items-center justify-between gap-1.5 px-2 py-2 max-sm:[&_:is(a,button)]:px-2.5 sm:gap-2 sm:px-6">{children}</div>
    </div>
  );
}
