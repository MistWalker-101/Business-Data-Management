/*
 * The stick figures. Everything is drawn from the ground up: x is where the feet are, y = 0 is the ground,
 * and a person is about 70 units tall. Lines use currentColor, so the figures work on any background.
 */

type Pt = [number, number];
const line = (...p: Pt[]) => "M" + p.map(([x, y]) => `${x} ${y}`).join("L");

const SHOULDER: Pt = [0, -45];
const HIP: Pt = [0, -25];
const LEGS: [Pt, Pt] = [
  [-8, 0],
  [8, 0],
];

/** Elbow and hand for the left and right arm. */
const POSES = {
  stand: { l: [[-8, -36], [-10, -25]], r: [[8, -36], [10, -25]] },
  wave: { l: [[-8, -36], [-10, -25]], r: [[10, -50], [15, -64]] },
  point: { l: [[-8, -36], [-10, -25]], r: [[12, -45], [25, -48]] },
  shrug: { l: [[-11, -39], [-18, -48]], r: [[11, -39], [18, -48]] },
  think: { l: [[-9, -36], [1, -33]], r: [[10, -38], [4, -50]] },
  cheer: { l: [[-10, -54], [-14, -69]], r: [[10, -54], [14, -69]] },
  give: { l: [[8, -37], [19, -39]], r: [[10, -40], [21, -42]] },
  walk: { l: [[-9, -37], [-4, -27]], r: [[8, -36], [14, -30]] },
} satisfies Record<string, { l: [Pt, Pt]; r: [Pt, Pt] }> as unknown as Record<Pose, { l: [Pt, Pt]; r: [Pt, Pt] }>;
export type Pose = "stand" | "wave" | "point" | "shrug" | "think" | "cheer" | "give" | "walk";
export type Face = "happy" | "flat" | "sad";
export type Held = "glass" | "coin" | "paper";

const MOUTH: Record<Face, string> = { happy: "M-3.4 -57q3.4 3.6 6.8 0", flat: "M-3 -56h6", sad: "M-3.4 -55q3.4 -3.6 6.8 0" };

