import type { ReactNode } from "react";

/**
 * Renders lesson text with light emphasis:
 *   **term**    -> bold key term
 *   ==phrase==  -> highlighter mark on the idea that matters
 * With `label`, a short lead-in such as "Demand =" or "Monopoly:" is bolded too.
 */
const LABEL = /^([^.:=]{1,42}?)(:| =) /;
const INLINE = /(\*\*.+?\*\*|==.+?==)/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("==") && part.endsWith("==") && part.length > 4) {
      return (
        <mark key={i} className="rounded-sm bg-accent/20 px-0.5 font-medium text-foreground [box-decoration-break:clone]">
          {part.slice(2, -2)}
        </mark>
      );
    }
    return part;
  });
}

export default function Rich({ text, label = false }: { text: string; label?: boolean }) {
  const m = label && !/^(\*\*|==)/.test(text) ? text.match(LABEL) : null;
  if (!m) return <>{inline(text)}</>;
  const head = m[1] + m[2];
  return (
    <>
      <strong className="font-semibold text-foreground">{inline(head)}</strong>
      {inline(text.slice(head.length))}
    </>
  );
}
