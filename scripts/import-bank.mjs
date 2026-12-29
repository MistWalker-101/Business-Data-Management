/**
 * Rebuild the question bank from the End Term HTML file.
 *
 *   node scripts/import-bank.mjs "C:/path/to/BDM_End_Term.html"
 *
 * Writes:
 *   public/questions/bank.json     every question, loaded once when the question bank opens
 *   public/questions/<name>.avif   one file per picture, loaded only when its question is on screen
 *   lib/bank-index.json            week, topic and paper names with counts (small, used by the side bar and home page)
 *
 * The file explains its answers in Hinglish. scripts/explanations-en.json holds the English for each question id and is
 * used in its place, so running this again keeps the site in English. A new question needs an entry there too.
 *
 * To add a picture by hand: put the file in public/questions/ and write
 *   <figure class="im"><img src="/questions/my-file.png" alt="What it shows" width="640" height="360" loading="lazy" decoding="async"></figure>
 * inside the question's "b" text in bank.json.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const source = process.argv[2];
if (!source) {
  console.error('Usage: node scripts/import-bank.mjs "path/to/BDM_End_Term.html"');
  process.exit(1);
}
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "questions");
mkdirSync(outDir, { recursive: true });

const html = readFileSync(source, "utf8");
const found = html.match(/<script type="application\/json" id="data">([\s\S]*?)<\/script>/);
if (!found) throw new Error("No question data found in that file.");
const data = JSON.parse(found[1]);

const english = JSON.parse(readFileSync(path.join(root, "scripts", "explanations-en.json"), "utf8"));

// The question text is HTML and is put on the page as is, so only plain formatting may pass.
const TAGS = new Set("p b i ul ol li span sub sup br code h4 figure img table thead tbody tr th td svg path circle text".split(" "));
const ATTRS = new Set(
  "class scope data-i viewbox role aria-label d cx cy r x y text-anchor transform src alt width height loading decoding colspan rowspan".split(" "),
);
function checkSafe(id, text) {
  for (const [, tag, attrs] of text.matchAll(/<\/?([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g)) {
    if (!TAGS.has(tag.toLowerCase())) throw new Error(`${id}: tag <${tag}> is not allowed`);
    for (const [, name] of attrs.matchAll(/([a-zA-Z][\w:-]*)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+)/g)) {
      if (!ATTRS.has(name.toLowerCase())) throw new Error(`${id}: attribute ${name} is not allowed`);
    }
  }
}

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const used = new Set();
const withPictures = (text) =>
  text.replace(/<figure class="im" data-i="(\w+)"><\/figure>/g, (_, name) => {
    const pic = data.pics[name];
    if (!pic) throw new Error(`Picture ${name} is missing`);
    used.add(name);
    const [w, h, , alt] = pic;
    return `<figure class="im"><img src="/questions/${name}.avif" alt="${escapeAttr(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"></figure>`;
  });

const clean = (id, text) => {
  const t = withPictures(text ?? "");
  checkSafe(id, t);
  return t;
};

const units = data.units.map((u) => {
  const q = { k: u.k, s: u.s, p: u.p, pd: u.pd, no: u.no, m: Number(u.m), t: u.t, c: u.c, ti: u.ti, r: u.r, sim: u.sim };
  q.b = clean(u.k, u.b);
  q.o = u.o.map((o) => clean(u.k, o));
  const en = english[u.k];
  if (!en) console.warn(`${u.k}: no English explanation yet`);
  q.w = clean(u.k, en?.w ?? u.w);
  q.nt = clean(u.k, en ? en.nt : u.nt);
  if (u.sh) q.sh = u.sh;
  if (u.x) q.x = 1;
  return q;
});
const shared = Object.fromEntries(Object.entries(data.shared).map(([k, v]) => [k, clean(k, v)]));

// Every reference must lead somewhere.
const ids = new Set(units.map((u) => u.k));
const topics = new Set(data.weeks.flatMap((w) => w.topics.map((t) => t.id)));
for (const u of units) {
  if (!topics.has(u.t)) throw new Error(`${u.k}: unknown topic ${u.t}`);
  if (u.sh && !shared[u.sh]) throw new Error(`${u.k}: missing case text ${u.sh}`);
  for (const s of u.sim) if (!ids.has(s)) throw new Error(`${u.k}: unknown similar question ${s}`);
  for (const letter of u.r) if ("ABCDEFGHIJ".indexOf(letter) >= u.o.length) throw new Error(`${u.k}: answer ${letter} has no option`);
}

for (const name of used) writeFileSync(path.join(outDir, `${name}.avif`), Buffer.from(data.pics[name][2], "base64"));
writeFileSync(path.join(outDir, "bank.json"), JSON.stringify({ units, shared }));

const sum = (list) => Math.round(list.reduce((n, u) => n + u.m, 0) * 100) / 100;
const latest = units.filter((u) => u.s === data.papers[0].id);
const sittings = new Set(latest.map((u) => u.pd)).size;
const index = {
  total: units.length,
  latest: data.papers[0].name,
  weeks: data.weeks.map((w) => {
    const own = new Set(w.topics.map((t) => t.id));
    return {
      no: w.no,
      label: w.lb,
      name: w.name,
      count: units.filter((u) => own.has(u.t)).length,
      marks: sum(latest.filter((u) => own.has(u.t))) / sittings,
      topics: w.topics.map((t) => ({ id: t.id, name: t.name, count: units.filter((u) => u.t === t.id).length })),
    };
  }),
  papers: data.papers.map((p) => {
    const own = units.filter((u) => u.s === p.id);
    const parts = [...new Set(own.map((u) => u.pd))].map((pd) => {
      const l = own.filter((u) => u.pd === pd);
      return { id: pd, count: l.length, marks: sum(l) };
    });
    return { id: p.id, name: p.name, kind: p.g === 0 ? "paper" : p.g === 1 ? "mock" : "practice", count: own.length, marks: sum(own), parts };
  }),
};
writeFileSync(path.join(root, "lib", "bank-index.json"), JSON.stringify(index, null, 2) + "\n");
console.log(`${units.length} questions, ${Object.keys(shared).length} case texts, ${used.size} pictures`);
