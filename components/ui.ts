/** Shared looks for buttons and panels, so every page matches. A button that can be pressed changes colour under the mouse. */
export const btn =
  "inline-flex min-h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border bg-panel px-3.5 py-1.5 font-medium max-sm:px-3 transition-colors hover:border-hover hover:bg-hover disabled:pointer-events-none disabled:opacity-40";
export const btnPrimary =
  "inline-flex min-h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-accent px-3.5 py-1.5 font-semibold max-sm:px-3 text-panel transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_70%,var(--foreground))] disabled:pointer-events-none disabled:opacity-40";
/** Hands in a week, a paper or a test, and used for nothing else. Quiet until the mouse is on it, then filled green. */
export const btnSubmit =
  "inline-flex min-h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-good/35 bg-panel px-3.5 py-1.5 font-semibold text-good max-sm:px-3 transition-colors hover:border-[#10a15d] hover:bg-[#10a15d] hover:text-white disabled:pointer-events-none disabled:opacity-40";
export const btnThread =
  "inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg bg-thread px-5 py-2.5 font-semibold text-thread-ink transition-colors hover:bg-[color-mix(in_srgb,var(--thread)_70%,#fff)]";
export const panel = "rounded-xl border border-border bg-panel";
/** Heading of a part of a page. */
export const h2 = "font-display text-2xl sm:text-3xl";
/** Page column inside the sheet. */
export const page = "mx-auto w-full max-w-[74rem] px-4 sm:px-8";
