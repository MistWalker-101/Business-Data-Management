"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Icon, { type IconName } from "@/components/Icon";
import { SIZES, THEMES, applySize, applyTheme, useSize, useTheme, type Theme } from "@/lib/theme";

const LOOK: Record<Theme, { label: string; icon: IconName; bg: string; ink: string }> = {
  light: { label: "Light", icon: "sun", bg: "#ffffff", ink: "#b26a00" },
  dark: { label: "Dark", icon: "moon", bg: "#211a24", ink: "#c9d0ff" },
  reading: { label: "Reading", icon: "book", bg: "#f8edcf", ink: "#7a3f12" },
};

/** Changes the page colour, spreading out in a circle from the point pressed where the browser can do that. */
function spread(t: Theme, from: DOMRect, now: string) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (t === now) return;
  if (still || !document.startViewTransition) return applyTheme(t);
  const x = from.left + from.width / 2;
  const y = from.top + from.height / 2;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const change = document.startViewTransition(() => flushSync(() => applyTheme(t)));
  change.ready.then(
    () =>
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 480, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      ),
    () => {}, // skipped, for example in a background tab: the colour has changed anyway
  );
}

/** The sun, moon or book in the top bar. Opens a small drop-down with the page colour and the reading size. */
export default function DisplayMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const theme = useTheme();
  const size = useSize();
  const at = (SIZES as readonly number[]).indexOf(size);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const step = "h-full px-4 font-semibold hover:bg-accent/10 disabled:opacity-35 disabled:hover:bg-transparent";
  return (
    <div ref={box} className="relative">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="display-menu"
        aria-label={`Page colour${theme ? `, now ${theme}` : ""}, and reading size`}
        title="Page colour and reading size"
        className={`grid size-8 place-items-center rounded-lg transition-colors hover:bg-white/15 ${open ? "bg-white/15" : ""}`}
      >
        {/* All three are here and CSS shows the right one, so it is correct before any script runs. */}
        {THEMES.map((t) => (
          <Icon key={t} name={LOOK[t].icon} className={`sky sky-${t} size-5`} />
        ))}
      </button>

      {open && (
        <div
          id="display-menu"
          className="sheet absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-border bg-panel p-3 text-foreground shadow-[0_12px_32px_-8px_rgb(40_10_25/0.35)]"
        >
          <div role="group" aria-label="Page colour" className="grid grid-cols-3 gap-2">
            {THEMES.map((t) => {
              const on = t === theme;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  onClick={(e) => spread(t, e.currentTarget.getBoundingClientRect(), theme)}
                  className={`group flex flex-col items-center gap-1.5 rounded-lg py-2 text-sm transition-colors hover:bg-border/50 ${on ? "font-semibold" : "text-muted"}`}
                >
                  <span
                    style={{ background: LOOK[t].bg, color: LOOK[t].ink }}
                    className={`grid size-11 place-items-center rounded-full ${on ? "ring-2 ring-accent ring-offset-2 ring-offset-panel" : "ring-1 ring-border"}`}
                  >
                    <Icon
                      name={LOOK[t].icon}
                      className={`size-5 transition-transform duration-300 ${t === "light" ? "group-hover:rotate-45" : t === "dark" ? "group-hover:-rotate-12" : "group-hover:scale-110"}`}
                    />
                  </span>
                  {LOOK[t].label}
                </button>
              );
            })}
          </div>
          <div role="group" aria-label="Reading size" className="mt-3 flex h-10 items-center justify-between overflow-hidden rounded-lg border border-border">
            <button type="button" className={step} disabled={at <= 0} onClick={() => applySize(SIZES[at - 1])} aria-label="Smaller text">
              <Icon name="minus" className="size-4" />
            </button>
            <span aria-live="polite" className="text-sm tabular-nums">
              Text size {size}%
            </span>
            <button type="button" className={step} disabled={at >= SIZES.length - 1} onClick={() => applySize(SIZES[at + 1])} aria-label="Larger text">
              <Icon name="plus" className="size-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
