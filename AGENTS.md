<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent guide: Business Data Management

A static Next.js study site for the IIT Madras course *Business Data Management* (BSMS2001). It covers lectures L1.1 to L3.6. See `README.md` for features and setup.

## Commands

- `npm run dev`: dev server on http://localhost:3000
- `npm run build`: static export into `out/`. Run this before committing; it must pass with no type errors.
- `npm run lint`: ESLint. Keep it at zero errors and zero warnings.

## How the site is built

- `next.config.ts` sets `output: "export"`. There is no server: no API routes, no server actions, no runtime data fetching.
- Each lesson is its own page at `/lesson/<topic-id>` (`app/lesson/[id]/page.tsx`). It is prebuilt with `generateStaticParams` and `dynamicParams = false`, which a static export needs, so a new topic only needs an entry in `lib/content.ts`. Always link with `lessonHref(id)` from `lib/routes.ts`, never a hash link. Previous / Next (`components/LessonNav.tsx`) follow the order in `lib/lessons.ts`, and `components/SideBar.tsx` highlights the lesson for the current route. The home page is the welcome page with a lesson list.
- Progress (done marks, quiz scores, flashcard levels, the missed-card pile and mock-test results) lives in localStorage under `bdm-progress-v1` (`lib/progress.ts`). Reads are merged over defaults, so adding a field is safe; changing or removing one needs a new key or a migration.
- There are three themes: light, dark and reading. `<html data-theme>` selects one. The inline script in `app/layout.tsx` sets it before paint (saved choice in localStorage `theme`, otherwise the system light/dark setting), and `components/ThemeToggle.tsx` + `lib/theme.ts` change it.
- Colours are CSS variables in `app/globals.css`, one set per theme. Use the Tailwind tokens (`text-muted`, `bg-panel`, `text-accent`, `border-border`) instead of raw colours or `dark:` variants, so all three themes work. A new token needs a value in all three sets. Check text contrast (4.5:1) in each theme.
- The type scale is fluid: the root font size is 16px up to a 1512px-wide window and grows gently on larger screens (`--fluid-rem` in `globals.css`). Reading mode is 12.5% larger again and uses a serif body. Size text and spacing in `rem`/Tailwind units, never `px`, so the whole UI follows.
- The middle column fills the width the side bar leaves (up to `110rem`); don't add fixed `max-w` caps to pages. Use the room instead: lessons, the welcome page and quizzes go two-column from `xl` (1280px), modules stay stacked top to bottom (welcome page and progress page), and the comparison table picks cards or a table with a container query (`@container` / `@2xl:`), not the screen width.
- `components/Shell.tsx` owns the header and the phone drawer; `components/SideBar.tsx` is the lesson list. The side bar is a sticky column from 900px up and a drawer below that. Header height is the `--header-h` CSS variable: sticky offsets use it, so don't hard-code 56px.

## Content

All lesson content is in `lib/content.ts`.

- A `Topic` has `summary`, `oneLiner` (love and cafe), `points`, optional `lists` and `table`, `worked`, `takeaway` and `checks`.
- Notes must come from the lecture transcripts. Don't invent facts, numbers or examples. Where a lecture gives a specific example (the 250-laptop supplier scores, the hybrid-wheat case), use it as given.
- Write in plain, short sentences for engineers. Keep the existing tone.
- The welcome section at the top of `app/page.tsx` (heading, byline, progress card, course intro) is separate from the lessons. The course facts in `components/CourseIntro.tsx` come from the official course page (https://study.iitm.ac.in/ds/course_pages/BSMS2001.html); change them only to match it. Progress numbers come from `lib/readiness.ts`, shared by the welcome and progress pages.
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
