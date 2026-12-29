"use client";

import { useEffect, useState } from "react";

/** The parts of a lesson, beside the text on wide screens. The part being read is marked. */
export default function OnThisPage({ parts }: { parts: { id: string; label: string }[] }) {
  const [here, setHere] = useState(parts[0]?.id);

  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let now = parts[0]?.id;
      for (const p of parts) if ((document.getElementById(p.id)?.getBoundingClientRect().top ?? Infinity) <= line) now = p.id;
      setHere(atEnd ? parts[parts.length - 1]?.id : now);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(look);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [parts]);

  return (
    <nav aria-labelledby="otp" className="sticky top-[calc(var(--header-h)+2rem)] hidden h-fit xl:block">
      <h2 id="otp" className="mb-1.5 text-sm text-muted">
        On this page
      </h2>
      <ul>
        {parts.map((p) => (
          <li key={p.id}>
            <a
              href={`#${p.id}`}
              aria-current={p.id === here ? "location" : undefined}
              className={`block py-1 text-sm leading-5 transition-colors hover:text-foreground ${p.id === here ? "font-semibold text-foreground" : "text-muted"}`}
            >
              {p.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
