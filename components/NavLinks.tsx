"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Welcome", match: (p: string) => p === "/" },
  { href: "/flashcards", label: "Flashcards", match: (p: string) => p.startsWith("/flashcards") },
  { href: "/mock", label: "Mock test", match: (p: string) => p.startsWith("/mock") },
  { href: "/progress", label: "Progress", match: (p: string) => p.startsWith("/progress") },
];

export default function NavLinks({ onNavigate }: { onNavigate?: () => void } = {}) {
  const path = usePathname();
  return (
    <>
      {links.map((l) => {
        const active = l.match(path);
        return (
          <Link
            key={l.href}
            href={l.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`rounded px-1.5 sm:px-2 py-1 transition-colors ${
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
