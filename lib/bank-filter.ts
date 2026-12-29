import { bankIndex, weekName } from "@/lib/bank";
import type { BankFilter } from "@/lib/routes";

/** The set of questions an address asks for. A topic always brings its whole week: it only says where to start. */
export function readFilter(params: { get(name: string): string | null }): BankFilter {
  const view = params.get("view");
  const topic = params.get("topic") ?? undefined;
  return {
    week: bankIndex.weeks.find((w) => w.topics.some((t) => t.id === topic))?.no ?? params.get("week") ?? undefined,
    topic,
    paper: params.get("paper") ?? undefined,
    concept: params.get("concept") ?? undefined,
    find: params.get("find") ?? undefined,
    q: params.get("q") ?? undefined,
    view: view === "mistakes" || view === "bookmarks" ? view : undefined,
  };
}

export const paperName = (id?: string) => bankIndex.papers.find((p) => p.id === id)?.name;

export function titleOf(f: BankFilter): string {
  if (f.view === "mistakes") return "Mistakes";
  if (f.view === "bookmarks") return "Saved questions";
  if (f.find) return `Results for “${f.find}”`;
  if (f.concept) return f.concept.split("|").join(", ");
  const week = bankIndex.weeks.find((w) => w.no === f.week);
  return week ? weekName(week) : "All questions";
}
