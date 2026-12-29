/** Every lesson is its own page. No content imported here, so client components can use it. */
export const lessonHref = (id: string) => `/lesson/${id}`;

export type BankFilter = {
  week?: string;
  topic?: string;
  paper?: string;
  view?: "mistakes" | "bookmarks";
  concept?: string;
  find?: string;
  q?: string; // open at this question
};

/** A set of questions in the question bank. With no filter: every question. */
export function bankHref(f: BankFilter = {}): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) if (v) p.set(k, v);
  const s = p.toString();
  return s ? `/questions/practice?${s}` : "/questions/practice";
}
export const paperHref = (id: string) => `/questions/paper/${id}`;
