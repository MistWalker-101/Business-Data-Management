# Business Data Management

**Think like an economist.** A study site for *Business Data Management* (BSMS2001) in the IIT Madras BS in Data Science and Applications, built for engineers who want the ideas in plain words.

Phase 1 covers lectures **L1.1 to L3.6**: economics foundations, demand and supply, and B2C/B2B buying up to the Decision Making Unit. Weeks 5 to 8 add **L5.1 to L8.1**: finance and accounting basics, recording transactions, the three financial statements, ratio analysis and the Ashok Leyland case study.

## Features

- **One lesson per page.** All 44 lessons in order. Weeks are numbered circles in the top bar: press one to open its first lesson, or hover to drop down its lessons. The side bar lists every week with its lessons, folds down to icons, and opens again at each new week. A lesson is ticked off by itself when you reach its end.
- **Made for phones.** Swipe left or right to move between lessons, questions and flashcards.
- **Question bank.** 333 questions from End Term papers, mocks and quick practice, each with a worked answer. Pick a week (W1, W2 and so on) in the side bar and a paper in the top bar. Case text stays open beside the question, and feedback comes on the left as soon as you answer. Submit a whole week or paper at any time for a scorecard. Questions you get wrong collect under Mistakes. Any paper can be taken against the clock.
- **Stories, graphs and account formats.** Short stickman stories, graphs you can move, and Rohan's journal, ledger, trial balance and three statements, with a diagram that follows one entry through all of them.
- **Simple to get around.** The weeks, the side bar and Previous / Next are in the same place on every lesson, and each page has one main button.
- **A home page** with your next lesson, the weeks, practice and your progress.
- **Notes that stand out.** Key terms are bold and the idea to remember is highlighted.
- **Two everyday one-liners per lesson** (a relationship angle and a cafe angle), an engineer's view, a worked example and a one-line takeaway.
- **Comparison tables** for things like the five types of elasticity and the B2C vs B2B differences.
- **Interactive sandboxes** for scarcity (a month's budget), opportunity cost, specialisation, marginal utility, supply and demand, and elasticity and revenue. The last three start with **Predict first**: you guess the result, lock it in, and the graph then shows what really happens.
- **Practise it** under most lessons: drag-and-match drills (tap-to-place works on phones and with a keyboard), scenario problems with a small graph that shows the curve shifting or the point sliding, and step-by-step case walkthroughs such as the smoking tax and the 250-laptop purchase.
- **Check-yourself questions** after every lesson, one at a time with Previous and Next, with instant feedback and explanations.
- **Flashcards** with plain definitions. Missed cards come back a few cards later in the same session and wait in a **missed pile** you can review on its own.
- **Quick test** (in the question bank): a timed set of 10, 15 or 20 questions drawn from every lesson's checks (or only the lessons you've finished), with a per-module breakdown, your weakest area and a review of every miss.
- **Progress page** with a readiness score, the missed-card pile, your recent mock tests and your weakest module. Each week, paper and card set can be reset on its own.
- **Fits any screen.** The middle fills the width next to the side bar. Wide screens get two-column lessons, and large or high-resolution displays get a proportionally larger type scale.
- **Light, dark and reading colours** (sun, moon and book), and a text size from 80% to 140%. The site follows your system setting until you pick one. Reading mode is warm paper with serif text.

Progress is saved in your browser (localStorage) only. There are no accounts and no server.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router), built as a static export
- React 19 and TypeScript
- Tailwind CSS 4
- [Recharts](https://recharts.org) for the sandbox charts

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the static site into `out/` |
| `npm run lint` | Run ESLint |

## Project structure

```
app/
  page.tsx              Home
  lesson/[id]/          One page per lesson
  questions/            Question bank: home, practice, and one page per paper
  flashcards/  mock/  progress/
  layout.tsx            Page frame and the script that sets colour, text size and side bar before paint
  globals.css           Colour tokens for the three themes, and the shared shapes
components/
  shell/                Top bar, side bar (Rail), week circles (WeekRoute), search, colour and size menu
  bank/                 Question bank: Practice, Paper (timed), Area (the split question area), shared Parts
  story/                Stickman stories
  visuals/              Graphs and account formats, one per lesson (Picture picks the right one)
  sandbox/  activities/ Interactive widgets, drills, scenarios and cases
  Lesson.tsx            Renders one lesson
  Swipe.tsx             Swiping on touch screens, used by lessons, questions and flashcards
  Cover.tsx             The red page header
  Credit.tsx            Footer, with the name drawn in dots (Particles.tsx)
  AutoDone.tsx          Marks a lesson done at its end
lib/
  content.ts            All lesson content, questions and flashcards
  activities.ts         Drills, scenario problems and case walkthroughs, by lesson id
  stories.ts            Stories, by lesson id
  visuals.ts            Which graph or format a lesson shows, and its figures
  rohan.ts              The seven juice stall transactions behind the account formats
  bank.ts               Loads and grades the question bank (bank-index.json has the names and counts)
  bank-filter.ts        Which questions an address asks for
  progress.ts, bank-progress.ts   What the visitor has done, in localStorage
  routes.ts             Links to lessons and sets of questions
  theme.ts              Colour, text size and side bar state
public/questions/       The questions (bank.json) and their pictures
scripts/import-bank.mjs Rebuilds the question bank from the source HTML file
scripts/explanations-en.json  The English explanation for each question
```

## Editing the notes

All content lives in [`lib/content.ts`](lib/content.ts). Each lesson is a `Topic` with a summary, one-liners, points, optional titled `lists` and a `table`, a worked example and `checks` (quiz questions).

Lesson text supports two markers:

| You write | You get |
|---|---|
| `**term**` | a **bold** key term |
| `==phrase==` | a highlighted phrase |

A short lead-in such as `Demand =` or `Monopoly:` at the start of a point is bolded automatically. For example:

```ts
"Demand = **desire** backed by the ==ability AND willingness to pay==."
```

Keep quiz questions and flashcard definitions plain, so the highlighting never gives an answer away.

### Practice material

Drills, scenario problems and case walkthroughs live in [`lib/activities.ts`](lib/activities.ts), keyed by the lesson's `id`. A lesson with no entry simply shows nothing extra.

- `kind: "sort"` puts each item in a bucket; `kind: "pairs"` matches terms to meanings.
- A scenario is a story plus a few questions (the same `mcq` / `num` shape as `checks`), an optional `curve` (a mini graph of a curve shifting or a point moving along it) and an `outcome` line.
- A case has steps, each with text, an optional `curve` and an optional question to answer before moving on.
- Use only facts and examples from the lectures, as with the notes.

## Deploying

The site deploys to [Vercel](https://vercel.com) with no extra setup: import the repository, keep the detected Next.js settings and deploy. Every push to `master` then updates the live site.

Because it is a static export, `npm run build` also produces a plain `out/` folder that any static host can serve.

## Credits

Created by **Jashvanth J**. Content is based on the BSMS2001 Business Data Management lecture transcripts from the IIT Madras BS programme, and the course introduction on the welcome page follows the [official course page](https://study.iitm.ac.in/ds/course_pages/BSMS2001.html). This is an unofficial personal study aid, not affiliated with or endorsed by IIT Madras.
