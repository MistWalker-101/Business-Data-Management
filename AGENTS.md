<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent guide: Business Data Management

A static Next.js study site for the IIT Madras course *Business Data Management* (BSMS2001). It covers lectures L1.1 to L3.6 and L5.1 to L8.1, plus a bank of 333 exam questions. See `README.md` for features and setup.

## Commands

- `npm run dev`: dev server on http://localhost:3000
- `npm run build`: static export into `out/`. Run this before committing; it must pass with no type errors.
- `npm run lint`: ESLint. Keep it at zero errors and zero warnings.

## How the site is built

- `next.config.ts` sets `output: "export"`. There is no server: no API routes, no server actions, no runtime data fetching.
- Each lesson is its own page at `/lesson/<topic-id>` (`app/lesson/[id]/page.tsx`). It is prebuilt with `generateStaticParams` and `dynamicParams = false`, which a static export needs, so a new topic only needs an entry in `lib/content.ts`. Always link with `lessonHref(id)` from `lib/routes.ts`, never a hash link. Previous / Next (`components/PrevNext.tsx`) and swiping (`components/LessonSwipe.tsx`) follow the order in `lib/lessons.ts`. There are no week pages: a week links to its first lesson.
- Progress (done marks, quiz scores, flashcard levels, the missed-card pile and mock-test results) lives in localStorage under `bdm-progress-v1` (`lib/progress.ts`). Reads are merged over defaults, so adding a field is safe; changing or removing one needs a new key or a migration. The question bank keeps its own record under `bdm-bank-v1` (`lib/bank-progress.ts`). `components/ResetList.tsx` lists every set with progress and resets one at a time; anything new that counts progress needs a row there.
- The question bank: `public/questions/bank.json` holds the questions and is fetched once in the browser; `lib/bank-index.json` holds names and counts. Never edit either by hand: rebuild both with `scripts/import-bank.mjs`, which also checks the HTML that `components/bank/Parts.tsx` renders. The source file explains its answers in Hinglish; the English the site shows is in `scripts/explanations-en.json`, keyed by question id, and a new question needs an entry there. All text on the site is in English. Picks that are not checked yet are kept in `draft`, and `components/bank/Scorecard.tsx` shows the score of a submitted week or paper and which questions were right, never the answers: submitted questions are stored as `sealed`, and `opened()` in `lib/bank-progress.ts` keeps them closed. The address (`?week=&paper=&q=`, read by `lib/bank-filter.ts`) is the single source for which question is open, so the side bar and top bar can follow it.
- `components/bank/Area.tsx` is the question area for practice and timed papers. From `lg` it fills the window and each side scrolls on its own; below that it is one column. While it is on screen the footer and the phone tab bar are hidden (`data-full` in `globals.css`).
- `components/Swipe.tsx` handles touch. It ignores touches that start on something that scrolls sideways or on a slider; add `data-noswipe` to exempt anything else.
- There are three themes: light, dark and reading. `<html data-theme>` selects one. The inline script in `app/layout.tsx` sets it before paint (saved choice in localStorage `theme`, otherwise the system light/dark setting), and `components/shell/DisplayMenu.tsx` + `lib/theme.ts` change it.
- Colours are CSS variables in `app/globals.css`, one set per theme. Use the Tailwind tokens (`text-muted`, `bg-panel`, `text-accent`, `border-border`) instead of raw colours or `dark:` variants, so all three themes work. A new token needs a value in all three sets. Check text contrast (4.5:1) in each theme.
- The type scale is fluid: the root font size is 16px up to a 1512px-wide window and grows gently on larger screens (`--fluid-rem` in `globals.css`). The reader's own size (80% to 140%) multiplies it through `--read`. Reading mode uses a serif body. Size text and spacing in `rem`/Tailwind units, never `px`, so the whole UI follows.
- The site mark is two crossing lines and the point where they meet: `components/shell/Logo.tsx` in the top bar, and `app/icon.svg`, `app/favicon.ico` and `app/apple-icon.png` for browsers. Change all four together.
- Chart series use `s1`, `s2` and `s3`, at most three, labelled directly. Right and wrong always carry an icon or a word, not colour alone.
- Unlayered rules in `globals.css` beat Tailwind utilities. Put a shared class in `@layer components` if utilities must be able to override it.
- `components/shell/Shell.tsx` owns the frame and `components/shell/Rail.tsx` the side bar: a sticky column from 900px up and a drawer below that. It opens again at each new week (`openForWeek` in `lib/theme.ts`). Header height is `--header-h` and side bar width is `--rail-w`; don't hard-code either.
- Keep the study material the main thing on screen. One primary button per page (a green `btnSubmit`, for handing in answers only, may sit beside it), each menu in one place only, and show a set such as Mistakes only when it holds something. The home page groups are Learn and Practise.

## Content

All lesson content is in `lib/content.ts`.

- A `Topic` has `summary`, `oneLiner` (love and cafe), `points`, optional `lists` and `table`, `worked`, `takeaway` and `checks`.
- Notes must come from the lecture transcripts. Don't invent facts, numbers or examples. Where a lecture gives a specific example (the 250-laptop supplier scores, the hybrid-wheat case), use it as given.
- Write in plain, short sentences for engineers. Keep the existing tone.
- The home page (`app/page.tsx`) is separate from the lessons. The course facts in `components/CourseIntro.tsx` come from the official course page (https://study.iitm.ac.in/ds/course_pages/BSMS2001.html); change them only to match it. Progress numbers come from `lib/readiness.ts`, shared by the welcome and progress pages.
- Graphs and account formats are in `lib/visuals.ts`, keyed by topic id, and drawn by `components/visuals/`. Use only figures from the lectures; anything else must say on the page that it is an example. Stories are in `lib/stories.ts`.
- Practice material (sorting and matching drills, scenario problems, case walkthroughs) is in `lib/activities.ts`, keyed by topic id, and is plain data so the server lesson page can pass it to the client components in `components/activities/`. The same lecture-facts rule applies. Sandbox widgets are chosen with a topic's `sandbox` field and live in `components/sandbox/`; the "Predict first" prompts for the older three widgets sit at the top of each widget file.
- Add a mock-test question by adding a `check` to a lesson: `lib/mock.ts` builds its pool from every ready lesson's `checks`.
- Every `ready` topic needs a matching entry in the `definitions` map so it gets a flashcard.
- Numeric `checks` answers are parsed with `parseFloat`, so never ask for an answer that needs commas (ask in lakh or thousands instead).

### Emphasis markup

Rendered by `components/Rich.tsx` in points, lists, tables and worked steps:

- `**term**`: bold key term
- `==phrase==`: highlighted key idea
- A short lead-in like `Demand =` or `Monopoly:` at the start of a point or list item is bolded automatically.

Keep markers paired. Don't use markup in quiz questions, answer options, explanations, takeaways or flashcard definitions: those render as plain text.

## Git

- Repo: `MistWalker-101/Business-Data-Management`; the default branch is `master`.
- Commit as the MistWalker-101 account (`185927196+MistWalker-101@users.noreply.github.com`). Never use the owner's IITM email in this repo.
- Do not add AI attribution: no `Co-Authored-By` trailers and no "Generated with" footers in commits or PRs.
- Work on a branch, then fast-forward `master`, so the history stays linear with no merge commits.
