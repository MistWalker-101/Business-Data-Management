"use client";

import { useSyncExternalStore } from "react";
import type { CurveSpec } from "@/lib/activities";

// Plot area is 36..244 across and 14..150 down inside a 260 x 190 box.
const LEFT = 36;
const RIGHT = 244;
const TOP = 14;
const BOTTOM = 150;
const SHIFT = 40; // how far a shifted curve moves sideways

const at = (curve: "demand" | "supply", t: number) => ({
  x: 60 + 160 * t,
  y: curve === "demand" ? 30 + 110 * t : 140 - 110 * t,
});

function subscribe(cb: () => void) {
  const m = window.matchMedia("(prefers-reduced-motion: reduce)");
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}
const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const WORDS: Record<CurveSpec["change"], string> = {
  "shift-left": "shifts left",
  "shift-right": "shifts right",
  "move-up": "moves up",
  "move-down": "moves down",
};

/**
 * A small price-quantity graph that shows ONE change: a curve shifting, or a point sliding along a curve.
 * Remount it (change its key) to replay the animation.
 */
export default function MiniCurve({ spec }: { spec: CurveSpec }) {
  const reduced = useSyncExternalStore(subscribe, prefersReduced, () => false);
  const { curve, change } = spec;
  const toneText = curve === "demand" ? "text-love" : "text-cafe";
  const stroke = curve === "demand" ? "stroke-love" : "stroke-cafe";
  const fill = curve === "demand" ? "fill-love" : "fill-cafe";
  const name = curve === "demand" ? "D" : "S";

  const a = at(curve, 0.5);
  const isShift = change.startsWith("shift");
  const dx = change === "shift-right" ? SHIFT : change === "shift-left" ? -SHIFT : 0;
  const b = isShift ? { x: a.x + dx, y: a.y } : at(curve, (curve === "demand") === (change === "move-up") ? 0.22 : 0.78);

  const p1 = at(curve, 0);
  const p2 = at(curve, 1);
  const dur = "0.7s";

  return (
    <figure className="m-0 flex flex-col items-center gap-1">
      <svg
        viewBox="0 0 260 190"
        role="img"
        aria-label={isShift ? `The ${curve} curve ${WORDS[change]}` : `A point ${WORDS[change]} the ${curve} curve`}
        className="h-auto w-full max-w-xs"
      >
        <defs>
          <clipPath id={`plot-${curve}-${change}`}>
            <rect x={LEFT} y={TOP} width={RIGHT - LEFT} height={BOTTOM - TOP} />
          </clipPath>
        </defs>
        {/* axes */}
        <path d={`M${LEFT} ${TOP} V${BOTTOM} H${RIGHT}`} className="fill-none stroke-muted" strokeWidth="1.5" />
        <text x={LEFT - 6} y={TOP + 6} textAnchor="end" className="fill-muted" fontSize="10">
          Price
        </text>
        <text x={RIGHT} y={BOTTOM + 16} textAnchor="end" className="fill-muted" fontSize="10">
          Quantity
        </text>

        <g clipPath={`url(#plot-${curve}-${change})`}>
          {/* the original curve */}
          <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className={stroke} strokeWidth="2.5" strokeLinecap="round" />
          {/* the shifted curve fades in */}
          {isShift && (
            <line
              x1={p1.x + dx}
              y1={p1.y}
              x2={p2.x + dx}
              y2={p2.y}
              className={stroke}
              strokeWidth="2.5"
              strokeDasharray="6 4"
              strokeLinecap="round"
              opacity={reduced ? 1 : 0}
            >
              {!reduced && <animate attributeName="opacity" from="0" to="1" dur={dur} begin="0s" fill="freeze" />}
            </line>
          )}
        </g>

        {/* guide lines from the starting point to the axes */}
        <path d={`M${LEFT} ${a.y} H${a.x} V${BOTTOM}`} className="fill-none stroke-muted" strokeWidth="1" strokeDasharray="2 3" />

        {/* point A stays; point B arrives */}
        <circle cx={a.x} cy={a.y} r="4.5" className="fill-muted" />
        <text x={a.x + (isShift ? -8 : 8)} y={a.y - 8} textAnchor={isShift ? "end" : "start"} className="fill-foreground" fontSize="11" fontWeight="600">
          A
        </text>
        <circle cx={reduced ? b.x : a.x} cy={reduced ? b.y : a.y} r="5" className={fill}>
          {!reduced && <animate attributeName="cx" from={a.x} to={b.x} dur={dur} begin="0s" fill="freeze" />}
          {!reduced && <animate attributeName="cy" from={a.y} to={b.y} dur={dur} begin="0s" fill="freeze" />}
        </circle>
        <text x={b.x + (isShift ? (dx > 0 ? 8 : -8) : 8)} y={b.y + (isShift ? -8 : -8)} textAnchor={isShift && dx < 0 ? "end" : "start"} className="fill-foreground" fontSize="11" fontWeight="600">
          B
        </text>

        {/* curve labels */}
        <text x={p2.x - (curve === "demand" ? 4 : 0)} y={curve === "demand" ? p2.y - 6 : p2.y + 14} textAnchor="end" className={fill} fontSize="11" fontWeight="600">
          {name}
          {isShift ? "1" : ""}
        </text>
        {isShift && (
          <text x={p2.x + dx + (dx > 0 ? 0 : -4)} y={curve === "demand" ? p2.y - 6 : p2.y + 14} textAnchor="end" className={fill} fontSize="11" fontWeight="600">
            {name}2
          </text>
        )}
      </svg>
      <figcaption className="text-center text-xs text-muted">
        {isShift ? (
          <>
            The whole <span className={toneText}>{curve}</span> curve {WORDS[change]}: A to B at the same price.
          </>
        ) : (
          <>
            The point {WORDS[change]} the <span className={toneText}>{curve}</span> curve: A to B on one curve.
          </>
        )}
      </figcaption>
    </figure>
  );
}
