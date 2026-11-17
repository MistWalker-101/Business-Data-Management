# Business Data Management

**Think like an economist.** A study site for *Business Data Management* (BSMS2001) in the IIT Madras BS in Data Science and Applications, built for engineers who want the ideas in plain words.

Phase 1 covers lectures **L1.1 to L3.6**: economics foundations, demand and supply, and B2C/B2B buying up to the Decision Making Unit. Weeks 5 to 8 add **L5.1 to L8.1**: finance and accounting basics, recording transactions, the three financial statements, ratio analysis and the Ashok Leyland case study.

## Features

- **One lesson per page.** All 44 lessons in order. Move on with the side bar (a menu drawer on phones) or the Previous / Next buttons at the bottom of each lesson. The side bar highlights where you are and ticks the lessons you've finished.
- **A welcome page** with the course heading, your progress (readiness score and a button to your next lesson) and an introduction to BSMS2001 based on the official course page.
- **Notes that stand out.** Key terms are bold and the idea to remember is highlighted.
- **Two everyday one-liners per lesson** (a relationship angle and a cafe angle), an engineer's view, a worked example and a one-line takeaway.
- **Comparison tables** for things like the five types of elasticity and the B2C vs B2B differences.
- **Interactive sandboxes** for scarcity (a month's budget), opportunity cost, specialisation, marginal utility, supply and demand, and elasticity and revenue. The last three start with **Predict first**: you guess the result, lock it in, and the graph then shows what really happens.
- **Practise it** under most lessons: drag-and-match drills (tap-to-place works on phones and with a keyboard), scenario problems with a small graph that shows the curve shifting or the point sliding, and step-by-step case walkthroughs such as the smoking tax and the 250-laptop purchase.
- **Check-yourself questions** after every lesson, with instant feedback and explanations.
- **Flashcards** with plain definitions. Missed cards come back a few cards later in the same session and wait in a **missed pile** you can review on its own.
- **Mock test**: a timed set of 10, 15 or 20 questions drawn from every lesson's checks (or only the lessons you've finished), with a per-module breakdown, your weakest area and a review of every miss.
- **Progress page** with a readiness score, the missed-card pile, your recent mock tests and your weakest module.
- **Fits any screen.** The middle fills the width next to the side bar. Wide screens get two-column lessons, and large or high-resolution displays get a proportionally larger type scale.
- **Light, dark and reading themes.** The site follows your system setting until you pick one. Reading mode is warm paper with larger serif text.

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
  page.tsx            Welcome page: heading, progress, course intro, lesson list
  lesson/[id]/        One page per lesson
  flashcards/         Flashcards page
  mock/               Timed mock test
  progress/           Progress and readiness page
  layout.tsx          Page frame and the script that sets the theme before paint
  not-found.tsx       Friendly 404 page
components/
  Lesson.tsx          Renders one lesson
  LessonNav.tsx       Previous / Next buttons at the bottom of a lesson
  Shell.tsx           Header, menu button, page frame and footer
  NavLinks.tsx        Welcome / Flashcards / Mock test / Progress links
  WelcomeProgress.tsx Progress card on the welcome page
  CourseIntro.tsx     About-the-course intro (from the official course page)
  SideBar.tsx         Lesson side bar: current lesson and done marks
  ThemeToggle.tsx     Light / dark / reading switch
  Rich.tsx            Bold and highlight markup for lesson text
  Quiz.tsx            Check-yourself questions (QuestionCard is reused by scenarios and cases)
  Flashcards.tsx      Flashcard sessions and the missed pile
  MockTest.tsx        The timed mock test
  ProgressView.tsx    The detailed progress page
  sandbox/            Interactive widgets
  activities/         Drag-and-match, scenarios, case walkthroughs, Predict first, the mini graph
lib/
  content.ts          All lesson content, questions and flashcards
  activities.ts       Drills, scenario problems and case walkthroughs, by lesson id
  mock.ts             The mock-test question pool and grading
  progress.ts         Progress saved in localStorage
  lessons.ts          Lessons in reading order (Previous / Next and the side bar follow it)
  routes.ts           lessonHref(): the URL of a lesson
  readiness.ts        Readiness numbers shared by the welcome and progress pages
  theme.ts            Theme choice (light, dark, reading)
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
