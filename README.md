# BDM Studio

**Think like an economist.** A study site for *Business Data Management* (BSMS2001) in the IIT Madras BS in Data Science and Applications, built for engineers who want the ideas in plain words.

Phase 1 covers lectures **L1.1 to L3.6**: economics foundations, demand and supply, and B2C/B2B buying up to the Decision Making Unit.

## Features

- **One scrolling page of lessons.** All 18 lessons in order, with a sticky row of lesson labels that jumps to each one and highlights the lesson you're reading.
- **Notes that stand out.** Key terms are bold and the idea to remember is highlighted.
- **Two everyday one-liners per lesson** (a relationship angle and a cafe angle), an engineer's view, a worked example and a one-line takeaway.
- **Comparison tables** for things like the five types of elasticity and the B2C vs B2B differences.
- **Interactive sandboxes** for supply and demand, elasticity and revenue, and marginal utility.
- **Check-yourself questions** after every lesson, with instant feedback and explanations.
- **Flashcards** with plain definitions, and a **progress page** with a readiness score.
- **Dark and light themes.**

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
  page.tsx            Home: every lesson on one page
  flashcards/         Flashcards page
  progress/           Progress and readiness page
  layout.tsx          Header, navigation and theme
components/
  Lesson.tsx          Renders one lesson
  LessonBar.tsx       Sticky lesson labels that jump and highlight
  Rich.tsx            Bold and highlight markup for lesson text
  Quiz.tsx            Check-yourself questions
  sandbox/            Interactive charts
lib/
  content.ts          All lesson content, questions and flashcards
  progress.ts         Progress saved in localStorage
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

## Deploying

The site deploys to [Vercel](https://vercel.com) with no extra setup: import the repository, keep the detected Next.js settings and deploy. Every push to `master` then updates the live site.

Because it is a static export, `npm run build` also produces a plain `out/` folder that any static host can serve.

## Credits

Content is based on the BSMS2001 Business Data Management lecture transcripts from the IIT Madras BS programme. This is an unofficial personal study aid, not affiliated with or endorsed by IIT Madras.
