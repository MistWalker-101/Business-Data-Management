"use client";

import { useState } from "react";
import { Glass, Person } from "./Figure";

const MIN = 10;
const MAX = 60;
const wanted = (price: number) => 14 - price / 5; // people who want a glass at this price
const made = (price: number) => price / 5; // glasses Rohan is willing to make

/** The home page's opening scene: set the price of a glass of juice and watch the queue and the counter answer. */
export default function Stall() {
  const [price, setPrice] = useState(20);
  const people = wanted(price);
  const glasses = made(price);
  const sold = Math.min(people, glasses);
  const gap = people - glasses;
  const result =
    gap > 0
      ? `${gap} ${gap === 1 ? "person goes" : "people go"} home thirsty. That is a shortage.`
      : gap < 0
        ? `${-gap} ${gap === -1 ? "glass is" : "glasses are"} left on the counter. That is a surplus.`
        : "Everyone gets one and nothing is left. That is the equilibrium price.";

  return (
    <div className="[--scene:var(--cover)]">
      {/* Ground at y = 0. The counter is 64 high and hides Rohan from the waist down; the awning sits at 150. */}
      <svg viewBox="0 0 560 190" className="h-auto w-full" role="img" aria-label={`Rohan's juice stall at ₹${price} a glass: ${people} people in the queue and ${glasses} glasses on the counter`}>
        <g transform="translate(0 182)" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M3 0h554" opacity="0.45" />
          <path d="M22 0v-150M202 0v-150" />
          <Person x={112} size={1.75} cap pose={gap === 0 ? "cheer" : "stand"} face={gap < 0 ? "sad" : "happy"} />
          <path d="M14 -64h196v64h-196z" fill="var(--cover)" />
          <path d="M22 -174h180l18 34a18 12 0 0 1 -36 0a18 12 0 0 1 -36 0a18 12 0 0 1 -36 0a18 12 0 0 1 -36 0a18 12 0 0 1 -36 0a18 12 0 0 1 -36 0z" fill="var(--thread)" stroke="none" />
          <path d="M52 -174l-12 34M82 -174l-6 34M112 -174v34M142 -174l6 34M172 -174l12 34" stroke="var(--cover)" strokeWidth="2" />
          <text x="112" y="-21" textAnchor="middle" fontSize="32" fontWeight="700" fill="var(--thread)" stroke="none">
            ₹{price}
          </text>
          {Array.from({ length: glasses }, (_, i) => (
            <g key={i} className="settle" opacity={i >= sold ? 0.5 : 1}>
              <Glass x={26 + i * 15.6} y={-66} />
            </g>
          ))}
          {Array.from({ length: people }, (_, i) => (
            <g key={i} className="settle" opacity={i < sold ? 1 : 0.6}>
              <Person x={240 + i * 27.5} flip size={1.12 + ((i * 7) % 4) * 0.05} face={i < sold ? "happy" : "sad"} />
            </g>
          ))}
        </g>
      </svg>

      <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:items-start">
        <label className="block">
          <span className="flex items-baseline justify-between">
            <span className="font-medium">Price of a glass</span>
            <span className="text-2xl font-semibold">₹{price}</span>
          </span>
          <input type="range" min={MIN} max={MAX} step={5} value={price} onChange={(e) => setPrice(Number(e.target.value))} style={{ "--at": `${((price - MIN) / (MAX - MIN)) * 100}%` } as React.CSSProperties} className="slider mt-1 w-full" />
        </label>
        <p aria-live="polite" className="text-lg leading-snug sm:min-h-18">
          {people} want juice, Rohan makes {glasses}. {result}
        </p>
      </div>
    </div>
  );
}
