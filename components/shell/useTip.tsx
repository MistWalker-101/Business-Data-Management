"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

type Tip = { text: string; x: number; y: number };

/**
 * A small name bubble, with a tail that points back at the item, beside whatever carries `data-tip`, for the mouse and the Tab key, never for touch. Put `on` on the
 * box around those items and `tip` anywhere inside it. With `data-tip-mini` it shows only while the side column is folded.
 */
export function useTip() {
  const [tip, setTip] = useState<Tip | null>(null);
  const show = (target: EventTarget) => {
    const el = (target as HTMLElement).closest<HTMLElement>("[data-tip]");
    const folded = document.documentElement.dataset.nav === "mini";
    if (!el || (el.hasAttribute("data-tip-mini") && !folded)) return setTip(null);
    const r = el.getBoundingClientRect();
    setTip({ text: el.dataset.tip!, x: r.right + 12, y: r.top + r.height / 2 });
  };
  const hide = () => setTip(null);
  return {
    on: {
      onPointerOver: (e: React.PointerEvent) => e.pointerType === "mouse" && show(e.target),
      onPointerLeave: hide,
      onFocus: (e: React.FocusEvent) => (e.target as HTMLElement).matches(":focus-visible") && show(e.target),
      onBlur: hide,
      onClick: hide,
      onScrollCapture: hide,
    },
    tip:
      tip &&
      createPortal(
        // The item already says its own name to a screen reader.
        <div
          key={tip.text}
          aria-hidden="true"
          style={{ left: tip.x, top: tip.y }}
          className="tip pointer-events-none fixed z-[60] whitespace-nowrap rounded-lg border border-border bg-panel px-3 py-1 text-[0.8125rem] font-medium leading-5 text-foreground drop-shadow-[0_3px_6px_rgb(40_10_25/0.18)] print:hidden"
        >
          {/* The tail covers the bubble's edge where they meet, so the two read as one shape. */}
          <svg viewBox="0 0 10 16" className="absolute right-full top-1/2 h-4 w-2.5 -translate-y-1/2 fill-panel stroke-border">
            <path d="M10 .5C9.5 4.5 6 6.5 1 8c5 1.5 8.5 3.5 9 7.5" />
          </svg>
          {tip.text}
        </div>,
        document.body,
      ),
  };
}
