"use client";

import { useEffect, useRef } from "react";
import Icon from "@/components/Icon";

export type Side = { label: string; go: () => void };

const FAR = 70; // px of pull that counts as a swipe
const SEEN = "bdm-swiped";
/** Which way the page being left was going, so that the next page can come in from that side. */
let entering = 0;

/** Tell the `turn` animation (globals.css) which side the new content comes from: 1 is the right, -1 the left. */
export const setTurn = (dir: number) => document.documentElement.style.setProperty("--turn", String(dir));

/** Something under the finger that uses sideways movement itself. */
function busy(el: Element | null, stop: Element): boolean {
  if (el?.closest("input, select, textarea, dialog, [data-noswipe]")) return true;
  for (let e = el; e && e !== stop; e = e.parentElement) {
    if (e.scrollWidth > e.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(e).overflowX)) return true;
  }
  return false;
}

/**
 * On a touch screen, the content follows the finger and a swipe goes on or back; a label at the edge says where to.
 * Pulling right is `prev`, pulling left is `next`. Set `leaves` when they open another page. The first time someone
 * could swipe, the content nudges sideways once to show it. `inside` is for a smaller part of a page that can itself be
 * swiped: a touch that starts there moves only that part.
 */
export default function Swipe({ prev, next, leaves = false, inside = false, className = "", children }: { prev?: Side; next?: Side; leaves?: boolean; inside?: boolean; className?: string; children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const sides = useRef({ prev, next, leaves });
  useEffect(() => {
    sides.current = { prev, next, leaves };
  });

  useEffect(() => {
    const el = box.current!;
    const frame = outer.current!;
    let from: { x: number; y: number; t: number } | null = null;
    let pull = 0;
    let locked = false;
    let timer = 0;

    const show = (px: number) => {
      frame.style.setProperty("--pull", String(Math.min(1, Math.abs(px) / FAR)));
      frame.dataset.pull = px > 0 ? "prev" : px < 0 ? "next" : "";
      frame.dataset.ready = String(Math.abs(px) >= FAR);
    };
    const settle = () => {
      el.style.transition = "transform 0.25s cubic-bezier(0.3, 1.3, 0.5, 1), opacity 0.2s";
      el.style.transform = "";
      el.style.opacity = "";
      show(0);
      timer = window.setTimeout(() => (el.style.transition = ""), 260);
    };

    const start = (e: TouchEvent) => {
      if (inside) e.stopPropagation();
      const t = e.touches[0];
      from = null;
      // The outer edges belong to the phone's own back gesture.
      if (e.touches.length > 1 || t.clientX < 20 || t.clientX > window.innerWidth - 20 || busy(e.target as Element, el)) return;
      window.clearTimeout(timer);
      from = { x: t.clientX, y: t.clientY, t: e.timeStamp };
      locked = false;
      pull = 0;
    };
    const move = (e: TouchEvent) => {
      if (!from) return;
      const dx = e.touches[0].clientX - from.x;
      const dy = e.touches[0].clientY - from.y;
      if (!locked) {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) from = null;
        else if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          locked = true;
          el.style.transition = "none";
        }
        if (!locked) return;
      }
      e.preventDefault();
      const side = dx > 0 ? sides.current.prev : sides.current.next;
      pull = side ? dx : dx * 0.15;
      el.style.transform = `translateX(${pull}px)`;
      show(side ? pull : 0);
    };
    const end = (e: TouchEvent) => {
      if (!from || !locked) return;
      const quick = Math.abs(pull) / Math.max(1, e.timeStamp - from.t) > 0.5 && Math.abs(pull) > 30;
      const side = pull > 0 ? sides.current.prev : sides.current.next;
      from = null;
      if (!side || e.type === "touchcancel" || (Math.abs(pull) < FAR && !quick)) return settle();
      const dir = pull > 0 ? -1 : 1;
      try {
        localStorage.setItem(SEEN, "1");
      } catch {}
      el.style.transition = "transform 0.16s ease-in, opacity 0.16s";
      el.style.transform = `translateX(${-dir * 45}%)`;
      el.style.opacity = "0";
      timer = window.setTimeout(() => {
        setTurn(dir);
        show(0);
        if (sides.current.leaves) {
          entering = dir;
          side.go();
          // This box goes away with the page. If the page does not open, bring it back.
          timer = window.setTimeout(settle, 2500);
          return;
        }
        side.go();
        el.style.transition = "none";
        el.style.transform = "";
        el.style.opacity = "";
      }, 160);
    };

    frame.addEventListener("touchstart", start, { passive: true });
    frame.addEventListener("touchmove", move, { passive: false });
    frame.addEventListener("touchend", end);
    frame.addEventListener("touchcancel", end);

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let nudge = 0;
    if (inside) {
      // The page around it plays the way in and the first-time nudge.
    } else if (entering) {
      if (!calm) el.animate([{ transform: `translateX(${entering * 3}rem)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "ease-out" });
      entering = 0;
    } else if (window.matchMedia("(pointer: coarse)").matches && sides.current.next) {
      let seen = true;
      try {
        seen = !!localStorage.getItem(SEEN);
      } catch {}
      if (!seen)
        nudge = window.setTimeout(() => {
          try {
            localStorage.setItem(SEEN, "1");
          } catch {}
          show(-FAR);
          if (!calm) el.animate([{ transform: "none" }, { transform: "translateX(-2.5rem)", offset: 0.35 }, { transform: "translateX(-2.5rem)", offset: 0.7 }, { transform: "none" }], { duration: 1500, easing: "ease-in-out" });
          nudge = window.setTimeout(() => show(0), 1500);
        }, 1400);
    }
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(nudge);
      frame.removeEventListener("touchstart", start);
      frame.removeEventListener("touchmove", move);
      frame.removeEventListener("touchend", end);
      frame.removeEventListener("touchcancel", end);
    };
  }, [inside]);

  return (
    <div ref={outer} className={`swipe ${className}`}>
      <div ref={box} className="flex min-h-0 min-w-0 flex-1 flex-col">
        {children}
      </div>
      {prev && (
        <span aria-hidden="true" data-side="prev" className="swipe-label left-0 rounded-r-full pl-3 pr-4">
          <Icon name="left" /> <span className="line-clamp-2">{prev.label}</span>
        </span>
      )}
      {next && (
        <span aria-hidden="true" data-side="next" className="swipe-label right-0 rounded-l-full pl-4 pr-3">
          <span className="line-clamp-2">{next.label}</span> <Icon name="right" />
        </span>
      )}
    </div>
  );
}
