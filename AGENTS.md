<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent guide: BDM Studio

A static Next.js study site for the IIT Madras course *Business Data Management* (BSMS2001). It covers lectures L1.1 to L3.6. See `README.md` for features and setup.

## Commands

- `npm run dev`: dev server on http://localhost:3000
- `npm run build`: static export into `out/`. Run this before committing; it must pass with no type errors.
- `npm run lint`: ESLint. Keep it at zero errors and zero warnings.

## How the site is built

- `next.config.ts` sets `output: "export"`. There is no server: no API routes, no server actions, no runtime data fetching.
- The home page (`app/page.tsx`) renders every lesson on one scrolling page. Each lesson is a `<section id={topic.id} data-lesson>`, and `components/LessonBar.tsx` uses those ids to jump and highlight. Links to a lesson use `/#<topic-id>`.
- Progress (done marks, quiz scores, flashcard levels) lives in localStorage under `bdm-progress-v1` (`lib/progress.ts`). Changing its shape needs a new key or a migration.
- Colours are CSS variables in `app/globals.css` with a `.dark` variant. Use the Tailwind tokens (`text-muted`, `bg-panel`, `text-accent`, `border-border`) instead of raw colours, so both themes work.

## Content

All lesson content is in `lib/content.ts`.

- A `Topic` has `summary`, `oneLiner` (love and cafe), `points`, optional `lists` and `table`, `worked`, `takeaway` and `checks`.
- Notes must come from the lecture transcripts. Don't invent facts, numbers or examples. Where a lecture gives a specific example (the 250-laptop supplier scores, the hybrid-wheat case), use it as given.
- Write in plain, short sentences for engineers. Keep the existing tone.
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
