import { modules, type Question } from "@/lib/content";

/** A check question from a lesson, remembered with where it came from. */
export type MockItem = { topicId: string; topicTitle: string; moduleId: string; moduleTitle: string; q: Question };

/** What the student entered: the option index for multiple choice, the typed text for a number. */
export type MockAnswer = number | string | null;

/** Every check question in every finished lesson. */
export const mockPool: MockItem[] = modules.flatMap((m) =>
  m.topics
    .filter((t) => t.ready)
    .flatMap((t) => (t.checks ?? []).map((q) => ({ topicId: t.id, topicTitle: t.title, moduleId: m.id, moduleTitle: m.title, q }))),
);

export function isRight(q: Question, a: MockAnswer): boolean {
  if (a === null) return false;
  if (q.kind === "mcq") return a === q.answer;
  return typeof a === "string" && a.trim() !== "" && Math.abs(parseFloat(a) - q.answer) <= (q.tolerance ?? 0.01);
}

export function answerText(q: Question): string {
  return q.kind === "mcq" ? q.options[q.answer] : String(q.answer);
}

/** Pick `n` questions at random from `pool` (Fisher-Yates), without repeats. */
export function draw(pool: MockItem[], n: number): MockItem[] {
  const a = [...pool];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}
