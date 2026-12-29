"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import Icon from "@/components/Icon";

export type Dot = { key: string; label: string; href: string; done?: boolean; note?: string };

/**
 * A vertical line of stops. The line runs unbroken from the first dot to the last, and the dots sit on top of it.
 * All sizes come from one row: text line 1.25rem, padding 0.375rem, so every dot is centred 1rem from the top of
 * its row. The highlight is one shape that glides to the current stop.
 */
export default function DotList({ items, at, onNavigate }: { items: Dot[]; at?: string; onNavigate?: () => void }) {
  const list = useRef<HTMLOListElement>(null);
  const glow = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = glow.current;
    const ol = list.current;
    if (!el || !ol) return;
    const place = () => {
      const row = ol.querySelector<HTMLElement>("li[data-on]");
      // The first time it appears in place; after that it glides.
      if (!row || el.dataset.placed !== "true") el.style.transition = "none";
      el.style.opacity = row ? "1" : "0";
      if (row) {
        el.style.height = `${row.offsetHeight}px`;
        el.style.transform = `translateY(${row.offsetTop}px)`;
      }
      void el.offsetHeight;
      el.style.transition = "";
      el.dataset.placed = String(!!row);
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(ol);
    return () => watch.disconnect();
  }, [at, items.length]);

  return (
    <ol ref={list} className="relative">
      <span ref={glow} aria-hidden="true" className="absolute inset-x-0 top-0 rounded-lg bg-cover/10 opacity-0 transition-[transform,height,opacity] duration-300 ease-out dark:bg-thread/15" />
      {items.map((it, i) => {
        const on = it.key === at;
        const text = (
          <>
            <span aria-hidden="true" className="grid h-5 w-10 shrink-0 place-items-center">
              <span
                className={`grid place-items-center rounded-full transition-[width,height] duration-300 ${
                  on
                    ? "size-3.5 border-[3px] border-cover bg-thread dark:border-thread dark:bg-cover"
                    : it.done
                      ? "size-3.5 bg-good text-panel"
                      : "size-2.5 border-2 border-muted/60 bg-panel"
                }`}
              >
                {it.done && !on && <Icon name="check" className="size-2.5 [stroke-width:3.5]" />}
              </span>
            </span>
            <span className="min-w-0 flex-1 leading-5">
              {it.label}
              {it.done && <span className="sr-only">, done</span>}
            </span>
            {it.note && <span className="text-sm leading-5 tabular-nums text-muted">{it.note}</span>}
          </>
        );
        const look = `relative flex items-start rounded-lg gap-1.5 py-1.5 pr-2.5 transition-colors ${
          on ? "font-semibold text-foreground" : "text-muted hover:bg-border/40 hover:text-foreground"
        }`;
        return (
          <li key={it.key} data-on={on || undefined} className="relative">
            {i < items.length - 1 && (
              <span aria-hidden="true" className={`absolute -bottom-4 left-[calc(1.25rem-1px)] top-4 w-0.5 ${it.done ? "bg-good" : "bg-border"}`} />
            )}
            <Link href={it.href} onClick={onNavigate} aria-current={on ? "page" : undefined} data-here={on || undefined} className={look}>
              {text}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
