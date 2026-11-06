"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Modules", match: (p: string) => p === "/" || p.startsWith("/module") },
  { href: "/flashcards", label: "Flashcards", match: (p: string) => p.startsWith("/flashcards") },
  { href: "/quiz/quiz1", label: "Quiz 1", match: (p: string) => p.startsWith("/quiz") },
  { href: "/progress", label: "Progress", match: (p: string) => p.startsWith("/progress") },
];

export default function NavLinks() {
  const path = usePathname();
  return (
    <>
      {links.map((l) => {
        const active = l.match(path);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`rounded px-2 py-1 transition-colors ${
              active
                ? "bg-accent/15 font-semibold text-accent ring-1 ring-accent"
                : "text-muted hover:bg-border/60 hover:text-foreground"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </>
  );
}
