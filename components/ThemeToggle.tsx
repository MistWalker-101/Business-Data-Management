"use client";

export default function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {}
  }
  return (
    <button
      onClick={toggle}
      aria-label="Toggle light/dark theme"
      className="rounded border border-border px-2 py-1 font-mono text-xs text-muted hover:text-foreground"
    >
      theme
    </button>
  );
}