export function Person({
  x,
  y = 0,
  size = 1,
  pose = "stand",
  face = "happy",
  flip = false,
  cap = false,
  hold,
  className,
}: {
  x: number;
  y?: number;
  size?: number;
  pose?: Pose;
  face?: Face;
  flip?: boolean;
  cap?: boolean; // Rohan wears one, so he is easy to spot
  hold?: Held;
  className?: string;
}) {
  const { l, r } = POSES[pose];
  const [hx, hy] = r[1];
  const legs = pose === "walk" ? ([[-11, -1], [11, 0]] as Pt[]) : LEGS;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -size : size} ${size})`} className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={line([0, -51], HIP) + line(legs[0], HIP, legs[1]) + line(SHOULDER, ...l) + line(SHOULDER, ...r)} />
      <circle cx="0" cy="-60" r="9" />
      <path d={MOUTH[face]} strokeWidth="1.8" />
      <path d="M-3.2 -62.5v.01M3.2 -62.5v.01" strokeWidth="2.6" />
      {cap && <path d="M-9.6 -63a9.6 9.6 0 0 1 19.2 0h6" fill="var(--thread)" stroke="currentColor" strokeWidth="2" />}
      {hold === "glass" && <Glass x={hx + 3} y={hy + 5} />}
      {hold === "coin" && <Coin x={hx + 4} y={hy - 3} />}
      {hold === "paper" && <path d={`M${hx} ${hy - 9}h11v14h-11z M${hx + 3} ${hy - 5}h5M${hx + 3} ${hy - 1}h5`} fill="var(--scene, var(--panel))" strokeWidth="1.6" />}
    </g>
  );
}

export function Glass({ x, y, empty = false }: { x: number; y: number; empty?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none">
      {!empty && <path d="M-4 -9L-3.2 0h6.4L4 -9z" fill="var(--thread)" stroke="none" />}
      <path d="M-5 -13L-3.6 0h7.2L5 -13" />
      <path d="M1 -11L4 -19" />
    </g>
  );
}
export function Coin({ x, y, r = 5.5 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--thread)" stroke="currentColor" strokeWidth="1.5" />
      <path d="M-2 -2.4h4M-2 -.4h4M1 -2.4c0 2.6-3 2-3 2.2L1.4 3" fill="none" stroke="var(--thread-ink)" strokeWidth="1" />
    </g>
  );
}

export type PropName =
  | "stall"
  | "crate"
  | "coins"
  | "glass"
  | "ledger"
  | "juicer"
  | "bank"
  | "sign"
  | "rain"
  | "door"
  | "laptop"
  | "truck"
  | "up"
  | "down"
  | "hill";

/** A simple object standing on the ground at x. `text` is written on signs, crates and doors. */
export function Prop({ name, x, y = 0, text, n = 3 }: { name: PropName; x: number; y?: number; text?: string; n?: number }) {
  const label = (ty: number, size = 11) =>
    text && (
      <text y={ty} textAnchor="middle" fontSize={size} fontWeight="600" fill="currentColor" stroke="none">
        {text}
      </text>
    );
  const shapes: Record<PropName, React.ReactNode> = {
    stall: (
      <>
        <path d="M-32 0v-74M32 0v-74M-32 -30h64v30h-64z" />
        <path d="M-38 -74h76l-5 14h-66z" fill="var(--thread)" />
        <path d="M-17 -74l-3 14M0 -74v14M17 -74l3 14" />
        {label(-10)}
      </>
    ),
    crate: (
      <>
        {[-10, 0, 10].map((cx) => (
          <circle key={cx} cx={cx} cy="-20" r="5.5" fill="var(--thread)" strokeWidth="1.6" />
        ))}
        <path d="M-18 -18h36l-2 18h-32z" fill="var(--scene, var(--panel))" />
        {label(-5)}
      </>
    ),
    coins: (
      <>
        {Array.from({ length: n }, (_, i) => (
          <ellipse key={i} cx="0" cy={-4 - i * 5} rx="10" ry="4" fill="var(--thread)" strokeWidth="1.5" />
        ))}
        {label(-12 - n * 5)}
      </>
    ),
    glass: (
      <g transform="scale(1.3)">
        <Glass x={0} y={0} />
      </g>
    ),
    ledger: (
      <>
        <path d="M-22 -34h44v34h-44z" fill="var(--cover)" />
        <path d="M-15 -34v34" stroke="var(--thread)" strokeDasharray="3 3" />
        <path d="M-6 -24h20M-6 -17h20" stroke="var(--cover-ink)" strokeWidth="1.8" />
        {label(-42)}
      </>
    ),
    juicer: (
      <>
        <path d="M-10 0h20l-3 -14h-14z" fill="var(--scene, var(--panel))" />
        <path d="M-8 -14l-3 -20h22l-3 20z" fill="var(--thread)" />
        <path d="M-11 -34h22M-3 -39h6v5h-6zM-3 -6h6" />
        {label(-46)}
      </>
    ),
    bank: (
      <>
        <path d="M-30 -36h60l-30 -18zM-30 0h60M-22 -36v36M-7 -36v36M7 -36v36M22 -36v36" fill="none" />
        {label(-60)}
      </>
    ),
    sign: (
      <>
        <path d="M0 0v-32" />
        <rect x={-Math.max(18, (text?.length ?? 0) * 3.3 + 6)} y="-54" width={2 * Math.max(18, (text?.length ?? 0) * 3.3 + 6)} height="22" rx="3" fill="var(--scene, var(--panel))" />
        {label(-39)}
      </>
    ),
    rain: (
      <>
        <path d="M-18 -72a9 9 0 0 1 3 -17a13 13 0 0 1 25 -2a10 10 0 0 1 7 19z" fill="var(--scene, var(--panel))" />
        <path d="M-12 -64l-3 9M0 -64l-3 9M12 -64l-3 9M-6 -50l-3 9M6 -50l-3 9" stroke="var(--s1)" />
      </>
    ),
    door: (
      <>
        <path d="M-17 0v-62h34v62z" fill="var(--scene, var(--panel))" />
        <circle cx="10" cy="-30" r="1.6" fill="currentColor" />
        {label(-70)}
      </>
    ),
    laptop: (
      <>
        <path d="M-18 -6h36l5 6h-46zM-14 -6v-22h28v22" fill="var(--scene, var(--panel))" />
        {label(-13, 10)}
      </>
    ),
    truck: (
      <>
        <path d="M-34 -8v-28h42v28zM8 -27h14l10 10v9h-24z" fill="var(--scene, var(--panel))" />
        <circle cx="-20" cy="-5" r="5" fill="var(--thread)" />
        <circle cx="18" cy="-5" r="5" fill="var(--thread)" />
        <g transform="translate(-13 0)">{label(-18)}</g>
      </>
    ),
    up: (
      <>
        <path d="M0 -8v-40M-9 -38l9 -11 9 11" stroke="var(--thread)" strokeWidth="5" />
        {label(6)}
      </>
    ),
    down: (
      <>
        <path d="M0 -50v40M-9 -20l9 11 9 -11" stroke="var(--thread)" strokeWidth="5" />
        {label(6)}
      </>
    ),
    hill: <path d="M-60 0q60 -78 120 0" />,
  };
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {shapes[name]}
    </g>
  );
}

export type SceneItem =
  | { who: "rohan" | "other"; x: number; y?: number; pose?: Pose; face?: Face; flip?: boolean; hold?: Held; size?: number }
  | { prop: PropName; x: number; y?: number; text?: string; n?: number };

/** One drawing: a ground line with people and things on it. */
export function Scene({ items, label, className = "" }: { items: SceneItem[]; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 220 116" role="img" aria-label={label} className={`h-auto w-full ${className}`}>
      <g transform="translate(0 106)">
        <path d="M6 0h208" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
        {items.map((it, i) =>
          "prop" in it ? <Prop key={i} name={it.prop} x={it.x} y={it.y} text={it.text} n={it.n} /> : <Person key={i} {...it} cap={it.who === "rohan"} />,
        )}
      </g>
    </svg>
  );
}
