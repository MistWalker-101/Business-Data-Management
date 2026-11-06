"use client";

import { THEMES, applyTheme, useTheme, type Theme } from "@/lib/theme";

const LABEL: Record<Theme, string> = { light: "Light", dark: "Dark", reading: "Reading" };

// Icon paths shared with the System Commands book so both sites look alike.
const ICON: Record<Theme, string> = {
  light:
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  dark: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
  reading: "M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z",
};

/** Light / Dark / Reading. Labels show from 700px up; on phones the icons carry it. */
export default function ThemeToggle() {
  const theme = useTheme();
  return (
    <div role="group" aria-label="Theme" className="inline-flex shrink-0 overflow-hidden rounded-full border border-border bg-panel">
      {THEMES.map((t) => {
        const on = theme === t;
        return (
          <button
            key={t}
            type="button"
            onClick={() => applyTheme(t)}
            aria-pressed={on}
            title={`${LABEL[t]} theme`}
            className={`flex h-8 items-center gap-1.5 px-2.5 text-xs transition-colors min-[700px]:px-3 ${
              on ? "bg-accent/15 font-semibold text-accent ring-1 ring-inset ring-accent" : "text-muted hover:text-foreground"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={ICON[t]} />
            </svg>
            <span className="hidden min-[700px]:inline">{LABEL[t]}</span>
          </button>
        );
      })}
    </div>
  );
}
