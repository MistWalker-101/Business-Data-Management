import type { IconName } from "@/components/Icon";

/** The four parts of the site, used by the side rail and by the tab bar on phones. */
export const places: { href: string; label: string; short: string; icon: IconName; match: (p: string) => boolean }[] = [
  { href: "/", label: "Home", short: "Home", icon: "home", match: (p) => p === "/" },
  { href: "/questions", label: "Question bank", short: "Questions", icon: "bank", match: (p) => p.startsWith("/questions") || p.startsWith("/mock") },
  { href: "/flashcards", label: "Flashcards", short: "Cards", icon: "cards", match: (p) => p.startsWith("/flashcards") },
  { href: "/progress", label: "Progress", short: "Progress", icon: "chart", match: (p) => p.startsWith("/progress") },
];
