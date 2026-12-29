"use client";

import { useSyncExternalStore } from "react";
import index from "@/lib/bank-index.json";

/*
 * The question bank. The names and counts (bank-index.json) ship with the pages; the questions themselves
 * (public/questions/bank.json) are fetched once, the first time something needs them. Rebuild both with
 * scripts/import-bank.mjs.
 */

export const bankIndex = index;
export type BankWeek = (typeof index.weeks)[number];
export type BankPaper = (typeof index.papers)[number];

/** One question. Field names match the source file. `b`, `o`, `w` and `nt` are HTML checked by the import script. */
type RawUnit = {
  k: string; // id
  s: string; // paper id
  p: number; // position in the paper
  pd: string; // which sitting of the paper
  no: number; // printed question number
  m: number; // marks
  t: string; // topic id
  c: string[]; // concepts
  ti: string; // the answer in one line
  r: string; // right option letters, for example "B" or "ABC"
  sim: string[]; // similar questions
  b: string; // question
  o: string[]; // options
  w: string; // explanation
  nt: string; // extra tip
  sh?: string; // id of the case text it shares with other questions
  x?: 1; // more than one option is right
};
export type Unit = RawUnit & { text: string; paperName: string; week: BankWeek; topicName: string };
export type Bank = { units: Unit[]; shared: Record<string, string>; byId: Map<string, Unit>; concepts: Map<string, number> };

export const LETTERS = "ABCDEFGHIJ";

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&nbsp;": " " };
/** Question HTML as one line of plain text. */
export const plain = (html: string) =>
  html
    .replace(/<\/(p|li|tr|h4)>/g, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&(amp|lt|gt|quot|nbsp);/g, (e) => ENTITIES[e])
    .replace(/\s+/g, " ")
    .trim();

/** The number shown on a week's bead. Excel and the old pattern are not weeks, so they get a letter. */
export const beadOf = (w: BankWeek) => (w.label.startsWith("Week") ? w.no : w.name[0]);
export const weekName = (w: BankWeek) => (w.label.startsWith("Week") ? `${w.label}: ${w.name}` : w.name);

let bank: Bank | null = null;
let failed = false;
let loading = false;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((l) => l());

function build(raw: { units: RawUnit[]; shared: Record<string, string> }): Bank {
  const topics = new Map(index.weeks.flatMap((week) => week.topics.map((t) => [t.id, { week, name: t.name }] as const)));
  const papers = new Map(index.papers.map((p) => [p.id, p.name]));
  const concepts = new Map<string, number>();
  const units = raw.units.map((u) => {
    const { week, name } = topics.get(u.t)!;
    const paperName = papers.get(u.s)!;
    for (const c of u.c) concepts.set(c, (concepts.get(c) ?? 0) + 1);
    const text = [plain(u.b), ...u.o.map(plain), name, week.name, week.label, paperName, u.c.join(" ")].join(" ").toLowerCase();
    return { ...u, text, paperName, week, topicName: name };
  });
  return { units, shared: raw.shared, byId: new Map(units.map((u) => [u.k, u])), concepts };
}

export function loadBank() {
  if (bank || loading) return;
  loading = true;
  failed = false;
  fetch("/questions/bank.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((raw) => {
      bank = build(raw);
    })
    .catch(() => {
      failed = true;
    })
    .finally(() => {
      loading = false;
      tell();
    });
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  loadBank();
  return () => listeners.delete(cb);
}
const idle = () => () => {};

/** The questions, or null until they have loaded. Pass false to hold off loading. */
export const useBank = (wanted = true) =>
  useSyncExternalStore(
    wanted ? subscribe : idle,
    () => bank,
    () => null,
  );
export const useBankFailed = () =>
  useSyncExternalStore(
    subscribe,
    () => failed,
    () => false,
  );

export type Verdict = "right" | "wrong" | "part";
export function grade(u: Unit, picked: string[]): Verdict {
  if (picked.some((l) => !u.r.includes(l))) return "wrong";
  return picked.length === u.r.length ? "right" : "part";
}
/** Marks earned. Ticking only some of the right options earns a share. */
export function earned(u: Unit, picked: string[] | undefined): number {
  if (!picked?.length) return 0;
  const v = grade(u, picked);
  return v === "right" ? u.m : v === "part" ? (u.m * picked.length) / u.r.length : 0;
}
export const tidy = (n: number) => String(Math.round(n * 100) / 100);
